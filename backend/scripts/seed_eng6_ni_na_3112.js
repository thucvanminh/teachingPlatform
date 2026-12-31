const fs = require('fs');
const { PrismaClient } = require('@prisma/client');
const { validateQuestions } = require('./lib/quality_gate');

const prisma = new PrismaClient();

const BATCH_FILES = [
  '/tmp/opencode/eng6_p2/batch_1.json',
  '/tmp/opencode/eng6_p2/batch_2.json',
  '/tmp/opencode/eng6_p2/batch_3.json',
  '/tmp/opencode/eng6_p2/batch_4.json',
  '/tmp/opencode/eng6_p2/batch_5.json',
];

const ASSIGNED_DATE = '2026-12-31';
const UNIT_TITLE = 'Unit 6 (Part 2 — Deep-Dive): Wishes, World Customs & Writing';
const STUDIO_URL = '/lectures/eng6-unit6-deepdive-3112/index.html';

const LECTURE_MARKDOWN = `# 🌸 Unit 6 (Part 2 — Deep-Dive): Our Tet Holiday — Tiếng Anh 6

Chào **Ni** và **Na**! Hôm nay hai bé học tiếp **Unit 6 Part 2** (SGK trang 62–66: *Communication, Skills 1, Skills 2 & Looking Back*) với **30 bài tập Writing** siêu bổ ích nhé!

## 🎀 Phòng Học Tương Tác Hoa Đào (Part 2)
👉 **[Mở Phòng Học Tương Tác Unit 6 Deep-Dive](${STUDIO_URL})**

## 🎬 Video Bài Giảng Sổ Tay Hoa Đào (Part 2 + OmniVoice)
👉 **[Xem video Unit 6 Part 2 trên YouTube](https://youtu.be/wJ68a30TTBU)**

## 🌷 Tóm Tắt Nhanh Kiến Thức Part 2
- **Lời chúc Tết (Communication p.63):** *Wishing you joy and laughter from January to December! / I wish you success in your studies! / Thank you! The same to you!*
- **Tết khắp thế giới (p.63–64):** Japan (108 bells, mochi), Spain (12 grapes), Switzerland (ice cream), Romania (coins), Thailand (throw water), USA (Times Square, fireworks), Viet Nam (give rice, buy salt).
- **Deep-Dive \`some / any\`:** Khẳng định (+) dùng \`some\`, phủ định (–) & hỏi (?) dùng \`any\`. **Ngoại lệ câu mời:** \`Would you like some...?\`!
- **Email Writing (p.65):** Câu khẳng định cuối câu dùng **\`too\`** (*We should ..., too.*); câu phủ định cuối câu dùng **\`either\`** (*We shouldn't ..., either.*).
- **Word Formation (15 câu) & Writing (30 câu):** Gồm 15 câu viết lại/sửa lỗi, 5 câu sắp xếp/dựng câu & **10 câu tự gõ \`FILL_IN_BLANK\`**!
`;

async function main() {
  let questions = [];
  for (const bf of BATCH_FILES) {
    if (!fs.existsSync(bf)) throw new Error(`Missing batch file: ${bf}`);
    const data = JSON.parse(fs.readFileSync(bf, 'utf8'));
    questions.push(...data);
  }

  console.log(`[Seed ENG_6 Part 2] Validating ${questions.length} questions...`);
  const val = validateQuestions(questions, { profile: 'eng', expectedCount: 80, expectedWf: 15 });
  if (!val.valid) {
    console.error('❌ Quality gate failed:', val.errors);
    process.exit(1);
  }
  console.log('✅ Quality gate PASSED (80 Qs: 20 Vocab/Comm, 15 Word Form, 15 Grammar/Reading, 30 Writing).');

  const teacher = await prisma.users.findFirst({ where: { role: 'TEACHER' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản TEACHER');

  const subject = await prisma.subjects.findUnique({ where: { code: 'ENG_6' } });
  if (!subject) throw new Error('Không tìm thấy môn ENG_6');

  const students = await prisma.users.findMany({
    where: { username: { in: ['ni', 'na'] } },
  });
  if (students.length < 2) throw new Error('Không tìm thấy đủ tài khoản ni và na');

  const targetDate = new Date(`${ASSIGNED_DATE}T00:00:00.000Z`);

  // Clean existing ENG_6 assignments on 2026-12-31 only (never touch 2026-12-29!)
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
      description: 'Unit 6 Part 2 cho Ni & Na: Communication (Chúc Tết), World Customs, Skills 1/2, Looking Back, 15 Word Formation & 30 Writing.',
      lecture_content_markdown: LECTURE_MARKDOWN,
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: unit.id,
      type: 'IN_SESSION_90M',
      title: 'Unit 6 Part 2: Deep-Dive — 80 Câu (30 Writing • Ni & Na)',
      instructions: 'Hai bé ôn Phòng Học Hoa Đào Part 2 trước, rồi chinh phục trọn bộ 80 câu (15 Word Form & 30 bài tập Writing, có cả 10 câu tự gõ) nhé! 🌸✍️',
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
    if (p.passage) payload.passage = p.passage;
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

  for (const st of students) {
    const asgn = await prisma.daily_student_assignments.create({
      data: {
        student_id: st.id,
        learning_unit_id: unit.id,
        assigned_by: teacher.id,
        assigned_date: targetDate,
        custom_session_minutes: 90,
        teacher_daily_note: `Chào ${st.full_name}! Hôm nay mình học Unit 6 Part 2 (Deep-Dive): Chúc Tết, Tết khắp thế giới và 30 bài tập Writing siêu xịn nha! 🌸✍️`,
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
