const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('👑 Seeding Dividing Fractions: Keep • Change • Flip! (28/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-28T00:00:00.000Z');

  const lectureMarkdown = `# 👑 DIVIDING FRACTIONS: KEEP • CHANGE • FLIP! (20 QUESTS)
**Detailed Step-by-Step Visual Lesson for Princess an_lake • 28/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-div-frac-2812/index.html\`

🎬 **Lesson Video (Watch First!):** [Dividing Fractions — Pixel Magic Show](https://youtu.be/XdgHtdpHmuw)

---

### 📖 1. The Magic Chant: Keep • Change • Flip!
Welcome, Princess An! Dividing fractions ($\\div$) is super easy when you sing:
1. **KEEP** the 1st fraction the same.
2. **CHANGE** the sign $\\div$ into $\\times$.
3. **FLIP** the 2nd fraction upside down!
4. Multiply straight across (**TOP × TOP** over **BOT × BOT**)!

![Dividing Fractions: Keep • Change • Flip!](/images/lop1/div_frac_2812/lecture_div_frac_2812.svg)

---

### 🗝️ 2. Two Examples

* **Small Example:** $\\frac{3}{5} \\div \\frac{2}{3} = \\frac{3}{5} \\times \\frac{3}{2} = \\frac{9}{10}$.
* **2-Digit Super Power:** $\\frac{10}{11} \\div \\frac{10}{12} = \\frac{10}{11} \\times \\frac{12}{10} = \\frac{120}{110}$.

> After the first 3 warm-up quests, **ALL** fractions in Quests #4–#20 have **2-digit TOP and BOTTOM numbers**!
`;

  const questionsData = [
    // Warm-Up Q1-Q3 (1-digit)
    { order_index: 1, prompt: '![Warm-Up #1](/images/lop1/div_frac_2812/q01.svg)\n\n🟣 **Warm-Up #1:** Keep • Change • Flip! **$\\frac{1}{2} \\div \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{2}{3}$' }, { id: 'C', text: '$\\frac{3}{2}$' }, { id: 'D', text: '$\\frac{3}{5}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} \\times \\frac{3}{1} = \\frac{3}{2}$! 🟣' },
    { order_index: 2, prompt: '![Warm-Up #2](/images/lop1/div_frac_2812/q02.svg)\n\n🟣 **Warm-Up #2:** Keep • Change • Flip! **$\\frac{2}{3} \\div \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{8}{3}$' }, { id: 'B', text: '$\\frac{2}{12}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{6}{4}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} \\times \\frac{4}{1} = \\frac{8}{3}$! 🟣' },
    { order_index: 3, prompt: '![Warm-Up #3](/images/lop1/div_frac_2812/q03.svg)\n\n🟣 **Warm-Up #3:** Keep • Change • Flip! **$\\frac{3}{5} \\div \\frac{2}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{15}$' }, { id: 'B', text: '$\\frac{10}{9}$' }, { id: 'C', text: '$\\frac{6}{10}$' }, { id: 'D', text: '$\\frac{9}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{5} \\times \\frac{3}{2} = \\frac{9}{10}$! 🟣' },

    // 2-Digit Quests Q4-Q19
    { order_index: 4, prompt: '![Quest #4](/images/lop1/div_frac_2812/q04.svg)\n\n🔵 **Quest #4:** 2-Digit Divide (÷)! **$\\frac{10}{11} \\div \\frac{10}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{100}{132}$' }, { id: 'B', text: '$\\frac{120}{110}$' }, { id: 'C', text: '$\\frac{110}{120}$' }, { id: 'D', text: '$\\frac{120}{100}$' }], correct_option_id: 'B', explanation: '$\\frac{10}{11} \\times \\frac{12}{10} = \\frac{120}{110}$! 🔵' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/div_frac_2812/q05.svg)\n\n🔵 **Quest #5:** 2-Digit Divide (÷)! **$\\frac{10}{13} \\div \\frac{10}{15} = ?$**', options: [{ id: 'A', text: '$\\frac{150}{130}$' }, { id: 'B', text: '$\\frac{130}{150}$' }, { id: 'C', text: '$\\frac{100}{195}$' }, { id: 'D', text: '$\\frac{150}{110}$' }], correct_option_id: 'A', explanation: '$\\frac{10}{13} \\times \\frac{15}{10} = \\frac{150}{130}$! 🔵' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/div_frac_2812/q06.svg)\n\n🔵 **Quest #6:** 2-Digit Divide (÷)! **$\\frac{11}{12} \\div \\frac{10}{11} = ?$**', options: [{ id: 'A', text: '$\\frac{110}{132}$' }, { id: 'B', text: '$\\frac{120}{121}$' }, { id: 'C', text: '$\\frac{111}{120}$' }, { id: 'D', text: '$\\frac{121}{120}$' }], correct_option_id: 'D', explanation: '$\\frac{11}{12} \\times \\frac{11}{10} = \\frac{121}{120}$! 🔵' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/div_frac_2812/q07.svg)\n\n🔵 **Quest #7:** 2-Digit Divide (÷)! **$\\frac{12}{15} \\div \\frac{10}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{120}{180}$' }, { id: 'B', text: '$\\frac{150}{144}$' }, { id: 'C', text: '$\\frac{144}{150}$' }, { id: 'D', text: '$\\frac{140}{150}$' }], correct_option_id: 'C', explanation: '$\\frac{12}{15} \\times \\frac{12}{10} = \\frac{144}{150}$! 🔵' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/div_frac_2812/q08.svg)\n\n💚 **Quest #8:** 2-Digit Divide (÷)! **$\\frac{10}{20} \\div \\frac{11}{13} = ?$**', options: [{ id: 'A', text: '$\\frac{130}{220}$' }, { id: 'B', text: '$\\frac{220}{130}$' }, { id: 'C', text: '$\\frac{110}{260}$' }, { id: 'D', text: '$\\frac{130}{200}$' }], correct_option_id: 'A', explanation: '$\\frac{10}{20} \\times \\frac{13}{11} = \\frac{130}{220}$! 💚' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/div_frac_2812/q09.svg)\n\n💚 **Quest #9:** 2-Digit Divide (÷)! **$\\frac{12}{20} \\div \\frac{10}{14} = ?$**', options: [{ id: 'A', text: '$\\frac{120}{280}$' }, { id: 'B', text: '$\\frac{168}{200}$' }, { id: 'C', text: '$\\frac{200}{168}$' }, { id: 'D', text: '$\\frac{148}{200}$' }], correct_option_id: 'B', explanation: '$\\frac{12}{20} \\times \\frac{14}{10} = \\frac{168}{200}$! 💚' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/div_frac_2812/q10.svg)\n\n💚 **Quest #10:** 2-Digit Divide (÷)! **$\\frac{11}{15} \\div \\frac{10}{13} = ?$**', options: [{ id: 'A', text: '$\\frac{110}{195}$' }, { id: 'B', text: '$\\frac{150}{143}$' }, { id: 'C', text: '$\\frac{133}{150}$' }, { id: 'D', text: '$\\frac{143}{150}$' }], correct_option_id: 'D', explanation: '$\\frac{11}{15} \\times \\frac{13}{10} = \\frac{143}{150}$! 💚' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/div_frac_2812/q11.svg)\n\n💚 **Quest #11:** 2-Digit Divide (÷)! **$\\frac{14}{20} \\div \\frac{11}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{154}{200}$' }, { id: 'B', text: '$\\frac{220}{140}$' }, { id: 'C', text: '$\\frac{140}{220}$' }, { id: 'D', text: '$\\frac{140}{200}$' }], correct_option_id: 'C', explanation: '$\\frac{14}{20} \\times \\frac{10}{11} = \\frac{140}{220}$! 💚' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/div_frac_2812/q12.svg)\n\n💗 **Quest #12:** 2-Digit Divide (÷)! **$\\frac{15}{20} \\div \\frac{10}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{150}{240}$' }, { id: 'B', text: '$\\frac{180}{200}$' }, { id: 'C', text: '$\\frac{200}{180}$' }, { id: 'D', text: '$\\frac{160}{200}$' }], correct_option_id: 'B', explanation: '$\\frac{15}{20} \\times \\frac{12}{10} = \\frac{180}{200}$! 💗' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/div_frac_2812/q13.svg)\n\n💗 **Quest #13:** 2-Digit Divide (÷)! **$\\frac{12}{25} \\div \\frac{10}{20} = ?$**', options: [{ id: 'A', text: '$\\frac{240}{250}$' }, { id: 'B', text: '$\\frac{250}{240}$' }, { id: 'C', text: '$\\frac{120}{500}$' }, { id: 'D', text: '$\\frac{220}{250}$' }], correct_option_id: 'A', explanation: '$\\frac{12}{25} \\times \\frac{20}{10} = \\frac{240}{250}$! 💗' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/div_frac_2812/q14.svg)\n\n💗 **Quest #14:** 2-Digit Divide (÷)! **$\\frac{13}{20} \\div \\frac{10}{11} = ?$**', options: [{ id: 'A', text: '$\\frac{130}{220}$' }, { id: 'B', text: '$\\frac{200}{143}$' }, { id: 'C', text: '$\\frac{133}{200}$' }, { id: 'D', text: '$\\frac{143}{200}$' }], correct_option_id: 'D', explanation: '$\\frac{13}{20} \\times \\frac{11}{10} = \\frac{143}{200}$! 💗' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/div_frac_2812/q15.svg)\n\n💗 **Quest #15:** 2-Digit Divide (÷)! **$\\frac{20}{30} \\div \\frac{10}{15} = ?$**', options: [{ id: 'A', text: '$\\frac{200}{450}$' }, { id: 'B', text: '$\\frac{250}{300}$' }, { id: 'C', text: '$\\frac{300}{300}$' }, { id: 'D', text: '$\\frac{300}{200}$' }], correct_option_id: 'C', explanation: '$\\frac{20}{30} \\times \\frac{15}{10} = \\frac{300}{300}$! 💗' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/div_frac_2812/q16.svg)\n\n🟣 **Quest #16:** 2-Digit Divide (÷)! **$\\frac{16}{25} \\div \\frac{10}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{192}{250}$' }, { id: 'B', text: '$\\frac{250}{192}$' }, { id: 'C', text: '$\\frac{160}{300}$' }, { id: 'D', text: '$\\frac{182}{250}$' }], correct_option_id: 'A', explanation: '$\\frac{16}{25} \\times \\frac{12}{10} = \\frac{192}{250}$! 🟣' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/div_frac_2812/q17.svg)\n\n🟣 **Quest #17:** 2-Digit Divide (÷)! **$\\frac{21}{25} \\div \\frac{10}{11} = ?$**', options: [{ id: 'A', text: '$\\frac{210}{275}$' }, { id: 'B', text: '$\\frac{231}{250}$' }, { id: 'C', text: '$\\frac{250}{231}$' }, { id: 'D', text: '$\\frac{221}{250}$' }], correct_option_id: 'B', explanation: '$\\frac{21}{25} \\times \\frac{11}{10} = \\frac{231}{250}$! 🟣' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/div_frac_2812/q18.svg)\n\n🟣 **Quest #18:** 2-Digit Divide (÷)! **$\\frac{20}{35} \\div \\frac{12}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{240}{350}$' }, { id: 'B', text: '$\\frac{420}{200}$' }, { id: 'C', text: '$\\frac{200}{320}$' }, { id: 'D', text: '$\\frac{200}{420}$' }], correct_option_id: 'D', explanation: '$\\frac{20}{35} \\times \\frac{10}{12} = \\frac{200}{420}$! 🟣' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/div_frac_2812/q19.svg)\n\n🟣 **Quest #19:** 2-Digit Divide (÷)! **$\\frac{24}{30} \\div \\frac{10}{11} = ?$**', options: [{ id: 'A', text: '$\\frac{240}{330}$' }, { id: 'B', text: '$\\frac{300}{264}$' }, { id: 'C', text: '$\\frac{264}{300}$' }, { id: 'D', text: '$\\frac{254}{300}$' }], correct_option_id: 'C', explanation: '$\\frac{24}{30} \\times \\frac{11}{10} = \\frac{264}{300}$! 🟣' },

    // Final Boss #20
    { order_index: 20, prompt: '![Final Boss #20](/images/lop1/div_frac_2812/q20.svg)\n\n👑 **FINAL BOSS #20:** Princess An has **$\\frac{20}{25}$** of a starlight ribbon. She cuts it into pieces that are each **$\\frac{10}{15}$** long. How many pieces does she get? (**$\\frac{20}{25} \\div \\frac{10}{15} = ?$**)', options: [{ id: 'A', text: '$\\frac{200}{375}$' }, { id: 'B', text: '$\\frac{300}{250}$' }, { id: 'C', text: '$\\frac{250}{300}$' }, { id: 'D', text: '$\\frac{300}{200}$' }], correct_option_id: 'B', explanation: '$\\frac{20}{25} \\times \\frac{15}{10} = \\frac{300}{250}$! ROYAL DIVISION CROWN UNLOCKED! 👑✨' },
  ];

  // Safe check: NEVER wipe student progress if an assignment already exists for targetDate!
  const existingAsgn = await prisma.daily_student_assignments.findFirst({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: {
      learning_units: {
        include: {
          assessments: {
            include: { questions: true },
          },
        },
      },
    },
  });

  if (existingAsgn) {
    console.log('🛡️ Existing 2026-12-28 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Dividing Fractions: Keep • Change • Flip! (20 Quests • 28/12)',
        description: 'Step-by-step visual lesson + 20 quests (3 warm-ups + 17 2-digit fraction division quests) for Princess an_lake.',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: {
          title: 'Divide Fractions Arena: 20 Royal KCF Quests 👑',
          max_score: 20.0,
          time_limit_minutes: 45,
          instructions: 'KEEP the 1st fraction, CHANGE ÷ to ×, FLIP the 2nd fraction, then multiply straight across! Quests #4–#20 use 2-digit numbers!',
        },
      });
      const existingByOrder = new Map(assessment.questions.map((q) => [q.order_index, q]));
      for (const q of questionsData) {
        const prev = existingByOrder.get(q.order_index);
        if (prev) {
          await prisma.questions.update({
            where: { id: prev.id },
            data: {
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
        } else {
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
      }
    }
    console.log('✓ In-place update complete! Zero progress lost.');
    return;
  }

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Dividing Fractions: Keep • Change • Flip! (20 Quests • 28/12)',
      description: 'Step-by-step visual lesson + 20 quests (3 warm-ups + 17 2-digit fraction division quests) for Princess an_lake.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Divide Fractions Arena: 20 Royal KCF Quests 👑',
      max_score: 20.0,
      time_limit_minutes: 45,
      instructions: 'KEEP the 1st fraction, CHANGE ÷ to ×, FLIP the 2nd fraction, then multiply straight across! Quests #4–#20 use 2-digit numbers!',
    },
  });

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
        'Welcome, Princess An Lake! Today we master Dividing Fractions with KEEP • CHANGE • FLIP! After 3 warm-ups, you get 17 awesome 2-digit fraction quests! 👑✨',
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

  console.log('✓ Successfully seeded Dividing Fractions: Keep • Change • Flip! (28/12/2026, 20 Quests) for an_lake!');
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
