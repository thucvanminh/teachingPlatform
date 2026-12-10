const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🔹 Seeding LV 1 Mastery: Simplify Right Side First (10/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-10T00:00:00.000Z');

  // Clean up any existing 2026-12-10 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-10, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🔹 LV 1 MASTERY: SIMPLIFY THE RIGHT SIDE FIRST!
**Step-by-Step Guide for Princess an_lake • 10/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-lv1-1012/index.html\`

---

### 📖 1. The 3-Step LV 1 Rhythm (Zero Remainders!)
Whenever the right side of $=$ has a calculation ($+, -, \\times, \\div$), **do NOT touch $x$ yet!**
1. **Step 1:** Calculate the right side into **ONE clean number**.
2. **Step 2:** Use your **Magic Triangle** to find $x$ (only multiply when $x$ is on TOP in $x \\div a = ?$; divide when $x$ is at the BOTTOM!).
3. **Step 3:** Plug $x$ back in to **Check** both sides!

![LV 1 Master Rule: Simplify the Right Side First!](/images/lop1/find_x_lv1_1012/lecture_find_x_lv1_1012.svg)

---

### 🗝️ 2. Worked Examples (All 4 Right-Side Types)

| Type | Equation | Step 1 (Right Side) | Step 2 (Find $x$) | Check |
| :--- | :--- | :--- | :--- | :--- |
| **Add (+)** | $x \\times 4 = 128 + 152$ | $x \\times 4 = 280$ | $x = 280 \\div 4 = \\mathbf{70}$ | $70 \\times 4 = 280$ ✓ |
| **Divide (÷)** | $x \\div 4 = 360 \\div 3$ | $x \\div 4 = 120$ | $x = 120 \\times 4 = \\mathbf{480}$ | $480 \\div 4 = 120$ ✓ |
| **Subtract (−) Trap** | $840 \\div x = 25 - 18$ | $840 \\div x = 7$ | $x = 840 \\div 7 = \\mathbf{120}$ | $840 \\div 120 = 7$ ✓ |
| **Multiply (×)** | $5 \\times x = 135 \\times 2$ | $5 \\times x = 270$ | $x = 270 \\div 5 = \\mathbf{54}$ | $5 \\times 54 = 270$ ✓ |

Click **"Khám Phá Bài Học 🎈"** to review the detailed Step-by-Step Guide, then click **"Làm Bài Tập Ngay 🚀"** to conquer all **20 LV 1 Magic Quests**! 🔹🔺👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'LV 1 Mastery: Simplify Right Side First! (20 Find-x Quests • 10/12)',
      description:
        '20 focused LV 1 Find-x quests (simplify right side with +, -, ×, ÷ first, then solve ×/÷ with Magic Triangle; 100% exact division) for Princess An Lake on 10/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'LV 1 Magic Triangle Arena: 20 Simplify-Right-Side Quests 🔹👑',
      instructions:
        'Princess An Lake, always compute the right side first to find ?, then cover x in the Magic Triangle to solve! Every division is 100% exact.',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_lv1_1012/q01.svg)\n\n🔹 **Quest #1:** Find **$x$** in: **$x \\times 4 = 128 + 152$**', options: [{ id: 'A', text: '60' }, { id: 'B', text: '80' }, { id: 'C', text: '70' }, { id: 'D', text: '75' }], correct_option_id: 'C', explanation: 'Step 1: $128 + 152 = 280$. Step 2: $x = 280 \\div 4 = 70$! 🔹' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_lv1_1012/q02.svg)\n\n🔹 **Quest #2:** Find **$x$** in: **$x \\div 3 = 64 + 56$**', options: [{ id: 'A', text: '360' }, { id: 'B', text: '340' }, { id: 'C', text: '380' }, { id: 'D', text: '120' }], correct_option_id: 'A', explanation: 'Step 1: $64 + 56 = 120$. Step 2: $x = 120 \\times 3 = 360$! 🔹' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_lv1_1012/q03.svg)\n\n⚠️ **Quest #3:** Find **$x$** in: **$840 \\div x = 25 - 18$**', options: [{ id: 'A', text: '110' }, { id: 'B', text: '130' }, { id: 'C', text: '12' }, { id: 'D', text: '120' }], correct_option_id: 'D', explanation: 'Step 1: $25 - 18 = 7$. Step 2: $x = 840 \\div 7 = 120$! ⚠️' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_lv1_1012/q04.svg)\n\n🔹 **Quest #4:** Find **$x$** in: **$5 \\times x = 135 \\times 2$**', options: [{ id: 'A', text: '52' }, { id: 'B', text: '54' }, { id: 'C', text: '56' }, { id: 'D', text: '58' }], correct_option_id: 'B', explanation: 'Step 1: $135 \\times 2 = 270$. Step 2: $x = 270 \\div 5 = 54$! 🔹' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_lv1_1012/q05.svg)\n\n🔹 **Quest #5:** Find **$x$** in: **$x \\times 6 = 500 - 140$**', options: [{ id: 'A', text: '50' }, { id: 'B', text: '70' }, { id: 'C', text: '60' }, { id: 'D', text: '65' }], correct_option_id: 'C', explanation: 'Step 1: $500 - 140 = 360$. Step 2: $x = 360 \\div 6 = 60$! 🔹' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_lv1_1012/q06.svg)\n\n🔹 **Quest #6:** Find **$x$** in: **$x \\div 4 = 360 \\div 3$**', options: [{ id: 'A', text: '460' }, { id: 'B', text: '480' }, { id: 'C', text: '500' }, { id: 'D', text: '120' }], correct_option_id: 'B', explanation: 'Step 1: $360 \\div 3 = 120$. Step 2: $x = 120 \\times 4 = 480$! 🔹' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_lv1_1012/q07.svg)\n\n⚠️ **Quest #7:** Find **$x$** in: **$630 \\div x = 27 \\div 3$**', options: [{ id: 'A', text: '70' }, { id: 'B', text: '60' }, { id: 'C', text: '80' }, { id: 'D', text: '75' }], correct_option_id: 'A', explanation: 'Step 1: $27 \\div 3 = 9$. Step 2: $x = 630 \\div 9 = 70$! ⚠️' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_lv1_1012/q08.svg)\n\n🔹 **Quest #8:** Find **$x$** in: **$3 \\times x = 185 + 142$**', options: [{ id: 'A', text: '19' }, { id: 'B', text: '119' }, { id: 'C', text: '108' }, { id: 'D', text: '109' }], correct_option_id: 'D', explanation: 'Step 1: $185 + 142 = 327$. Step 2: $x = 327 \\div 3 = 109$! 🔹' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_lv1_1012/q09.svg)\n\n🔹 **Quest #9:** Find **$x$** in: **$x \\times 7 = 850 - 122$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '114' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct_option_id: 'C', explanation: 'Step 1: $850 - 122 = 728$. Step 2: $x = 728 \\div 7 = 104$! 🔹' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_lv1_1012/q10.svg)\n\n🔹 **Quest #10:** Find **$x$** in: **$x \\div 6 = 210 - 95$**', options: [{ id: 'A', text: '690' }, { id: 'B', text: '660' }, { id: 'C', text: '680' }, { id: 'D', text: '700' }], correct_option_id: 'A', explanation: 'Step 1: $210 - 95 = 115$. Step 2: $x = 115 \\times 6 = 690$! 🔹' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_lv1_1012/q11.svg)\n\n⚠️ **Quest #11:** Find **$x$** in: **$920 \\div x = 40 - 32$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '125' }, { id: 'C', text: '110' }, { id: 'D', text: '115' }], correct_option_id: 'D', explanation: 'Step 1: $40 - 32 = 8$. Step 2: $x = 920 \\div 8 = 115$! ⚠️' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_lv1_1012/q12.svg)\n\n🔹 **Quest #12:** Find **$x$** in: **$4 \\times x = 208 \\times 2$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '104' }, { id: 'C', text: '114' }, { id: 'D', text: '102' }], correct_option_id: 'B', explanation: 'Step 1: $208 \\times 2 = 416$. Step 2: $x = 416 \\div 4 = 104$! 🔹' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_lv1_1012/q13.svg)\n\n🔹 **Quest #13:** Find **$x$** in: **$x \\times 5 = 265 + 270$**', options: [{ id: 'A', text: '107' }, { id: 'B', text: '17' }, { id: 'C', text: '117' }, { id: 'D', text: '105' }], correct_option_id: 'A', explanation: 'Step 1: $265 + 270 = 535$. Step 2: $x = 535 \\div 5 = 107$! 🔹' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_lv1_1012/q14.svg)\n\n🔹 **Quest #14:** Find **$x$** in: **$x \\div 5 = 540 \\div 4$**', options: [{ id: 'A', text: '650' }, { id: 'B', text: '665' }, { id: 'C', text: '675' }, { id: 'D', text: '685' }], correct_option_id: 'C', explanation: 'Step 1: $540 \\div 4 = 135$. Step 2: $x = 135 \\times 5 = 675$! 🔹' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_lv1_1012/q15.svg)\n\n⚠️ **Quest #15:** Find **$x$** in: **$756 \\div x = 42 \\div 6$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '118' }, { id: 'C', text: '106' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $42 \\div 6 = 7$. Step 2: $x = 756 \\div 7 = 108$! ⚠️' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_lv1_1012/q16.svg)\n\n🔹 **Quest #16:** Find **$x$** in: **$8 \\times x = 950 - 110$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'B', explanation: 'Step 1: $950 - 110 = 840$. Step 2: $x = 840 \\div 8 = 105$! 🔹' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_lv1_1012/q17.svg)\n\n🔹 **Quest #17:** Find **$x$** in: **$x \\div 7 = 48 + 64$**', options: [{ id: 'A', text: '774' }, { id: 'B', text: '794' }, { id: 'C', text: '784' }, { id: 'D', text: '764' }], correct_option_id: 'C', explanation: 'Step 1: $48 + 64 = 112$. Step 2: $x = 112 \\times 7 = 784$! 🔹' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_lv1_1012/q18.svg)\n\n⚠️ **Quest #18:** Find **$x$** in: **$648 \\div x = 15 - 9$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct_option_id: 'A', explanation: 'Step 1: $15 - 9 = 6$. Step 2: $x = 648 \\div 6 = 108$! ⚠️' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_lv1_1012/q19.svg)\n\n🔹 **Quest #19:** Find **$x$** in: **$x \\times 9 = 315 \\times 3$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '115' }, { id: 'C', text: '106' }, { id: 'D', text: '105' }], correct_option_id: 'D', explanation: 'Step 1: $315 \\times 3 = 945$. Step 2: $x = 945 \\div 9 = 105$! 🔹' },
    { order_index: 20, prompt: '![Final Quest #20](/images/lop1/find_x_lv1_1012/q20.svg)\n\n👑 **Final Quest #20:** Find **$x$** in: **$960 \\div x = 48 \\div 6$**', options: [{ id: 'A', text: '12' }, { id: 'B', text: '120' }, { id: 'C', text: '110' }, { id: 'D', text: '130' }], correct_option_id: 'B', explanation: 'Step 1: $48 \\div 6 = 8$. Step 2: $x = 960 \\div 8 = 120$! LV 1 Master Crown unlocked! 👑🔹✨' },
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
        'Hello Princess An Lake! Today we master 20 LV 1 Quests: always simplify the right side into ONE number first, then cover x in the Magic Triangle to solve! Every division is 100% exact! 🔹🔺👑',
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

  console.log('✓ Successfully seeded LV 1 Mastery (10/12/2026) for an_lake!');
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
