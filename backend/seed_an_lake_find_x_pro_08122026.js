const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🏰 Seeding Crystal Tower: Find-x Level Up (08/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-08T00:00:00.000Z');

  // Clean up any existing 2026-12-08 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-08, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🏰 CRYSTAL TOWER: FIND-$x$ LEVEL UP! (EXACT DIVISION EDITION)
**Pro Guide for Princess an_lake • 08/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-pro-0812/index.html\`

---

### 📖 1. Welcome to the 20-Floor Crystal Tower!
You already mastered basic Find-$x$ equations! Today we **level up** to multi-step locks, hidden divisors, parentheses, and grouped-$x$ boxes — and every single division is **100% exact (zero remainders!)**.

![4 Pro Strategies to Solve Harder Find-x Equations](/images/lop1/find_x_pro_0812/lecture_find_x_pro_0812.svg)

---

### 🗝️ 2. The 4 Pro Strategies (Step-by-Step Reference)

| Pro Strategy | Equation Pattern | Step 1 | Step 2 | Check |
| :--- | :--- | :--- | :--- | :--- |
| **1. Simplify Right Side** | $x \\times 6 = 145 + 215$ | $145 + 215 = 360 \\implies x \\times 6 = 360$ | $x = 360 \\div 6 = \\mathbf{60}$ | $60 \\times 6 = 360$ ✓ |
| **2. Peel Outer Layer** | $800 - x \\times 5 = 275$ | $x \\times 5 = 800 - 275 = 525$ | $x = 525 \\div 5 = \\mathbf{105}$ | $800 - 525 = 275$ ✓ |
| **3. Parentheses as a Box** | $840 \\div (x - 14) = 7$ | $x - 14 = 840 \\div 7 = 120$ | $x = 120 + 14 = \\mathbf{134}$ | $840 \\div 120 = 7$ ✓ |
| **4. Group Matching $x$!** | $x \\times 3 + x \\times 2 = 625$ | $x \\times (3 + 2) = x \\times 5 = 625$ | $x = 625 \\div 5 = \\mathbf{125}$ | $375 + 250 = 625$ ✓ |

---

### 👑 3. How to Crack a 3-Step Boss Lock
Example: **$(x \\times 4 + 80) \\div 5 = 120$**
1. **Peel $\\div 5$:** $x \\times 4 + 80 = 120 \\times 5 = 600$
2. **Peel $+ 80$:** $x \\times 4 = 600 - 80 = 520$
3. **Peel $\\times 4$:** $x = 520 \\div 4 = \\mathbf{130}$
4. **Always Check:** $(130 \\times 4 + 80) \\div 5 = (520 + 80) \\div 5 = 600 \\div 5 = 120$ ✓

Click **"Khám Phá Bài Học 🎈"** to practice with the **Layer-Peeling Wand**, then climb all **20 Crystal Tower Floors**! 🏰💎👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Crystal Tower: Find-x Level Up! (20 Multi-Step Floors • 08/12)',
      description:
        'Stepped-up Find-x challenge (100% exact division, NO remainders): simplify right side, 2-step & 3-step layer peeling, parentheses as divisor, and grouping matching x terms for Princess An Lake on 08/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Crystal Tower Arena: 20 Level-Up Find-x Floors 🏰👑',
      instructions:
        'Princess An Lake, peel one layer at a time to solve each equation (every division is exact — no remainders!). Write each step neatly and always check your answer!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Floor 1](/images/lop1/find_x_pro_0812/q01.svg)\n\n🔹 **Floor 1:** Find **$x$** in: **$x \\times 6 = 145 + 215$**', options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '70' }, { id: 'D', text: '65' }], correct_option_id: 'B', explanation: 'Step 1: $145 + 215 = 360$. Step 2: $x = 360 \\div 6 = 60$! 🔹' },
    { order_index: 2, prompt: '![Floor 2](/images/lop1/find_x_pro_0812/q02.svg)\n\n🔹 **Floor 2:** Find **$x$** in: **$x \\div 5 = 420 \\div 3$**', options: [{ id: 'A', text: '600' }, { id: 'B', text: '650' }, { id: 'C', text: '750' }, { id: 'D', text: '700' }], correct_option_id: 'D', explanation: 'Step 1: $420 \\div 3 = 140$. Step 2: $x = 140 \\times 5 = 700$! 🔹' },
    { order_index: 3, prompt: '![Floor 3](/images/lop1/find_x_pro_0812/q03.svg)\n\n🔹 **Floor 3:** Find **$x$** in: **$960 \\div x = 32 - 24$**', options: [{ id: 'A', text: '120' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '12' }], correct_option_id: 'A', explanation: 'Step 1: $32 - 24 = 8$. Step 2: $x = 960 \\div 8 = 120$! 🔹' },
    { order_index: 4, prompt: '![Floor 4](/images/lop1/find_x_pro_0812/q04.svg)\n\n🔹 **Floor 4:** Find **$x$** in: **$4 \\times x = 156 \\times 2$**', options: [{ id: 'A', text: '74' }, { id: 'B', text: '82' }, { id: 'C', text: '78' }, { id: 'D', text: '76' }], correct_option_id: 'C', explanation: 'Step 1: $156 \\times 2 = 312$. Step 2: $x = 312 \\div 4 = 78$! 🔹' },
    { order_index: 5, prompt: '![Floor 5](/images/lop1/find_x_pro_0812/q05.svg)\n\n💖 **Floor 5:** Find **$x$** in: **$x \\times 4 + 135 = 555$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'B', explanation: 'Step 1: $x \\times 4 = 555 - 135 = 420$. Step 2: $x = 420 \\div 4 = 105$! 💖' },
    { order_index: 6, prompt: '![Floor 6](/images/lop1/find_x_pro_0812/q06.svg)\n\n💖 **Floor 6:** Find **$x$** in: **$x \\div 3 - 45 = 115$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '210' }, { id: 'C', text: '450' }, { id: 'D', text: '460' }], correct_option_id: 'A', explanation: 'Step 1: $x \\div 3 = 115 + 45 = 160$. Step 2: $x = 160 \\times 3 = 480$! 💖' },
    { order_index: 7, prompt: '![Floor 7](/images/lop1/find_x_pro_0812/q07.svg)\n\n⚠️ **Floor 7:** Subtraction Trap! Find **$x$** in: **$800 - x \\times 5 = 275$**', options: [{ id: 'A', text: '115' }, { id: 'B', text: '95' }, { id: 'C', text: '100' }, { id: 'D', text: '105' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times 5 = 800 - 275 = 525$. Step 2: $x = 525 \\div 5 = 105$! ⚠️' },
    { order_index: 8, prompt: '![Floor 8](/images/lop1/find_x_pro_0812/q08.svg)\n\n⚠️ **Floor 8:** Find **$x$** in: **$640 - x \\div 4 = 515$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '125' }], correct_option_id: 'C', explanation: 'Step 1: $x \\div 4 = 640 - 515 = 125$. Step 2: $x = 125 \\times 4 = 500$! ⚠️' },
    { order_index: 9, prompt: '![Floor 9](/images/lop1/find_x_pro_0812/q09.svg)\n\n💖 **Floor 9:** Find **$x$** in: **$325 + 630 \\div x = 430$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct_option_id: 'A', explanation: 'Step 1: $630 \\div x = 430 - 325 = 105$. Step 2: $x = 630 \\div 105 = 6$! 💖' },
    { order_index: 10, prompt: '![Floor 10](/images/lop1/find_x_pro_0812/q10.svg)\n\n⚠️ **Floor 10:** Find **$x$** in: **$900 - 720 \\div x = 810$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct_option_id: 'D', explanation: 'Step 1: $720 \\div x = 900 - 810 = 90$. Step 2: $x = 720 \\div 90 = 8$! ⚠️' },
    { order_index: 11, prompt: '![Floor 11](/images/lop1/find_x_pro_0812/q11.svg)\n\n⭐ **Floor 11:** Find **$x$** in: **$(x + 145) \\times 3 = 975$**', options: [{ id: 'A', text: '170' }, { id: 'B', text: '180' }, { id: 'C', text: '190' }, { id: 'D', text: '325' }], correct_option_id: 'B', explanation: 'Step 1: $x + 145 = 975 \\div 3 = 325$. Step 2: $x = 325 - 145 = 180$! ⭐' },
    { order_index: 12, prompt: '![Floor 12](/images/lop1/find_x_pro_0812/q12.svg)\n\n⭐ **Floor 12:** Find **$x$** in: **$(x - 86) \\div 4 = 125$**', options: [{ id: 'A', text: '414' }, { id: 'B', text: '500' }, { id: 'C', text: '586' }, { id: 'D', text: '576' }], correct_option_id: 'C', explanation: 'Step 1: $x - 86 = 125 \\times 4 = 500$. Step 2: $x = 500 + 86 = 586$! ⭐' },
    { order_index: 13, prompt: '![Floor 13](/images/lop1/find_x_pro_0812/q13.svg)\n\n⭐ **Floor 13:** Find **$x$** in: **$(750 - x) \\times 2 = 640$**', options: [{ id: 'A', text: '430' }, { id: 'B', text: '320' }, { id: 'C', text: '420' }, { id: 'D', text: '440' }], correct_option_id: 'A', explanation: 'Step 1: $750 - x = 640 \\div 2 = 320$. Step 2: $x = 750 - 320 = 430$! ⭐' },
    { order_index: 14, prompt: '![Floor 14](/images/lop1/find_x_pro_0812/q14.svg)\n\n⭐ **Floor 14:** Brackets as Divisor! Find **$x$** in: **$840 \\div (x - 14) = 7$**', options: [{ id: 'A', text: '106' }, { id: 'B', text: '120' }, { id: 'C', text: '144' }, { id: 'D', text: '134' }], correct_option_id: 'D', explanation: 'Step 1: $x - 14 = 840 \\div 7 = 120$. Step 2: $x = 120 + 14 = 134$! ⭐' },
    { order_index: 15, prompt: '![Floor 15](/images/lop1/find_x_pro_0812/q15.svg)\n\n⭐ **Floor 15:** Brackets as Divisor! Find **$x$** in: **$960 \\div (x + 28) = 8$**', options: [{ id: 'A', text: '148' }, { id: 'B', text: '92' }, { id: 'C', text: '120' }, { id: 'D', text: '82' }], correct_option_id: 'B', explanation: 'Step 1: $x + 28 = 960 \\div 8 = 120$. Step 2: $x = 120 - 28 = 92$! ⭐' },
    { order_index: 16, prompt: '![Floor 16](/images/lop1/find_x_pro_0812/q16.svg)\n\n💎 **Floor 16 (Pro Trick):** Group matching $x$! Find **$x$** in: **$x \\times 3 + x \\times 2 = 625$**', options: [{ id: 'A', text: '115' }, { id: 'B', text: '135' }, { id: 'C', text: '125' }, { id: 'D', text: '120' }], correct_option_id: 'C', explanation: '3 boxes $+ 2$ boxes $= 5$ boxes $\\implies x \\times 5 = 625 \\implies x = 625 \\div 5 = 125$! 💎' },
    { order_index: 17, prompt: '![Floor 17](/images/lop1/find_x_pro_0812/q17.svg)\n\n💎 **Floor 17 (Pro Trick):** Group matching $x$! Find **$x$** in: **$x \\times 7 - x \\times 3 = 432$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '104' }], correct_option_id: 'A', explanation: '7 boxes $- 3$ boxes $= 4$ boxes $\\implies x \\times 4 = 432 \\implies x = 432 \\div 4 = 108$! 💎' },
    { order_index: 18, prompt: '![Floor 18](/images/lop1/find_x_pro_0812/q18.svg)\n\n👑 **Floor 18 (3-Step Boss):** Find **$x$** in: **$5 \\times (x + 35) - 120 = 630$**', options: [{ id: 'A', text: '150' }, { id: 'B', text: '105' }, { id: 'C', text: '125' }, { id: 'D', text: '115' }], correct_option_id: 'D', explanation: 'Step 1: $5 \\times (x + 35) = 630 + 120 = 750$. Step 2: $x + 35 = 750 \\div 5 = 150$. Step 3: $x = 150 - 35 = 115$! 👑' },
    { order_index: 19, prompt: '![Floor 19](/images/lop1/find_x_pro_0812/q19.svg)\n\n🔮 **Floor 19 (Word Riddle):** Princess An thinks of a secret number **$x$**. She subtracts **45** from it, then multiplies the result by **6** to get **750**. What is **$x$**?', options: [{ id: 'A', text: '125' }, { id: 'B', text: '170' }, { id: 'C', text: '160' }, { id: 'D', text: '180' }], correct_option_id: 'B', explanation: '$(x - 45) \\times 6 = 750 \\implies x - 45 = 750 \\div 6 = 125 \\implies x = 125 + 45 = 170$! 🔮' },
    { order_index: 20, prompt: '![Grand Crown Floor #20](/images/lop1/find_x_pro_0812/q20.svg)\n\n👑 **Grand Crown Floor #20:** Find **$x$** in: **$(x \\times 4 + 80) \\div 5 = 120$**', options: [{ id: 'A', text: '130' }, { id: 'B', text: '120' }, { id: 'C', text: '140' }, { id: 'D', text: '150' }], correct_option_id: 'A', explanation: 'Step 1: $x \\times 4 + 80 = 120 \\times 5 = 600$. Step 2: $x \\times 4 = 600 - 80 = 520$. Step 3: $x = 520 \\div 4 = 130$! Grand Master Crown unlocked! 👑🏰✨' },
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
        'Hello Princess An Lake! Time to Level Up inside the 20-Floor Crystal Tower! Every division today is 100% exact (no remainders) — focus on peeling layers step by step and grouping matching x boxes! 🏰💎👑',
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

  console.log('✓ Successfully seeded Crystal Tower Find-x Pro (08/12/2026) for an_lake!');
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
