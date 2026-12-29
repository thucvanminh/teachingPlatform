const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const { validateQuestions } = require('./lib/quality_gate');

const prisma = new PrismaClient();

const BATCH_FILES = [
  '/tmp/opencode/eng6/batch_1.json',
  '/tmp/opencode/eng6/batch_2.json',
  '/tmp/opencode/eng6/batch_3.json',
  '/tmp/opencode/eng6/batch_4.json',
];

const ASSIGNED_DATE = '2026-12-29';
const UNIT_TITLE = 'Unit 6: Our Tet Holiday (SGK 58–66 & SBT 42–47)';
const STUDIO_URL = '/lectures/eng6-unit6-tet-2912/index.html';

const LECTURE_MARKDOWN = `# 🌸 Unit 6: Our Tet Holiday — Tiếng Anh 6 (Global Success)

Chào **Ni** và **Na**! Hôm nay hai bé sẽ học và luyện tập trọn bộ kiến thức **Unit 6: Our Tet Holiday** (SGK trang 58–66 & SBT trang 42–47) nhé!

## 🎀 Phòng Học Tương Tác Hoa Đào (Flashcard 3D + Ngữ Pháp)
👉 **[Mở Phòng Học Tương Tác Unit 6: Our Tet Holiday](${STUDIO_URL})**

## 🎬 Video Bài Giảng Sổ Tay Hoa Đào
👉 **[Xem video Unit 6: Our Tet Holiday trên YouTube](https://youtu.be/NAANfO_qaFE)**

## 🌷 Tóm Tắt Nhanh Kiến Thức Trọng Tâm
- **Từ vựng ngày Tết:** *lucky money, peach flowers, fireworks, furniture, special food, red envelope, family gathering, celebrate, decorate, behave well, relatives, plant trees, make a wish, traditional, permission...*
- **Ngữ pháp 1 — Lời khuyên (\`should / shouldn't\`):**
  - \`(+) S + should + V_bare\` (nên làm)
  - \`(–) S + shouldn't + V_bare\` (không nên làm)
- **Ngữ pháp 2 — Chỉ số lượng (\`some / any\`):**
  - **some** dùng trong câu khẳng định \`(+)\`
  - **any** dùng trong câu phủ định \`(–)\` và câu hỏi \`(?)\`
- **Word Formation (15 câu):** *happy → happiness/happily, colour → colourful, beautiful → beautifully, luck → lucky, tradition → traditional, celebrate → celebration, decorate → decorations...*
- **Writing (15 câu):** Viết lại câu (\`It's good/not good\` → \`should/shouldn't\`, \`no\` → \`not any\`), dựng câu từ gợi ý, sắp xếp từ, sửa lỗi sai & 5 câu điền từ trực tiếp!
`;

