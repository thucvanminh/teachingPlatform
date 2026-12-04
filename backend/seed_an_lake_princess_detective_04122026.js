const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Seeding Princess Detective & Crystal Treasure Chest (04/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-04T00:00:00.000Z');

  // Clean up any existing 2026-12-04 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-04, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🔍 PRINCESS DETECTIVE & THE CRYSTAL TREASURE CHEST
**Detailed Detective Handbook for Princess an_lake • 04/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-princess-detective-0412/index.html\`

---

### 📖 1. Mission Briefing: The Royal Winter Vault
Welcome, Detective Princess **An Lake** 👸🔍!  
Inside the Royal Winter Vault, **20 Crystal Treasure Chests** 💎 are sealed with secret number codes (**$?$**).  
To crack every lock without guessing, master the **4 Golden Detective Keys** and the **2-Step "Peel the Onion" Strategy** below!

![4 Golden Detective Keys to Unlock Unknown (?)](\/images\/lop1\/princess_detective_0412\/lecture_detective_rules_0412.svg)

---

### 🗝️ 2. The 4 Golden Detective Keys (1-Step Locks)

#### 🔑 Key 1: Unknown Factor in Multiplication ($? \\times b = c$ or $a \\times ? = c$)
* **Rule:** Multiplication reverses into **Division**!
  $$? = \\text{Product} \\div \\text{Known Factor}$$
* **Worked Example:** Find $?$ in **$? \\times 5 = 625$**
  1. Divide the product by the known factor: $? = 625 \\div 5$
  2. Long division: $6 \\div 5 = 1$ (R $1$), $12 \\div 5 = 2$ (R $2$), $25 \\div 5 = 5 \\implies ? = \\mathbf{125}$
  3. **Always Check:** $125 \\times 5 = 625$ ✓

#### 🔑 Key 2: Unknown Dividend in Exact Division ($? \\div b = q$)
* **Rule:** Exact division reverses into **Multiplication**!
  $$? = \\text{Quotient} \\times \\text{Divisor}$$
* **Worked Example:** Find $?$ in **$? \\div 6 = 105$**
  1. Multiply Quotient by Divisor: $? = 105 \\times 6 = \\mathbf{630}$
  2. **Always Check:** $630 \\div 6 = 105$ ✓

#### 🔑 Key 3: Unknown Dividend with Remainder ($? \\div b = q \\text{ (Remainder } r)$)
* **Rule:** First multiply **Quotient $\\times$ Divisor**, **THEN add the Remainder**!
  $$? = (\\text{Quotient} \\times \\text{Divisor}) + \\text{Remainder}$$
* **Golden Remainder Rule:** The remainder $r$ is **ALWAYS smaller than the divisor $b$** ($r < b$).  
  * Therefore, the **LARGEST possible remainder** when dividing by $b$ is always **$b - 1$**! (e.g., dividing by $7 \\implies$ max remainder is $6$).
* **Worked Example:** Find $?$ in **$? \\div 5 = 124 \\text{ (Remainder } 3)$**
  1. Multiply first: $124 \\times 5 = 620$
  2. Add the remainder: $620 + 3 = \\mathbf{623}$
  3. **Always Check:** $623 \\div 5 = 124$ (R $3$) ✓

#### 🔑 Key 4: Unknown Divisor ($a \\div ? = q$) — ⚠️ WATCH OUT FOR THIS TRAP!
* **Rule:** Here **$?$** is the **Divisor** (the number of groups), NOT the big total! So **DO NOT multiply** — divide the Dividend by the Quotient!
  $$? = \\text{Dividend} \\div \\text{Quotient}$$
* **Worked Example:** Find $?$ in **$840 \\div ? = 4$**
  1. Divide Dividend by Quotient: $? = 840 \\div 4 = \\mathbf{210}$
  2. **Always Check:** $840 \\div 210 = 4$ ✓ *(Notice how $840 \\times 4 = 3360$ would be completely wrong!)*

---

### 🧅 3. Cracking 2-Step Locks: "Peel the Outer Layer First!"

When an expression has **two operations** around $?$, treat the inner group containing $?$ as **ONE big mystery box**, peel off the **outer** operation first, and then unlock $?$ inside!

![2-Step Secret Lock: Peel the Outer Layer First!](/images/lop1/princess_detective_0412/lecture_detective_2step_0412.svg)

| Lock Pattern | Step 1 (Peel Outer Layer) | Step 2 (Unlock Inside) | Check |
| :--- | :--- | :--- | :--- |
| **$(? + 25) \\times 3 = 300$** | $? + 25 = 300 \\div 3 = 100$ | $? = 100 - 25 = \\mathbf{75}$ | $(75 + 25) \\times 3 = 300$ ✓ |
| **$? \\times 4 + 12 = 132$** | $? \\times 4 = 132 - 12 = 120$ | $? = 120 \\div 4 = \\mathbf{30}$ | $30 \\times 4 + 12 = 132$ ✓ |
| **$500 - ? \\times 3 = 140$** | $? \\times 3 = 500 - 140 = 360$ | $? = 360 \\div 3 = \\mathbf{120}$ | $500 - 120 \\times 3 = 140$ ✓ |

---

### 🎮 Ready to Unlock All 20 Crystal Chests?
Click **"Khám Phá Bài Học 🎈"** to practice with the **Detective Wand Simulator**, then click **"Làm Bài Tập Ngay 🚀"** to crack all **20 Crystal Treasure Chests**! 🔍💎👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Princess Detective & The Crystal Treasure Chest: Finding the Unknown (?) (20 Chests • 04/12)',
      description:
        'Ultra-detailed Detective Handbook with 2 custom visual SVG guides, 4 Golden Keys, 2-step "Peel the Onion" strategy, and 20 Crystal Treasure Chest challenges for Princess An Lake on 04/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Royal Winter Vault: Unlock 20 Crystal Treasure Chests 🔍💎',
      instructions:
        'Detective Princess An Lake, inspect each crystal chest equation, pick the right Golden Detective Key (watch out for the Divisor Trap!), and always verify your answer!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    {
      order_index: 1,
      prompt: '![Chest #1](/images/lop1/princess_detective_0412/q01.svg)\n\n🔍 **Chest #1:** Unlock **$?$** in: **$? \\times 5 = 625$**',
      options: [{ id: 'A', text: '115' }, { id: 'B', text: '125' }, { id: 'C', text: '135' }, { id: 'D', text: '120' }],
      correct_option_id: 'B',
      explanation: 'Key 1 (Unknown Factor): $? = 625 \\div 5 = 125$. Check: $125 \\times 5 = 625$! 🔍',
    },
    {
      order_index: 2,
      prompt: '![Chest #2](/images/lop1/princess_detective_0412/q02.svg)\n\n🔍 **Chest #2:** Unlock **$?$** in: **$4 \\times ? = 848$**',
      options: [{ id: 'A', text: '202' }, { id: 'B', text: '222' }, { id: 'C', text: '214' }, { id: 'D', text: '212' }],
      correct_option_id: 'D',
      explanation: 'Key 1 (Unknown Factor): $? = 848 \\div 4 = 212$. Check: $4 \\times 212 = 848$! 🔍',
    },
    {
      order_index: 3,
      prompt: '![Chest #3](/images/lop1/princess_detective_0412/q03.svg)\n\n🔍 **Chest #3:** Unlock **$?$** in: **$? \\div 6 = 105$**',
      options: [{ id: 'A', text: '630' }, { id: 'B', text: '600' }, { id: 'C', text: '650' }, { id: 'D', text: '615' }],
      correct_option_id: 'A',
      explanation: 'Key 2 (Unknown Dividend): $? = 105 \\times 6 = 630$. Check: $630 \\div 6 = 105$! 💎',
    },
    {
      order_index: 4,
      prompt: '![Chest #4](/images/lop1/princess_detective_0412/q04.svg)\n\n🔍 **Chest #4:** Unlock **$?$** in: **$? \\div 5 = 124 \\text{ (Remainder } 3)$**',
      options: [{ id: 'A', text: '620' }, { id: 'B', text: '625' }, { id: 'C', text: '623' }, { id: 'D', text: '617' }],
      correct_option_id: 'C',
      explanation: 'Key 3 (With Remainder): $? = (124 \\times 5) + 3 = 620 + 3 = 623$! 🗝️',
    },
    {
      order_index: 5,
      prompt: '![Chest #5](/images/lop1/princess_detective_0412/q05.svg)\n\n⚠️ **Chest #5:** Watch out for the Divisor Trap! Unlock **$?$** in: **$840 \\div ? = 4$**',
      options: [{ id: 'A', text: '201' }, { id: 'B', text: '210' }, { id: 'C', text: '220' }, { id: 'D', text: '3,360' }],
      correct_option_id: 'B',
      explanation: 'Key 4 (Unknown Divisor): $? = 840 \\div 4 = 210$ (never multiply here!). Check: $840 \\div 210 = 4$! ⚠️',
    },
    {
      order_index: 6,
      prompt: '![Chest #6](/images/lop1/princess_detective_0412/q06.svg)\n\n🔍 **Chest #6:** Unlock **$?$** in: **$? \\times 7 = 742$**',
      options: [{ id: 'A', text: '106' }, { id: 'B', text: '16' }, { id: 'C', text: '116' }, { id: 'D', text: '104' }],
      correct_option_id: 'A',
      explanation: 'Key 1: $? = 742 \\div 7 = 106$ (remember the $0$ in the tens place when $4 < 7$!). 🔍',
    },
    {
      order_index: 7,
      prompt: '![Chest #7](/images/lop1/princess_detective_0412/q07.svg)\n\n🔍 **Chest #7:** Unlock **$?$** in: **$? \\div 8 = 102 \\text{ (Remainder } 5)$**',
      options: [{ id: 'A', text: '816' }, { id: 'B', text: '811' }, { id: 'C', text: '826' }, { id: 'D', text: '821' }],
      correct_option_id: 'D',
      explanation: 'Key 3: $? = (102 \\times 8) + 5 = 816 + 5 = 821$! 💎',
    },
    {
      order_index: 8,
      prompt: '![Chest #8](/images/lop1/princess_detective_0412/q08.svg)\n\n🔍 **Chest #8:** Unlock **$?$** in: **$936 \\div ? = 3$**',
      options: [{ id: 'A', text: '302' }, { id: 'B', text: '322' }, { id: 'C', text: '312' }, { id: 'D', text: '313' }],
      correct_option_id: 'C',
      explanation: 'Key 4 (Unknown Divisor): $? = 936 \\div 3 = 312$! 🔍',
    },
    {
      order_index: 9,
      prompt: '![Chest #9](/images/lop1/princess_detective_0412/q09.svg)\n\n💎 **Chest #9:** In any division by **$7$**, what is the **LARGEST** possible remainder?',
      options: [{ id: 'A', text: '6' }, { id: 'B', text: '7' }, { id: 'C', text: '5' }, { id: 'D', text: '8' }],
      correct_option_id: 'A',
      explanation: 'The remainder must ALWAYS be smaller than the divisor ($r < 7$). So the largest possible remainder is $7 - 1 = 6$! 💎',
    },
    {
      order_index: 10,
      prompt: '![Chest #10](/images/lop1/princess_detective_0412/q10.svg)\n\n💎 **Chest #10:** Find **$?$** in **$? \\div 6 = 115$** with the **LARGEST possible remainder**.',
      options: [{ id: 'A', text: '690' }, { id: 'B', text: '696' }, { id: 'C', text: '691' }, { id: 'D', text: '695' }],
      correct_option_id: 'D',
      explanation: 'The largest remainder when dividing by $6$ is $5$! So $? = (115 \\times 6) + 5 = 690 + 5 = 695$! 💎',
    },
    {
      order_index: 11,
      prompt: '![Chest #11](/images/lop1/princess_detective_0412/q11.svg)\n\n🧅 **Chest #11:** Two-Step Lock! Find **$?$** in: **$? \\times 4 + 12 = 132$**',
      options: [{ id: 'A', text: '36' }, { id: 'B', text: '30' }, { id: 'C', text: '28' }, { id: 'D', text: '32' }],
      correct_option_id: 'B',
      explanation: 'Step 1: $? \\times 4 = 132 - 12 = 120$. Step 2: $? = 120 \\div 4 = 30$! 🧅',
    },
    {
      order_index: 12,
      prompt: '![Chest #12](/images/lop1/princess_detective_0412/q12.svg)\n\n🧅 **Chest #12:** Parentheses Lock! Find **$?$** in: **$(? - 40) \\div 5 = 120$**',
      options: [{ id: 'A', text: '560' }, { id: 'B', text: '600' }, { id: 'C', text: '640' }, { id: 'D', text: '620' }],
      correct_option_id: 'C',
      explanation: 'Step 1: $? - 40 = 120 \\times 5 = 600$. Step 2: $? = 600 + 40 = 640$! 🧅',
    },
    {
      order_index: 13,
      prompt: '![Chest #13](/images/lop1/princess_detective_0412/q13.svg)\n\n🧅 **Chest #13:** Parentheses Lock! Find **$?$** in: **$(? + 25) \\times 3 = 300$**',
      options: [{ id: 'A', text: '75' }, { id: 'B', text: '100' }, { id: 'C', text: '125' }, { id: 'D', text: '85' }],
      correct_option_id: 'A',
      explanation: 'Step 1: $? + 25 = 300 \\div 3 = 100$. Step 2: $? = 100 - 25 = 75$! 🧅',
    },
    {
      order_index: 14,
      prompt: '![Chest #14](/images/lop1/princess_detective_0412/q14.svg)\n\n🧅 **Chest #14:** Peel carefully! Find **$?$** in: **$500 - ? \\times 3 = 140$**',
      options: [{ id: 'A', text: '100' }, { id: 'B', text: '130' }, { id: 'C', text: '110' }, { id: 'D', text: '120' }],
      correct_option_id: 'D',
      explanation: 'Step 1: $? \\times 3 = 500 - 140 = 360$. Step 2: $? = 360 \\div 3 = 120$! 🧅',
    },
    {
      order_index: 15,
      prompt: '![Chest #15](/images/lop1/princess_detective_0412/q15.svg)\n\n🧅 **Chest #15:** Bracket Lock! Find **$?$** in: **$(640 - ?) \\div 4 = 110$**',
      options: [{ id: 'A', text: '440' }, { id: 'B', text: '200' }, { id: 'C', text: '180' }, { id: 'D', text: '220' }],
      correct_option_id: 'B',
      explanation: 'Step 1: $640 - ? = 110 \\times 4 = 440$. Step 2: $? = 640 - 440 = 200$! 🧅',
    },
    {
      order_index: 16,
      prompt: '![Chest #16](/images/lop1/princess_detective_0412/q16.svg)\n\n👑 **Chest #16 (Word Riddle):** Princess An shares some pearls equally into **5** velvet boxes. Each box gets **118** pearls, and **4** pearls are left over. How many pearls did she have at first?',
      options: [{ id: 'A', text: '590 pearls' }, { id: 'B', text: '586 pearls' }, { id: 'C', text: '594 pearls' }, { id: 'D', text: '598 pearls' }],
      correct_option_id: 'C',
      explanation: '$? \\div 5 = 118 \\text{ (R } 4) \\implies ? = (118 \\times 5) + 4 = 590 + 4 = 594$ pearls! 👑',
    },
    {
      order_index: 17,
      prompt: '![Chest #17](/images/lop1/princess_detective_0412/q17.svg)\n\n🍪 **Chest #17 (Word Riddle):** The royal baker packs **728** cookies equally into some gift boxes, with **7** cookies in each box. How many gift boxes are there?',
      options: [{ id: 'A', text: '104 boxes' }, { id: 'B', text: '14 boxes' }, { id: 'C', text: '105 boxes' }, { id: 'D', text: '103 boxes' }],
      correct_option_id: 'A',
      explanation: '$728 \\div ? = 7 \\implies ? = 728 \\div 7 = 104$ gift boxes! 🍪',
    },
    {
      order_index: 18,
      prompt: '![Chest #18](/images/lop1/princess_detective_0412/q18.svg)\n\n🔮 **Chest #18 (Secret Number):** An thinks of a secret number. She multiplies it by **4**, then adds **35** to get **435**. What is her secret number?',
      options: [{ id: 'A', text: '110' }, { id: 'B', text: '100' }, { id: 'C', text: '90' }, { id: 'D', text: '105' }],
      correct_option_id: 'B',
      explanation: '$? \\times 4 + 35 = 435 \\implies ? \\times 4 = 400 \\implies ? = 400 \\div 4 = 100$! 🔮',
    },
    {
      order_index: 19,
      prompt: '![Chest #19](/images/lop1/princess_detective_0412/q19.svg)\n\n💎 **Chest #19:** Unlock **$?$** in: **$? \\div 9 = 108 \\text{ (Remainder } 7)$**',
      options: [{ id: 'A', text: '972' }, { id: 'B', text: '965' }, { id: 'C', text: '981' }, { id: 'D', text: '979' }],
      correct_option_id: 'D',
      explanation: 'Key 3: $? = (108 \\times 9) + 7 = 972 + 7 = 979$! 💎',
    },
    {
      order_index: 20,
      prompt: '![Final Chest #20](/images/lop1/princess_detective_0412/q20.svg)\n\n👑 **Final Chest #20 (Master Lock):** Unlock **$?$** in: **$8 \\times (? - 125) + 40 = 840$**',
      options: [{ id: 'A', text: '225' }, { id: 'B', text: '100' }, { id: 'C', text: '200' }, { id: 'D', text: '215' }],
      correct_option_id: 'A',
      explanation: 'Step 1: $8 \\times (? - 125) = 840 - 40 = 800$. Step 2: $? - 125 = 800 \\div 8 = 100$. Step 3: $? = 100 + 125 = 225$! Grand Detective Crown unlocked! 👑🔍✨',
    },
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
        'Hello Detective Princess An Lake! Today we enter the Royal Winter Vault to unlock 20 Crystal Treasure Chests using the 4 Golden Detective Keys and the 2-Step "Peel the Onion" strategy. Read the Detective Handbook carefully and have fun! 🔍💎👑',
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

  console.log('✓ Successfully seeded Princess Detective (04/12/2026) for an_lake!');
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
