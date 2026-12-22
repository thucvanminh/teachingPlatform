const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🍕 Seeding Fraction Magic: Friendly Bottoms! (22/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-22T00:00:00.000Z');

  const lectureMarkdown = `# 🍕 FRACTION MAGIC: FRIENDLY BOTTOMS! (20 QUESTS)
**Detailed Step-by-Step Visual Lesson for Princess an_lake • 22/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-friendly-bottom-2212/index.html\`

---

### 📖 1. What Are Friendly Bottoms?
When one bottom number jumps neatly into the other ($2 \\to 4$, $3 \\to 6$, $4 \\to 8$, $5 \\to 10$, $3 \\to 9$, $4 \\to 12$), they are **Friendly Bottoms**! You ONLY need to change **ONE fraction**!

![Friendly Bottoms: Only Change One Fraction!](/images/lop1/friendly_bottom_2212/lecture_friendly_bottom_2212.svg)

---

### 🗝️ 2. Three Easy Steps (Only Change ONE Fraction!)

1. **Fair Twins Rule:**
   * Multiply the **TOP** and **BOTTOM** by the **EXACT SAME number** so the pizza stays the same size!
   * Example: $\\frac{1}{2} = \\frac{1 \\times 2}{2 \\times 2} = \\frac{2}{4}$, and $\\frac{3}{4} = \\frac{3 \\times 2}{4 \\times 2} = \\frac{6}{8}$.

2. **Friendly Addition ($+$):**
   * Example: $\\frac{1}{2} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$
   * Always check **both** sides — the smaller bottom can be on the left OR the right!

3. **Friendly Subtraction ($-$):**
   * Example: $\\frac{3}{4} - \\frac{1}{8} = \\frac{6}{8} - \\frac{1}{8} = \\frac{5}{8}$
   * Subtract ONLY the TOP numbers, and keep the matching bottom!
`;

  const questionsData = [
    // Tier 1: Friendly Bottoms ADD (Q1-Q10)
    { order_index: 1, prompt: '![Quest #1](/images/lop1/friendly_bottom_2212/q01.svg)\n\n➕ **Quest #1:** Friendly Bottoms! **$\\frac{1}{2} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{4}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{2}{4}$' }, { id: 'D', text: '$\\frac{1}{4}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$! ➕' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/friendly_bottom_2212/q02.svg)\n\n➕ **Quest #2:** Friendly Bottoms! **$\\frac{1}{6} + \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{4}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{1}{6} + \\frac{3}{6} = \\frac{4}{6}$! ➕' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/friendly_bottom_2212/q03.svg)\n\n➕ **Quest #3:** Friendly Bottoms! **$\\frac{1}{3} + \\frac{2}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{9}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{2}{6} + \\frac{2}{6} = \\frac{4}{6}$! ➕' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/friendly_bottom_2212/q04.svg)\n\n➕ **Quest #4:** Friendly Bottoms! **$\\frac{1}{6} + \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{9}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{2}{3} = \\frac{4}{6}$, so $\\frac{1}{6} + \\frac{4}{6} = \\frac{5}{6}$! ➕' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/friendly_bottom_2212/q05.svg)\n\n➕ **Quest #5:** Friendly Bottoms! **$\\frac{1}{4} + \\frac{1}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{2}{12}$' }, { id: 'C', text: '$\\frac{2}{8}$' }, { id: 'D', text: '$\\frac{4}{8}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{4} = \\frac{2}{8}$, so $\\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}$! ➕' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/friendly_bottom_2212/q06.svg)\n\n➕ **Quest #6:** Friendly Bottoms! **$\\frac{1}{8} + \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{5}{8}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{6}{8}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{4}{8}$, so $\\frac{1}{8} + \\frac{4}{8} = \\frac{5}{8}$! ➕' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/friendly_bottom_2212/q07.svg)\n\n➕ **Quest #7:** Friendly Bottoms! **$\\frac{3}{8} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{4}{8}$' }, { id: 'C', text: '$\\frac{5}{8}$' }, { id: 'D', text: '$\\frac{6}{8}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{4} = \\frac{2}{8}$, so $\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$! ➕' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/friendly_bottom_2212/q08.svg)\n\n➕ **Quest #8:** Friendly Bottoms! **$\\frac{1}{5} + \\frac{2}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{15}$' }, { id: 'B', text: '$\\frac{3}{10}$' }, { id: 'C', text: '$\\frac{5}{10}$' }, { id: 'D', text: '$\\frac{4}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{5} = \\frac{2}{10}$, so $\\frac{2}{10} + \\frac{2}{10} = \\frac{4}{10}$! ➕' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/friendly_bottom_2212/q09.svg)\n\n➕ **Quest #9:** Friendly Bottoms! **$\\frac{2}{3} + \\frac{1}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{9}$' }, { id: 'B', text: '$\\frac{3}{12}$' }, { id: 'C', text: '$\\frac{5}{9}$' }, { id: 'D', text: '$\\frac{8}{9}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} = \\frac{6}{9}$, so $\\frac{6}{9} + \\frac{1}{9} = \\frac{7}{9}$! ➕' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/friendly_bottom_2212/q10.svg)\n\n➕ **Quest #10:** Friendly Bottoms! **$\\frac{1}{4} + \\frac{3}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{16}$' }, { id: 'B', text: '$\\frac{6}{12}$' }, { id: 'C', text: '$\\frac{5}{12}$' }, { id: 'D', text: '$\\frac{7}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{3}{12} + \\frac{3}{12} = \\frac{6}{12}$! ➕' },

    // Tier 2: Friendly Bottoms SUBTRACT (Q11-Q20)
    { order_index: 11, prompt: '![Quest #11](/images/lop1/friendly_bottom_2212/q11.svg)\n\n➖ **Quest #11:** Friendly Bottoms! **$\\frac{3}{4} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{4}$' }, { id: 'B', text: '$\\frac{3}{4}$' }, { id: 'C', text: '$\\frac{1}{4}$' }, { id: 'D', text: '$\\frac{2}{2}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}$! ➖' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/friendly_bottom_2212/q12.svg)\n\n➖ **Quest #12:** Friendly Bottoms! **$\\frac{5}{6} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{6}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{2}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6}$! ➖' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/friendly_bottom_2212/q13.svg)\n\n➖ **Quest #13:** Friendly Bottoms! **$\\frac{1}{3} - \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{2}{6} - \\frac{1}{6} = \\frac{1}{6}$! ➖' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/friendly_bottom_2212/q14.svg)\n\n➖ **Quest #14:** Friendly Bottoms! **$\\frac{5}{6} - \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{6}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{2}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{3} = \\frac{4}{6}$, so $\\frac{5}{6} - \\frac{4}{6} = \\frac{1}{6}$! ➖' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/friendly_bottom_2212/q15.svg)\n\n➖ **Quest #15:** Friendly Bottoms! **$\\frac{3}{4} - \\frac{3}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{4}{8}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{5}{8}$' }], correct_option_id: 'C', explanation: '$\\frac{3}{4} = \\frac{6}{8}$, so $\\frac{6}{8} - \\frac{3}{8} = \\frac{3}{8}$! ➖' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/friendly_bottom_2212/q16.svg)\n\n➖ **Quest #16:** Friendly Bottoms! **$\\frac{7}{8} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{8}$' }, { id: 'B', text: '$\\frac{4}{8}$' }, { id: 'C', text: '$\\frac{2}{8}$' }, { id: 'D', text: '$\\frac{3}{8}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{4}{8}$, so $\\frac{7}{8} - \\frac{4}{8} = \\frac{3}{8}$! ➖' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/friendly_bottom_2212/q17.svg)\n\n➖ **Quest #17:** Friendly Bottoms! **$\\frac{3}{5} - \\frac{1}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{10}$' }, { id: 'B', text: '$\\frac{2}{10}$' }, { id: 'C', text: '$\\frac{4}{10}$' }, { id: 'D', text: '$\\frac{6}{10}$' }], correct_option_id: 'A', explanation: '$\\frac{3}{5} = \\frac{6}{10}$, so $\\frac{6}{10} - \\frac{1}{10} = \\frac{5}{10}$! ➖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/friendly_bottom_2212/q18.svg)\n\n➖ **Quest #18:** Friendly Bottoms! **$\\frac{8}{9} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{9}$' }, { id: 'B', text: '$\\frac{5}{9}$' }, { id: 'C', text: '$\\frac{4}{9}$' }, { id: 'D', text: '$\\frac{6}{9}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{3} = \\frac{3}{9}$, so $\\frac{8}{9} - \\frac{3}{9} = \\frac{5}{9}$! ➖' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/friendly_bottom_2212/q19.svg)\n\n➖ **Quest #19:** Friendly Bottoms! **$\\frac{7}{10} - \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{2}{10}$' }], correct_option_id: 'C', explanation: '$\\frac{2}{5} = \\frac{4}{10}$, so $\\frac{7}{10} - \\frac{4}{10} = \\frac{3}{10}$! ➖' },
    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/friendly_bottom_2212/q20.svg)\n\n👑 **FINAL BOSS #20:** Princess An had **$\\frac{11}{12}$** of a royal strawberry cake and shared **$\\frac{1}{4}$** with her bunny. How much cake is left? (**$\\frac{11}{12} - \\frac{1}{4} = ?$**)', options: [{ id: 'A', text: '$\\frac{10}{12}$' }, { id: 'B', text: '$\\frac{7}{12}$' }, { id: 'C', text: '$\\frac{9}{12}$' }, { id: 'D', text: '$\\frac{8}{12}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{11}{12} - \\frac{3}{12} = \\frac{8}{12}$! FRIENDLY BOTTOM CROWN UNLOCKED! 🍕👑✨' },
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
    console.log('🛡️ Existing 2026-12-22 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Fraction Magic: Friendly Bottoms! (20 Quests • 22/12)',
        description: 'Super-visual step-by-step lesson + 20 quests for Princess an_lake focused on Adding & Subtracting Two Fractions with Friendly Bottoms.',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Friendly Bottom Arena: 20 Fraction Quests 🍕👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'Change the smaller bottom number using the Fair Twins Rule so both fractions match, then add or subtract the TOP numbers across 20 fun quests!',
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
      title: 'Fraction Magic: Friendly Bottoms! (20 Quests • 22/12)',
      description: 'Super-visual step-by-step lesson + 20 quests for Princess an_lake focused on Adding & Subtracting Two Fractions with Friendly Bottoms.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Friendly Bottom Arena: 20 Fraction Quests 🍕👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'Change the smaller bottom number using the Fair Twins Rule so both fractions match, then add or subtract the TOP numbers across 20 fun quests!',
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
        'Hello Princess An Lake! Today we practice adding & subtracting two fractions with FRIENDLY BOTTOMS — only change ONE fraction using the Fair Twins Rule across 20 fun quests! 🍕👑',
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

  console.log('✓ Successfully seeded Fraction Magic: Friendly Bottoms! (22/12/2026, 20 Quests) for an_lake!');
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
