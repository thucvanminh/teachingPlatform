const fs = require('fs');
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const CHAPTER_FILES = [
  '/tmp/opencode/stat_med_clean/ch1.json',
  '/tmp/opencode/stat_med_clean/ch2.json',
  '/tmp/opencode/stat_med_clean/ch3.json',
  '/tmp/opencode/stat_med_clean/ch4.json',
  '/tmp/opencode/stat_med_clean/ch5.json',
  '/tmp/opencode/stat_med_clean/ch6.json',
];

const DESCRIPTIONS = {
  1: 'Trắc nghiệm Chương 1: Đại cương Xác suất (Giải tích tổ hợp, quy tắc cộng/nhân xác suất, xác suất có điều kiện).',
  2: 'Trắc nghiệm Chương 2: Lý thuyết Lấy mẫu (Kỹ thuật chọn mẫu xác suất & không xác suất, trung bình & phương sai mẫu).',
  3: 'Trắc nghiệm Chương 3: Lý thuyết Ước lượng (Ước lượng điểm, khoảng tin cậy cho trung bình và tỷ lệ).',
  4: 'Trắc nghiệm Chương 4: Biến số và Thống kê Mô tả (Phân loại biến số, thang đo, tham số tập trung & phân tán).',
  5: 'Trắc nghiệm Chương 5: Thống kê Phân tích (Kiểm định giả thuyết, p-value, Chi-bình phương, tỷ số OR/RR/PR).',
  6: 'Trắc nghiệm Chương 6: Thực hành Thống kê SPSS (Quản lý biến, nhập liệu, Compute/Recode, thống kê mô tả & kiểm định).',
};

// Assign 6 consecutive dates so all 6 cards appear clearly in order on the dashboard
const BASE_DATES = [
  '2026-12-14',
  '2026-12-15',
  '2026-12-16',
  '2026-12-17',
  '2026-12-18',
  '2026-12-19',
];

