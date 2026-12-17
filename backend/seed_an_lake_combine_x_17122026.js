const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🍬 Seeding Magic Candy Bags: Combining x (17/12/2026, 28 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-17T00:00:00.000Z');

  // Clean up any existing 2026-12-17 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-17, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🍬 MAGIC CANDY BAGS: COMBINING $x$ (28 QUESTS)
**Step-by-Step Guided Lesson for Princess an_lake • 17/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-combine-x-1712/index.html\`

---

### 📖 1. The Candy Bag Secret
Click **"Khám Phá Bài Học 🎈"** to walk through our **6 interactive Step-by-Step Lesson Slides** (one tiny step at a time!).

Think of $x$ as **1 Magic Candy Bag**! Just like **3 candy bags + 5 candy bags = 8 candy bags**, whenever $x$ appears more than once, combine all the bags of $x$ together first!

![Magic Candy Bags: Combining x Together!](/images/lop1/combine_x_1712/lecture_combine_x_1712.svg)

---

### 🗝️ 2. Quick Step-by-Step Summary (3 Golden Rules)

1. **Add Candy Bags ($x \\times 3 + x \\times 5 = 640$):**
   * Step 1: Combine bags: $x \\times (3 + 5) = 640 \\implies x \\times 8 = 640$
   * Step 2: Divide: $x = 640 \\div 8 = \\mathbf{80}$ *(Check: $80 \\times 3 + 80 \\times 5 = 240 + 400 = 640$ ✓)*

2. **Subtract Candy Bags ($x \\times 9 - x \\times 4 = 525$):**
   * Step 1: Subtract bags: $x \\times (9 - 4) = 525 \\implies x \\times 5 = 525$
   * Step 2: Divide: $x = 525 \\div 5 = \\mathbf{105}$ *(Check: $105 \\times 9 - 105 \\times 4 = 525$ ✓)*

3. **The Lone $x$ Trap ($x \\times 6 + x = 735$):**
   * **Secret Rule:** A lone $x$ with no number next to it is ALWAYS **1 bag ($x = x \\times 1$)**!
   * Step 1: $x \\times 6 + x \\times 1 = 735 \\implies x \\times (6 + 1) = 735 \\implies x \\times 7 = 735$
   * Step 2: $x = 735 \\div 7 = \\mathbf{105}$ *(Check: $105 \\times 6 + 105 = 630 + 105 = 735$ ✓)*
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Magic Candy Bags: Combining x (28 Quests • 17/12)',
      description: 'Algebra Adventure for Princess an_lake! Step-by-step 6-slide lesson + 28 quests covering Combining Like Terms (Distributive Property), the Lone x = x × 1 Trap, 3-term equations, and right-side combos (100% exact division).',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Candy Bag Arena: 28 Combining-x Quests 🍬👑',
      max_score: 28.0,
      time_limit_minutes: 45,
      instructions: 'Combine all the candy bags of $x$ first (watch out for the lone $x = x \\times 1$ trap!), then divide to find $x$ across 28 fun quests! Every division is 100% exact.',
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/combine_x_1712/q01.svg)\n\n🍬 **Quest #1:** Combine the bags and find **$x$**: **$x \\times 3 + x \\times 5 = 640$**', options: [{ id: 'A', text: '70' }, { id: 'B', text: '80' }, { id: 'C', text: '85' }, { id: 'D', text: '90' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times (3 + 5) = x \\times 8 = 640$. Step 2: $x = 640 \\div 8 = 80$! 🍬' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/combine_x_1712/q02.svg)\n\n🍬 **Quest #2:** Combine the bags and find **$x$**: **$x \\times 4 + x \\times 2 = 630$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '95' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times (4 + 2) = x \\times 6 = 630$. Step 2: $x = 630 \\div 6 = 105$! 🍬' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/combine_x_1712/q03.svg)\n\n🍬 **Quest #3:** Combine the bags and find **$x$**: **$x \\times 2 + x \\times 5 = 728$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '106' }, { id: 'C', text: '104' }, { id: 'D', text: '114' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (2 + 5) = x \\times 7 = 728$. Step 2: $x = 728 \\div 7 = 104$! 🍬' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/combine_x_1712/q04.svg)\n\n🍬 **Quest #4:** Combine the bags and find **$x$**: **$x \\times 5 + x \\times 4 = 972$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '106' }, { id: 'C', text: '118' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (5 + 4) = x \\times 9 = 972$. Step 2: $x = 972 \\div 9 = 108$! 🍬' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/combine_x_1712/q05.svg)\n\n💜 **Quest #5:** Subtract the bags and find **$x$**: **$x \\times 9 - x \\times 4 = 525$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '95' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times (9 - 4) = x \\times 5 = 525$. Step 2: $x = 525 \\div 5 = 105$! 💜' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/combine_x_1712/q06.svg)\n\n💜 **Quest #6:** Subtract the bags and find **$x$**: **$x \\times 8 - x \\times 2 = 648$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '104' }, { id: 'D', text: '118' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times (8 - 2) = x \\times 6 = 648$. Step 2: $x = 648 \\div 6 = 108$! 💜' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/combine_x_1712/q07.svg)\n\n💜 **Quest #7:** Subtract the bags and find **$x$**: **$x \\times 7 - x \\times 3 = 432$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '104' }, { id: 'C', text: '118' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (7 - 3) = x \\times 4 = 432$. Step 2: $x = 432 \\div 4 = 108$! 💜' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/combine_x_1712/q08.svg)\n\n💜 **Quest #8:** Subtract the bags and find **$x$**: **$x \\times 10 - x \\times 3 = 749$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '105' }, { id: 'C', text: '107' }, { id: 'D', text: '117' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (10 - 3) = x \\times 7 = 749$. Step 2: $x = 749 \\div 7 = 107$! 💜' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/combine_x_1712/q09.svg)\n\n⚠️ **Quest #9:** Lone $x$ Trap! Find **$x$**: **$x \\times 6 + x = 735$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '122' }, { id: 'C', text: '15' }, { id: 'D', text: '115' }], correct_option_id: 'A', explanation: 'Remember $x = x \\times 1$! Step 1: $x \\times (6 + 1) = x \\times 7 = 735$. Step 2: $x = 735 \\div 7 = 105$! ⚠️' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/combine_x_1712/q10.svg)\n\n⚠️ **Quest #10:** Lone $x$ Trap! Find **$x$**: **$x \\times 4 + x = 540$**', options: [{ id: 'A', text: '135' }, { id: 'B', text: '18' }, { id: 'C', text: '108' }, { id: 'D', text: '118' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (4 + 1) = x \\times 5 = 540$. Step 2: $x = 540 \\div 5 = 108$! ⚠️' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/combine_x_1712/q11.svg)\n\n⚠️ **Quest #11:** Lone $x$ in Front! Find **$x$**: **$x + x \\times 5 = 624$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '104' }, { id: 'C', text: '124' }, { id: 'D', text: '114' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times (1 + 5) = x \\times 6 = 624$. Step 2: $x = 624 \\div 6 = 104$! ⚠️' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/combine_x_1712/q12.svg)\n\n⚠️ **Quest #12:** Lone $x$ in Front! Find **$x$**: **$x + x \\times 7 = 864$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '106' }, { id: 'C', text: '118' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (1 + 7) = x \\times 8 = 864$. Step 2: $x = 864 \\div 8 = 108$! ⚠️' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/combine_x_1712/q13.svg)\n\n⚠️ **Quest #13:** Lone $x$ Subtraction Trap! Find **$x$**: **$x \\times 7 - x = 648$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '104' }, { id: 'D', text: '92' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times (7 - 1) = x \\times 6 = 648$. Step 2: $x = 648 \\div 6 = 108$! ⚠️' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/combine_x_1712/q14.svg)\n\n⚠️ **Quest #14:** Lone $x$ Subtraction Trap! Find **$x$**: **$x \\times 5 - x = 428$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '105' }, { id: 'C', text: '107' }, { id: 'D', text: '85' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (5 - 1) = x \\times 4 = 428$. Step 2: $x = 428 \\div 4 = 107$! ⚠️' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/combine_x_1712/q15.svg)\n\n⚠️ **Quest #15:** Lone $x$ Subtraction Trap! Find **$x$**: **$x \\times 9 - x = 840$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '95' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times (9 - 1) = x \\times 8 = 840$. Step 2: $x = 840 \\div 8 = 105$! ⚠️' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/combine_x_1712/q16.svg)\n\n⚠️ **Quest #16:** Lone $x$ Subtraction Trap! Find **$x$**: **$x \\times 6 - x = 535$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '105' }, { id: 'C', text: '117' }, { id: 'D', text: '107' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (6 - 1) = x \\times 5 = 535$. Step 2: $x = 535 \\div 5 = 107$! ⚠️' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/combine_x_1712/q17.svg)\n\n💖 **Quest #17:** Number First! Find **$x$**: **$3 \\times x + 4 \\times x = 742$**', options: [{ id: 'A', text: '106' }, { id: 'B', text: '16' }, { id: 'C', text: '104' }, { id: 'D', text: '116' }], correct_option_id: 'A', explanation: 'Step 1: $(3 + 4) \\times x = 7 \\times x = 742$. Step 2: $x = 742 \\div 7 = 106$! 💖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/combine_x_1712/q18.svg)\n\n💖 **Quest #18:** Number First! Find **$x$**: **$8 \\times x - 3 \\times x = 545$**', options: [{ id: 'A', text: '19' }, { id: 'B', text: '107' }, { id: 'C', text: '109' }, { id: 'D', text: '119' }], correct_option_id: 'C', explanation: 'Step 1: $(8 - 3) \\times x = 5 \\times x = 545$. Step 2: $x = 545 \\div 5 = 109$! 💖' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/combine_x_1712/q19.svg)\n\n⚠️ **Quest #19:** Number First + Lone $x$! Find **$x$**: **$5 \\times x + x = 654$**', options: [{ id: 'A', text: '19' }, { id: 'B', text: '109' }, { id: 'C', text: '130' }, { id: 'D', text: '119' }], correct_option_id: 'B', explanation: 'Step 1: $(5 + 1) \\times x = 6 \\times x = 654$. Step 2: $x = 654 \\div 6 = 109$! ⚠️' },
    { order_index: 20, prompt: '![Quest #20](/images/lop1/combine_x_1712/q20.svg)\n\n⚠️ **Quest #20:** Number First + Lone $x$! Find **$x$**: **$9 \\times x - x = 856$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '105' }, { id: 'C', text: '117' }, { id: 'D', text: '107' }], correct_option_id: 'D', explanation: 'Step 1: $(9 - 1) \\times x = 8 \\times x = 856$. Step 2: $x = 856 \\div 8 = 107$! ⚠️' },
    { order_index: 21, prompt: '![Super Quest #21](/images/lop1/combine_x_1712/q21.svg)\n\n👑 **Super Quest #21:** Three Candy Bags! Find **$x$**: **$x \\times 2 + x \\times 3 + x = 636$**', options: [{ id: 'A', text: '106' }, { id: 'B', text: '16' }, { id: 'C', text: '127' }, { id: 'D', text: '116' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times (2 + 3 + 1) = x \\times 6 = 636$. Step 2: $x = 636 \\div 6 = 106$! 👑' },
    { order_index: 22, prompt: '![Super Quest #22](/images/lop1/combine_x_1712/q22.svg)\n\n👑 **Super Quest #22:** Three Candy Bags! Find **$x$**: **$x \\times 5 + x \\times 4 - x \\times 3 = 642$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '105' }, { id: 'C', text: '107' }, { id: 'D', text: '117' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (5 + 4 - 3) = x \\times 6 = 642$. Step 2: $x = 642 \\div 6 = 107$! 👑' },
    { order_index: 23, prompt: '![Super Quest #23](/images/lop1/combine_x_1712/q23.svg)\n\n👑 **Super Quest #23:** Three Candy Bags! Find **$x$**: **$x \\times 8 - x \\times 3 + x = 654$**', options: [{ id: 'A', text: '19' }, { id: 'B', text: '109' }, { id: 'C', text: '130' }, { id: 'D', text: '107' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times (8 - 3 + 1) = x \\times 6 = 654$. Step 2: $x = 654 \\div 6 = 109$! 👑' },
    { order_index: 24, prompt: '![Super Quest #24](/images/lop1/combine_x_1712/q24.svg)\n\n👑 **Super Quest #24:** Three Candy Bags! Find **$x$**: **$x \\times 9 - x - x \\times 2 = 648$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '104' }, { id: 'C', text: '118' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (9 - 1 - 2) = x \\times 6 = 648$. Step 2: $x = 648 \\div 6 = 108$! 👑' },
    { order_index: 25, prompt: '![Boss Quest #25](/images/lop1/combine_x_1712/q25.svg)\n\n👑 **Boss Quest #25:** Combine + Simplify Right Side! Find **$x$**: **$x \\times 4 + x \\times 2 = 420 + 210$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '95' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times 6 = 630$. Step 2: $x = 630 \\div 6 = 105$! 👑' },
    { order_index: 26, prompt: '![Boss Quest #26](/images/lop1/combine_x_1712/q26.svg)\n\n👑 **Boss Quest #26:** Combine + Simplify Right Side! Find **$x$**: **$x \\times 7 - x \\times 3 = 800 - 360$**', options: [{ id: 'A', text: '100' }, { id: 'B', text: '110' }, { id: 'C', text: '120' }, { id: 'D', text: '105' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times 4 = 440$. Step 2: $x = 440 \\div 4 = 110$! 👑' },
    { order_index: 27, prompt: '![Boss Quest #27](/images/lop1/combine_x_1712/q27.svg)\n\n👑 **Boss Quest #27:** Combine + Simplify Right Side! Find **$x$**: **$x \\times 5 + x = 900 - 252$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '104' }, { id: 'C', text: '108' }, { id: 'D', text: '118' }], correct_option_id: 'C', explanation: 'Step 1: $x \\times (5 + 1) = x \\times 6 = 648$. Step 2: $x = 648 \\div 6 = 108$! 👑' },
    { order_index: 28, prompt: '![Final Boss #28](/images/lop1/combine_x_1712/q28.svg)\n\n👑 **Final Boss #28 (Grand Crown):** Find **$x$**: **$x \\times 8 - x = 455 + 280$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '115' }, { id: 'C', text: '95' }, { id: 'D', text: '105' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times (8 - 1) = x \\times 7 = 735$. Step 2: $x = 735 \\div 7 = 105$! Candy Bag Master Crown unlocked! 👑🍬✨' },
  ];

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
        'Hello Princess An Lake! Today is a fun algebra adventure: x appears TWO (or THREE!) times in one equation! Think of x as Magic Candy Bags, watch out for the Lone x = x × 1 trap, and conquer all 28 quests! 🍬👑✨',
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

  console.log('✓ Successfully seeded Magic Candy Bags: Combining x (17/12/2026, 28 Quests) for an_lake!');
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
