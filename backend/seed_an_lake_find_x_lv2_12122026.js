const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('💖 Seeding LV 2 Mastery: Peel Outer Layer & Traps (12/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-12T00:00:00.000Z');

  // Clean up any existing 2026-12-12 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-12, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 💖 LV 2 MASTERY: PEEL THE OUTER LAYER & TRAPS
**Step-by-Step Guided Lesson for Princess an_lake • 12/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-lv2-1212/index.html\`

---

### 📖 1. The Golden Glue Secret
Click **"Khám Phá Bài Học 🎈"** to walk through our **6 interactive Step-by-Step Lesson Slides** (one tiny step at a time, never overwhelming!).

![LV 2 Secret: Draw a Magic Box Around [× / ÷] First!](/images/lop1/find_x_lv2_1212/lecture_find_x_lv2_1212.svg)

---

### 🗝️ 2. Quick Step-by-Step Summary (4 Core Patterns)

1. **Add Outside ($[x \\times 4] + 135 = 555$):**
   * Step 1: $[x \\times 4] = 555 - 135 = 420$
   * Step 2: $x = 420 \\div 4 = \\mathbf{105}$ *(Check: $105 \\times 4 + 135 = 555$ ✓)*

2. **Subtraction Trap ($800 - [x \\times 5] = 275$):**
   * Step 1: $800$ is the BIG start $\\implies [x \\times 5] = 800 - 275 = 525$ *(Never add!)*
   * Step 2: $x = 525 \\div 5 = \\mathbf{105}$ *(Check: $800 - 525 = 275$ ✓)*

3. **Subtraction + Divide ($640 - [x \\div 4] = 515$):**
   * Step 1: $[x \\div 4] = 640 - 515 = 125$
   * Step 2: $x = 125 \\times 4 = \\mathbf{500}$ *(Check: $640 - 125 = 515$ ✓)*

4. **Double Trap — Hidden Divisor ($900 - [720 \\div x] = 810$):**
   * Step 1: $[720 \\div x] = 900 - 810 = 90$
   * Step 2: $x = 720 \\div 90 = \\mathbf{8}$ *(Check: $900 - 90 = 810$ ✓)*
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'LV 2 Mastery: Peel Outer Layer & Traps (20 Find-x Quests • 12/12)',
      description:
        'Step-by-step interactive 6-slide lesson (reveal 1 step at a time) + 20 LV 2 Find-x quests covering outer layer peeling, subtraction traps, and hidden divisors (100% exact division) for Princess An Lake on 12/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'LV 2 Magic Box Arena: 20 Peel-the-Layer Quests 💖👑',
      instructions:
        'Princess An Lake, find the golden Magic Box [× / ÷] first, watch out for the Subtraction & Hidden Divisor traps, and unlock x! Every division is 100% exact.',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_lv2_1212/q01.svg)\n\n💖 **Quest #1:** Find **$x$** in: **$x \\times 4 + 135 = 555$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\times 4] = 555 - 135 = 420$. Step 2: $x = 420 \\div 4 = 105$! 💖' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_lv2_1212/q02.svg)\n\n💖 **Quest #2:** Find **$x$** in: **$x \\times 5 - 120 = 405$**', options: [{ id: 'A', text: '57' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '105' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 5] = 405 + 120 = 525$. Step 2: $x = 525 \\div 5 = 105$! 💖' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_lv2_1212/q03.svg)\n\n💖 **Quest #3:** Find **$x$** in: **$215 + x \\times 6 = 815$**', options: [{ id: 'A', text: '100' }, { id: 'B', text: '110' }, { id: 'C', text: '90' }, { id: 'D', text: '120' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 6] = 815 - 215 = 600$. Step 2: $x = 600 \\div 6 = 100$! 💖' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_lv2_1212/q04.svg)\n\n💖 **Quest #4:** Find **$x$** in: **$x \\div 4 + 85 = 210$**', options: [{ id: 'A', text: '125' }, { id: 'B', text: '480' }, { id: 'C', text: '500' }, { id: 'D', text: '520' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 4] = 210 - 85 = 125$. Step 2: $x = 125 \\times 4 = 500$! 💖' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_lv2_1212/q05.svg)\n\n💖 **Quest #5:** Find **$x$** in: **$x \\div 3 - 45 = 115$**', options: [{ id: 'A', text: '210' }, { id: 'B', text: '480' }, { id: 'C', text: '450' }, { id: 'D', text: '460' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\div 3] = 115 + 45 = 160$. Step 2: $x = 160 \\times 3 = 480$! 💖' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_lv2_1212/q06.svg)\n\n⚠️ **Quest #6:** Subtraction Trap! Find **$x$** in: **$800 - x \\times 5 = 275$**', options: [{ id: 'A', text: '105' }, { id: 'B', text: '115' }, { id: 'C', text: '95' }, { id: 'D', text: '100' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 5] = 800 - 275 = 525$. Step 2: $x = 525 \\div 5 = 105$! ⚠️' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_lv2_1212/q07.svg)\n\n⚠️ **Quest #7:** Subtraction Trap! Find **$x$** in: **$750 - x \\times 3 = 426$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '118' }, { id: 'C', text: '104' }, { id: 'D', text: '108' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 3] = 750 - 426 = 324$. Step 2: $x = 324 \\div 3 = 108$! ⚠️' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_lv2_1212/q08.svg)\n\n⚠️ **Quest #8:** Subtraction Trap! Find **$x$** in: **$640 - x \\div 4 = 515$**', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '125' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 4] = 640 - 515 = 125$. Step 2: $x = 125 \\times 4 = 500$! ⚠️' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_lv2_1212/q09.svg)\n\n⚠️ **Quest #9:** Subtraction Trap! Find **$x$** in: **$500 - x \\div 6 = 415$**', options: [{ id: 'A', text: '510' }, { id: 'B', text: '480' }, { id: 'C', text: '540' }, { id: 'D', text: '85' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\div 6] = 500 - 415 = 85$. Step 2: $x = 85 \\times 6 = 510$! ⚠️' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_lv2_1212/q10.svg)\n\n💖 **Quest #10:** Hidden Divisor! Find **$x$** in: **$325 + 630 \\div x = 430$**', options: [{ id: 'A', text: '5' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct_option_id: 'D', explanation: 'Step 1: $[630 \\div x] = 430 - 325 = 105$. Step 2: $x = 630 \\div 105 = 6$! 💖' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_lv2_1212/q11.svg)\n\n💖 **Quest #11:** Hidden Divisor! Find **$x$** in: **$840 \\div x - 50 = 70$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '9' }], correct_option_id: 'B', explanation: 'Step 1: $[840 \\div x] = 70 + 50 = 120$. Step 2: $x = 840 \\div 120 = 7$! 💖' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_lv2_1212/q12.svg)\n\n👑 **Quest #12:** Double Trap! Find **$x$** in: **$900 - 720 \\div x = 810$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '9' }, { id: 'C', text: '8' }, { id: 'D', text: '7' }], correct_option_id: 'C', explanation: 'Step 1: $[720 \\div x] = 900 - 810 = 90$. Step 2: $x = 720 \\div 90 = 8$! 👑' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_lv2_1212/q13.svg)\n\n💖 **Quest #13:** Find **$x$** in: **$x \\times 7 + 140 = 868$**', options: [{ id: 'A', text: '104' }, { id: 'B', text: '14' }, { id: 'C', text: '114' }, { id: 'D', text: '106' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 7] = 868 - 140 = 728$. Step 2: $x = 728 \\div 7 = 104$! 💖' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_lv2_1212/q14.svg)\n\n💖 **Quest #14:** Find **$x$** in: **$x \\div 5 - 75 = 65$**', options: [{ id: 'A', text: '140' }, { id: 'B', text: '650' }, { id: 'C', text: '750' }, { id: 'D', text: '700' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\div 5] = 65 + 75 = 140$. Step 2: $x = 140 \\times 5 = 700$! 💖' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_lv2_1212/q15.svg)\n\n⚠️ **Quest #15:** Subtraction Trap! Find **$x$** in: **$950 - x \\times 6 = 302$**', options: [{ id: 'A', text: '18' }, { id: 'B', text: '108' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\times 6] = 950 - 302 = 648$. Step 2: $x = 648 \\div 6 = 108$! ⚠️' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_lv2_1212/q16.svg)\n\n⚠️ **Quest #16:** Subtraction Trap! Find **$x$** in: **$720 - x \\div 5 = 605$**', options: [{ id: 'A', text: '550' }, { id: 'B', text: '565' }, { id: 'C', text: '575' }, { id: 'D', text: '585' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 5] = 720 - 605 = 115$. Step 2: $x = 115 \\times 5 = 575$! ⚠️' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_lv2_1212/q17.svg)\n\n💖 **Quest #17:** Hidden Divisor! Find **$x$** in: **$180 + 960 \\div x = 300$**', options: [{ id: 'A', text: '8' }, { id: 'B', text: '6' }, { id: 'C', text: '7' }, { id: 'D', text: '9' }], correct_option_id: 'A', explanation: 'Step 1: $[960 \\div x] = 300 - 180 = 120$. Step 2: $x = 960 \\div 120 = 8$! 💖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_lv2_1212/q18.svg)\n\n👑 **Quest #18:** Double Trap! Find **$x$** in: **$850 - 735 \\div x = 745$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '9' }], correct_option_id: 'B', explanation: 'Step 1: $[735 \\div x] = 850 - 745 = 105$. Step 2: $x = 735 \\div 105 = 7$! 👑' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_lv2_1212/q19.svg)\n\n⚠️ **Quest #19:** Subtraction Trap! Find **$x$** in: **$990 - x \\times 8 = 150$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '115' }, { id: 'C', text: '104' }, { id: 'D', text: '105' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 8] = 990 - 150 = 840$. Step 2: $x = 840 \\div 8 = 105$! ⚠️' },
    { order_index: 20, prompt: '![Final Quest #20](/images/lop1/find_x_lv2_1212/q20.svg)\n\n👑 **Final Quest #20 (Grand Boss):** Find **$x$** in: **$980 - 864 \\div x = 872$**', options: [{ id: 'A', text: '8' }, { id: 'B', text: '6' }, { id: 'C', text: '7' }, { id: 'D', text: '9' }], correct_option_id: 'A', explanation: 'Step 1: $[864 \\div x] = 980 - 872 = 108$. Step 2: $x = 864 \\div 108 = 8$! LV 2 Master Crown unlocked! 👑💖✨' },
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
        'Hello Princess An Lake! Today we walk through LV 2 one tiny step at a time: draw a Magic Box around [× / ÷], peel the outer layer, and dodge the Subtraction & Divisor Traps across 20 fun quests! 💖👑✨',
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

  console.log('✓ Successfully seeded LV 2 Mastery (12/12/2026) for an_lake!');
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