async function main() {
  const teacher = await prisma.users.findFirst({ where: { role: 'TEACHER' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản TEACHER');

  // 1. Upsert subject STAT_MED
  const subject = await prisma.subjects.upsert({
    where: { code: 'STAT_MED' },
    update: { name: 'Xác suất Thống kê Y học', enable_latex: true },
    create: {
      code: 'STAT_MED',
      name: 'Xác suất Thống kê Y học',
      target_grade: 12,
      enable_latex: true,
    },
  });
  console.log(`Subject ready: ${subject.code} (${subject.id})`);

  // 2. Upsert student accounts: voyeu & nuhosinh
  const passwordHash = await bcrypt.hash('Password123!', 10);
  const studentsToCreate = [
    {
      username: 'voyeu',
      full_name: 'Vợ Yêu',
      notes: 'Tài khoản ôn tập Xác suất Thống kê Y học (UI đơn giản, ưu tiên mobile).',
    },
    {
      username: 'nuhosinh',
      full_name: 'Nữ Hộ Sinh',
      notes: 'Tài khoản ôn tập Xác suất Thống kê Y học (UI đơn giản, ưu tiên mobile).',
    },
  ];

  const students = [];
  for (const s of studentsToCreate) {
    const user = await prisma.users.upsert({
      where: { username: s.username },
      update: { full_name: s.full_name, is_active: true },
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
      update: { ui_theme: 'HIGH_SCHOOL_EXAM', default_session_minutes: 90 },
      create: {
        user_id: user.id,
        grade_level: 12,
        ui_theme: 'HIGH_SCHOOL_EXAM',
        default_session_minutes: 90,
        tutor_private_notes: s.notes,
      },
    });
    students.push(user);
    console.log(`Student ready: ${user.username} (${user.id})`);
  }

  // Clean previous STAT_MED assignments for voyeu & nuhosinh so re-runs are idempotent
  const studentIds = students.map((s) => s.id);
  const oldAssignments = await prisma.daily_student_assignments.findMany({
    where: {
      student_id: { in: studentIds },
      learning_units: { subject_id: subject.id },
    },
    include: { assessment_attempts: true },
  });
  for (const asgn of oldAssignments) {
    for (const att of asgn.assessment_attempts) {
      await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
      await prisma.assessment_attempts.delete({ where: { id: att.id } });
    }
    await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
  }
  if (oldAssignments.length > 0) {
    console.log(`Cleaned ${oldAssignments.length} previous STAT_MED assignments.`);
  }

  // 3. Seed 6 cards (learning_units + assessments + questions + daily_student_assignments + assessment_attempts)
  let totalQuestions = 0;
  for (let i = 0; i < CHAPTER_FILES.length; i++) {
    const raw = JSON.parse(fs.readFileSync(CHAPTER_FILES[i], 'utf-8'));
    const chNum = raw.chapter_num;
    const cleanTitle = raw.title.replace(/^Bài\s+\d+\s*:\s*/i, '');
    const unitTitle = `Chương ${chNum}: ${cleanTitle}`;
    const questions = raw.questions || [];
    totalQuestions += questions.length;
    const targetDate = new Date(`${BASE_DATES[i]}T00:00:00.000Z`);

    const unit = await prisma.learning_units.create({
      data: {
        subject_id: subject.id,
        created_by: teacher.id,
        title: unitTitle,
        description: DESCRIPTIONS[chNum] || unitTitle,
        lecture_content_markdown: `# ${unitTitle}\n\n${DESCRIPTIONS[chNum] || ''}\n\n- **Tổng số câu hỏi:** ${questions.length} câu trắc nghiệm.\n- **Hướng dẫn:** Chọn đáp án đúng nhất cho từng câu. Hệ thống tự động lưu tiến độ và chấm điểm ngay khi nộp bài.`,
        is_template: true,
      },
    });

    const assessment = await prisma.assessments.create({
      data: {
        learning_unit_id: unit.id,
        type: 'IN_SESSION_90M',
        title: `Trắc nghiệm ${unitTitle} (${questions.length} câu)`,
        instructions: `Hoàn thành ${questions.length} câu trắc nghiệm ${unitTitle}. Hệ thống tự lưu bài làm và chấm điểm ngay sau khi nộp.`,
        time_limit_minutes: 90,
        max_score: 10.0,
      },
    });

    const pointsPerQ = Number((10 / questions.length).toFixed(4));
    const questionRecords = questions.map((q, idx) => {
      const order = q.order_index || idx + 1;
      const p = q.question_payload || {};
      const g = q.grading_key_payload || {};
      const correctOpt = p.correct_option_id || g.correct_option_id || 'A';
      const explanation = g.explanation || g.explanation_markdown || '';

      return {
        assessment_id: assessment.id,
        order_index: order,
        type: 'MULTIPLE_CHOICE',
        points: pointsPerQ,
        question_payload: {
          content_markdown: p.prompt || p.content_markdown || '',
          sectionName: p.part || p.sectionName || `Phần ${Math.ceil(order / 10)}`,
          options: (p.options || []).map((o) => ({ id: o.id, text: o.text })),
          correct_option_id: correctOpt,
        },
        grading_key_payload: {
          correct_option_id: correctOpt,
          explanation,
          explanation_markdown: explanation,
        },
      };
    });

    await prisma.questions.createMany({ data: questionRecords });

    for (const student of students) {
      const assignment = await prisma.daily_student_assignments.create({
        data: {
          student_id: student.id,
          learning_unit_id: unit.id,
          assigned_by: teacher.id,
          assigned_date: targetDate,
          custom_session_minutes: 90,
          teacher_daily_note: `Ôn tập ${unitTitle} (${questions.length} câu trắc nghiệm).`,
          is_published: true,
        },
      });

      await prisma.assessment_attempts.create({
        data: {
          daily_assignment_id: assignment.id,
          assessment_id: assessment.id,
          student_id: student.id,
          status: 'NOT_STARTED',
        },
      });
    }

    console.log(`Seeded [${unitTitle}]: ${questions.length} questions -> assigned to voyeu & nuhosinh`);
  }

  console.log(`\nDONE! Seeded 6 cards, ${totalQuestions} total questions for voyeu & nuhosinh.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
