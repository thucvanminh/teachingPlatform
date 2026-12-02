const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🚂 Seeding 100% English Winter Magic Express card & 20 challenges for an_lake (02/12/2026)...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-02T00:00:00.000Z');

  // Clean up existing 2026-12-02 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-02, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🚂 WINTER MAGIC EXPRESS: ORDER OF OPERATIONS
**Special Gift for Smart Princess an_lake • 02/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-magic-train-0212/index.html\`

---

### 📖 1. Story of the Winter Magic Express
Today Princess **An Lake** 👸 boards the **Winter Magic Express** across 20 snowy stations ❄️!  
Each train car carries a **math expression** with multiple operations ($+, -, \\times, \\div$). To keep the train smoothly on track, remember the **3 Golden Rules** below!

![3 Golden Rules of the Magic Express](/images/lop1/magic_train_0212/lecture_magic_train_0212.svg)

---

### 🪄 2. The 3 Golden Rules Table
| Rule | When to Use | Order of Operations | Example |
| :--- | :--- | :--- | :--- |
| **1. Same Level** | Only $+, -$ OR only $\\times, \\div$ | Go **LEFT to RIGHT** | $120 \\div 4 \\times 3 = 30 \\times 3 = \\mathbf{90}$ |
| **2. Multiply / Divide First** | Mixed $+, -$ and $\\times, \\div$ (no brackets) | Do **$\\times, \\div$ FIRST**, **$+, -$ LAST** | $125 + 24 \\times 3 = 125 + 72 = \\mathbf{197}$ |
| **3. Parentheses $( )$** | Has parentheses $( \\dots )$ | Do **INSIDE $( )$ FIRST**, outside after | $(148 + 32) \\div 5 = 180 \\div 5 = \\mathbf{36}$ |

---

### 🎮 Explore the Interactive Magic Studio:
Click **"Khám Phá Bài Học 🎈"** to launch the **Winter Magic Express Studio** with the step-by-step Magic Wand solver and conquer all **20 sparkling stations**! 🚂❄️👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Winter Magic Express: Order of Operations (20 Stations • 02/12)',
      description:
        'Interactive Magic Express lesson & 20 Order of Operations challenges (left-to-right, multiply/divide before add/subtract, parentheses, and word problems) for Princess An Lake on 02/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Winter Magic Express: Conquer 20 Expression Stations 🚂👑',
      instructions:
        'Princess An Lake, look closely at each train car expression, decide which operation goes first (Parentheses ➔ Multiply/Divide ➔ Add/Subtract from Left to Right), and pick the winning answer!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    {
      order_index: 1,
      prompt: '![Station 1](/images/lop1/magic_train_0212/q01.svg)\n\n🚂 **Station 1:** Evaluate the expression: **$245 - 80 + 35$**',
      options: [{ id: 'A', text: '130' }, { id: 'B', text: '200' }, { id: 'C', text: '190' }, { id: 'D', text: '210' }],
      correct_option_id: 'B',
      explanation: 'Only subtraction and addition, so go left to right: $245 - 80 = 165$, then $165 + 35 = 200$! 🚂',
    },
    {
      order_index: 2,
      prompt: '![Station 2](/images/lop1/magic_train_0212/q02.svg)\n\n🚂 **Station 2:** Evaluate the expression: **$120 \\div 4 \\times 3$**',
      options: [{ id: 'A', text: '10' }, { id: 'B', text: '60' }, { id: 'C', text: '80' }, { id: 'D', text: '90' }],
      correct_option_id: 'D',
      explanation: 'Only division and multiplication, so go left to right: $120 \\div 4 = 30$, then $30 \\times 3 = 90$! 🚂',
    },
    {
      order_index: 3,
      prompt: '![Station 3](/images/lop1/magic_train_0212/q03.svg)\n\n🚂 **Station 3:** Evaluate the expression: **$125 + 24 \\times 3$**',
      options: [{ id: 'A', text: '197' }, { id: 'B', text: '447' }, { id: 'C', text: '187' }, { id: 'D', text: '207' }],
      correct_option_id: 'A',
      explanation: 'Multiply first, add second: $24 \\times 3 = 72$, then $125 + 72 = 197$! ✨',
    },
    {
      order_index: 4,
      prompt: '![Station 4](/images/lop1/magic_train_0212/q04.svg)\n\n🚂 **Station 4:** Evaluate the expression: **$350 - 240 \\div 4$**',
      options: [{ id: 'A', text: '280' }, { id: 'B', text: '300' }, { id: 'C', text: '290' }, { id: 'D', text: '270' }],
      correct_option_id: 'C',
      explanation: 'Divide first, subtract second: $240 \\div 4 = 60$, then $350 - 60 = 290$! ✨',
    },
    {
      order_index: 5,
      prompt: '![Station 5](/images/lop1/magic_train_0212/q05.svg)\n\n🚂 **Station 5:** Evaluate the expression: **$(148 + 32) \\div 5$**',
      options: [{ id: 'A', text: '35' }, { id: 'B', text: '36' }, { id: 'C', text: '38' }, { id: 'D', text: '34' }],
      correct_option_id: 'B',
      explanation: 'Inside parentheses first: $148 + 32 = 180$, then $180 \\div 5 = 36$! ⭐',
    },
    {
      order_index: 6,
      prompt: '![Station 6](/images/lop1/magic_train_0212/q06.svg)\n\n🚂 **Station 6:** Evaluate the expression: **$4 \\times (215 - 125)$**',
      options: [{ id: 'A', text: '360' }, { id: 'B', text: '320' }, { id: 'C', text: '380' }, { id: 'D', text: '340' }],
      correct_option_id: 'A',
      explanation: 'Inside parentheses first: $215 - 125 = 90$, then $4 \\times 90 = 360$! ⭐',
    },
    {
      order_index: 7,
      prompt: '![Station 7](/images/lop1/magic_train_0212/q07.svg)\n\n🚂 **Station 7:** Evaluate the expression: **$315 \\div 3 + 145$**',
      options: [{ id: 'A', text: '160' }, { id: 'B', text: '240' }, { id: 'C', text: '260' }, { id: 'D', text: '250' }],
      correct_option_id: 'D',
      explanation: 'Divide first, add second: $315 \\div 3 = 105$ (remember the $0$ in the quotient!), then $105 + 145 = 250$! ❄️',
    },
    {
      order_index: 8,
      prompt: '![Station 8](/images/lop1/magic_train_0212/q08.svg)\n\n🚂 **Station 8:** Evaluate the expression: **$500 - 115 \\times 4$**',
      options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '40' }, { id: 'D', text: '30' }],
      correct_option_id: 'C',
      explanation: 'Multiply first, subtract second: $115 \\times 4 = 460$, then $500 - 460 = 40$! ✨',
    },
    {
      order_index: 9,
      prompt: '![Station 9](/images/lop1/magic_train_0212/q09.svg)\n\n🚂 **Station 9:** Evaluate the expression: **$(462 - 142) \\div 4$**',
      options: [{ id: 'A', text: '80' }, { id: 'B', text: '70' }, { id: 'C', text: '90' }, { id: 'D', text: '85' }],
      correct_option_id: 'A',
      explanation: 'Inside parentheses first: $462 - 142 = 320$, then $320 \\div 4 = 80$! ⭐',
    },
    {
      order_index: 10,
      prompt: '![Station 10](/images/lop1/magic_train_0212/q10.svg)\n\n🚂 **Station 10:** Evaluate the expression: **$216 \\div 3 \\times 2$**',
      options: [{ id: 'A', text: '36' }, { id: 'B', text: '124' }, { id: 'C', text: '134' }, { id: 'D', text: '144' }],
      correct_option_id: 'D',
      explanation: 'Only division and multiplication, so go left to right: $216 \\div 3 = 72$, then $72 \\times 2 = 144$! 🚂',
    },
    {
      order_index: 11,
      prompt: '![Station 11](/images/lop1/magic_train_0212/q11.svg)\n\n🚂 **Station 11:** Evaluate the expression: **$(108 + 112) \\times 3$**',
      options: [{ id: 'A', text: '630' }, { id: 'B', text: '660' }, { id: 'C', text: '690' }, { id: 'D', text: '640' }],
      correct_option_id: 'B',
      explanation: 'Inside parentheses first: $108 + 112 = 220$, then $220 \\times 3 = 660$! ⭐',
    },
    {
      order_index: 12,
      prompt: '![Station 12](/images/lop1/magic_train_0212/q12.svg)\n\n🚂 **Station 12:** Evaluate the expression: **$185 + 615 \\div 3$**',
      options: [{ id: 'A', text: '210' }, { id: 'B', text: '380' }, { id: 'C', text: '390' }, { id: 'D', text: '400' }],
      correct_option_id: 'C',
      explanation: 'Divide first, add second: $615 \\div 3 = 205$, then $185 + 205 = 390$! ❄️',
    },
    {
      order_index: 13,
      prompt: '![Station 13](/images/lop1/magic_train_0212/q13.svg)\n\n🚂 **Station 13:** Evaluate the expression: **$(525 + 105) \\div 6$**',
      options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '106' }],
      correct_option_id: 'A',
      explanation: 'Inside parentheses first: $525 + 105 = 630$, then $630 \\div 6 = 105$! ⭐',
    },
    {
      order_index: 14,
      prompt: '![Station 14](/images/lop1/magic_train_0212/q14.svg)\n\n🚂 **Station 14:** Evaluate the expression: **$750 - 824 \\div 4$**',
      options: [{ id: 'A', text: '524' }, { id: 'B', text: '534' }, { id: 'C', text: '554' }, { id: 'D', text: '544' }],
      correct_option_id: 'D',
      explanation: 'Divide first, subtract second: $824 \\div 4 = 206$, then $750 - 206 = 544$! ❄️',
    },
    {
      order_index: 15,
      prompt: '![Station 15](/images/lop1/magic_train_0212/q15.svg)\n\n🚂 **Station 15:** Evaluate the expression: **$124 \\times 2 + 306 \\div 3$**',
      options: [{ id: 'A', text: '340' }, { id: 'B', text: '350' }, { id: 'C', text: '360' }, { id: 'D', text: '330' }],
      correct_option_id: 'B',
      explanation: 'Do multiply and divide first: $124 \\times 2 = 248$ and $306 \\div 3 = 102$, then $248 + 102 = 350$! ✨',
    },
    {
      order_index: 16,
      prompt: '![Station 16](/images/lop1/magic_train_0212/q16.svg)\n\n🚂 **Station 16:** Evaluate the expression: **$640 \\div (12 - 4)$**',
      options: [{ id: 'A', text: '60' }, { id: 'B', text: '70' }, { id: 'C', text: '80' }, { id: 'D', text: '90' }],
      correct_option_id: 'C',
      explanation: 'Inside parentheses first: $12 - 4 = 8$, then $640 \\div 8 = 80$! ⭐',
    },
    {
      order_index: 17,
      prompt: '![Station 17](/images/lop1/magic_train_0212/q17.svg)\n\n🚂 **Station 17:** Evaluate the expression: **$3 \\times (145 + 55) - 100$**',
      options: [{ id: 'A', text: '500' }, { id: 'B', text: '400' }, { id: 'C', text: '600' }, { id: 'D', text: '450' }],
      correct_option_id: 'A',
      explanation: 'Parentheses first: $145 + 55 = 200$. Next multiply: $3 \\times 200 = 600$. Finally subtract: $600 - 100 = 500$! 🚂',
    },
    {
      order_index: 18,
      prompt: '![Station 18](/images/lop1/magic_train_0212/q18.svg)\n\n🚂 **Station 18:** A train has **4** cars, each carrying **115** passengers. At White Snow Station, **60** passengers get off. How many passengers remain on the train?\n\n*Expression: $115 \\times 4 - 60$*',
      options: [{ id: 'A', text: '380 passengers' }, { id: 'B', text: '400 passengers' }, { id: 'C', text: '420 passengers' }, { id: 'D', text: '390 passengers' }],
      correct_option_id: 'B',
      explanation: 'Find total passengers first: $115 \\times 4 = 460$. After $60$ get off: $460 - 60 = 400$ passengers! 🚂',
    },
    {
      order_index: 19,
      prompt: '![Station 19](/images/lop1/magic_train_0212/q19.svg)\n\n🚂 **Station 19:** Car 1 has **136** gift boxes and Car 2 has **184** gift boxes. All gifts are packed equally into **4** large chests. How many gift boxes are in each chest?\n\n*Expression: $(136 + 184) \\div 4$*',
      options: [{ id: 'A', text: '70 gift boxes' }, { id: 'B', text: '90 gift boxes' }, { id: 'C', text: '75 gift boxes' }, { id: 'D', text: '80 gift boxes' }],
      correct_option_id: 'D',
      explanation: 'Add total gift boxes inside parentheses first: $136 + 184 = 320$. Divide by $4$ chests: $320 \\div 4 = 80$ gift boxes! 🎁',
    },
    {
      order_index: 20,
      prompt: '![Final Station](/images/lop1/magic_train_0212/q20.svg)\n\n👑 **Final Station:** Evaluate the expression: **$(936 - 306) \\div 3 + 190$**',
      options: [{ id: 'A', text: '400' }, { id: 'B', text: '390' }, { id: 'C', text: '410' }, { id: 'D', text: '300' }],
      correct_option_id: 'A',
      explanation: 'Parentheses first: $936 - 306 = 630$. Divide next: $630 \\div 3 = 210$. Finally add: $210 + 190 = 400$! Congratulations Princess An Lake on conquering all 20 stations! 👑🚂✨',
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
        'Hello Princess An Lake! Today let\'s hop on the Winter Magic Express and master the 3 Golden Rules of Order of Operations (Parentheses ➔ Multiply/Divide ➔ Add/Subtract Left to Right) across 20 fun stations! 🚂❄️👑',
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

  console.log('✓ Successfully seeded 100% English card & 20 challenges for Princess An Lake (02/12/2026)!');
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