async function main() {
  let questions = [];
  for (const bf of BATCH_FILES) {
    if (!fs.existsSync(bf)) throw new Error(`Missing batch file: ${bf}`);
    const data = JSON.parse(fs.readFileSync(bf, 'utf8'));
    questions.push(...data);
  }

  console.log(`[Seed ENG_6] Validating ${questions.length} questions...`);
  const val = validateQuestions(questions, { profile: 'eng', expectedCount: 80, expectedWf: 15 });
  if (!val.valid) {
    console.error('❌ Quality gate failed:', val.errors);
    process.exit(1);
  }
  console.log('✅ Quality gate PASSED (80 Qs, 15 Word Formation, 15 Writing).');

  const teacher = await prisma.users.findFirst({ where: { role: 'TEACHER' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản TEACHER');

  // 1. Upsert ENG_6 subject
  const subject = await prisma.subjects.upsert({
    where: { code: 'ENG_6' },
    update: { name: 'Tiếng Anh 6', target_grade: 6, enable_latex: false },
    create: {
      code: 'ENG_6',
      name: 'Tiếng Anh 6',
      target_grade: 6,
      enable_latex: false,
    },
  });
  console.log(`✓ Subject ready: ${subject.code} (${subject.id})`);

  // 2. Upsert student accounts: ni & na
  const passwordHash = await bcrypt.hash('Password123!', 10);
  const studentsToCreate = [
    { username: 'ni', full_name: 'Ni', notes: 'Ni: Học sinh Lớp 6 môn Tiếng Anh 6 (Global Success). Giao diện Hoa Đào Pastel.' },
    { username: 'na', full_name: 'Na', notes: 'Na: Học sinh Lớp 6 môn Tiếng Anh 6 (Global Success). Giao diện Hoa Đào Pastel.' },
  ];

  const students = [];
  for (const s of studentsToCreate) {
    const user = await prisma.users.upsert({
      where: { username: s.username },
      update: { full_name: s.full_name, password_hash: passwordHash, is_active: true },
      create: {
        username: s.username,
        password_hash: passwordHash,
        full_name: s.full_name,
        role: 'STUDENT',
        is_active: true,
      },
    });

    await prisma.student_profiles.upsert({
      where: { user_id: user.id },
      update: {
        grade_level: 6,
        ui_theme: 'HIGH_SCHOOL_EXAM',
        default_session_minutes: 90,
        tutor_private_notes: s.notes,
      },
      create: {
        user_id: user.id,
        grade_level: 6,
        ui_theme: 'HIGH_SCHOOL_EXAM',
        default_session_minutes: 90,
        tutor_private_notes: s.notes,
      },
    });

    students.push(user);
    console.log(`✓ Student ready: ${user.full_name} (@${user.username})`);
  }

  // 3. Create one shared Learning Unit + Assessment (80 questions)
  const targetDate = new Date(`${ASSIGNED_DATE}T00:00:00.000Z`);

  // Clean existing assignments for ni/na on targetDate for ENG_6
  for (const st of students) {
    const existing = await prisma.daily_student_assignments.findMany({
      where: {
        student_id: st.id,
        assigned_date: targetDate,
        learning_units: { subject_id: subject.id },
      },
      include: { assessment_attempts: true },
    });
    for (const asgn of existing) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const unit = await prisma.learning_units.create({
    data: {
      subject_id: subject.id,
      created_by: teacher.id,
      title: UNIT_TITLE,
      description: 'Từ vựng, ngữ pháp (should/shouldn’t, some/any), 15 câu Word Formation và 15 câu Writing Unit 6: Our Tet Holiday.',
      lecture_content_markdown: LECTURE_MARKDOWN,
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: unit.id,
      type: 'IN_SESSION_90M',
      title: 'Unit 6: Our Tet Holiday — 80 Câu Luyện Tập (Ni & Na)',
      instructions: 'Hai bé đọc kỹ câu hỏi, hoàn thành 4 phần (Từ vựng, Word Form, Ngữ pháp & Writing) thật vui và cẩn thận nhé! 🌸',
      time_limit_minutes: 90,
      max_score: 10.0,
    },
  });

  const questionRecords = questions.map((q, idx) => {
    const order = q.order_index || idx + 1;
    const qType = q.type || 'MULTIPLE_CHOICE';
    const p = q.question_payload || {};
    const g = q.grading_key_payload || {};
    const content = p.content_markdown || '';
    const explanation = g.explanation_markdown || '';

    const payload = {
      content_markdown: content,
      sectionName: p.section_name || p.sectionName || 'General',
    };
    if (qType === 'MULTIPLE_CHOICE') {
      payload.options = (p.options || []).map((o) => ({ id: o.id, text: o.text }));
      payload.correct_option_id = p.correct_option_id || g.correct_option_id;
    }
    if (qType === 'FILL_IN_BLANK' && (g.accepted_answers || p.accepted_answers)) {
      payload.accepted_answers = g.accepted_answers || p.accepted_answers;
    }

    const gradingKey = { explanation_markdown: explanation, explanation };
    if (qType === 'MULTIPLE_CHOICE') gradingKey.correct_option_id = g.correct_option_id || p.correct_option_id;
    if (qType === 'FILL_IN_BLANK' && (g.accepted_answers || p.accepted_answers)) {
      gradingKey.accepted_answers = g.accepted_answers || p.accepted_answers;
      gradingKey.acceptable_answers = g.accepted_answers || p.accepted_answers;
    }

    return {
      assessment_id: assessment.id,
      order_index: order,
      type: qType,
      points: 0.125,
      question_payload: payload,
      grading_key_payload: gradingKey,
    };
  });

  await prisma.questions.createMany({ data: questionRecords });
  console.log(`✓ Created unit (${unit.id}), assessment (${assessment.id}) and 80 questions.`);

  // 4. Assign to BOTH Ni and Na
  for (const st of students) {
    const asgn = await prisma.daily_student_assignments.create({
      data: {
        student_id: st.id,
        learning_unit_id: unit.id,
        assigned_by: teacher.id,
        assigned_date: targetDate,
        custom_session_minutes: 90,
        teacher_daily_note: `Chào ${st.full_name}! Con mở phòng học Hoa Đào để ôn từ vựng + ngữ pháp trước, rồi làm trọn bộ 80 câu Unit 6 thật vui nhé! 🌸✨`,
        is_published: true,
      },
    });
    const att = await prisma.assessment_attempts.create({
      data: {
        daily_assignment_id: asgn.id,
        assessment_id: assessment.id,
        student_id: st.id,
        status: 'NOT_STARTED',
      },
    });
    console.log(`🎉 Assigned to ${st.full_name} (@${st.username}): assignment=${asgn.id} | attempt=${att.id}`);
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
