const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🍰 Seeding Princess Bakery: Magic Fractions! (18/12/2026, 20 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-18T00:00:00.000Z');

  // Clean up any existing 2026-12-18 assignments for an_lake
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} existing assignment(s) for 2026-12-18, replacing...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🍰 PRINCESS BAKERY: MAGIC FRACTIONS! (40 QUESTS)
**Super-Easy Visual Lesson for Princess an_lake • 18/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-fractions-1812/index.html\`

---

### 📖 1. What Is a Fraction?
Click **"Khám Phá Bài Học 🎈"** to walk through our **7 interactive Step-by-Step Bakery Slides** (one tiny step at a time!).

A **fraction** is a fun way to count **EQUAL slices** of a yummy pizza, cake, or chocolate bar!

![Princess Bakery: What Is a Fraction?](/images/lop1/fractions_1812/lecture_fractions_1812.svg)

---

### 🗝️ 2. Six Super-Easy Fraction Secrets

1. **Fair Sharing ONLY:** Every slice MUST be the **EXACT SAME SIZE**!
2. **Top & Bottom Numbers ($\\frac{1}{4}$):**
   * **TOP ($1$):** How many shaded / yummy slices we picked.
   * **BOTTOM ($4$):** How many **total equal slices** in the whole pizza.
3. **Whole Cake Magic:** When TOP and BOTTOM match, you have **1 WHOLE cake**! ($\\frac{2}{2} = 1$, $\\frac{4}{4} = 1$).
4. **Which Slice Is Bigger?** Fewer cuts = BIGGER slice! Half a pizza ($\\frac{1}{2}$) is BIGGER than a quarter ($\\frac{1}{4}$)!
5. **Adding Fractions with the SAME Bottom:** Add ONLY the TOP numbers, keep the BOTTOM the same!
   * $\\frac{1}{4} + \\frac{2}{4} = \\frac{1 + 2}{4} = \\frac{3}{4}$ *(1 slice + 2 slices = 3 slices of the same 4-slice pizza!)*
6. **Subtracting Fractions with the SAME Bottom:** Subtract ONLY the TOP numbers, keep the BOTTOM the same!
   * $\\frac{5}{6} - \\frac{2}{6} = \\frac{5 - 2}{6} = \\frac{3}{6}$ *(5 slices − 2 eaten slices = 3 slices left on the 6-slice cake!)*
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Princess Bakery: Magic Fractions + / − (40 Quests • 18/12)',
      description: 'Visual Fractions for 6-year-old Princess an_lake! 7-slide step-by-step lesson + 40 Bakery Quests covering Fair Sharing, Reading Fractions, Whole Cakes, Visual Comparing, and 20 dedicated Quests for Adding & Subtracting Same-Denominator Fractions.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Princess Bakery Arena: 40 Magic Fraction Quests 🍰👑',
      max_score: 40.0,
      time_limit_minutes: 45,
      instructions: 'Welcome to Princess Bakery! Look closely at the yummy pizzas, cakes, and chocolate bars to read, compare, add, and subtract fractions with the same bottom number across 40 fun quests!',
    },
  });

  const questionsData = [
    { order_index: 1, prompt: '![Quest #1](/images/lop1/fractions_1812/q01.svg)\n\n⚖️ **Quest #1:** Fair Sharing! Which cake shows **$\\frac{1}{2}$ (One Half)**?', options: [{ id: 'A', text: 'Cake 1 (Equal halves)' }, { id: 'B', text: 'Cake 2 (Unequal pieces)' }, { id: 'C', text: 'Both cakes' }, { id: 'D', text: 'Neither cake' }], correct_option_id: 'A', explanation: 'Cake 1 has 2 EQUAL halves! A fraction only works when slices are the exact same size! ⚖️' },
    { order_index: 2, prompt: '![Quest #2](/images/lop1/fractions_1812/q02.svg)\n\n🍫 **Quest #2:** This chocolate bar has 4 equal pieces and 1 pink piece. Which fraction is pink?', options: [{ id: 'A', text: '$\\frac{1}{2}$' }, { id: 'B', text: '$\\frac{1}{4}$' }, { id: 'C', text: '$\\frac{1}{3}$' }, { id: 'D', text: '$\\frac{3}{4}$' }], correct_option_id: 'B', explanation: '1 pink piece on TOP, 4 equal pieces on BOTTOM = $\\frac{1}{4}$ (One Quarter)! 🍫' },
    { order_index: 3, prompt: '![Quest #3](/images/lop1/fractions_1812/q03.svg)\n\n🍕 **Quest #3:** 1 out of 2 equal pizza slices is shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: '$\\frac{2}{1}$' }, { id: 'C', text: '$\\frac{1}{2}$' }, { id: 'D', text: '$\\frac{1}{3}$' }], correct_option_id: 'C', explanation: '1 shaded slice out of 2 equal slices = $\\frac{1}{2}$ (One Half)! 🍕' },
    { order_index: 4, prompt: '![Quest #4](/images/lop1/fractions_1812/q04.svg)\n\n🍰 **Quest #4:** 1 out of 3 equal cake slices is shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{1}{2}$' }, { id: 'B', text: '$\\frac{2}{3}$' }, { id: 'C', text: '$\\frac{1}{4}$' }, { id: 'D', text: '$\\frac{1}{3}$' }], correct_option_id: 'D', explanation: '1 shaded slice out of 3 equal slices = $\\frac{1}{3}$ (One Third)! 🍰' },
    { order_index: 5, prompt: '![Quest #5](/images/lop1/fractions_1812/q05.svg)\n\n🍰 **Quest #5:** 2 out of 3 equal cake slices are shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{2}{3}$' }, { id: 'B', text: '$\\frac{1}{3}$' }, { id: 'C', text: '$\\frac{3}{2}$' }, { id: 'D', text: '$\\frac{2}{4}$' }], correct_option_id: 'A', explanation: '2 shaded slices on TOP, 3 total equal slices on BOTTOM = $\\frac{2}{3}$ (Two Thirds)! 🍰' },
    { order_index: 6, prompt: '![Quest #6](/images/lop1/fractions_1812/q06.svg)\n\n🍕 **Quest #6:** 3 out of 4 equal pizza slices are shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: '$\\frac{3}{4}$' }, { id: 'C', text: '$\\frac{3}{3}$' }, { id: 'D', text: '$\\frac{2}{4}$' }], correct_option_id: 'B', explanation: '3 shaded slices out of 4 equal slices = $\\frac{3}{4}$ (Three Quarters)! 🍕' },
    { order_index: 7, prompt: '![Quest #7](/images/lop1/fractions_1812/q07.svg)\n\n🍫 **Quest #7:** 2 out of 5 equal chocolate squares are colored. What fraction is colored?', options: [{ id: 'A', text: '$\\frac{2}{3}$' }, { id: 'B', text: '$\\frac{3}{5}$' }, { id: 'C', text: '$\\frac{2}{5}$' }, { id: 'D', text: '$\\frac{5}{2}$' }], correct_option_id: 'C', explanation: '2 colored squares out of 5 total squares = $\\frac{2}{5}$ (Two Fifths)! 🍫' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/fractions_1812/q08.svg)\n\n🍫 **Quest #8:** 5 out of 6 equal chocolate squares are colored. What fraction is colored?', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{5}{4}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'D', explanation: '5 colored squares out of 6 total squares = $\\frac{5}{6}$ (Five Sixths)! 🍫' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/fractions_1812/q09.svg)\n\n🥧 **Quest #9:** 3 out of 8 equal party pie slices are shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{5}{8}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{8}{3}$' }], correct_option_id: 'A', explanation: '3 shaded slices out of 8 equal slices = $\\frac{3}{8}$ (Three Eighths)! 🥧' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/fractions_1812/q10.svg)\n\n🥧 **Quest #10:** 3 out of 6 equal strawberry pie slices are shaded. What fraction is shaded?', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{3}{8}$' }], correct_option_id: 'B', explanation: '3 shaded slices out of 6 equal slices = $\\frac{3}{6}$ (which is also half the pie)! 🥧' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/fractions_1812/q11.svg)\n\n🍕 **Quest #11:** Princess An ate 1 slice of a 4-slice pizza. What fraction is **LEFT**?', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: '$\\frac{2}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{4}{4}$' }], correct_option_id: 'C', explanation: '$4 - 1 = 3$ green slices are still left on the plate! So $\\frac{3}{4}$ is left! 🍕' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/fractions_1812/q12.svg)\n\n🍫 **Quest #12:** Princess An ate 2 pieces of a 5-piece chocolate bar. What fraction is **LEFT**?', options: [{ id: 'A', text: '$\\frac{2}{5}$' }, { id: 'B', text: '$\\frac{1}{5}$' }, { id: 'C', text: '$\\frac{4}{5}$' }, { id: 'D', text: '$\\frac{3}{5}$' }], correct_option_id: 'D', explanation: '$5 - 2 = 3$ green pieces are still left! So $\\frac{3}{5}$ is left! 🍫' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/fractions_1812/q13.svg)\n\n🎂 **Quest #13:** All 4 out of 4 cake slices are here! **$\\frac{4}{4}$** equals how many whole cakes?', options: [{ id: 'A', text: '1 whole cake' }, { id: 'B', text: '4 whole cakes' }, { id: 'C', text: 'Half a cake' }, { id: 'D', text: '2 whole cakes' }], correct_option_id: 'A', explanation: 'All 4 out of 4 slices make 1 WHOLE cake! $\\frac{4}{4} = 1$! 🎂' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/fractions_1812/q14.svg)\n\n🔍 **Quest #14:** Look at **$\\frac{3}{5}$**. What does the **BOTTOM number (5)** tell us?', options: [{ id: 'A', text: '3 slices were eaten' }, { id: 'B', text: '5 equal slices in the whole' }, { id: 'C', text: '5 slices are left' }, { id: 'D', text: '5 whole cakes' }], correct_option_id: 'B', explanation: 'The BOTTOM number ALWAYS tells how many equal slices are in the whole! 🔍' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/fractions_1812/q15.svg)\n\n👀 **Quest #15:** Compare **$\\frac{1}{4}$** and **$\\frac{3}{4}$** of the same pizza. Which is **BIGGER**?', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: 'They are equal' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: 'Neither' }], correct_option_id: 'C', explanation: '3 slices is more pizza than 1 slice! So $\\frac{3}{4} > \\frac{1}{4}$! 👀' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/fractions_1812/q16.svg)\n\n👀 **Quest #16:** Compare **$\\frac{1}{2}$** and **$\\frac{1}{4}$**. Which slice is **BIGGER**?', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: 'They are equal' }, { id: 'C', text: 'Neither' }, { id: 'D', text: '$\\frac{1}{2}$' }], correct_option_id: 'D', explanation: 'Fewer cuts = BIGGER slice! Half a pizza ($\\frac{1}{2}$) is way bigger than a quarter ($\\frac{1}{4}$)! 👀' },
    { order_index: 17, prompt: '![Quest #17](/images/lop1/fractions_1812/q17.svg)\n\n👀 **Quest #17:** Compare **$\\frac{1}{3}$** and **$\\frac{1}{6}$**. Which slice is **BIGGER**?', options: [{ id: 'A', text: '$\\frac{1}{3}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: 'They are equal' }, { id: 'D', text: 'Neither' }], correct_option_id: 'A', explanation: 'Sharing with 3 friends gives BIGGER slices than sharing with 6 friends! $\\frac{1}{3} > \\frac{1}{6}$! 👀' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/fractions_1812/q18.svg)\n\n➕ **Quest #18:** Add the pizza slices: **$\\frac{1}{4} + \\frac{2}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{3}{4}$' }, { id: 'C', text: '$\\frac{2}{4}$' }, { id: 'D', text: '$\\frac{1}{4}$' }], correct_option_id: 'B', explanation: '1 slice + 2 slices = 3 slices, and the bottom stays 4! Answer: $\\frac{3}{4}$! ➕' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/fractions_1812/q19.svg)\n\n➕ **Quest #19:** Add the chocolate pieces: **$\\frac{2}{5} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{10}$' }, { id: 'B', text: '$\\frac{3}{5}$' }, { id: 'C', text: '$\\frac{4}{5}$' }, { id: 'D', text: '$\\frac{2}{5}$' }], correct_option_id: 'C', explanation: '2 pieces + 2 pieces = 4 pieces, and the bottom stays 5! Answer: $\\frac{4}{5}$! ➕' },
    { order_index: 20, prompt: '![Quest #20](/images/lop1/fractions_1812/q20.svg)\n\n➕ **Quest #20:** Princess An eats **$\\frac{2}{6}$** of a cake in the morning and **$\\frac{3}{6}$** in the afternoon. How much in total? (**$\\frac{2}{6} + \\frac{3}{6} = ?$**)', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{4}{6}$' }, { id: 'C', text: '$\\frac{6}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'D', explanation: '2 slices + 3 slices = 5 slices out of 6! Answer: $\\frac{5}{6}$! 🍰' },
    { order_index: 21, prompt: '![Quest #21](/images/lop1/fractions_1812/q21.svg)\n\n➕ **Quest #21:** Add the pizza slices: **$\\frac{1}{3} + \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{3}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{1}{3}$' }, { id: 'D', text: '$\\frac{3}{3}$' }], correct_option_id: 'A', explanation: '$1 + 1 = 2$ on top, keep $3$ on the bottom! Answer: $\\frac{2}{3}$! ➕' },
    { order_index: 22, prompt: '![Quest #22](/images/lop1/fractions_1812/q22.svg)\n\n➕ **Quest #22:** Add the chocolate pieces: **$\\frac{1}{5} + \\frac{3}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{10}$' }, { id: 'B', text: '$\\frac{4}{5}$' }, { id: 'C', text: '$\\frac{3}{5}$' }, { id: 'D', text: '$\\frac{2}{5}$' }], correct_option_id: 'B', explanation: '$1 + 3 = 4$ on top, keep $5$ on the bottom! Answer: $\\frac{4}{5}$! ➕' },
    { order_index: 23, prompt: '![Quest #23](/images/lop1/fractions_1812/q23.svg)\n\n➕ **Quest #23:** Add the pizza slices: **$\\frac{1}{6} + \\frac{4}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{4}{6}$' }, { id: 'C', text: '$\\frac{5}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'C', explanation: '$1 + 4 = 5$ on top, keep $6$ on the bottom! Answer: $\\frac{5}{6}$! ➕' },
    { order_index: 24, prompt: '![Quest #24](/images/lop1/fractions_1812/q24.svg)\n\n➕ **Quest #24:** Add the party pie slices: **$\\frac{3}{8} + \\frac{2}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{16}$' }, { id: 'B', text: '$\\frac{6}{8}$' }, { id: 'C', text: '$\\frac{4}{8}$' }, { id: 'D', text: '$\\frac{5}{8}$' }], correct_option_id: 'D', explanation: '$3 + 2 = 5$ on top, keep $8$ on the bottom! Answer: $\\frac{5}{8}$! ➕' },
    { order_index: 25, prompt: '![Quest #25](/images/lop1/fractions_1812/q25.svg)\n\n➕ **Quest #25:** Add the chocolate squares: **$\\frac{2}{7} + \\frac{4}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{14}$' }, { id: 'B', text: '$\\frac{6}{7}$' }, { id: 'C', text: '$\\frac{5}{7}$' }, { id: 'D', text: '$\\frac{4}{7}$' }], correct_option_id: 'B', explanation: '$2 + 4 = 6$ on top, keep $7$ on the bottom! Answer: $\\frac{6}{7}$! ➕' },
    { order_index: 26, prompt: '![Quest #26](/images/lop1/fractions_1812/q26.svg)\n\n➕ **Quest #26:** Add the pizza slices: **$\\frac{4}{8} + \\frac{3}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{8}$' }, { id: 'B', text: '$\\frac{7}{16}$' }, { id: 'C', text: '$\\frac{6}{8}$' }, { id: 'D', text: '$\\frac{5}{8}$' }], correct_option_id: 'A', explanation: '$4 + 3 = 7$ on top, keep $8$ on the bottom! Answer: $\\frac{7}{8}$! ➕' },
    { order_index: 27, prompt: '![Quest #27](/images/lop1/fractions_1812/q27.svg)\n\n🎂 **Quest #27:** Make a WHOLE pizza! **$\\frac{3}{4} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{8}$' }, { id: 'B', text: '$\\frac{2}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{4}{4}$ (1 whole)' }], correct_option_id: 'D', explanation: '$3 + 1 = 4$ slices out of $4 = \\frac{4}{4}$, which is $1$ WHOLE pizza! 🎂' },
    { order_index: 28, prompt: '![Quest #28](/images/lop1/fractions_1812/q28.svg)\n\n➕ **Quest #28:** Add the chocolate pieces: **$\\frac{4}{9} + \\frac{3}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{18}$' }, { id: 'B', text: '$\\frac{6}{9}$' }, { id: 'C', text: '$\\frac{7}{9}$' }, { id: 'D', text: '$\\frac{8}{9}$' }], correct_option_id: 'C', explanation: '$4 + 3 = 7$ on top, keep $9$ on the bottom! Answer: $\\frac{7}{9}$! ➕' },
    { order_index: 29, prompt: '![Quest #29](/images/lop1/fractions_1812/q29.svg)\n\n➕ **Quest #29:** Add the birthday cake slices: **$\\frac{3}{10} + \\frac{4}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{10}$' }, { id: 'B', text: '$\\frac{7}{20}$' }, { id: 'C', text: '$\\frac{6}{10}$' }, { id: 'D', text: '$\\frac{8}{10}$' }], correct_option_id: 'A', explanation: '$3 + 4 = 7$ on top, keep $10$ on the bottom! Answer: $\\frac{7}{10}$! ➕' },
    { order_index: 30, prompt: '![Quest #30](/images/lop1/fractions_1812/q30.svg)\n\n➕ **Quest #30:** Add the chocolate pieces: **$\\frac{5}{8} + \\frac{2}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{16}$' }, { id: 'B', text: '$\\frac{6}{8}$' }, { id: 'C', text: '$\\frac{7}{8}$' }, { id: 'D', text: '$\\frac{3}{8}$' }], correct_option_id: 'C', explanation: '$5 + 2 = 7$ on top, keep $8$ on the bottom! Answer: $\\frac{7}{8}$! ➕' },
    { order_index: 31, prompt: '![Quest #31](/images/lop1/fractions_1812/q31.svg)\n\n➖ **Quest #31:** Subtract the pizza slices: **$\\frac{3}{4} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{0}$' }, { id: 'B', text: '$\\frac{2}{4}$' }, { id: 'C', text: '$\\frac{1}{4}$' }, { id: 'D', text: '$\\frac{4}{4}$' }], correct_option_id: 'B', explanation: '$3 - 1 = 2$ green slices left, keep $4$ on the bottom! Answer: $\\frac{2}{4}$! ➖' },
    { order_index: 32, prompt: '![Quest #32](/images/lop1/fractions_1812/q32.svg)\n\n➖ **Quest #32:** Subtract the chocolate pieces: **$\\frac{4}{5} - \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{5}$' }, { id: 'B', text: '$\\frac{2}{5}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{3}{5}$' }], correct_option_id: 'D', explanation: '$4 - 1 = 3$ green pieces left, keep $5$ on the bottom! Answer: $\\frac{3}{5}$! ➖' },
    { order_index: 33, prompt: '![Quest #33](/images/lop1/fractions_1812/q33.svg)\n\n➖ **Quest #33:** Subtract the cake slices: **$\\frac{5}{6} - \\frac{2}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{6}$' }, { id: 'B', text: '$\\frac{3}{0}$' }, { id: 'C', text: '$\\frac{2}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'A', explanation: '$5 - 2 = 3$ green slices left, keep $6$ on the bottom! Answer: $\\frac{3}{6}$! ➖' },
    { order_index: 34, prompt: '![Quest #34](/images/lop1/fractions_1812/q34.svg)\n\n➖ **Quest #34:** Subtract the party pie slices: **$\\frac{7}{8} - \\frac{3}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{8}$' }, { id: 'B', text: '$\\frac{3}{8}$' }, { id: 'C', text: '$\\frac{4}{8}$' }, { id: 'D', text: '$\\frac{4}{16}$' }], correct_option_id: 'C', explanation: '$7 - 3 = 4$ green slices left, keep $8$ on the bottom! Answer: $\\frac{4}{8}$! ➖' },
    { order_index: 35, prompt: '![Quest #35](/images/lop1/fractions_1812/q35.svg)\n\n➖ **Quest #35:** Subtract the chocolate squares: **$\\frac{6}{7} - \\frac{2}{7} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{7}$' }, { id: 'B', text: '$\\frac{4}{7}$' }, { id: 'C', text: '$\\frac{5}{7}$' }, { id: 'D', text: '$\\frac{4}{14}$' }], correct_option_id: 'B', explanation: '$6 - 2 = 4$ green squares left, keep $7$ on the bottom! Answer: $\\frac{4}{7}$! ➖' },
    { order_index: 36, prompt: '![Quest #36](/images/lop1/fractions_1812/q36.svg)\n\n➖ **Quest #36:** Subtract the pizza slices: **$\\frac{6}{8} - \\frac{1}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{8}$' }, { id: 'B', text: '$\\frac{7}{8}$' }, { id: 'C', text: '$\\frac{5}{16}$' }, { id: 'D', text: '$\\frac{5}{8}$' }], correct_option_id: 'D', explanation: '$6 - 1 = 5$ green slices left, keep $8$ on the bottom! Answer: $\\frac{5}{8}$! ➖' },
    { order_index: 37, prompt: '![Quest #37](/images/lop1/fractions_1812/q37.svg)\n\n🎂 **Quest #37:** Eat from a WHOLE cake! **$\\frac{5}{5} - \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{5}$' }, { id: 'B', text: '$\\frac{2}{5}$' }, { id: 'C', text: '$\\frac{4}{5}$' }, { id: 'D', text: '$\\frac{3}{0}$' }], correct_option_id: 'A', explanation: '$5 - 2 = 3$ slices left, keep $5$ on the bottom! Answer: $\\frac{3}{5}$! 🎂' },
    { order_index: 38, prompt: '![Quest #38](/images/lop1/fractions_1812/q38.svg)\n\n🎂 **Quest #38:** Eat from a WHOLE bar! **$\\frac{6}{6} - \\frac{4}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{1}{6}$' }], correct_option_id: 'B', explanation: '$6 - 4 = 2$ pieces left, keep $6$ on the bottom! Answer: $\\frac{2}{6}$! 🎂' },
    { order_index: 39, prompt: '![Quest #39](/images/lop1/fractions_1812/q39.svg)\n\n➖ **Quest #39:** Subtract the pie slices: **$\\frac{8}{9} - \\frac{5}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{9}$' }, { id: 'B', text: '$\\frac{2}{9}$' }, { id: 'C', text: '$\\frac{3}{9}$' }, { id: 'D', text: '$\\frac{3}{18}$' }], correct_option_id: 'C', explanation: '$8 - 5 = 3$ slices left, keep $9$ on the bottom! Answer: $\\frac{3}{9}$! ➖' },
    { order_index: 40, prompt: '![Final Boss #40](/images/lop1/fractions_1812/q40.svg)\n\n👑 **Final Boss #40:** Princess An has **$\\frac{9}{10}$** of a birthday cake and shares **$\\frac{4}{10}$** with her friends. How much is left? (**$\\frac{9}{10} - \\frac{4}{10} = ?$**)', options: [{ id: 'A', text: '$\\frac{4}{10}$' }, { id: 'B', text: '$\\frac{6}{10}$' }, { id: 'C', text: '$\\frac{5}{20}$' }, { id: 'D', text: '$\\frac{5}{10}$' }], correct_option_id: 'D', explanation: '$9 - 4 = 5$ slices left out of $10$! Answer: $\\frac{5}{10}$! Royal Fraction Master Crown unlocked! 🍰👑✨' },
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
        'Welcome to Princess Bakery, An Lake! Today you will learn Magic Fractions with yummy pizzas, cakes, and chocolate bars: Fair Sharing, Top & Bottom numbers, Bigger Slices, and Easy Slice Adding! 🍰🍕👑',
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

  console.log('✓ Successfully seeded Princess Bakery: Magic Fractions! (18/12/2026, 20 Quests) for an_lake!');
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
