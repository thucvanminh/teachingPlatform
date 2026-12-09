const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🏰 Seeding Crystal Tower LV1 & LV2 Find-x (09/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-09T00:00:00.000Z');

  // Clean up any existing 2026-12-09 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-09, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🏰 CRYSTAL TOWER: LEVEL 1 & LEVEL 2 FIND-$x$
**Step-by-Step Guide for Princess an_lake • 09/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-lv2-0912/index.html\`

---

### 📖 1. Climbing Floors 1 to 20 (Zero Remainders!)
Welcome to **Level 1 & Level 2** of the Crystal Tower, Princess **An Lake** 👸🏰!  
Every single equation today takes **2 clean steps** and has **100% exact division (no remainders!)**:
* **Floors 1–8 (LV 1):** Simplify the right-hand side first!
* **Floors 9–20 (LV 2):** Draw a box around **$[\\times / \\div]$**, peel the outer **$+$ or $-$** layer first, then unlock $x$!

![Crystal Tower Guide: Level 1 & Level 2 Find-x](/images/lop1/find_x_lv2_0912/lecture_find_x_lv2_0912.svg)

---

### 🗝️ 2. Quick Reference Table (LV 1 & LV 2)

| Level | Equation Pattern | Step 1 | Step 2 | Check |
| :--- | :--- | :--- | :--- | :--- |
| **LV 1** | $x \\times 6 = 145 + 215$ | $145 + 215 = 360 \\implies x \\times 6 = 360$ | $x = 360 \\div 6 = \\mathbf{60}$ | $60 \\times 6 = 360$ ✓ |
| **LV 1** | $960 \\div x = 32 - 24$ | $32 - 24 = 8 \\implies 960 \\div x = 8$ | $x = 960 \\div 8 = \\mathbf{120}$ | $960 \\div 120 = 8$ ✓ |
| **LV 2** | $x \\times 4 + 135 = 555$ | $[x \\times 4] = 555 - 135 = 420$ | $x = 420 \\div 4 = \\mathbf{105}$ | $105 \\times 4 + 135 = 555$ ✓ |
| **LV 2 Trap** | $800 - x \\times 5 = 275$ | $[x \\times 5] = 800 - 275 = 525$ | $x = 525 \\div 5 = \\mathbf{105}$ | $800 - 525 = 275$ ✓ |
| **LV 2 Trap** | $900 - 720 \\div x = 810$ | $[720 \\div x] = 900 - 810 = 90$ | $x = 720 \\div 90 = \\mathbf{8}$ | $900 - 90 = 810$ ✓ |

---

### 🎮 Ready to Climb?
Click **"Khám Phá Bài Học 🎈"** to practice with the **Layer-Peeling Wand**, then click **"Làm Bài Tập Ngay 🚀"** to conquer all **20 Crystal Tower Floors**! 🏰💎👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Crystal Tower: Level 1 & Level 2 Find-x (20 Floors • 09/12)',
      description:
        'Focused LV1 (simplify right side) & LV2 (peel outer layer, subtraction traps, hidden divisor) Find-x lesson with 100% exact division for Princess An Lake on 09/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Crystal Tower Arena: 20 LV1 & LV2 Find-x Floors 🏰👑',
      instructions:
        'Princess An Lake, simplify the right side first (Floors 1–8) or put a box around [× / ÷] and peel the outer layer (Floors 9–20). Every division is exact — check your answer!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Floor 1](/images/lop1/find_x_lv2_0912/q01.svg)\n\n🔹 **Floor 1:** Find **$x$** in: **$x \\times 6 = 145 + 215$**', options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '70' }, { id: 'D', text: '65' }], correct_option_id: 'B', explanation: 'Step 1: $145 + 215 = 360$. Step 2: $x = 360 \\div 6 = 60$! 🔹' },
    { order_index: 2, prompt: '![Floor 2](/images/lop1/find_x_lv2_0912/q02.svg)\n\n🔹 **Floor 2:** Find **$x$** in: **$x \\div 5 = 420 \\div 3$**', options: [{ id: 'A', text: '600' }, { id: 'B', text: '650' }, { id: 'C', text: '750' }, { id: 'D', text: '700' }], correct_option_id: 'D', explanation: 'Step 1: $420 \\div 3 = 140$. Step 2: $x = 140 \\times 5 = 700$! 🔹' },
    { order_index: 3, prompt: '![Floor 3](/images/lop1/find_x_lv2_0912/q03.svg)\n\n🔹 **Floor 3:** Find **$x$** in: **$960 \\div x = 32 - 24$**', options: [{ id: 'A', text: '120' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '12' }], correct_option_id: 'A', explanation: 'Step 1: $32 - 24 = 8$. Step 2: $x = 960 \\div 8 = 120$! 🔹' },
    { order_index: 4, prompt: '![Floor 4](/images/lop1/find_x_lv2_0912/q04.svg)\n\n🔹 **Floor 4:** Find **$x$** in: **$4 \\times x = 156 \\times 2$**', options: [{ id: 'A', text: '74' }, { id: 'B', text: '82' }, { id: 'C', text: '78' }, { id: 'D', text: '76' }], correct_option_id: 'C', explanation: 'Step 1: $156 \\times 2 = 312$. Step 2: $x = 312 \\div 4 = 78$! 🔹' },
    { order_index: 5, prompt: '![Floor 5](/images/lop1/find_x_lv2_0912/q05.svg)\n\n🔹 **Floor 5:** Find **$x$** in: **$x \\times 5 = 650 - 125$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '100' }], correct_option_id: 'B', explanation: 'Step 1: $650 - 125 = 525$. Step 2: $x = 525 \\div 5 = 105$! 🔹' },
    { order_index: 6, prompt: '![Floor 6](/images/lop1/find_x_lv2_0912/q06.svg)\n\n🔹 **Floor 6:** Find **$x$** in: **$x \\div 4 = 85 + 40$**', options: [{ id: 'A', text: '500' }, { id: 'B', text: '480' }, { id: 'C', text: '520' }, { id: 'D', text: '125' }], correct_option_id: 'A', explanation: 'Step 1: $85 + 40 = 125$. Step 2: $x = 125 \\times 4 = 500$! 🔹' },
    { order_index: 7, prompt: '![Floor 7](/images/lop1/find_x_lv2_0912/q07.svg)\n\n🔹 **Floor 7:** Find **$x$** in: **$720 \\div x = 18 \\div 3$**', options: [{ id: 'A', text: '12' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '120' }], correct_option_id: 'D', explanation: 'Step 1: $18 \\div 3 = 6$. Step 2: $x = 720 \\div 6 = 120$! 🔹' },
    { order_index: 8, prompt: '![Floor 8](/images/lop1/find_x_lv2_0912/q08.svg)\n\n🔹 **Floor 8:** Find **$x$** in: **$3 \\times x = 124 + 194$**', options: [{ id: 'A', text: '16' }, { id: 'B', text: '116' }, { id: 'C', text: '106' }, { id: 'D', text: '104' }], correct_option_id: 'C', explanation: 'Step 1: $124 + 194 = 318$. Step 2: $x = 318 \\div 3 = 106$! 🔹' },
    { order_index: 9, prompt: '![Floor 9](/images/lop1/find_x_lv2_0912/q09.svg)\n\n💖 **Floor 9:** Find **$x$** in: **$x \\times 4 + 135 = 555$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 4] = 555 - 135 = 420$. Step 2: $x = 420 \\div 4 = 105$! 💖' },
    { order_index: 10, prompt: '![Floor 10](/images/lop1/find_x_lv2_0912/q10.svg)\n\n💖 **Floor 10:** Find **$x$** in: **$x \\div 3 - 45 = 115$**', options: [{ id: 'A', text: '210' }, { id: 'B', text: '450' }, { id: 'C', text: '460' }, { id: 'D', text: '480' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\div 3] = 115 + 45 = 160$. Step 2: $x = 160 \\times 3 = 480$! 💖' },
    { order_index: 11, prompt: '![Floor 11](/images/lop1/find_x_lv2_0912/q11.svg)\n\n⚠️ **Floor 11:** Subtraction Trap! Find **$x$** in: **$800 - x \\times 5 = 275$**', options: [{ id: 'A', text: '115' }, { id: 'B', text: '105' }, { id: 'C', text: '95' }, { id: 'D', text: '100' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\times 5] = 800 - 275 = 525$. Step 2: $x = 525 \\div 5 = 105$! ⚠️' },
    { order_index: 12, prompt: '![Floor 12](/images/lop1/find_x_lv2_0912/q12.svg)\n\n⚠️ **Floor 12:** Find **$x$** in: **$640 - x \\div 4 = 515$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '125' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 4] = 640 - 515 = 125$. Step 2: $x = 125 \\times 4 = 500$! ⚠️' },
    { order_index: 13, prompt: '![Floor 13](/images/lop1/find_x_lv2_0912/q13.svg)\n\n💖 **Floor 13:** Find **$x$** in: **$325 + 630 \\div x = 430$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct_option_id: 'A', explanation: 'Step 1: $[630 \\div x] = 430 - 325 = 105$. Step 2: $x = 630 \\div 105 = 6$! 💖' },
    { order_index: 14, prompt: '![Floor 14](/images/lop1/find_x_lv2_0912/q14.svg)\n\n⚠️ **Floor 14:** Hidden Divisor Trap! Find **$x$** in: **$900 - 720 \\div x = 810$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct_option_id: 'D', explanation: 'Step 1: $[720 \\div x] = 900 - 810 = 90$. Step 2: $x = 720 \\div 90 = 8$! ⚠️' },
    { order_index: 15, prompt: '![Floor 15](/images/lop1/find_x_lv2_0912/q15.svg)\n\n💖 **Floor 15:** Find **$x$** in: **$x \\times 6 - 120 = 540$**', options: [{ id: 'A', text: '70' }, { id: 'B', text: '110' }, { id: 'C', text: '100' }, { id: 'D', text: '120' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\times 6] = 540 + 120 = 660$. Step 2: $x = 660 \\div 6 = 110$! 💖' },
    { order_index: 16, prompt: '![Floor 16](/images/lop1/find_x_lv2_0912/q16.svg)\n\n💖 **Floor 16:** Find **$x$** in: **$240 + x \\div 5 = 360$**', options: [{ id: 'A', text: '500' }, { id: 'B', text: '550' }, { id: 'C', text: '600' }, { id: 'D', text: '120' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 5] = 360 - 240 = 120$. Step 2: $x = 120 \\times 5 = 600$! 💖' },
    { order_index: 17, prompt: '![Floor 17](/images/lop1/find_x_lv2_0912/q17.svg)\n\n⚠️ **Floor 17:** Subtraction Trap! Find **$x$** in: **$750 - x \\times 3 = 426$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '104' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 3] = 750 - 426 = 324$. Step 2: $x = 324 \\div 3 = 108$! ⚠️' },
    { order_index: 18, prompt: '![Floor 18](/images/lop1/find_x_lv2_0912/q18.svg)\n\n⚠️ **Floor 18:** Find **$x$** in: **$500 - x \\div 6 = 415$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '510' }, { id: 'C', text: '540' }, { id: 'D', text: '85' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\div 6] = 500 - 415 = 85$. Step 2: $x = 85 \\times 6 = 510$! ⚠️' },
    { order_index: 19, prompt: '![Floor 19](/images/lop1/find_x_lv2_0912/q19.svg)\n\n💖 **Floor 19:** Find **$x$** in: **$180 + 840 \\div x = 300$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '8' }, { id: 'C', text: '9' }, { id: 'D', text: '7' }], correct_option_id: 'D', explanation: 'Step 1: $[840 \\div x] = 300 - 180 = 120$. Step 2: $x = 840 \\div 120 = 7$! 💖' },
    { order_index: 20, prompt: '![Final Floor #20](/images/lop1/find_x_lv2_0912/q20.svg)\n\n👑 **Final Floor #20:** Find **$x$** in: **$950 - 936 \\div x = 638$**', options: [{ id: 'A', text: '3' }, { id: 'B', text: '4' }, { id: 'C', text: '2' }, { id: 'D', text: '6' }], correct_option_id: 'A', explanation: 'Step 1: $[936 \\div x] = 950 - 638 = 312$. Step 2: $x = 936 \\div 312 = 3$! Grand Crown unlocked! 👑🏰✨' },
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
        'Hello Princess An Lake! Today we climb Floors 1–20 of the Crystal Tower: Simplify the right side (LV 1) and put a box around [× / ÷] to peel the outer layer (LV 2). Every division is exact! 🏰💎👑',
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

  console.log('✓ Successfully seeded Crystal Tower LV1 & LV2 (09/12/2026) for an_lake!');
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
