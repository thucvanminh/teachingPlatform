const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🍬 Seeding Easy Guide to Finding x (08/12/2026) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-08T00:00:00.000Z');

  // Clean up existing 2026-12-08 assignments for an_lake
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

  const lectureMarkdown = `# 🍬 PRINCESS AN'S EASY GUIDE TO FINDING $x$ ($+, -, \\times, \\div$)
**Super Easy Candy Jar & Equal Bags Method • 08/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-find-x-pro-0812/index.html\`

---

### 📖 1. One Simple Question Solves Everything!
Hello Princess **An Lake** 👸🍬!  
Think of **$x$** as a **Mystery Candy Jar**! Whenever you want to find $x$, just ask:
> **"Is $x$ the BIG total/start, or is $x$ a SMALLER piece?"**

![Easy Picture Guide: How to Find x (+, -, ×, ÷)](/images/lop1/find_x_pro_0812/lecture_find_x_pro_0812.svg)

---

### 🍬 2. Part 1: Candy Jar Story ($+$ and $-$)
1. **$x + 15 = 40$** *(Had $x$ candies, got $15$ more, now have $40$)*  
   ➔ Take away $15$: **$x = 40 - 15 = 25$** *(Check: $25 + 15 = 40$ ✓)*
2. **$x - 12 = 30$** *(Had $x$ candies, ate $12$, have $30$ left — $x$ is the BIG start!)*  
   ➔ Put $12$ back: **$x = 30 + 12 = 42$** *(Check: $42 - 12 = 30$ ✓)*
3. **$50 - x = 18$** *(Had $50$ candies, gave $x$ away, have $18$ left — $50$ is the BIG start!)*  
   ➔ BIG minus what is left: **$x = 50 - 18 = 32$** *(Check: $50 - 32 = 18$ ✓)*

---

### ⭐ 3. Part 2: Equal Bags Story ($\\times$ and $\\div$)
4. **$x \\times 4 = 36$** *($4$ equal bags hold $36$ stars)*  
   ➔ Share equally into $4$ bags: **$x = 36 \\div 4 = 9$** *(Check: $9 \\times 4 = 36$ ✓)*
5. **$x \\div 5 = 12$** *(Shared $x$ stars into $5$ bags, each bag got $12$ — $x$ is the BIG total!)*  
   ➔ Put all $5$ bags together: **$x = 12 \\times 5 = 60$** *(Check: $60 \\div 5 = 12$ ✓)*
6. **$48 \\div x = 6$** *(Shared $48$ stars equally into bags of $6$ — $48$ is the BIG total!)*  
   ➔ Divide BIG by $6$: **$x = 48 \\div 6 = 8$** *(Check: $48 \\div 8 = 6$ ✓)*

---

### 🎮 Ready to Practice?
Click **"Khám Phá Bài Học 🎈"** to watch the **Step-by-Step Magic Wand**, then click **"Làm Bài Tập Ngay 🚀"** to complete **20 fun & easy Find-$x$ quests**! 🍬✨👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Easy Guide to Finding x: Candy Jars & Equal Bags (20 Fun Quests • 08/12)',
      description:
        'Super clear, easy-to-understand Find-x lesson using Candy Jar (+, -) and Equal Bags (×, ÷) stories with friendly numbers and 20 confidence-building quests for Princess An Lake on 08/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Candy Jar & Equal Bags: 20 Easy Find-x Quests 🍬👑',
      instructions:
        'Princess An Lake, read each friendly equation, think of the Candy Jar or Equal Bags story, and always plug your answer back in to check!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/find_x_pro_0812/q01.svg)\n\n🍬 **Quest #1:** Find **$x$** in: **$x + 15 = 40$**', options: [{ id: 'A', text: '55' }, { id: 'B', text: '25' }, { id: 'C', text: '35' }, { id: 'D', text: '20' }], correct_option_id: 'B', explanation: '$x = 40 - 15 = 25$. Check: $25 + 15 = 40$ ✓' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/find_x_pro_0812/q02.svg)\n\n🍬 **Quest #2:** Find **$x$** in: **$24 + x = 60$**', options: [{ id: 'A', text: '84' }, { id: 'B', text: '46' }, { id: 'C', text: '34' }, { id: 'D', text: '36' }], correct_option_id: 'D', explanation: '$x = 60 - 24 = 36$. Check: $24 + 36 = 60$ ✓' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/find_x_pro_0812/q03.svg)\n\n🍭 **Quest #3:** Find **$x$** in: **$x - 12 = 30$**', options: [{ id: 'A', text: '42' }, { id: 'B', text: '18' }, { id: 'C', text: '40' }, { id: 'D', text: '32' }], correct_option_id: 'A', explanation: '$x$ is the BIG start $\\implies x = 30 + 12 = 42$. Check: $42 - 12 = 30$ ✓' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/find_x_pro_0812/q04.svg)\n\n🍭 **Quest #4:** Find **$x$** in: **$50 - x = 18$**', options: [{ id: 'A', text: '68' }, { id: 'B', text: '42' }, { id: 'C', text: '32' }, { id: 'D', text: '22' }], correct_option_id: 'C', explanation: '$50$ is the BIG start $\\implies x = 50 - 18 = 32$. Check: $50 - 32 = 18$ ✓' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/find_x_pro_0812/q05.svg)\n\n⭐ **Quest #5:** Find **$x$** in: **$x \\times 4 = 36$**', options: [{ id: 'A', text: '8' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '10' }], correct_option_id: 'B', explanation: 'Share $36$ into $4$ bags $\\implies x = 36 \\div 4 = 9$. Check: $9 \\times 4 = 36$ ✓' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/find_x_pro_0812/q06.svg)\n\n⭐ **Quest #6:** Find **$x$** in: **$5 \\times x = 45$**', options: [{ id: 'A', text: '9' }, { id: 'B', text: '8' }, { id: 'C', text: '7' }, { id: 'D', text: '10' }], correct_option_id: 'A', explanation: 'Share $45$ into $5$ bags $\\implies x = 45 \\div 5 = 9$. Check: $5 \\times 9 = 45$ ✓' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/find_x_pro_0812/q07.svg)\n\n💎 **Quest #7:** Find **$x$** in: **$x \\div 3 = 12$**', options: [{ id: 'A', text: '4' }, { id: 'B', text: '24' }, { id: 'C', text: '30' }, { id: 'D', text: '36' }], correct_option_id: 'D', explanation: '$x$ is the BIG total $\\implies x = 12 \\times 3 = 36$. Check: $36 \\div 3 = 12$ ✓' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/find_x_pro_0812/q08.svg)\n\n💎 **Quest #8:** Find **$x$** in: **$48 \\div x = 6$**', options: [{ id: 'A', text: '7' }, { id: 'B', text: '9' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct_option_id: 'C', explanation: '$48$ is the BIG total $\\implies x = 48 \\div 6 = 8$. Check: $48 \\div 8 = 6$ ✓' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/find_x_pro_0812/q09.svg)\n\n🍬 **Quest #9:** Find **$x$** in: **$x + 35 = 100$**', options: [{ id: 'A', text: '65' }, { id: 'B', text: '75' }, { id: 'C', text: '55' }, { id: 'D', text: '135' }], correct_option_id: 'A', explanation: '$x = 100 - 35 = 65$. Check: $65 + 35 = 100$ ✓' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/find_x_pro_0812/q10.svg)\n\n🍭 **Quest #10:** Find **$x$** in: **$x - 28 = 52$**', options: [{ id: 'A', text: '24' }, { id: 'B', text: '70' }, { id: 'C', text: '90' }, { id: 'D', text: '80' }], correct_option_id: 'D', explanation: '$x$ is the BIG start $\\implies x = 52 + 28 = 80$. Check: $80 - 28 = 52$ ✓' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/find_x_pro_0812/q11.svg)\n\n🍭 **Quest #11:** Find **$x$** in: **$90 - x = 35$**', options: [{ id: 'A', text: '65' }, { id: 'B', text: '55' }, { id: 'C', text: '45' }, { id: 'D', text: '125' }], correct_option_id: 'B', explanation: '$90$ is the BIG start $\\implies x = 90 - 35 = 55$. Check: $90 - 55 = 35$ ✓' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/find_x_pro_0812/q12.svg)\n\n⭐ **Quest #12:** Find **$x$** in: **$x \\times 6 = 72$**', options: [{ id: 'A', text: '11' }, { id: 'B', text: '13' }, { id: 'C', text: '12' }, { id: 'D', text: '14' }], correct_option_id: 'C', explanation: 'Share $72$ into $6$ bags $\\implies x = 72 \\div 6 = 12$. Check: $12 \\times 6 = 72$ ✓' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/find_x_pro_0812/q13.svg)\n\n💎 **Quest #13:** Find **$x$** in: **$x \\div 4 = 25$**', options: [{ id: 'A', text: '100' }, { id: 'B', text: '80' }, { id: 'C', text: '90' }, { id: 'D', text: '120' }], correct_option_id: 'A', explanation: '$x$ is the BIG total $\\implies x = 25 \\times 4 = 100$. Check: $100 \\div 4 = 25$ ✓' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/find_x_pro_0812/q14.svg)\n\n💎 **Quest #14:** Find **$x$** in: **$84 \\div x = 4$**', options: [{ id: 'A', text: '20' }, { id: 'B', text: '22' }, { id: 'C', text: '24' }, { id: 'D', text: '21' }], correct_option_id: 'D', explanation: '$84$ is the BIG total $\\implies x = 84 \\div 4 = 21$. Check: $84 \\div 21 = 4$ ✓' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/find_x_pro_0812/q15.svg)\n\n⭐ **Quest #15:** Find **$x$** in: **$7 \\times x = 140$**', options: [{ id: 'A', text: '2' }, { id: 'B', text: '20' }, { id: 'C', text: '30' }, { id: 'D', text: '14' }], correct_option_id: 'B', explanation: 'Share $140$ into $7$ boxes $\\implies x = 140 \\div 7 = 20$. Check: $7 \\times 20 = 140$ ✓' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/find_x_pro_0812/q16.svg)\n\n💎 **Quest #16:** Find **$x$** in: **$x \\div 5 = 30$**', options: [{ id: 'A', text: '6' }, { id: 'B', text: '120' }, { id: 'C', text: '150' }, { id: 'D', text: '130' }], correct_option_id: 'C', explanation: '$x$ is the BIG total $\\implies x = 30 \\times 5 = 150$. Check: $150 \\div 5 = 30$ ✓' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/find_x_pro_0812/q17.svg)\n\n💎 **Quest #17:** Find **$x$** in: **$120 \\div x = 6$**', options: [{ id: 'A', text: '20' }, { id: 'B', text: '30' }, { id: 'C', text: '15' }, { id: 'D', text: '25' }], correct_option_id: 'A', explanation: '$120$ is the BIG total $\\implies x = 120 \\div 6 = 20$. Check: $120 \\div 20 = 6$ ✓' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/find_x_pro_0812/q18.svg)\n\n🌟 **Quest #18:** Add the right side first! Find **$x$** in: **$x + 20 = 35 + 25$**', options: [{ id: 'A', text: '60' }, { id: 'B', text: '30' }, { id: 'C', text: '50' }, { id: 'D', text: '40' }], correct_option_id: 'D', explanation: 'Step 1: $35 + 25 = 60$. Step 2: $x + 20 = 60 \\implies x = 60 - 20 = 40$! 🌟' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/find_x_pro_0812/q19.svg)\n\n🌟 **Quest #19:** Add the right side first! Find **$x$** in: **$x \\times 3 = 40 + 20$**', options: [{ id: 'A', text: '30' }, { id: 'B', text: '20' }, { id: 'C', text: '15' }, { id: 'D', text: '60' }], correct_option_id: 'B', explanation: 'Step 1: $40 + 20 = 60$. Step 2: $x \\times 3 = 60 \\implies x = 60 \\div 3 = 20$! 🌟' },
    { order_index: 20, prompt: '![Final Quest #20](/images/lop1/find_x_pro_0812/q20.svg)\n\n👑 **Final Quest #20:** Subtract the right side first! Find **$x$** in: **$x \\div 4 = 50 - 20$**', options: [{ id: 'A', text: '30' }, { id: 'B', text: '100' }, { id: 'C', text: '120' }, { id: 'D', text: '140' }], correct_option_id: 'C', explanation: 'Step 1: $50 - 20 = 30$. Step 2: $x \\div 4 = 30 \\implies x = 30 \\times 4 = 120$! Awesome job Princess An! 👑🍬✨' },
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
        'Hello Princess An Lake! Today we have a super easy & fun guide to Finding x using Candy Jars (+, -) and Equal Bags (×, ÷). Remember to ask "Is x the BIG total or a smaller piece?" and always check your answer! 🍬✨👑',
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

  console.log('✓ Successfully replaced 08/12/2026 card with Easy Guide to Finding x for an_lake!');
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
