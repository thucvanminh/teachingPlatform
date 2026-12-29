const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('👑 Seeding Spot the Spell: All 4 Fraction Operations! (29/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-29T00:00:00.000Z');

  const lectureMarkdown = `# 👑 SPOT THE SPELL: ALL 4 FRACTION OPERATIONS! (20 QUESTS)
**Mixed Review (+, −, ×, ÷) for Princess an_lake • 29/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-spot-spell-2912/index.html\`

🎬 **Lesson Video (Watch First!):** [Spot the Spell: All 4 Fraction Operations](https://youtu.be/nB6Qpo_lIio)

---

### 📖 1. Look at the Sign First!
You already know **ALL FOUR** fraction spells! Pick the right spell for the sign:
1. **ADD ($+$) & SUBTRACT ($-$):** Match bottoms first (Friendly or Swap-Multiply), then add/subtract tops only!
2. **MULTIPLY ($\\times$):** Go **straight across** ($\\text{TOP}\\times\\text{TOP}$ over $\\text{BOT}\\times\\text{BOT}$)!
3. **DIVIDE ($\\div$):** Sing **KEEP • CHANGE • FLIP**, then multiply straight across!

![Spot the Spell: All 4 Fraction Operations!](/images/lop1/spot_spell_2912/lecture_spot_spell_2912.svg)
`;

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/spot_spell_2912/q01.svg)\n\n💚 **Quest #1 (+):** Same bottom! **$\\frac{2}{7} + \\frac{3}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{14}$' }, { id: 'B', text: '$\\frac{5}{7}$' }, { id: 'C', text: '$\\frac{6}{7}$' }, { id: 'D', text: '$\\frac{1}{7}$' }], correct_option_id: 'B', explanation: 'Same bottom $7$: $2 + 3 = 5 \\rightarrow \\frac{5}{7}$! 💚' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/spot_spell_2912/q02.svg)\n\n💚 **Quest #2 (+):** Friendly bottom! **$\\frac{1}{4} + \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{4}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{2}{4}$' }, { id: 'D', text: '$\\frac{1}{8}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$! 💚' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/spot_spell_2912/q03.svg)\n\n💚 **Quest #3 (+):** Swap-Multiply! **$\\frac{1}{3} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{1}{15}$' }, { id: 'C', text: '$\\frac{8}{15}$' }, { id: 'D', text: '$\\frac{7}{15}$' }], correct_option_id: 'C', explanation: '$\\frac{5}{15} + \\frac{3}{15} = \\frac{8}{15}$! 💚' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/spot_spell_2912/q04.svg)\n\n💚 **Quest #4 (+):** Swap-Multiply! **$\\frac{1}{2} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{7}$' }, { id: 'B', text: '$\\frac{2}{10}$' }, { id: 'C', text: '$\\frac{8}{10}$' }, { id: 'D', text: '$\\frac{9}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{5}{10} + \\frac{4}{10} = \\frac{9}{10}$! 💚' },

    { order_index: 5, prompt: '![Quest #5](/images/lop1/spot_spell_2912/q05.svg)\n\n💗 **Quest #5 (−):** Same bottom! **$\\frac{7}{9} - \\frac{2}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{9}$' }, { id: 'B', text: '$\\frac{9}{9}$' }, { id: 'C', text: '$\\frac{5}{18}$' }, { id: 'D', text: '$\\frac{4}{9}$' }], correct_option_id: 'A', explanation: 'Same bottom $9$: $7 - 2 = 5 \\rightarrow \\frac{5}{9}$! 💗' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/spot_spell_2912/q06.svg)\n\n💗 **Quest #6 (−):** Friendly bottom! **$\\frac{5}{6} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{4}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6}$! 💗' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/spot_spell_2912/q07.svg)\n\n💗 **Quest #7 (−):** Swap-Multiply! **$\\frac{2}{3} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{1}$' }, { id: 'B', text: '$\\frac{2}{12}$' }, { id: 'C', text: '$\\frac{5}{12}$' }, { id: 'D', text: '$\\frac{4}{12}$' }], correct_option_id: 'C', explanation: '$\\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}$! 💗' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/spot_spell_2912/q08.svg)\n\n💗 **Quest #8 (−):** Swap-Multiply! **$\\frac{3}{4} - \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{1}$' }, { id: 'B', text: '$\\frac{6}{20}$' }, { id: 'C', text: '$\\frac{8}{20}$' }, { id: 'D', text: '$\\frac{7}{20}$' }], correct_option_id: 'D', explanation: '$\\frac{15}{20} - \\frac{8}{20} = \\frac{7}{20}$! 💗' },

    { order_index: 9, prompt: '![Quest #9](/images/lop1/spot_spell_2912/q09.svg)\n\n💙 **Quest #9 (×):** Straight across! **$\\frac{2}{3} \\times \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{2}{15}$' }, { id: 'C', text: '$\\frac{10}{3}$' }, { id: 'D', text: '$\\frac{2}{8}$' }], correct_option_id: 'B', explanation: 'TOP: $2 \\times 1 = 2$, BOT: $3 \\times 5 = 15 \\rightarrow \\frac{2}{15}$! 💙' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/spot_spell_2912/q10.svg)\n\n💙 **Quest #10 (×):** Straight across! **$\\frac{3}{4} \\times \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{20}$' }, { id: 'B', text: '$\\frac{5}{9}$' }, { id: 'C', text: '$\\frac{15}{8}$' }, { id: 'D', text: '$\\frac{6}{9}$' }], correct_option_id: 'A', explanation: 'TOP: $3 \\times 2 = 6$, BOT: $4 \\times 5 = 20 \\rightarrow \\frac{6}{20}$! 💙' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/spot_spell_2912/q11.svg)\n\n💙 **Quest #11 (×):** Whole number trick! **$3 \\times \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{21}$' }, { id: 'B', text: '$\\frac{5}{7}$' }, { id: 'C', text: '$\\frac{6}{7}$' }, { id: 'D', text: '$\\frac{3}{14}$' }], correct_option_id: 'C', explanation: '$\\frac{3}{1} \\times \\frac{2}{7} = \\frac{6}{7}$! 💙' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/spot_spell_2912/q12.svg)\n\n💙 **Quest #12 (×):** Straight across! **$\\frac{4}{5} \\times \\frac{3}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{12}$' }, { id: 'B', text: '$\\frac{28}{15}$' }, { id: 'C', text: '$\\frac{12}{12}$' }, { id: 'D', text: '$\\frac{12}{35}$' }], correct_option_id: 'D', explanation: 'TOP: $4 \\times 3 = 12$, BOT: $5 \\times 7 = 35 \\rightarrow \\frac{12}{35}$! 💙' },

    { order_index: 13, prompt: '![Quest #13](/images/lop1/spot_spell_2912/q13.svg)\n\n💜 **Quest #13 (÷):** Keep • Change • Flip! **$\\frac{2}{3} \\div \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{8}{3}$' }, { id: 'B', text: '$\\frac{2}{12}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{6}{4}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} \\times \\frac{4}{1} = \\frac{8}{3}$! 💜' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/spot_spell_2912/q14.svg)\n\n💜 **Quest #14 (÷):** Keep • Change • Flip! **$\\frac{3}{5} \\div \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{15}$' }, { id: 'B', text: '$\\frac{9}{10}$' }, { id: 'C', text: '$\\frac{10}{9}$' }, { id: 'D', text: '$\\frac{6}{10}$' }], correct_option_id: 'B', explanation: '$\\frac{3}{5} \\times \\frac{3}{2} = \\frac{9}{10}$! 💜' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/spot_spell_2912/q15.svg)\n\n💜 **Quest #15 (÷):** 2-Digit KCF! **$\\frac{10}{11} \\div \\frac{10}{13} = ?$**', options: [{ id: 'A', text: '$\\frac{100}{143}$' }, { id: 'B', text: '$\\frac{110}{130}$' }, { id: 'C', text: '$\\frac{130}{110}$' }, { id: 'D', text: '$\\frac{130}{100}$' }], correct_option_id: 'C', explanation: '$\\frac{10}{11} \\times \\frac{13}{10} = \\frac{130}{110}$! 💜' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/spot_spell_2912/q16.svg)\n\n💜 **Quest #16 (÷):** 2-Digit KCF! **$\\frac{12}{15} \\div \\frac{10}{11} = ?$**', options: [{ id: 'A', text: '$\\frac{120}{165}$' }, { id: 'B', text: '$\\frac{150}{132}$' }, { id: 'C', text: '$\\frac{122}{150}$' }, { id: 'D', text: '$\\frac{132}{150}$' }], correct_option_id: 'D', explanation: '$\\frac{12}{15} \\times \\frac{11}{10} = \\frac{132}{150}$! 💜' },

    { order_index: 17, prompt: '![Quest #17](/images/lop1/spot_spell_2912/q17.svg)\n\n⚡ **Quest #17 (SPEED SWITCH!):** Spot the sign! **$\\frac{1}{6} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{24}$' }, { id: 'B', text: '$\\frac{10}{24}$' }, { id: 'C', text: '$\\frac{2}{10}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'B', explanation: 'PLUS! $\\frac{4}{24} + \\frac{6}{24} = \\frac{10}{24}$! ⚡' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/spot_spell_2912/q18.svg)\n\n⚡ **Quest #18 (SPEED SWITCH!):** Spot the sign! **$\\frac{3}{5} \\times \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{15}$' }, { id: 'B', text: '$\\frac{9}{10}$' }, { id: 'C', text: '$\\frac{5}{8}$' }, { id: 'D', text: '$\\frac{19}{15}$' }], correct_option_id: 'A', explanation: 'TIMES! Straight across: $\\frac{3 \\times 2}{5 \\times 3} = \\frac{6}{15}$! ⚡' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/spot_spell_2912/q19.svg)\n\n⚡ **Quest #19 (SPEED SWITCH!):** Spot the sign! **$\\frac{4}{7} \\div \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{14}$' }, { id: 'B', text: '$\\frac{7}{8}$' }, { id: 'C', text: '$\\frac{8}{7}$' }, { id: 'D', text: '$\\frac{15}{14}$' }], correct_option_id: 'C', explanation: 'DIVIDE! KCF: $\\frac{4}{7} \\times \\frac{2}{1} = \\frac{8}{7}$! ⚡' },

    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/spot_spell_2912/q20.svg)\n\n👑 **FINAL BOSS #20:** Two-Step Royal Mix! Open $( )$ first! **$\\left(\\frac{1}{2} + \\frac{1}{3}\\right) \\times \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{11}$' }, { id: 'B', text: '$\\frac{25}{12}$' }, { id: 'C', text: '$\\frac{10}{11}$' }, { id: 'D', text: '$\\frac{10}{30}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$, then $\\frac{5}{6} \\times \\frac{2}{5} = \\frac{10}{30}$! FRACTION GRANDMASTER CROWN UNLOCKED! 👑✨' },
  ];

  // Safe check: NEVER wipe student progress if an assignment already exists for targetDate!
  const existingAsgn = await prisma.daily_student_assignments.findFirst({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { learning_units: { include: { assessments: { include: { questions: true } } } } },
  });

  if (existingAsgn) {
    console.log('🛡️ Existing 2026-12-29 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Spot the Spell: All 4 Fraction Operations! (20 Quests • 29/12)',
        description: 'Mixed review of Adding (+), Subtracting (−), Multiplying (×), and Dividing (÷) Fractions for Princess an_lake.',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Spot the Spell Arena: 20 Mixed Fraction Quests 👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'Look at the sign first! +/− = match bottoms, × = straight across, ÷ = Keep • Change • Flip!',
        },
      });
      const existingByOrder = new Map(assessment.questions.map((q) => [q.order_index, q]));
      for (const q of questionsData) {
        const prev = existingByOrder.get(q.order_index);
        if (prev) {
          await prisma.questions.update({
            where: { id: prev.id },
            data: {
              question_payload: { content_markdown: q.prompt, options: q.options, correct_option_id: q.correct_option_id },
              grading_key_payload: { correct_option_id: q.correct_option_id, explanation_markdown: q.explanation },
            },
          });
        } else {
          await prisma.questions.create({
            data: {
              assessment_id: assessment.id,
              order_index: q.order_index,
              type: 'MULTIPLE_CHOICE',
              points: 1.0,
              question_payload: { content_markdown: q.prompt, options: q.options, correct_option_id: q.correct_option_id },
              grading_key_payload: { correct_option_id: q.correct_option_id, explanation_markdown: q.explanation },
            },
          });
        }
      }
    }
    console.log('✓ In-place update complete! Zero progress lost.');
    return;
  }

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Spot the Spell: All 4 Fraction Operations! (20 Quests • 29/12)',
      description: 'Mixed review of Adding (+), Subtracting (−), Multiplying (×), and Dividing (÷) Fractions for Princess an_lake.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Spot the Spell Arena: 20 Mixed Fraction Quests 👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'Look at the sign first! +/− = match bottoms, × = straight across, ÷ = Keep • Change • Flip!',
    },
  });

  for (const q of questionsData) {
    await prisma.questions.create({
      data: {
        assessment_id: assessment.id,
        order_index: q.order_index,
        type: 'MULTIPLE_CHOICE',
        points: 1.0,
        question_payload: { content_markdown: q.prompt, options: q.options, correct_option_id: q.correct_option_id },
        grading_key_payload: { correct_option_id: q.correct_option_id, explanation_markdown: q.explanation },
      },
    });
  }

  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: studentAn.id,
      learning_unit_id: learningUnit.id,
      assigned_by: teacher.id,
      assigned_date: targetDate,
      custom_session_minutes: 45,
      teacher_daily_note:
        'Welcome back, Princess An Lake! Today we master ALL FOUR fraction spells (+, −, ×, ÷) in Spot the Spell Arena! 👑✨',
      is_published: true,
    },
  });

  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: studentAn.id,
      status: 'NOT_STARTED',
    },
  });

  console.log('✓ Successfully seeded Spot the Spell (29/12/2026, 20 Quests) for an_lake!');
  console.log(`  - Assignment ID: ${assignment.id}`);
  console.log(`  - Assessment ID: ${assessment.id}`);
  console.log(`  - Attempt ID: ${attempt.id}`);
}

main()
  .catch((e) => { console.error('❌ Error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
