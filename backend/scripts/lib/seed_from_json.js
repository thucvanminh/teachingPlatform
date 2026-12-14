const fs = require('fs');
const path = require('path');
const { validateQuestions } = require('./quality_gate');

async function main() {
  const args = process.argv.slice(2);
  let metaFile = null, profile = 'eng', dryRun = false;
  const batchFiles = [];

  for (const arg of args) {
    if (arg.startsWith('--meta=')) metaFile = arg.split('=')[1];
    else if (arg.startsWith('--profile=')) profile = arg.split('=')[1].toLowerCase();
    else if (arg === '--dry-run') dryRun = true;
    else if (!arg.startsWith('--')) batchFiles.push(arg);
  }

  if (!metaFile) {
    console.error('Usage: node seed_from_json.js --meta=<meta.json> [--profile=eng|chem9|math7|phys6|math1] [--dry-run] <batch1.json> [...]');
    process.exit(1);
  }

  const metaPath = path.resolve(process.cwd(), metaFile);
  if (!fs.existsSync(metaPath)) {
    console.error(`Meta file not found: ${metaPath}`);
    process.exit(1);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const {
    studentUsername, subjectCode, assignedDate, mode = 'BOTH', unitTitle,
    unitDescription = '', lectureMarkdownFile, lectureMarkdown: inlineLectureMd,
    teacherDailyNote, assessmentTitle, assessmentInstructions,
    timeLimitMinutes = 90, maxScore = 10.0, expectedWordFormation = 10
  } = meta;

  if (!studentUsername || !subjectCode || !assignedDate || !unitTitle) {
    console.error('Meta file missing required fields (studentUsername, subjectCode, assignedDate, unitTitle).');
    process.exit(1);
  }

  let questions = [];
  if (mode !== 'LECTURE_ONLY') {
    for (const bf of batchFiles) {
      const bPath = path.resolve(process.cwd(), bf);
      if (!fs.existsSync(bPath)) {
        console.error(`Batch file not found: ${bPath}`);
        process.exit(1);
      }
      const data = JSON.parse(fs.readFileSync(bPath, 'utf8'));
      if (Array.isArray(data)) questions.push(...data);
      else if (data.questions && Array.isArray(data.questions)) questions.push(...data.questions);
    }

    if (questions.length === 0) {
      console.error(`Mode is "${mode}", but no questions were loaded from batch files.`);
      process.exit(1);
    }

    console.log(`[SeedFromJson] Validating ${questions.length} questions (profile: ${profile})...`);
    const valResult = validateQuestions(questions, { profile, expectedWf: expectedWordFormation });
    if (!valResult.valid) {
      console.error('❌ Quality Gate failed! Aborting database seed:');
      valResult.errors.forEach(e => console.error(`  ✖ ${e}`));
      process.exit(1);
    }
    console.log('✅ Quality Gate validation passed.');
  }

  let lectureMd = inlineLectureMd || '';
  if (lectureMarkdownFile) {
    const lPath = path.resolve(process.cwd(), lectureMarkdownFile);
    if (fs.existsSync(lPath)) lectureMd = fs.readFileSync(lPath, 'utf8');
  }
  if (!lectureMd) lectureMd = `# ${unitTitle}\n\n${unitDescription || 'Lecture & practice session.'}`;

  if (dryRun) {
    console.log(`🔍 [DRY-RUN] Validation passed. Target: ${studentUsername} | ${subjectCode} | ${assignedDate} | ${mode} | ${questions.length} Qs.`);
    process.exit(0);
  }

  const { PrismaClient } = require(path.resolve(__dirname, '../../node_modules/@prisma/client'));
  const prisma = new PrismaClient();

  try {
    const student = await prisma.users.findUnique({ where: { username: studentUsername } });
    if (!student) throw new Error(`Student "${studentUsername}" not found in DB.`);
    const subject = await prisma.subjects.findUnique({ where: { code: subjectCode } });
    if (!subject) throw new Error(`Subject "${subjectCode}" not found in DB.`);
    const teacher = (await prisma.users.findFirst({ where: { role: 'TEACHER' } })) || student;
    const targetDate = new Date(`${assignedDate.split('T')[0]}T00:00:00.000Z`);

    console.log(`🚀 Seeding for ${student.full_name || student.username} (${subject.code}) on ${assignedDate}...`);

    const existing = await prisma.daily_student_assignments.findMany({
      where: { student_id: student.id, assigned_date: targetDate, learning_units: { subject_id: subject.id } },
      include: { assessment_attempts: true }
    });

    for (const asgn of existing) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
    if (existing.length > 0) console.log(`✓ Cleaned ${existing.length} existing assignment(s).`);

    const unit = await prisma.learning_units.create({
      data: {
        subject_id: subject.id, created_by: teacher.id, title: unitTitle,
        description: unitDescription, lecture_content_markdown: lectureMd, is_template: true
      }
    });

    const assignment = await prisma.daily_student_assignments.create({
      data: {
        student_id: student.id, learning_unit_id: unit.id, assigned_by: teacher.id,
        assigned_date: targetDate, custom_session_minutes: timeLimitMinutes,
        teacher_daily_note: teacherDailyNote || 'Con hoàn thành bài học và bài tập đầy đủ nhé!', is_published: true
      }
    });

    let attempt = null;
    if (mode !== 'LECTURE_ONLY' && questions.length > 0) {
      const assessment = await prisma.assessments.create({
        data: {
          learning_unit_id: unit.id, type: 'IN_SESSION_90M', title: assessmentTitle || `Practice: ${unitTitle}`,
          instructions: assessmentInstructions || `Session duration: ${timeLimitMinutes} minutes. Complete all questions.`,
          time_limit_minutes: timeLimitMinutes, max_score: maxScore
        }
      });

      const questionRecords = questions.map((q, idx) => {
        const order = q.order_index || q.orderIndex || idx + 1;
        const qType = q.type || 'MULTIPLE_CHOICE';
        const p = q.question_payload || {}, g = q.grading_key_payload || {};
        const content = p.content_markdown || q.content_markdown || q.content || q.prompt || '';
        const correctOpt = p.correct_option_id || g.correct_option_id || q.correct_option_id || q.correctAnswer || 'A';
        const explanation = g.explanation_markdown || q.explanation_markdown || q.explanation || '';
        const points = q.points !== undefined
          ? Number(q.points) : (profile === 'math1' ? 1.0 : Number((10 / questions.length).toFixed(4)));

        const payload = {
          content_markdown: content,
          sectionName: p.sectionName || p.section_name || q.sectionName || q.section_name || `Section ${Math.ceil(order / 10)}`
        };
        if (q.passage || p.passage) payload.passage = q.passage || p.passage;
        if (qType === 'MULTIPLE_CHOICE') {
          payload.options = (p.options || q.options || []).map(o => ({ id: o.id, text: o.text }));
          payload.correct_option_id = correctOpt;
        }
        const acceptable = g.acceptable_answers || g.accepted_answers || p.acceptable_answers || p.accepted_answers || q.acceptable_answers || q.accepted_answers;
        if (qType === 'FILL_IN_BLANK' && acceptable) {
          payload.accepted_answers = acceptable;
        }

        const gradingKey = { explanation_markdown: explanation, explanation: explanation };
        if (qType === 'MULTIPLE_CHOICE') gradingKey.correct_option_id = correctOpt;
        if (qType === 'FILL_IN_BLANK' && acceptable) {
          gradingKey.acceptable_answers = acceptable;
          gradingKey.accepted_answers = acceptable;
        }
        if (qType === 'ESSAY_UPLOAD' && (g.grading_rubric || q.grading_rubric)) {
          gradingKey.grading_rubric = g.grading_rubric || q.grading_rubric;
        }

        return {
          assessment_id: assessment.id, order_index: order, type: qType, points: points,
          question_payload: payload,
          grading_key_payload: gradingKey
        };
      });

      await prisma.questions.createMany({ data: questionRecords });
      attempt = await prisma.assessment_attempts.create({
        data: { daily_assignment_id: assignment.id, assessment_id: assessment.id, student_id: student.id, status: 'NOT_STARTED' }
      });
    }

    console.log(`🎉 Seeding complete! Assignment: ${assignment.id}${attempt ? ` | Attempt: ${attempt.id}` : ''}`);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  main().catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  });
}

module.exports = { main };
