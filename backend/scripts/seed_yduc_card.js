const { PrismaClient } = require('@prisma/client');
const part1 = require('./data/yduc_part1');
const part2 = require('./data/yduc_part2');

const prisma = new PrismaClient();

async function main() {
  const teacher = await prisma.users.findFirst({ where: { role: 'TEACHER' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản TEACHER');

  const students = await prisma.users.findMany({
    where: { username: { in: ['voyeu', 'nuhosinh'] } },
  });
  if (students.length === 0) throw new Error('Không tìm thấy tài khoản voyeu / nuhosinh');

  const questions = [...part1, ...part2].sort((a, b) => a.num - b.num);
  if (questions.length !== 110) {
    throw new Error(`Số câu hỏi không khớp: ${questions.length} (cần đúng 110)`);
  }

  // 1. Upsert subject YDUC_TCYT
  const subject = await prisma.subjects.upsert({
    where: { code: 'YDUC_TCYT' },
    update: { name: 'Y đức – Tổ chức Y tế', enable_latex: false },
    create: {
      code: 'YDUC_TCYT',
      name: 'Y đức – Tổ chức Y tế',
      target_grade: 12,
      enable_latex: false,
    },
  });
  console.log(`Subject ready: ${subject.code} (${subject.id})`);

  // 2. Idempotent cleanup of previous YDUC_TCYT assignments & units for voyeu & nuhosinh
  const studentIds = students.map((s) => s.id);
  const oldAssignments = await prisma.daily_student_assignments.findMany({
    where: {
      student_id: { in: studentIds },
      learning_units: { subject_id: subject.id },
    },
    include: { assessment_attempts: true },
  });
  const oldUnitIds = [...new Set(oldAssignments.map((a) => a.learning_unit_id))];

  for (const asgn of oldAssignments) {
    for (const att of asgn.assessment_attempts) {
      await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
      await prisma.assessment_attempts.delete({ where: { id: att.id } });
    }
    await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
  }
  if (oldUnitIds.length > 0) {
    await prisma.learning_units.deleteMany({ where: { id: { in: oldUnitIds } } });
    console.log(`Cleaned ${oldAssignments.length} previous YDUC_TCYT assignments & ${oldUnitIds.length} units.`);
  }

  // Count breakdown by topic
  const partCounts = {};
  for (const q of questions) {
    partCounts[q.part] = (partCounts[q.part] || 0) + 1;
  }
  const summaryLines = Object.entries(partCounts)
    .map(([k, v]) => `- **${k}:** ${v} câu`)
    .join('\n');

  const unitTitle = 'Ôn tập Y đức – Tổ chức Y tế (110 câu)';
  const description =
    'Tổng hợp đầy đủ 110 câu hỏi trắc nghiệm ôn tập môn Y đức – Tổ chức Y tế (Tâm lý học y học & Giao tiếp, Y đức Điều dưỡng – Hộ sinh, Tổ chức quản lý y tế, Y học xã hội & YTCC). Hỗ trợ chế độ Flashcard lật 3D ngay trong bài tập.';

  const unit = await prisma.learning_units.create({
    data: {
      subject_id: subject.id,
      created_by: teacher.id,
      title: unitTitle,
      description,
      lecture_content_markdown: `# ${unitTitle}\n\n${description}\n\n## Phân bổ theo nhóm chủ đề\n${summaryLines}\n\n## Mẹo ôn thi nhanh\n- Nhấn nút **Flashcard** trong phòng bài tập để chuyển cả 110 câu sang dạng thẻ lật 3D học thuộc nhanh.\n- Đáp án và giải thích mẹo học hiểu có sẵn ở mặt sau mỗi thẻ và sau khi làm bài.\n- **Chú ý các mốc năm hay ra thi:** Berlin (Grothan) **1920**, Moscow **1922**, Oxford **1942**, 40% trạm y tế có bác sĩ **2000**.`,
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: unit.id,
      type: 'IN_SESSION_90M',
      title: `Trắc nghiệm ${unitTitle}`,
      instructions:
        'Hoàn thành 110 câu trắc nghiệm ôn tập môn Y đức – Tổ chức Y tế. Có thể bật chế độ Flashcard ở thanh trên cùng để ôn nhanh dạng lật thẻ.',
      time_limit_minutes: 90,
      max_score: 10.0,
    },
  });

  const pointsPerQ = Number((10 / questions.length).toFixed(4));
  const records = questions.map((q, idx) => ({
    assessment_id: assessment.id,
    order_index: idx + 1,
    type: 'MULTIPLE_CHOICE',
    points: pointsPerQ,
    question_payload: {
      content_markdown: q.prompt,
      sectionName: q.part,
      options: q.options,
      correct_option_id: q.correct,
    },
    grading_key_payload: {
      correct_option_id: q.correct,
      explanation: q.exp,
      explanation_markdown: q.exp,
    },
  }));

  await prisma.questions.createMany({ data: records });

  const targetDate = new Date('2026-12-26T00:00:00.000Z');
  for (const student of students) {
    const assignment = await prisma.daily_student_assignments.create({
      data: {
        student_id: student.id,
        learning_unit_id: unit.id,
        assigned_by: teacher.id,
        assigned_date: targetDate,
        custom_session_minutes: 90,
        teacher_daily_note: '110 câu ôn tập Y đức – TCYT (có thể chuyển sang Flashcard lật 3D ngay trong bài tập).',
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

  console.log(`\nDONE! Seeded [${unitTitle}] (${records.length} MCQs) -> assigned to ${students.map((s) => s.username).join(', ')}`);
  console.log('Breakdown:', partCounts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
