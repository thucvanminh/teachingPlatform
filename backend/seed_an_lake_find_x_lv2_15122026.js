const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('💖 Seeding LV 2 Mastery: Peel Outer Layer & Traps (15/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-15T00:00:00.000Z');

  // Clean up any existing 2026-12-15 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-15, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 💖 LV 2 MASTERY: PEEL THE OUTER LAYER & TRAPS
**Step-by-Step Guided Lesson for Princess an_lake • 15/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-lv2-1512/index.html\`

---

### 📖 1. The Golden Glue Secret
Click **"Khám Phá Bài Học 🎈"** to walk through our **6 interactive Step-by-Step Lesson Slides** (one tiny step at a time, never overwhelming!).

![LV 2 Secret: Draw a Magic Box Around [× / ÷] First!](/images/lop1/find_x_lv2_1512/lecture_find_x_lv2_1512.svg)

---

### 🗝️ 2. Quick Step-by-Step Summary (4 Core Patterns)

1. **Add Outside ($[x \\times 3] + 145 = 460$):**
   * Step 1: $[x \\times 3] = 460 - 145 = 315$
   * Step 2: $x = 315 \\div 3 = \\mathbf{105}$ *(Check: $105 \\times 3 + 145 = 460$ ✓)*

2. **Subtraction Trap ($820 - [x \\times 4] = 388$):**
   * Step 1: $820$ is the BIG start $\\implies [x \\times 4] = 820 - 388 = 432$ *(Never add!)*
   * Step 2: $x = 432 \\div 4 = \\mathbf{108}$ *(Check: $820 - 432 = 388$ ✓)*

3. **Subtraction + Divide ($700 - [x \\div 5] = 565$):**
   * Step 1: $[x \\div 5] = 700 - 565 = 135$
   * Step 2: $x = 135 \\times 5 = \\mathbf{675}$ *(Check: $700 - 135 = 565$ ✓)*

4. **Double Trap — Hidden Divisor ($860 - [630 \\div x] = 770$):**
   * Step 1: $[630 \\div x] = 860 - 770 = 90$
   * Step 2: $x = 630 \\div 90 = \\mathbf{7}$ *(Check: $860 - 90 = 770$ ✓)*
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'LV 2 Mastery: Peel Outer Layer & Traps (20 Find-x Quests • 15/12)',
      description:
        'Step-by-step interactive 6-slide lesson (reveal 1 step at a time) + 20 fresh LV 2 Find-x quests covering outer layer peeling, subtraction traps, and hidden divisors (100% exact division) for Princess An Lake on 15/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'LV 2 Magic Box Arena: 20 Peel-the-Layer Quests (15/12) 💖👑',
      instructions:
        'Princess An Lake, find the golden Magic Box [× / ÷] first, watch out for the Subtraction & Hidden Divisor traps, and unlock x! Every division is 100% exact.',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_lv2_1512/q01.svg)\n\n💖 **Quest #1:** Find **$x$** in: **$x \\times 3 + 145 = 460$**', options: [{ id: 'A', text: '15' }, { id: 'B', text: '115' }, { id: 'C', text: '105' }, { id: 'D', text: '104' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\times 3] = 460 - 145 = 315$. Step 2: $x = 315 \\div 3 = 105$! 💖' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_lv2_1512/q02.svg)\n\n💖 **Quest #2:** Find **$x$** in: **$x \\times 4 - 130 = 310$**', options: [{ id: 'A', text: '110' }, { id: 'B', text: '45' }, { id: 'C', text: '100' }, { id: 'D', text: '120' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 4] = 310 + 130 = 440$. Step 2: $x = 440 \\div 4 = 110$! 💖' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_lv2_1512/q03.svg)\n\n💖 **Quest #3:** Find **$x$** in: **$185 + x \\times 5 = 735$**', options: [{ id: 'A', text: '100' }, { id: 'B', text: '105' }, { id: 'C', text: '120' }, { id: 'D', text: '110' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 5] = 735 - 185 = 550$. Step 2: $x = 550 \\div 5 = 110$! 💖' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_lv2_1512/q04.svg)\n\n💖 **Quest #4:** Find **$x$** in: **$x \\div 3 + 95 = 235$**', options: [{ id: 'A', text: '140' }, { id: 'B', text: '420' }, { id: 'C', text: '410' }, { id: 'D', text: '450' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\div 3] = 235 - 95 = 140$. Step 2: $x = 140 \\times 3 = 420$! 💖' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_lv2_1512/q05.svg)\n\n💖 **Quest #5:** Find **$x$** in: **$x \\div 4 - 65 = 85$**', options: [{ id: 'A', text: '150' }, { id: 'B', text: '560' }, { id: 'C', text: '600' }, { id: 'D', text: '640' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 4] = 85 + 65 = 150$. Step 2: $x = 150 \\times 4 = 600$! 💖' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_lv2_1512/q06.svg)\n\n⚠️ **Quest #6:** Subtraction Trap! Find **$x$** in: **$820 - x \\times 4 = 388$**', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '104' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\times 4] = 820 - 388 = 432$. Step 2: $x = 432 \\div 4 = 108$! ⚠️' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_lv2_1512/q07.svg)\n\n⚠️ **Quest #7:** Subtraction Trap! Find **$x$** in: **$900 - x \\times 6 = 264$**', options: [{ id: 'A', text: '16' }, { id: 'B', text: '116' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 6] = 900 - 264 = 636$. Step 2: $x = 636 \\div 6 = 106$! ⚠️' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_lv2_1512/q08.svg)\n\n⚠️ **Quest #8:** Subtraction Trap! Find **$x$** in: **$700 - x \\div 5 = 565$**', options: [{ id: 'A', text: '135' }, { id: 'B', text: '675' }, { id: 'C', text: '650' }, { id: 'D', text: '685' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\div 5] = 700 - 565 = 135$. Step 2: $x = 135 \\times 5 = 675$! ⚠️' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_lv2_1512/q09.svg)\n\n⚠️ **Quest #9:** Subtraction Trap! Find **$x$** in: **$580 - x \\div 4 = 465$**', options: [{ id: 'A', text: '440' }, { id: 'B', text: '480' }, { id: 'C', text: '460' }, { id: 'D', text: '115' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\div 4] = 580 - 465 = 115$. Step 2: $x = 115 \\times 4 = 460$! ⚠️' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_lv2_1512/q10.svg)\n\n💖 **Quest #10:** Hidden Divisor! Find **$x$** in: **$240 + 540 \\div x = 330$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct_option_id: 'A', explanation: 'Step 1: $[540 \\div x] = 330 - 240 = 90$. Step 2: $x = 540 \\div 90 = 6$! 💖' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_lv2_1512/q11.svg)\n\n💖 **Quest #11:** Hidden Divisor! Find **$x$** in: **$720 \\div x - 35 = 85$**', options: [{ id: 'A', text: '5' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct_option_id: 'D', explanation: 'Step 1: $[720 \\div x] = 85 + 35 = 120$. Step 2: $x = 720 \\div 120 = 6$! 💖' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_lv2_1512/q12.svg)\n\n👑 **Quest #12:** Double Trap! Find **$x$** in: **$860 - 630 \\div x = 770$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '9' }], correct_option_id: 'B', explanation: 'Step 1: $[630 \\div x] = 860 - 770 = 90$. Step 2: $x = 630 \\div 90 = 7$! 👑' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_lv2_1512/q13.svg)\n\n💖 **Quest #13:** Find **$x$** in: **$x \\times 8 + 120 = 952$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '114' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct_option_id: 'C', explanation: 'Step 1: $[x \\times 8] = 952 - 120 = 832$. Step 2: $x = 832 \\div 8 = 104$! 💖' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_lv2_1512/q14.svg)\n\n💖 **Quest #14:** Find **$x$** in: **$x \\div 6 - 55 = 75$**', options: [{ id: 'A', text: '780' }, { id: 'B', text: '720' }, { id: 'C', text: '760' }, { id: 'D', text: '130' }], correct_option_id: 'A', explanation: 'Step 1: $[x \\div 6] = 75 + 55 = 130$. Step 2: $x = 130 \\times 6 = 780$! 💖' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_lv2_1512/q15.svg)\n\n⚠️ **Quest #15:** Subtraction Trap! Find **$x$** in: **$940 - x \\times 7 = 212$**', options: [{ id: 'A', text: '14' }, { id: 'B', text: '114' }, { id: 'C', text: '106' }, { id: 'D', text: '104' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 7] = 940 - 212 = 728$. Step 2: $x = 728 \\div 7 = 104$! ⚠️' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_lv2_1512/q16.svg)\n\n⚠️ **Quest #16:** Subtraction Trap! Find **$x$** in: **$810 - x \\div 3 = 665$**', options: [{ id: 'A', text: '415' }, { id: 'B', text: '435' }, { id: 'C', text: '445' }, { id: 'D', text: '145' }], correct_option_id: 'B', explanation: 'Step 1: $[x \\div 3] = 810 - 665 = 145$. Step 2: $x = 145 \\times 3 = 435$! ⚠️' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_lv2_1512/q17.svg)\n\n💖 **Quest #17:** Hidden Divisor! Find **$x$** in: **$195 + 840 \\div x = 315$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '8' }, { id: 'C', text: '7' }, { id: 'D', text: '9' }], correct_option_id: 'C', explanation: 'Step 1: $[840 \\div x] = 315 - 195 = 120$. Step 2: $x = 840 \\div 120 = 7$! 💖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_lv2_1512/q18.svg)\n\n👑 **Quest #18:** Double Trap! Find **$x$** in: **$920 - 810 \\div x = 830$**', options: [{ id: 'A', text: '9' }, { id: 'B', text: '7' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct_option_id: 'A', explanation: 'Step 1: $[810 \\div x] = 920 - 830 = 90$. Step 2: $x = 810 \\div 90 = 9$! 👑' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_lv2_1512/q19.svg)\n\n⚠️ **Quest #19:** Subtraction Trap! Find **$x$** in: **$980 - x \\times 5 = 445$**', options: [{ id: 'A', text: '17' }, { id: 'B', text: '117' }, { id: 'C', text: '105' }, { id: 'D', text: '107' }], correct_option_id: 'D', explanation: 'Step 1: $[x \\times 5] = 980 - 445 = 535$. Step 2: $x = 535 \\div 5 = 107$! ⚠️' },
    { order_index: 20, prompt: '![Final Quest #20](/images/lop1/find_x_lv2_1512/q20.svg)\n\n👑 **Final Quest #20 (Grand Boss):** Find **$x$** in: **$990 - 936 \\div x = 886$**', options: [{ id: 'A', text: '7' }, { id: 'B', text: '9' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct_option_id: 'B', explanation: 'Step 1: $[936 \\div x] = 990 - 886 = 104$. Step 2: $x = 936 \\div 104 = 9$! LV 2 Master Crown unlocked! 👑💖✨' },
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
        'Hello Princess An Lake! Today (15/12) we practice 20 brand-new LV 2 Find-x quests: draw the golden Magic Box around [× / ÷], peel the outer layer, and dodge every Subtraction & Hidden Divisor Trap! 💖👑✨',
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

  console.log('✓ Successfully seeded LV 2 Mastery (15/12/2026) for an_lake!');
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
