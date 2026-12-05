const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🔺 Seeding Magic Triangle Lab: Finding x with × and ÷ (05/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-05T00:00:00.000Z');

  // Clean up any existing 2026-12-05 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-05, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🔺 MAGIC TRIANGLE LAB: FINDING $x$ WITH $\\times$ AND $\\div$
**Step-by-Step Guide & Interactive Web Lab for Princess an_lake • 05/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-0512/index.html\`

---

### 📖 1. The Secret of the Magic Triangle
Hello Princess **An Lake** 👸🔺!  
Whenever you need to **find $x$** in a multiplication ($\\times$) or division ($\\div$) equation, just place the **BIG TOTAL** on **TOP** of the triangle and the two smaller numbers at the **BOTTOM**:
* In **Multiplication** ($a \\times b = \\text{BIG}$): the **Product** is the BIG total on TOP.
* In **Division** ($\\text{BIG} \\div a = b$): the **Dividend** (first number) is the BIG total on TOP.

👉 **Cover $x$ with your finger!**
* If the remaining two numbers are **side-by-side** (at the bottom) $\\implies$ **MULTIPLY ($\\times$)**!
* If one number is **on TOP of the other** $\\implies$ **DIVIDE ($\\div$)**!

![The Magic Triangle: Cover x to See the Rule](/images/lop1/find_x_0512/lecture_find_x_0512.svg)

---

### 🗝️ 2. Detailed Guide to All 3 Core Types + Bonus Tricks

| Type | Equation Form | Where is $x$? | Formula to Find $x$ | Worked Example + Check |
| :--- | :--- | :--- | :--- | :--- |
| **Type 1: Unknown Factor** | $x \\times a = \\text{BIG}$ or $a \\times x = \\text{BIG}$ | **BOTTOM** | $x = \\text{BIG} \\div a$ | $x \\times 4 = 84 \\implies x = 84 \\div 4 = \\mathbf{21}$ *(Check: $21 \\times 4 = 84$ ✓)* |
| **Type 2: Unknown Dividend** | $x \\div a = b$ | **TOP (BIG)** | $x = b \\times a$ | $x \\div 4 = 125 \\implies x = 125 \\times 4 = \\mathbf{500}$ *(Check: $500 \\div 4 = 125$ ✓)* |
| **Type 3: Unknown Divisor ⚠️** | $\\text{BIG} \\div x = b$ | **BOTTOM** | $x = \\text{BIG} \\div b$ | $824 \\div x = 4 \\implies x = 824 \\div 4 = \\mathbf{206}$ *(Check: $824 \\div 206 = 4$ ✓)* |
| **Bonus A: With Remainder** | $x \\div a = b \\text{ (R } r)$ | **TOP (BIG)** | $x = (b \\times a) + r$ | $x \\div 4 = 115 \\text{ (R } 3) \\implies x = 115 \\times 4 + 3 = \\mathbf{463}$ |
| **Bonus B: Simplify Right Side** | $x \\times 5 = 240 + 110$ | Simplify first! | $x \\times 5 = 350 \\implies x = 350 \\div 5$ | $x = \\mathbf{70}$ *(Check: $70 \\times 5 = 350 = 240 + 110$ ✓)* |

---

### 🧪 3. Try the Interactive "Cover-the-$x$" Web Lab!
Click **"Khám Phá Bài Học 🎈"** to open the **Interactive Magic Triangle Lab** (Tab 2) — tap **$x$** inside the live triangle to cover it with a golden star, choose **Multiply** or **Divide**, type your answer, and watch the auto-checker verify it! 🔺✨👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Magic Triangle Lab: Finding x with Multiplication & Division (20 Quests • 05/12)',
      description:
        'Detailed step-by-step Magic Triangle guide, hands-on Interactive Cover-the-x Web Lab, and 20 Find-x quests in multiplication & division for Princess An Lake on 05/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Magic Triangle Arena: 20 Find-x Quests (× and ÷) 🔺👑',
      instructions:
        'Princess An Lake, look at the Magic Triangle beside each equation, cover x with your finger to see whether to Multiply (×) or Divide (÷), and pick the right value for x!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_0512/q01.svg)\n\n🔺 **Quest #1:** Find **$x$** in: **$x \\times 4 = 84$**', options: [{ id: 'A', text: '20' }, { id: 'B', text: '22' }, { id: 'C', text: '21' }, { id: 'D', text: '24' }], correct_option_id: 'C', explanation: '$x$ is at the bottom $\\implies x = 84 \\div 4 = 21$. Check: $21 \\times 4 = 84$! 🔺' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_0512/q02.svg)\n\n🔺 **Quest #2:** Find **$x$** in: **$x \\div 5 = 18$**', options: [{ id: 'A', text: '90' }, { id: 'B', text: '85' }, { id: 'C', text: '95' }, { id: 'D', text: '80' }], correct_option_id: 'A', explanation: '$x$ is on top (BIG) $\\implies x = 18 \\times 5 = 90$. Check: $90 \\div 5 = 18$! 🔺' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_0512/q03.svg)\n\n⚠️ **Quest #3:** Find **$x$** in: **$96 \\div x = 3$**', options: [{ id: 'A', text: '288' }, { id: 'B', text: '33' }, { id: 'C', text: '31' }, { id: 'D', text: '32' }], correct_option_id: 'D', explanation: '$x$ is at the bottom (Divisor) $\\implies x = 96 \\div 3 = 32$. Check: $96 \\div 32 = 3$! ⚠️' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_0512/q04.svg)\n\n🔺 **Quest #4:** Find **$x$** in: **$6 \\times x = 138$**', options: [{ id: 'A', text: '22' }, { id: 'B', text: '23' }, { id: 'C', text: '24' }, { id: 'D', text: '21' }], correct_option_id: 'B', explanation: '$x$ is at the bottom $\\implies x = 138 \\div 6 = 23$. Check: $6 \\times 23 = 138$! 🔺' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_0512/q05.svg)\n\n🔺 **Quest #5:** Find **$x$** in: **$x \\div 4 = 125$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '490' }], correct_option_id: 'C', explanation: '$x$ is on top (BIG) $\\implies x = 125 \\times 4 = 500$. Check: $500 \\div 4 = 125$! 🔺' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_0512/q06.svg)\n\n⚠️ **Quest #6:** Find **$x$** in: **$648 \\div x = 6$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '108' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct_option_id: 'B', explanation: '$x$ is at the bottom $\\implies x = 648 \\div 6 = 108$ (watch the $0$ in the tens place!). ⚠️' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_0512/q07.svg)\n\n🔺 **Quest #7:** Find **$x$** in: **$x \\times 3 = 618$**', options: [{ id: 'A', text: '206' }, { id: 'B', text: '26' }, { id: 'C', text: '216' }, { id: 'D', text: '204' }], correct_option_id: 'A', explanation: '$x$ is at the bottom $\\implies x = 618 \\div 3 = 206$! 🔺' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_0512/q08.svg)\n\n🔺 **Quest #8:** Find **$x$** in: **$x \\div 7 = 109$**', options: [{ id: 'A', text: '753' }, { id: 'B', text: '773' }, { id: 'C', text: '703' }, { id: 'D', text: '763' }], correct_option_id: 'D', explanation: '$x$ is on top (BIG) $\\implies x = 109 \\times 7 = 763$! 🔺' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_0512/q09.svg)\n\n⚠️ **Quest #9:** Find **$x$** in: **$824 \\div x = 4$**', options: [{ id: 'A', text: '26' }, { id: 'B', text: '216' }, { id: 'C', text: '206' }, { id: 'D', text: '204' }], correct_option_id: 'C', explanation: '$x$ is at the bottom $\\implies x = 824 \\div 4 = 206$! ⚠️' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_0512/q10.svg)\n\n🔺 **Quest #10:** Find **$x$** in: **$5 \\times x = 545$**', options: [{ id: 'A', text: '109' }, { id: 'B', text: '19' }, { id: 'C', text: '119' }, { id: 'D', text: '108' }], correct_option_id: 'A', explanation: '$x$ is at the bottom $\\implies x = 545 \\div 5 = 109$! 🔺' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_0512/q11.svg)\n\n💎 **Quest #11:** Find **$x$** in: **$x \\div 4 = 115 \\text{ (Remainder } 3)$**', options: [{ id: 'A', text: '460' }, { id: 'B', text: '457' }, { id: 'C', text: '464' }, { id: 'D', text: '463' }], correct_option_id: 'D', explanation: '$x = (115 \\times 4) + 3 = 460 + 3 = 463$! 💎' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_0512/q12.svg)\n\n⚠️ **Quest #12:** Find **$x$** in: **$735 \\div x = 7$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'B', explanation: '$x$ is at the bottom $\\implies x = 735 \\div 7 = 105$! ⚠️' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_0512/q13.svg)\n\n🔺 **Quest #13:** Find **$x$** in: **$x \\times 8 = 864$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct_option_id: 'A', explanation: '$x$ is at the bottom $\\implies x = 864 \\div 8 = 108$! 🔺' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_0512/q14.svg)\n\n💎 **Quest #14:** Find **$x$** in: **$x \\div 6 = 132 \\text{ (Remainder } 5)$**', options: [{ id: 'A', text: '792' }, { id: 'B', text: '798' }, { id: 'C', text: '797' }, { id: 'D', text: '787' }], correct_option_id: 'C', explanation: '$x = (132 \\times 6) + 5 = 792 + 5 = 797$! 💎' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_0512/q15.svg)\n\n⚠️ **Quest #15:** Find **$x$** in: **$954 \\div x = 9$**', options: [{ id: 'A', text: '16' }, { id: 'B', text: '116' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct_option_id: 'D', explanation: '$x$ is at the bottom $\\implies x = 954 \\div 9 = 106$! ⚠️' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_0512/q16.svg)\n\n⭐ **Quest #16:** Simplify the right side first! Find **$x$** in: **$x \\times 5 = 240 + 110$**', options: [{ id: 'A', text: '60' }, { id: 'B', text: '70' }, { id: 'C', text: '80' }, { id: 'D', text: '75' }], correct_option_id: 'B', explanation: 'Step 1: $240 + 110 = 350$. Step 2: $x \\times 5 = 350 \\implies x = 350 \\div 5 = 70$! ⭐' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_0512/q17.svg)\n\n⭐ **Quest #17:** Simplify the right side first! Find **$x$** in: **$x \\div 4 = 200 - 85$**', options: [{ id: 'A', text: '440' }, { id: 'B', text: '480' }, { id: 'C', text: '460' }, { id: 'D', text: '450' }], correct_option_id: 'C', explanation: 'Step 1: $200 - 85 = 115$. Step 2: $x \\div 4 = 115 \\implies x = 115 \\times 4 = 460$! ⭐' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_0512/q18.svg)\n\n⭐ **Quest #18:** Simplify the right side first! Find **$x$** in: **$840 \\div x = 12 - 4$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'A', explanation: 'Step 1: $12 - 4 = 8$. Step 2: $840 \\div x = 8 \\implies x = 840 \\div 8 = 105$! ⭐' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_0512/q19.svg)\n\n🧅 **Quest #19:** Two-Step Lock! Find **$x$** in: **$x \\times 6 + 24 = 648$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '14' }, { id: 'C', text: '106' }, { id: 'D', text: '104' }], correct_option_id: 'D', explanation: 'Step 1: $x \\times 6 = 648 - 24 = 624$. Step 2: $x = 624 \\div 6 = 104$! 🧅' },
    { order_index: 20, prompt: '![Final Quest #20](/images/lop1/find_x_0512/q20.svg)\n\n👑 **Final Quest #20:** Find **$x$** in: **$x \\div 8 = 112$** with the **LARGEST possible remainder**.', options: [{ id: 'A', text: '896' }, { id: 'B', text: '903' }, { id: 'C', text: '904' }, { id: 'D', text: '902' }], correct_option_id: 'B', explanation: 'Largest remainder when dividing by $8$ is $7$! So $x = (112 \\times 8) + 7 = 896 + 7 = 903$! 👑🔺✨' },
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
        'Hello Princess An Lake! Today let\'s explore the Interactive Magic Triangle Lab to master Finding x with Multiplication (×) & Division (÷). Tap x in the triangle to cover it, choose × or ÷, and conquer all 20 quests! 🔺✨👑',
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

  console.log('✓ Successfully seeded Magic Triangle Find-x (05/12/2026) for an_lake!');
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
