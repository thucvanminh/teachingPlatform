const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🎀 Seeding Fraction Magic: Multiply Straight Across! (27/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-27T00:00:00.000Z');

  const lectureMarkdown = `# 🎀 FRACTION MAGIC: MULTIPLY STRAIGHT ACROSS! (20 QUESTS)
**Detailed Step-by-Step Visual Lesson for Princess an_lake • 27/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-mul-frac-2712/index.html\`

---

### 📖 1. The Easiest Fraction Spell Ever!
Great news, Princess An! **Multiplying ($\\times$)** fractions is **even easier** than adding or subtracting! You do **NOT** need to swap bottoms. Just draw two straight arrows and multiply straight across!

![Fraction Magic: Multiply Straight Across!](/images/lop1/mul_frac_2712/lecture_mul_frac_2712.svg)

---

### 🗝️ 2. Three Easy Steps

1. **Multiply Straight Across ($\\text{TOP} \\times \\text{TOP}$ over $\\text{BOT} \\times \\text{BOT}$):**
   * Example: $\\frac{2}{3} \\times \\frac{1}{5} = \\frac{2 \\times 1}{3 \\times 5} = \\frac{2}{15}$.

2. **See It With a Magic Grid:**
   * $\\frac{1}{2} \\times \\frac{1}{3}$ has $2 \\times 3 = 6$ total boxes and $1 \\times 1 = 1$ purple overlap box $\\rightarrow \\frac{1}{6}$.

3. **Whole Number Secret Trick:**
   * Give any whole number a secret bottom of **$1$**!
   * Example: $2 \\times \\frac{1}{5} = \\frac{2}{1} \\times \\frac{1}{5} = \\frac{2}{5}$.
`;

  const questionsData = [
    // Tier 1: Unit Fractions × Unit Fractions (Q1-Q5)
    { order_index: 1, prompt: '![Quest #1](/images/lop1/mul_frac_2712/q01.svg)\n\n🟣 **Quest #1:** Unit Fractions (×)! **$\\frac{1}{2} \\times \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{5}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{2}{5}$' }, { id: 'D', text: '$\\frac{2}{6}$' }], correct_option_id: 'B', explanation: 'TOP: $1 \\times 1 = 1$, BOT: $2 \\times 3 = 6 \\rightarrow \\frac{1}{6}$! 🟣' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/mul_frac_2712/q02.svg)\n\n🟣 **Quest #2:** Unit Fractions (×)! **$\\frac{1}{2} \\times \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{8}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{2}{6}$' }, { id: 'D', text: '$\\frac{2}{8}$' }], correct_option_id: 'A', explanation: 'TOP: $1 \\times 1 = 1$, BOT: $2 \\times 4 = 8 \\rightarrow \\frac{1}{8}$! 🟣' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/mul_frac_2712/q03.svg)\n\n🟣 **Quest #3:** Unit Fractions (×)! **$\\frac{1}{3} \\times \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{7}$' }, { id: 'B', text: '$\\frac{1}{7}$' }, { id: 'C', text: '$\\frac{1}{12}$' }, { id: 'D', text: '$\\frac{2}{12}$' }], correct_option_id: 'C', explanation: 'TOP: $1 \\times 1 = 1$, BOT: $3 \\times 4 = 12 \\rightarrow \\frac{1}{12}$! 🟣' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/mul_frac_2712/q04.svg)\n\n🟣 **Quest #4:** Unit Fractions (×)! **$\\frac{1}{3} \\times \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{8}$' }, { id: 'B', text: '$\\frac{2}{8}$' }, { id: 'C', text: '$\\frac{2}{15}$' }, { id: 'D', text: '$\\frac{1}{15}$' }], correct_option_id: 'D', explanation: 'TOP: $1 \\times 1 = 1$, BOT: $3 \\times 5 = 15 \\rightarrow \\frac{1}{15}$! 🟣' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/mul_frac_2712/q05.svg)\n\n🟣 **Quest #5:** Unit Fractions (×)! **$\\frac{1}{4} \\times \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{9}$' }, { id: 'B', text: '$\\frac{1}{20}$' }, { id: 'C', text: '$\\frac{2}{20}$' }, { id: 'D', text: '$\\frac{1}{18}$' }], correct_option_id: 'B', explanation: 'TOP: $1 \\times 1 = 1$, BOT: $4 \\times 5 = 20 \\rightarrow \\frac{1}{20}$! 🟣' },

    // Tier 2: Friendly Proper Fractions (Q6-Q11)
    { order_index: 6, prompt: '![Quest #6](/images/lop1/mul_frac_2712/q06.svg)\n\n💚 **Quest #6:** Straight Across (×)! **$\\frac{2}{3} \\times \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{2}{8}$' }, { id: 'C', text: '$\\frac{2}{15}$' }, { id: 'D', text: '$\\frac{3}{15}$' }], correct_option_id: 'C', explanation: 'TOP: $2 \\times 1 = 2$, BOT: $3 \\times 5 = 15 \\rightarrow \\frac{2}{15}$! 💚' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/mul_frac_2712/q07.svg)\n\n💚 **Quest #7:** Straight Across (×)! **$\\frac{3}{4} \\times \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{4}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{4}{8}$' }], correct_option_id: 'A', explanation: 'TOP: $3 \\times 1 = 3$, BOT: $4 \\times 2 = 8 \\rightarrow \\frac{3}{8}$! 💚' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/mul_frac_2712/q08.svg)\n\n💚 **Quest #8:** Straight Across (×)! **$\\frac{2}{5} \\times \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{8}$' }, { id: 'B', text: '$\\frac{2}{15}$' }, { id: 'C', text: '$\\frac{5}{15}$' }, { id: 'D', text: '$\\frac{4}{15}$' }], correct_option_id: 'D', explanation: 'TOP: $2 \\times 2 = 4$, BOT: $5 \\times 3 = 15 \\rightarrow \\frac{4}{15}$! 💚' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/mul_frac_2712/q09.svg)\n\n💚 **Quest #9:** Straight Across (×)! **$\\frac{3}{5} \\times \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{9}$' }, { id: 'B', text: '$\\frac{3}{20}$' }, { id: 'C', text: '$\\frac{3}{9}$' }, { id: 'D', text: '$\\frac{4}{20}$' }], correct_option_id: 'B', explanation: 'TOP: $3 \\times 1 = 3$, BOT: $5 \\times 4 = 20 \\rightarrow \\frac{3}{20}$! 💚' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/mul_frac_2712/q10.svg)\n\n💚 **Quest #10:** Straight Across (×)! **$\\frac{2}{3} \\times \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{10}$' }, { id: 'B', text: '$\\frac{2}{21}$' }, { id: 'C', text: '$\\frac{4}{21}$' }, { id: 'D', text: '$\\frac{5}{21}$' }], correct_option_id: 'C', explanation: 'TOP: $2 \\times 2 = 4$, BOT: $3 \\times 7 = 21 \\rightarrow \\frac{4}{21}$! 💚' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/mul_frac_2712/q11.svg)\n\n💚 **Quest #11:** Straight Across (×)! **$\\frac{3}{4} \\times \\frac{3}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{9}{20}$' }, { id: 'B', text: '$\\frac{6}{9}$' }, { id: 'C', text: '$\\frac{6}{20}$' }, { id: 'D', text: '$\\frac{9}{9}$' }], correct_option_id: 'A', explanation: 'TOP: $3 \\times 3 = 9$, BOT: $4 \\times 5 = 20 \\rightarrow \\frac{9}{20}$! 💚' },

    // Tier 3: Bigger Tops & Whole Number Magic (Q12-Q19)
    { order_index: 12, prompt: '![Quest #12](/images/lop1/mul_frac_2712/q12.svg)\n\n💗 **Quest #12:** Royal Multiply (×)! **$\\frac{2}{5} \\times \\frac{3}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{6}{12}$' }, { id: 'C', text: '$\\frac{5}{35}$' }, { id: 'D', text: '$\\frac{6}{35}$' }], correct_option_id: 'D', explanation: 'TOP: $2 \\times 3 = 6$, BOT: $5 \\times 7 = 35 \\rightarrow \\frac{6}{35}$! 💗' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/mul_frac_2712/q13.svg)\n\n💗 **Quest #13:** Royal Multiply (×)! **$\\frac{3}{4} \\times \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{10}$' }, { id: 'B', text: '$\\frac{3}{24}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{4}{24}$' }], correct_option_id: 'B', explanation: 'TOP: $3 \\times 1 = 3$, BOT: $4 \\times 6 = 24 \\rightarrow \\frac{3}{24}$! 💗' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/mul_frac_2712/q14.svg)\n\n💗 **Quest #14:** Royal Multiply (×)! **$\\frac{4}{5} \\times \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{8}$' }, { id: 'B', text: '$\\frac{6}{15}$' }, { id: 'C', text: '$\\frac{8}{15}$' }, { id: 'D', text: '$\\frac{8}{8}$' }], correct_option_id: 'C', explanation: 'TOP: $4 \\times 2 = 8$, BOT: $5 \\times 3 = 15 \\rightarrow \\frac{8}{15}$! 💗' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/mul_frac_2712/q15.svg)\n\n💗 **Quest #15:** Royal Multiply (×)! **$\\frac{5}{6} \\times \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{24}$' }, { id: 'B', text: '$\\frac{6}{10}$' }, { id: 'C', text: '$\\frac{5}{10}$' }, { id: 'D', text: '$\\frac{6}{24}$' }], correct_option_id: 'A', explanation: 'TOP: $5 \\times 1 = 5$, BOT: $6 \\times 4 = 24 \\rightarrow \\frac{5}{24}$! 💗' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/mul_frac_2712/q16.svg)\n\n💗 **Quest #16:** Royal Multiply (×)! **$\\frac{2}{3} \\times \\frac{4}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{8}$' }, { id: 'B', text: '$\\frac{8}{15}$' }, { id: 'C', text: '$\\frac{6}{15}$' }, { id: 'D', text: '$\\frac{8}{12}$' }], correct_option_id: 'B', explanation: 'TOP: $2 \\times 4 = 8$, BOT: $3 \\times 5 = 15 \\rightarrow \\frac{8}{15}$! 💗' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/mul_frac_2712/q17.svg)\n\n💗 **Quest #17:** Royal Multiply (×)! **$\\frac{3}{7} \\times \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{5}{35}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{6}{35}$' }], correct_option_id: 'D', explanation: 'TOP: $3 \\times 2 = 6$, BOT: $7 \\times 5 = 35 \\rightarrow \\frac{6}{35}$! 💗' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/mul_frac_2712/q18.svg)\n\n🔵 **Quest #18:** Whole Number Magic (×)! **$2 \\times \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{1}{10}$' }, { id: 'C', text: '$\\frac{2}{5}$' }, { id: 'D', text: '$\\frac{3}{5}$' }], correct_option_id: 'C', explanation: 'Write $2$ as $\\frac{2}{1}$! TOP: $2 \\times 1 = 2$, BOT: $1 \\times 5 = 5 \\rightarrow \\frac{2}{5}$! 🔵' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/mul_frac_2712/q19.svg)\n\n🔵 **Quest #19:** Whole Number Magic (×)! **$3 \\times \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{7}$' }, { id: 'B', text: '$\\frac{6}{21}$' }, { id: 'C', text: '$\\frac{5}{7}$' }, { id: 'D', text: '$\\frac{5}{21}$' }], correct_option_id: 'A', explanation: 'Write $3$ as $\\frac{3}{1}$! TOP: $3 \\times 2 = 6$, BOT: $1 \\times 7 = 7 \\rightarrow \\frac{6}{7}$! 🔵' },

    // Final Boss #20
    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/mul_frac_2712/q20.svg)\n\n👑 **FINAL BOSS #20:** Princess An has **$\\frac{3}{4}$** of a magic ribbon. She uses **$\\frac{2}{5}$** of it to tie a royal crown bow. What fraction of the whole ribbon did she use? (**$\\frac{3}{4} \\times \\frac{2}{5} = ?$**)', options: [{ id: 'A', text: '$\\frac{5}{9}$' }, { id: 'B', text: '$\\frac{5}{20}$' }, { id: 'C', text: '$\\frac{6}{9}$' }, { id: 'D', text: '$\\frac{6}{20}$' }], correct_option_id: 'D', explanation: 'TOP: $3 \\times 2 = 6$, BOT: $4 \\times 5 = 20 \\rightarrow \\frac{6}{20}$! RIBBON MASTER CROWN UNLOCKED! 🎀👑✨' },
  ];

  // Safe check: NEVER wipe student progress if an assignment already exists for targetDate!
  const existingAsgn = await prisma.daily_student_assignments.findFirst({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: {
      learning_units: {
        include: {
          assessments: {
            include: { questions: true },
          },
        },
      },
    },
  });

  if (existingAsgn) {
    console.log('🛡️ Existing 2026-12-27 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Fraction Magic: Multiply Straight Across! (20 Quests • 27/12)',
        description: 'Step-by-step visual lesson + 20 fun quests for Princess an_lake focused on Multiplying Fractions (top × top, bottom × bottom) & Whole Number Magic.',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Multiply Fractions Arena: 20 Royal Ribbon Quests 🎀👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'Multiply straight across (TOP × TOP over BOTTOM × BOTTOM) across 20 fun quests — no swapping needed!',
        },
      });
      const existingByOrder = new Map(assessment.questions.map((q) => [q.order_index, q]));
      for (const q of questionsData) {
        const prev = existingByOrder.get(q.order_index);
        if (prev) {
          await prisma.questions.update({
            where: { id: prev.id },
            data: {
              question_payload: {
                content_markdown: q.prompt,
                options: q.options,
                correct_option_id: q.correct_option_id,
              },
              grading_key_payload: {
                correct_option_id: q.correct_option_id,
                explanation_markdown: q.explanation,
              },
            },
          });
        } else {
          await prisma.questions.create({
            data: {
              assessment_id: assessment.id,
              order_index: q.order_index,
              type: 'MULTIPLE_CHOICE',
              points: 1.0,
              question_payload: {
                content_markdown: q.prompt,
                options: q.options,
                correct_option_id: q.correct_option_id,
              },
              grading_key_payload: {
                correct_option_id: q.correct_option_id,
                explanation_markdown: q.explanation,
              },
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
      title: 'Fraction Magic: Multiply Straight Across! (20 Quests • 27/12)',
      description: 'Step-by-step visual lesson + 20 fun quests for Princess an_lake focused on Multiplying Fractions (top × top, bottom × bottom) & Whole Number Magic.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Multiply Fractions Arena: 20 Royal Ribbon Quests 🎀👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'Multiply straight across (TOP × TOP over BOTTOM × BOTTOM) across 20 fun quests — no swapping needed!',
    },
  });

  for (const q of questionsData) {
    await prisma.questions.create({
      data: {
        assessment_id: assessment.id,
        order_index: q.order_index,
        type: 'MULTIPLE_CHOICE',
        points: 1.0,
        question_payload: {
          content_markdown: q.prompt,
          options: q.options,
          correct_option_id: q.correct_option_id,
        },
        grading_key_payload: {
          correct_option_id: q.correct_option_id,
          explanation_markdown: q.explanation,
        },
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
        'Welcome, Princess An Lake! Today we learn Multiplying Fractions — the easiest spell ever! Just multiply straight across (TOP × TOP over BOT × BOT)! 🎀👑',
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

  console.log('✓ Successfully seeded Fraction Magic: Multiply Straight Across! (27/12/2026, 20 Quests) for an_lake!');
  console.log(`  - Assignment ID: ${assignment.id}`);
  console.log(`  - Assessment ID: ${assessment.id}`);
  console.log(`  - Attempt ID: ${attempt.id}`);
}

main()
  .catch((e) => {
    console.error('❌ Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
