const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('💖 Seeding LV 2 Magic Box Detective (25 Quests • 16/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-16T00:00:00.000Z');

  // Clean up any existing 2026-12-16 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-16, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 💖 LV 2 MAGIC BOX DETECTIVE: WRAP, BIG NUMBER & SOLVE!
**Step-by-Step Guided Lesson for Princess an_lake • 16/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-lv2-1612/index.html\`

---

### 🔍 1. The 3 Detective Questions (Before Calculating!)
![Magic Box Detective: 3 Golden Questions](/images/lop1/find_x_lv2_1612/lecture_find_x_lv2_1612.svg)

1. **Wrap $\\times$ or $\\div$ in a Magic Box $[\\dots]$:** What sign is left outside? **Addition ($+$)** or **Subtraction ($-$)**?
2. **Find the BIG Number's position:**
   * In **Addition ($+$):** the **BIG Number** is ALWAYS the **3rd number (Result)**!
   * In **Subtraction ($-$):** the **BIG Number** is ALWAYS the **1st number**!
3. **Do we KNOW the BIG Number yet?**
   * **YES (we know it)** $\\implies$ **Subtract ($-$)** to find the Box!
   * **NO (the Box IS the BIG Number)** $\\implies$ **Add ($+$)** to find the Box!

---

### 👑 2. Today's 25 Quests
* **Quests #1–#20:** Detective Strategy Drills (Wrap type, BIG Number position, Known vs Unknown BIG Number).
* **Quests #21–#25:** 5 Boss Find-$x$ Quests (100% exact division!).
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'LV 2 Magic Box Detective: Wrap, BIG Number & Solve (25 Quests • 16/12)',
      description:
        'Step-by-step interactive 5-slide lesson + 25 quests (20 Detective Strategy drills on wrapping ×/÷, locating the BIG Number, and choosing +/− + 5 full Find-x Boss Quests) for Princess An Lake on 16/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'LV 2 Magic Box Detective Arena: 25 Quests (16/12) 💖👑',
      instructions:
        'Princess An Lake, answer the 20 Detective Strategy Quests (Wrap, BIG Number position, Add or Subtract) first, then unlock x in the 5 Boss Quests!',
      time_limit_minutes: 45,
      max_score: 25.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_lv2_1612/q01.svg)\n\n🔍 **Quest #1:** After wrapping **$[x \\times 3]$**, what type of math problem is **$[x \\times 3] + 120 = 420$**?', options: [{ id: 'A', text: 'Addition (+)' }, { id: 'B', text: 'Subtraction (−)' }, { id: 'C', text: 'Multiplication (×)' }, { id: 'D', text: 'Division (÷)' }], correct_option_id: 'A', explanation: 'The sign outside the Magic Box $[x \\times 3]$ is $+$, so it is an **Addition (+)** problem! 💖' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_lv2_1612/q02.svg)\n\n🔍 **Quest #2:** After wrapping **$[x \\times 4]$**, what type of math problem is **$[x \\times 4] - 80 = 240$**?', options: [{ id: 'A', text: 'Addition (+)' }, { id: 'B', text: 'Subtraction (−)' }, { id: 'C', text: 'Multiplication (×)' }, { id: 'D', text: 'Division (÷)' }], correct_option_id: 'B', explanation: 'The sign outside the Magic Box $[x \\times 4]$ is $-$, so it is a **Subtraction (−)** problem! 💖' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_lv2_1612/q03.svg)\n\n🔍 **Quest #3:** After wrapping **$[x \\div 5]$**, what type of math problem is **$150 + [x \\div 5] = 210$**?', options: [{ id: 'A', text: 'Division (÷)' }, { id: 'B', text: 'Subtraction (−)' }, { id: 'C', text: 'Addition (+)' }, { id: 'D', text: 'Multiplication (×)' }], correct_option_id: 'C', explanation: 'The sign outside the Magic Box $[x \\div 5]$ is $+$, so it is an **Addition (+)** problem! 💖' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_lv2_1612/q04.svg)\n\n🔍 **Quest #4:** After wrapping **$[x \\times 6]$**, what type of math problem is **$750 - [x \\times 6] = 330$**?', options: [{ id: 'A', text: 'Multiplication (×)' }, { id: 'B', text: 'Addition (+)' }, { id: 'C', text: 'Division (÷)' }, { id: 'D', text: 'Subtraction (−)' }], correct_option_id: 'D', explanation: 'The sign outside the Magic Box $[x \\times 6]$ is $-$, so it is a **Subtraction (−)** problem! 💖' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_lv2_1612/q05.svg)\n\n🔍 **Quest #5:** After wrapping **$[x \\div 3]$**, what type of math problem is **$[x \\div 3] + 95 = 185$**?', options: [{ id: 'A', text: 'Addition (+)' }, { id: 'B', text: 'Division (÷)' }, { id: 'C', text: 'Subtraction (−)' }, { id: 'D', text: 'Multiplication (×)' }], correct_option_id: 'A', explanation: 'The sign outside the Magic Box $[x \\div 3]$ is $+$, so it is an **Addition (+)** problem! 💖' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_lv2_1612/q06.svg)\n\n🔍 **Quest #6:** After wrapping **$[240 \\div x]$**, what type of math problem is **$640 - [240 \\div x] = 600$**?', options: [{ id: 'A', text: 'Division (÷)' }, { id: 'B', text: 'Subtraction (−)' }, { id: 'C', text: 'Addition (+)' }, { id: 'D', text: 'Multiplication (×)' }], correct_option_id: 'B', explanation: 'The sign outside the Magic Box $[240 \\div x]$ is $-$, so it is a **Subtraction (−)** problem! 💖' },

    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_lv2_1612/q07.svg)\n\n👑 **Quest #7:** In **$[x \\times 5] + 110 = 460$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '1st number' }, { id: 'B', text: '2nd number' }, { id: 'C', text: '3rd number (Result)' }, { id: 'D', text: 'None of them' }], correct_option_id: 'C', explanation: 'In Addition ($+$), the **BIG Number** is always the **3rd number (Result)** — here it is $460$! 👑' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_lv2_1612/q08.svg)\n\n👑 **Quest #8:** In **$[x \\times 3] - 75 = 165$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '1st number' }, { id: 'B', text: '2nd number' }, { id: 'C', text: '3rd number (Result)' }, { id: 'D', text: 'None of them' }], correct_option_id: 'A', explanation: 'In Subtraction ($-$), the **BIG Number** is always the **1st number** — here it is the Magic Box $[x \\times 3]$! 👑' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_lv2_1612/q09.svg)\n\n👑 **Quest #9:** In **$820 - [x \\times 4] = 340$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '2nd number' }, { id: 'B', text: '3rd number (Result)' }, { id: 'C', text: 'None of them' }, { id: 'D', text: '1st number' }], correct_option_id: 'D', explanation: 'In Subtraction ($-$), the **BIG Number** is always the **1st number** — here it is $820$! 👑' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_lv2_1612/q10.svg)\n\n👑 **Quest #10:** In **$215 + [x \\div 4] = 315$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '1st number' }, { id: 'B', text: '3rd number (Result)' }, { id: 'C', text: '2nd number' }, { id: 'D', text: 'None of them' }], correct_option_id: 'B', explanation: 'In Addition ($+$), the **BIG Number** is always the **3rd number (Result)** — here it is $315$! 👑' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_lv2_1612/q11.svg)\n\n👑 **Quest #11:** In **$[x \\div 6] - 45 = 55$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '3rd number (Result)' }, { id: 'B', text: '2nd number' }, { id: 'C', text: '1st number' }, { id: 'D', text: 'None of them' }], correct_option_id: 'C', explanation: 'In Subtraction ($-$), the **BIG Number** is always the **1st number** — here it is the Magic Box $[x \\div 6]$! 👑' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_lv2_1612/q12.svg)\n\n👑 **Quest #12:** In **$900 - [360 \\div x] = 840$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '1st number' }, { id: 'B', text: '2nd number' }, { id: 'C', text: '3rd number (Result)' }, { id: 'D', text: 'None of them' }], correct_option_id: 'A', explanation: 'In Subtraction ($-$), the **BIG Number** is always the **1st number** — here it is $900$! 👑' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_lv2_1612/q13.svg)\n\n👑 **Quest #13:** In **$[x \\times 2] + 180 = 500$**, which position is the **BIG Number** in?', options: [{ id: 'A', text: '1st number' }, { id: 'B', text: '2nd number' }, { id: 'C', text: 'None of them' }, { id: 'D', text: '3rd number (Result)' }], correct_option_id: 'D', explanation: 'In Addition ($+$), the **BIG Number** is always the **3rd number (Result)** — here it is $500$! 👑' },

    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_lv2_1612/q14.svg)\n\n⚡ **Quest #14:** In **$[x \\times 4] + 130 = 490$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'No, it is the Box ➔ Add (+)' }, { id: 'B', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'C', text: 'Yes, we know it ➔ Add (+)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'B', explanation: 'The BIG Number is $490$ (3rd number — **YES, we know it!**) $\\implies$ **Subtract ($-$)**: $490 - 130 = 360$! ⚡' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_lv2_1612/q15.svg)\n\n⚡ **Quest #15:** In **$[x \\times 5] - 90 = 260$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'No, it is the Box ➔ Add (+)' }, { id: 'B', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'C', text: 'Yes, we know it ➔ Add (+)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'A', explanation: 'In Subtraction, the BIG Number is the 1st number (the Magic Box — **NO, we do not know it!**) $\\implies$ **Add ($+$)**: $260 + 90 = 350$! ⚡' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_lv2_1612/q16.svg)\n\n⚡ **Quest #16:** In **$780 - [x \\times 3] = 420$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'No, it is the Box ➔ Add (+)' }, { id: 'B', text: 'Yes, we know it ➔ Add (+)' }, { id: 'C', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'C', explanation: 'The BIG Number is $780$ (1st number — **YES, we know it!**) $\\implies$ **Subtract ($-$)**: $780 - 420 = 360$! ⚡' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_lv2_1612/q17.svg)\n\n⚡ **Quest #17:** In **$[x \\div 4] - 55 = 65$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'B', text: 'Yes, we know it ➔ Add (+)' }, { id: 'C', text: 'No, it is the Box ➔ Subtract (−)' }, { id: 'D', text: 'No, it is the Box ➔ Add (+)' }], correct_option_id: 'D', explanation: 'The BIG Number is the 1st number (the Magic Box — **NO, we do not know it!**) $\\implies$ **Add ($+$)**: $65 + 55 = 120$! ⚡' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_lv2_1612/q18.svg)\n\n⚡ **Quest #18:** In **$240 + [x \\times 6] = 600$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'B', text: 'No, it is the Box ➔ Add (+)' }, { id: 'C', text: 'Yes, we know it ➔ Add (+)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'A', explanation: 'In Addition, the BIG Number is $600$ (3rd number — **YES, we know it!**) $\\implies$ **Subtract ($-$)**: $600 - 240 = 360$! ⚡' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_lv2_1612/q19.svg)\n\n⚡ **Quest #19:** In **$850 - [x \\div 5] = 730$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'No, it is the Box ➔ Add (+)' }, { id: 'B', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'C', text: 'Yes, we know it ➔ Add (+)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'B', explanation: 'The BIG Number is $850$ (1st number — **YES, we know it!**) $\\implies$ **Subtract ($-$)**: $850 - 730 = 120$! ⚡' },
    { order_index: 20, prompt: '![Quest #20](/images/lop1/find_x_lv2_1612/q20.svg)\n\n⚡ **Quest #20:** In **$[x \\div 3] - 110 = 90$**, do we know the **BIG Number** yet? Which operation finds the Magic Box?', options: [{ id: 'A', text: 'Yes, we know it ➔ Subtract (−)' }, { id: 'B', text: 'Yes, we know it ➔ Add (+)' }, { id: 'C', text: 'No, it is the Box ➔ Add (+)' }, { id: 'D', text: 'No, it is the Box ➔ Subtract (−)' }], correct_option_id: 'C', explanation: 'The BIG Number is the 1st number (the Magic Box — **NO, we do not know it!**) $\\implies$ **Add ($+$)**: $90 + 110 = 200$! ⚡' },

    { order_index: 21, prompt: '![Quest #21](/images/lop1/find_x_lv2_1612/q21.svg)\n\n👑 **Boss Quest #21:** Find **$x$** in: **$x \\times 4 + 120 = 440$**', options: [{ id: 'A', text: '70' }, { id: 'B', text: '90' }, { id: 'C', text: '140' }, { id: 'D', text: '80' }], correct_option_id: 'D', explanation: 'Step 1 (BIG = $440$, known $\\implies$ subtract): $[x \\times 4] = 440 - 120 = 320$. Step 2: $x = 320 \\div 4 = 80$! 👑' },
    { order_index: 22, prompt: '![Quest #22](/images/lop1/find_x_lv2_1612/q22.svg)\n\n👑 **Boss Quest #22:** Find **$x$** in: **$x \\div 3 - 45 = 55$**', options: [{ id: 'A', text: '300' }, { id: 'B', text: '100' }, { id: 'C', text: '30' }, { id: 'D', text: '270' }], correct_option_id: 'A', explanation: 'Step 1 (BIG = Box, unknown $\\implies$ add): $[x \\div 3] = 55 + 45 = 100$. Step 2: $x = 100 \\times 3 = 300$! 👑' },
    { order_index: 23, prompt: '![Quest #23](/images/lop1/find_x_lv2_1612/q23.svg)\n\n⚠️ **Boss Quest #23:** Subtraction Trap! Find **$x$** in: **$840 - x \\times 5 = 340$**', options: [{ id: 'A', text: '120' }, { id: 'B', text: '100' }, { id: 'C', text: '90' }, { id: 'D', text: '236' }], correct_option_id: 'B', explanation: 'Step 1 (BIG = $840$, known $\\implies$ subtract): $[x \\times 5] = 840 - 340 = 500$. Step 2: $x = 500 \\div 5 = 100$! ⚠️' },
    { order_index: 24, prompt: '![Quest #24](/images/lop1/find_x_lv2_1612/q24.svg)\n\n⚠️ **Boss Quest #24:** Subtraction Trap! Find **$x$** in: **$720 - x \\div 4 = 630$**', options: [{ id: 'A', text: '90' }, { id: 'B', text: '320' }, { id: 'C', text: '360' }, { id: 'D', text: '400' }], correct_option_id: 'C', explanation: 'Step 1 (BIG = $720$, known $\\implies$ subtract): $[x \\div 4] = 720 - 630 = 90$. Step 2: $x = 90 \\times 4 = 360$! ⚠️' },
    { order_index: 25, prompt: '![Quest #25](/images/lop1/find_x_lv2_1612/q25.svg)\n\n👑 **Final Boss #25:** Double Trap! Find **$x$** in: **$900 - 450 \\div x = 850$**', options: [{ id: 'A', text: '9' }, { id: 'B', text: '50' }, { id: 'C', text: '8' }, { id: 'D', text: '10' }], correct_option_id: 'A', explanation: 'Step 1 (BIG = $900$, known $\\implies$ subtract): $[450 \\div x] = 900 - 850 = 50$. Step 2 (Hidden Divisor): $x = 450 \\div 50 = 9$! 👑' },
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
      assigned_by: teacher.id,
      assigned_date: targetDate,
      learning_unit_id: learningUnit.id,
      custom_session_minutes: 45,
      teacher_daily_note:
        'Princess An Lake! Today we train our Detective Eyes: Wrap [×/÷], spot the BIG Number, and decide Add (+) or Subtract (−) in 20 quick quests, then crush 5 Boss Find-x Quests! 💖👑',
      is_published: true,
    },
  });

  await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: studentAn.id,
      status: 'NOT_STARTED',
    },
  });

  console.log(`🎉 Seeded 25 quests for an_lake on 2026-12-16! Assignment ID: ${assignment.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
