const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🦋 Seeding Fraction Magic: Swap-Multiply Round 2! (26/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-26T00:00:00.000Z');

  const lectureMarkdown = `# 🦋 FRACTION MAGIC: SWAP-MULTIPLY ROUND 2! (20 QUESTS)
**Detailed Step-by-Step 3D Visual Lesson for Princess an_lake • 26/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-swap-mul-2612/index.html\`

---

### 📖 1. Master the Butterfly Spell (Round 2!)
Welcome back! You already unlocked **Swap-Multiply** on 23/12. Today we practice **20 brand-new quests** with fresh pairs like $3 \\& 5$, $4 \\& 5$, $2 \\& 7$, $3 \\& 7$, $4 \\& 6$, and $5 \\& 6$!

![Swap-Multiply Round 2: Master the Butterfly Spell!](/images/lop1/swap_mul_2612/lecture_swap_mul_2612.svg)

![3D Royal Fraction Cake!](/images/lop1/swap_mul_2612/pizza_swap_3d.png)

---

### 🗝️ 2. Three Easy Steps (Swap-Multiply!)

1. **Swap the Bottoms (Fair Twins on BOTH Fractions):**
   * Multiply the **LEFT** fraction (top & bottom) by the **RIGHT bottom**.
   * Multiply the **RIGHT** fraction (top & bottom) by the **LEFT bottom**.
   * Example: $\\frac{1}{3} + \\frac{2}{5} = \\frac{1 \\times 5}{3 \\times 5} + \\frac{2 \\times 3}{5 \\times 3} = \\frac{5}{15} + \\frac{6}{15}$.

2. **Swap-Multiply Addition ($+$):**
   * Add ONLY the **TOP** numbers, and keep the matching bottom!
   * Example: $\\frac{5}{15} + \\frac{6}{15} = \\frac{11}{15}$.

3. **Swap-Multiply Subtraction ($-$):**
   * Subtract ONLY the **TOP** numbers, and keep the matching bottom!
   * Example: $\\frac{3}{4} - \\frac{1}{5} = \\frac{15}{20} - \\frac{4}{20} = \\frac{11}{20}$.
`;

  const questionsData = [
    // Tier 1: Friendly Subtract Quick Check (Q1-Q2)
    { order_index: 1, prompt: '![Warm-Up #1](/images/lop1/swap_mul_2612/q01.svg)\n\n🟣 **Warm-Up #1:** Friendly Check (−)! **$\\frac{5}{8} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{8}$' }, { id: 'B', text: '$\\frac{2}{8}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{4}{4}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{4} = \\frac{2}{8}$, so $\\frac{5}{8} - \\frac{2}{8} = \\frac{3}{8}$! 🟣' },
    { order_index: 2, prompt: '![Warm-Up #2](/images/lop1/swap_mul_2612/q02.svg)\n\n🟣 **Warm-Up #2:** Friendly Check (−)! **$\\frac{7}{8} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{6}{8}$' }, { id: 'C', text: '$\\frac{5}{8}$' }, { id: 'D', text: '$\\frac{6}{6}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{4}{8}$, so $\\frac{7}{8} - \\frac{4}{8} = \\frac{3}{8}$! 🟣' },

    // Tier 2: Swap-Multiply ADD (Q3-Q11)
    { order_index: 3, prompt: '![Quest #3](/images/lop1/swap_mul_2612/q03.svg)\n\n🦋 **Quest #3:** Swap-Multiply (+)! **$\\frac{1}{3} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{10}{15}$' }, { id: 'C', text: '$\\frac{12}{15}$' }, { id: 'D', text: '$\\frac{11}{15}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{3} = \\frac{5}{15}$ and $\\frac{2}{5} = \\frac{6}{15}$, so $\\frac{5}{15} + \\frac{6}{15} = \\frac{11}{15}$! 🦋' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/swap_mul_2612/q04.svg)\n\n🦋 **Quest #4:** Swap-Multiply (+)! **$\\frac{1}{4} + \\frac{3}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{9}$' }, { id: 'B', text: '$\\frac{17}{20}$' }, { id: 'C', text: '$\\frac{15}{20}$' }, { id: 'D', text: '$\\frac{16}{20}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{4} = \\frac{5}{20}$ and $\\frac{3}{5} = \\frac{12}{20}$, so $\\frac{5}{20} + \\frac{12}{20} = \\frac{17}{20}$! 🦋' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/swap_mul_2612/q05.svg)\n\n🦋 **Quest #5:** Swap-Multiply (+)! **$\\frac{1}{2} + \\frac{1}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{9}{14}$' }, { id: 'B', text: '$\\frac{2}{9}$' }, { id: 'C', text: '$\\frac{8}{14}$' }, { id: 'D', text: '$\\frac{10}{14}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{7}{14}$ and $\\frac{1}{7} = \\frac{2}{14}$, so $\\frac{7}{14} + \\frac{2}{14} = \\frac{9}{14}$! 🦋' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/swap_mul_2612/q06.svg)\n\n🦋 **Quest #6:** Swap-Multiply (+)! **$\\frac{1}{3} + \\frac{1}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{9}{21}$' }, { id: 'C', text: '$\\frac{10}{21}$' }, { id: 'D', text: '$\\frac{11}{21}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{7}{21}$ and $\\frac{1}{7} = \\frac{3}{21}$, so $\\frac{7}{21} + \\frac{3}{21} = \\frac{10}{21}$! 🦋' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/swap_mul_2612/q07.svg)\n\n🦋 **Quest #7:** Swap-Multiply (+)! **$\\frac{1}{4} + \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{10}{24}$' }, { id: 'C', text: '$\\frac{9}{24}$' }, { id: 'D', text: '$\\frac{11}{24}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{4} = \\frac{6}{24}$ and $\\frac{1}{6} = \\frac{4}{24}$, so $\\frac{6}{24} + \\frac{4}{24} = \\frac{10}{24}$! 🦋' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/swap_mul_2612/q08.svg)\n\n🦋 **Quest #8:** Swap-Multiply (+)! **$\\frac{1}{2} + \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{9}$' }, { id: 'B', text: '$\\frac{10}{14}$' }, { id: 'C', text: '$\\frac{12}{14}$' }, { id: 'D', text: '$\\frac{11}{14}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{7}{14}$ and $\\frac{2}{7} = \\frac{4}{14}$, so $\\frac{7}{14} + \\frac{4}{14} = \\frac{11}{14}$! 🦋' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/swap_mul_2612/q09.svg)\n\n🦋 **Quest #9:** Swap-Multiply (+)! **$\\frac{1}{5} + \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{11}{30}$' }, { id: 'B', text: '$\\frac{2}{11}$' }, { id: 'C', text: '$\\frac{10}{30}$' }, { id: 'D', text: '$\\frac{12}{30}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{5} = \\frac{6}{30}$ and $\\frac{1}{6} = \\frac{5}{30}$, so $\\frac{6}{30} + \\frac{5}{30} = \\frac{11}{30}$! 🦋' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/swap_mul_2612/q10.svg)\n\n🦋 **Quest #10:** Swap-Multiply (+)! **$\\frac{3}{5} + \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{8}$' }, { id: 'B', text: '$\\frac{13}{15}$' }, { id: 'C', text: '$\\frac{14}{15}$' }, { id: 'D', text: '$\\frac{12}{15}$' }], correct_option_id: 'C', explanation: '$\\frac{3}{5} = \\frac{9}{15}$ and $\\frac{1}{3} = \\frac{5}{15}$, so $\\frac{9}{15} + \\frac{5}{15} = \\frac{14}{15}$! 🦋' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/swap_mul_2612/q11.svg)\n\n🦋 **Quest #11:** Swap-Multiply (+)! **$\\frac{1}{3} + \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{10}$' }, { id: 'B', text: '$\\frac{13}{21}$' }, { id: 'C', text: '$\\frac{12}{21}$' }, { id: 'D', text: '$\\frac{14}{21}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{3} = \\frac{7}{21}$ and $\\frac{2}{7} = \\frac{6}{21}$, so $\\frac{7}{21} + \\frac{6}{21} = \\frac{13}{21}$! 🦋' },

    // Tier 3: Swap-Multiply SUBTRACT (Q12-Q19)
    { order_index: 12, prompt: '![Quest #12](/images/lop1/swap_mul_2612/q12.svg)\n\n➖ **Quest #12:** Swap-Multiply (−)! **$\\frac{2}{3} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{1}{1}$' }, { id: 'D', text: '$\\frac{1}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{2}{3} = \\frac{4}{6}$ and $\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{4}{6} - \\frac{3}{6} = \\frac{1}{6}$! ➖' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/swap_mul_2612/q13.svg)\n\n➖ **Quest #13:** Swap-Multiply (−)! **$\\frac{3}{5} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{10}$' }, { id: 'B', text: '$\\frac{2}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{2}{3}$' }], correct_option_id: 'A', explanation: '$\\frac{3}{5} = \\frac{6}{10}$ and $\\frac{1}{2} = \\frac{5}{10}$, so $\\frac{6}{10} - \\frac{5}{10} = \\frac{1}{10}$! ➖' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/swap_mul_2612/q14.svg)\n\n➖ **Quest #14:** Swap-Multiply (−)! **$\\frac{4}{5} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{3}{3}$' }], correct_option_id: 'C', explanation: '$\\frac{4}{5} = \\frac{8}{10}$ and $\\frac{1}{2} = \\frac{5}{10}$, so $\\frac{8}{10} - \\frac{5}{10} = \\frac{3}{10}$! ➖' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/swap_mul_2612/q15.svg)\n\n➖ **Quest #15:** Swap-Multiply (−)! **$\\frac{2}{5} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{15}$' }, { id: 'B', text: '$\\frac{1}{15}$' }, { id: 'C', text: '$\\frac{3}{15}$' }, { id: 'D', text: '$\\frac{1}{2}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{5} = \\frac{6}{15}$ and $\\frac{1}{3} = \\frac{5}{15}$, so $\\frac{6}{15} - \\frac{5}{15} = \\frac{1}{15}$! ➖' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/swap_mul_2612/q16.svg)\n\n➖ **Quest #16:** Swap-Multiply (−)! **$\\frac{3}{5} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{15}$' }, { id: 'B', text: '$\\frac{5}{15}$' }, { id: 'C', text: '$\\frac{2}{15}$' }, { id: 'D', text: '$\\frac{4}{15}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{5} = \\frac{9}{15}$ and $\\frac{1}{3} = \\frac{5}{15}$, so $\\frac{9}{15} - \\frac{5}{15} = \\frac{4}{15}$! ➖' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/swap_mul_2612/q17.svg)\n\n➖ **Quest #17:** Swap-Multiply (−)! **$\\frac{2}{5} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{20}$' }, { id: 'B', text: '$\\frac{2}{20}$' }, { id: 'C', text: '$\\frac{4}{20}$' }, { id: 'D', text: '$\\frac{1}{1}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{5} = \\frac{8}{20}$ and $\\frac{1}{4} = \\frac{5}{20}$, so $\\frac{8}{20} - \\frac{5}{20} = \\frac{3}{20}$! ➖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/swap_mul_2612/q18.svg)\n\n➖ **Quest #18:** Swap-Multiply (−)! **$\\frac{3}{5} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{20}$' }, { id: 'B', text: '$\\frac{8}{20}$' }, { id: 'C', text: '$\\frac{7}{20}$' }, { id: 'D', text: '$\\frac{2}{1}$' }], correct_option_id: 'C', explanation: '$\\frac{3}{5} = \\frac{12}{20}$ and $\\frac{1}{4} = \\frac{5}{20}$, so $\\frac{12}{20} - \\frac{5}{20} = \\frac{7}{20}$! ➖' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/swap_mul_2612/q19.svg)\n\n➖ **Quest #19:** Swap-Multiply (−)! **$\\frac{4}{5} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{15}$' }, { id: 'B', text: '$\\frac{7}{15}$' }, { id: 'C', text: '$\\frac{8}{15}$' }, { id: 'D', text: '$\\frac{3}{2}$' }], correct_option_id: 'B', explanation: '$\\frac{4}{5} = \\frac{12}{15}$ and $\\frac{1}{3} = \\frac{5}{15}$, so $\\frac{12}{15} - \\frac{5}{15} = \\frac{7}{15}$! ➖' },

    // Final Boss #20
    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/swap_mul_2612/q20.svg)\n\n![3D Royal Teacup](/images/lop1/swap_mul_2612/boss_cup_3d.png)\n\n👑 **FINAL BOSS #20:** Princess An had **$\\frac{3}{4}$** of a starlight cake and shared **$\\frac{1}{5}$** with her butterfly friend. How much cake is left? (**$\\frac{3}{4} - \\frac{1}{5} = ?$**)', options: [{ id: 'A', text: '$\\frac{10}{20}$' }, { id: 'B', text: '$\\frac{12}{20}$' }, { id: 'C', text: '$\\frac{2}{1}$' }, { id: 'D', text: '$\\frac{11}{20}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{4} = \\frac{15}{20}$ and $\\frac{1}{5} = \\frac{4}{20}$, so $\\frac{15}{20} - \\frac{4}{20} = \\frac{11}{20}$! BUTTERFLY MASTER CROWN UNLOCKED! 🦋👑✨' },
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
    console.log('🛡️ Existing 2026-12-26 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Fraction Magic: Swap-Multiply Round 2! (20 Quests • 26/12)',
        description: '3D step-by-step visual lesson + 20 brand-new quests for Princess an_lake focused on Adding & Subtracting Unlike Fractions with Swap-Multiply (Round 2).',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Swap-Multiply Round 2 Arena: 20 Fraction Quests 🦋👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'Swap the bottom numbers so both fractions match, then add or subtract ONLY the TOP numbers across 20 brand-new quests!',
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
      title: 'Fraction Magic: Swap-Multiply Round 2! (20 Quests • 26/12)',
      description: '3D step-by-step visual lesson + 20 brand-new quests for Princess an_lake focused on Adding & Subtracting Unlike Fractions with Swap-Multiply (Round 2).',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Swap-Multiply Round 2 Arena: 20 Fraction Quests 🦋👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'Swap the bottom numbers so both fractions match, then add or subtract ONLY the TOP numbers across 20 brand-new quests!',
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
        'Welcome back, Princess An Lake! Today is Swap-Multiply Round 2 with 20 brand-new quests, fun 3D cakes, and the shiny Butterfly Master Crown! 🦋👑',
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

  console.log('✓ Successfully seeded Fraction Magic: Swap-Multiply Round 2! (26/12/2026, 20 Quests) for an_lake!');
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
