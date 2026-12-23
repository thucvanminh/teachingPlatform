const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🦋 Seeding Fraction Magic: Swap-Multiply! (23/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-23T00:00:00.000Z');

  const lectureMarkdown = `# 🦋 FRACTION MAGIC: SWAP-MULTIPLY! (20 QUESTS)
**Detailed Step-by-Step 3D Visual Lesson for Princess an_lake • 23/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-swap-mul-2312/index.html\`

---

### 📖 1. When Bottom Numbers Are NOT Friendly!
You already mastered **Friendly Bottoms**! When neither bottom jumps neatly into the other ($2 \\& 3$, $2 \\& 5$, $3 \\& 4$, $3 \\& 5$, $4 \\& 5$), use the **Swap-Multiply Spell**: multiply BOTH fractions by the **other fraction's bottom number**!

![Swap-Multiply Magic: When Bottoms Aren't Friendly!](/images/lop1/swap_mul_2312/lecture_swap_mul_2312.svg)

![3D Royal Fraction Cake: 3/6 + 2/6 = 5/6!](/images/lop1/swap_mul_2312/pizza_swap_3d.png)

---

### 🗝️ 2. Three Easy Steps (Swap-Multiply!)

1. **Swap the Bottoms (Fair Twins on BOTH Fractions):**
   * Multiply the **LEFT** fraction (top & bottom) by the **RIGHT bottom**.
   * Multiply the **RIGHT** fraction (top & bottom) by the **LEFT bottom**.
   * Example: $\\frac{1}{2} + \\frac{1}{3} = \\frac{1 \\times 3}{2 \\times 3} + \\frac{1 \\times 2}{3 \\times 2} = \\frac{3}{6} + \\frac{2}{6}$.

2. **Swap-Multiply Addition ($+$):**
   * Add ONLY the **TOP** numbers, and keep the matching bottom!
   * Example: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.

3. **Swap-Multiply Subtraction ($-$):**
   * Subtract ONLY the **TOP** numbers, and keep the matching bottom!
   * Example: $\\frac{2}{3} - \\frac{1}{4} = \\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}$.
`;

  const questionsData = [
    // Tier 1: Friendly Subtract Quick Check (Q1-Q2)
    { order_index: 1, prompt: '![Warm-Up #1](/images/lop1/swap_mul_2312/q01.svg)\n\n🟣 **Warm-Up #1:** Friendly Check (−)! **$\\frac{3}{4} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{4}$' }, { id: 'B', text: '$\\frac{1}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{2}{2}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}$! 🟣' },
    { order_index: 2, prompt: '![Warm-Up #2](/images/lop1/swap_mul_2312/q02.svg)\n\n🟣 **Warm-Up #2:** Friendly Check (−)! **$\\frac{5}{6} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{1}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6}$! 🟣' },

    // Tier 2: Swap-Multiply ADD (Q3-Q11)
    { order_index: 3, prompt: '![Quest #3](/images/lop1/swap_mul_2312/q03.svg)\n\n🦋 **Quest #3:** Swap-Multiply (+)! **$\\frac{1}{2} + \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{6}$' }, { id: 'B', text: '$\\frac{2}{5}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{3}{6}$ and $\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$! 🦋' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/swap_mul_2312/q04.svg)\n\n🦋 **Quest #4:** Swap-Multiply (+)! **$\\frac{1}{2} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{7}$' }, { id: 'B', text: '$\\frac{6}{10}$' }, { id: 'C', text: '$\\frac{7}{10}$' }, { id: 'D', text: '$\\frac{8}{10}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{1}{5} = \\frac{2}{10}$, so $\\frac{5}{10} + \\frac{2}{10} = \\frac{7}{10}$! 🦋' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/swap_mul_2312/q05.svg)\n\n🦋 **Quest #5:** Swap-Multiply (+)! **$\\frac{1}{2} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{9}{10}$' }, { id: 'B', text: '$\\frac{3}{7}$' }, { id: 'C', text: '$\\frac{7}{10}$' }, { id: 'D', text: '$\\frac{8}{10}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{2}{5} = \\frac{4}{10}$, so $\\frac{5}{10} + \\frac{4}{10} = \\frac{9}{10}$! 🦋' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/swap_mul_2312/q06.svg)\n\n🦋 **Quest #6:** Swap-Multiply (+)! **$\\frac{1}{3} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{7}$' }, { id: 'B', text: '$\\frac{5}{12}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{7}{12}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$! 🦋' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/swap_mul_2312/q07.svg)\n\n🦋 **Quest #7:** Swap-Multiply (+)! **$\\frac{2}{3} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{7}$' }, { id: 'B', text: '$\\frac{11}{12}$' }, { id: 'C', text: '$\\frac{9}{12}$' }, { id: 'D', text: '$\\frac{10}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{3} = \\frac{8}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$! 🦋' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/swap_mul_2312/q08.svg)\n\n🦋 **Quest #8:** Swap-Multiply (+)! **$\\frac{1}{3} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{7}{15}$' }, { id: 'C', text: '$\\frac{8}{15}$' }, { id: 'D', text: '$\\frac{9}{15}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{5}{15}$ and $\\frac{1}{5} = \\frac{3}{15}$, so $\\frac{5}{15} + \\frac{3}{15} = \\frac{8}{15}$! 🦋' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/swap_mul_2312/q09.svg)\n\n🦋 **Quest #9:** Swap-Multiply (+)! **$\\frac{2}{3} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{13}{15}$' }, { id: 'B', text: '$\\frac{3}{8}$' }, { id: 'C', text: '$\\frac{11}{15}$' }, { id: 'D', text: '$\\frac{12}{15}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} = \\frac{10}{15}$ and $\\frac{1}{5} = \\frac{3}{15}$, so $\\frac{10}{15} + \\frac{3}{15} = \\frac{13}{15}$! 🦋' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/swap_mul_2312/q10.svg)\n\n🦋 **Quest #10:** Swap-Multiply (+)! **$\\frac{1}{4} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{9}$' }, { id: 'B', text: '$\\frac{8}{20}$' }, { id: 'C', text: '$\\frac{10}{20}$' }, { id: 'D', text: '$\\frac{9}{20}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{4} = \\frac{5}{20}$ and $\\frac{1}{5} = \\frac{4}{20}$, so $\\frac{5}{20} + \\frac{4}{20} = \\frac{9}{20}$! 🦋' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/swap_mul_2312/q11.svg)\n\n🦋 **Quest #11:** Swap-Multiply (+)! **$\\frac{1}{4} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{9}$' }, { id: 'B', text: '$\\frac{11}{20}$' }, { id: 'C', text: '$\\frac{13}{20}$' }, { id: 'D', text: '$\\frac{14}{20}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{4} = \\frac{5}{20}$ and $\\frac{2}{5} = \\frac{8}{20}$, so $\\frac{5}{20} + \\frac{8}{20} = \\frac{13}{20}$! 🦋' },

    // Tier 3: Swap-Multiply SUBTRACT (Q12-Q19)
    { order_index: 12, prompt: '![Quest #12](/images/lop1/swap_mul_2312/q12.svg)\n\n➖ **Quest #12:** Swap-Multiply (−)! **$\\frac{1}{2} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{1}{5}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{3}{6}$ and $\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{3}{6} - \\frac{2}{6} = \\frac{1}{6}$! ➖' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/swap_mul_2312/q13.svg)\n\n➖ **Quest #13:** Swap-Multiply (−)! **$\\frac{1}{2} - \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{1}{3}$' }, { id: 'D', text: '$\\frac{3}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{1}{5} = \\frac{2}{10}$, so $\\frac{5}{10} - \\frac{2}{10} = \\frac{3}{10}$! ➖' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/swap_mul_2312/q14.svg)\n\n➖ **Quest #14:** Swap-Multiply (−)! **$\\frac{1}{2} - \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{10}$' }, { id: 'B', text: '$\\frac{2}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{1}{3}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{2}{5} = \\frac{4}{10}$, so $\\frac{5}{10} - \\frac{4}{10} = \\frac{1}{10}$! ➖' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/swap_mul_2312/q15.svg)\n\n➖ **Quest #15:** Swap-Multiply (−)! **$\\frac{1}{3} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{12}$' }, { id: 'B', text: '$\\frac{3}{12}$' }, { id: 'C', text: '$\\frac{1}{12}$' }, { id: 'D', text: '$\\frac{1}{7}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{4}{12} - \\frac{3}{12} = \\frac{1}{12}$! ➖' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/swap_mul_2312/q16.svg)\n\n➖ **Quest #16:** Swap-Multiply (−)! **$\\frac{2}{3} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{5}{12}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{1}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{3} = \\frac{8}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}$! ➖' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/swap_mul_2312/q17.svg)\n\n➖ **Quest #17:** Swap-Multiply (−)! **$\\frac{3}{4} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{6}{12}$' }, { id: 'C', text: '$\\frac{2}{12}$' }, { id: 'D', text: '$\\frac{5}{12}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{4} = \\frac{9}{12}$ and $\\frac{1}{3} = \\frac{4}{12}$, so $\\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$! ➖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/swap_mul_2312/q18.svg)\n\n➖ **Quest #18:** Swap-Multiply (−)! **$\\frac{2}{3} - \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{15}$' }, { id: 'B', text: '$\\frac{8}{15}$' }, { id: 'C', text: '$\\frac{7}{15}$' }, { id: 'D', text: '$\\frac{9}{15}$' }], correct_option_id: 'C', explanation: '$\\frac{2}{3} = \\frac{10}{15}$ and $\\frac{1}{5} = \\frac{3}{15}$, so $\\frac{10}{15} - \\frac{3}{15} = \\frac{7}{15}$! ➖' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/swap_mul_2312/q19.svg)\n\n➖ **Quest #19:** Swap-Multiply (−)! **$\\frac{3}{4} - \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{20}$' }, { id: 'B', text: '$\\frac{6}{20}$' }, { id: 'C', text: '$\\frac{8}{20}$' }, { id: 'D', text: '$\\frac{9}{20}$' }], correct_option_id: 'A', explanation: '$\\frac{3}{4} = \\frac{15}{20}$ and $\\frac{2}{5} = \\frac{8}{20}$, so $\\frac{15}{20} - \\frac{8}{20} = \\frac{7}{20}$! ➖' },

    // Final Boss #20
    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/swap_mul_2312/q20.svg)\n\n![3D Royal Teacup](/images/lop1/swap_mul_2312/boss_cup_3d.png)\n\n👑 **FINAL BOSS #20:** Princess An poured **$\\frac{2}{5}$** of a berry jug and **$\\frac{1}{3}$** of a honey jug into her royal teacup. How much is in the cup? (**$\\frac{2}{5} + \\frac{1}{3} = ?$**)', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{11}{15}$' }, { id: 'C', text: '$\\frac{10}{15}$' }, { id: 'D', text: '$\\frac{12}{15}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{5} = \\frac{6}{15}$ and $\\frac{1}{3} = \\frac{5}{15}$, so $\\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$! SWAP-MULTIPLY CROWN UNLOCKED! 🦋👑✨' },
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
    console.log('🛡️ Existing 2026-12-23 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Fraction Magic: Swap-Multiply! (20 Quests • 23/12)',
        description: '3D step-by-step visual lesson + 20 quests for Princess an_lake focused on Adding & Subtracting Unlike Fractions with Swap-Multiply.',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Swap-Multiply Arena: 20 Fraction Quests 🦋👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'Swap the bottom numbers so both fractions match, then add or subtract ONLY the TOP numbers across 20 fun quests!',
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
      title: 'Fraction Magic: Swap-Multiply! (20 Quests • 23/12)',
      description: '3D step-by-step visual lesson + 20 quests for Princess an_lake focused on Adding & Subtracting Unlike Fractions with Swap-Multiply.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Swap-Multiply Arena: 20 Fraction Quests 🦋👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'Swap the bottom numbers so both fractions match, then add or subtract ONLY the TOP numbers across 20 fun quests!',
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
        'Hello Princess An Lake! Today we unlock the Swap-Multiply spell with fun 3D cakes, a royal teacup, and a shiny 3D crown prize! 🦋👑',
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

  console.log('✓ Successfully seeded Fraction Magic: Swap-Multiply! (23/12/2026, 20 Quests) for an_lake!');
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
