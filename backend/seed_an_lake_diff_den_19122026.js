const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🍕 Seeding Fraction Magic: Different Bottoms! (19/12/2026, 40 Quests) for an_lake...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Student account an_lake not found');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Teacher account not found');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Subject MATH_1 not found');

  const targetDate = new Date('2026-12-19T00:00:00.000Z');

  const lectureMarkdown = `# 🍕 FRACTION MAGIC: DIFFERENT BOTTOMS! (40 QUESTS)
**Detailed Step-by-Step Visual Lesson for Princess an_lake • 19/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-diff-den-1912/index.html\`

---

### 📖 1. Why Can't We Add $\\frac{1}{2} + \\frac{1}{4}$ Right Away?
Click **"Khám Phá Bài Học 🎈"** to walk through our **7 interactive Step-by-Step Slides** (one tiny step at a time!).

A half pizza ($\\frac{1}{2}$) is a **GIANT slice**, while a quarter ($\\frac{1}{4}$) is a **SMALL slice**! Before adding or subtracting, we MUST **cut the slices so BOTH fractions have the SAME bottom number**!

![Different Bottoms? Make the Slices the Same Size First!](/images/lop1/diff_den_1912/lecture_diff_den_1912.svg)

---

### 🗝️ 2. Three Super-Easy Secrets for Different Bottoms

1. **Fair Twins Rule (Equivalent Fractions):**
   * Multiply the **TOP** and **BOTTOM** by the **EXACT SAME number** — the pizza amount stays identical!
   * Example: $\\frac{1}{2} = \\frac{1 \\times 2}{2 \\times 2} = \\frac{2}{4}$, and $\\frac{1}{2} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}$.

2. **Trick #1 — Friendly Bottoms (Only Change ONE Fraction!):**
   * When one bottom jumps neatly into the other ($2 \\to 4$, $3 \\to 6$, $4 \\to 8$, $5 \\to 10$, $3 \\to 9$, $4 \\to 12$):
   * **Add:** $\\frac{1}{2} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$
   * **Subtract:** $\\frac{3}{4} - \\frac{1}{8} = \\frac{6}{8} - \\frac{1}{8} = \\frac{5}{8}$

3. **Trick #2 — Swap-Multiply Trick (Share Each Other's Bottom!):**
   * When neither bottom fits into the other (like $2$ and $3$, or $3$ and $4$):
   * **Add ($\\frac{1}{2} + \\frac{1}{3}$):** Left $\\times 3 \\implies \\frac{3}{6}$, Right $\\times 2 \\implies \\frac{2}{6}$ ➔ $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$!
   * **Subtract ($\\frac{2}{3} - \\frac{1}{4}$):** Left $\\times 4 \\implies \\frac{8}{12}$, Right $\\times 3 \\implies \\frac{3}{12}$ ➔ $\\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}$!
`;

  const questionsData = [
    // Tier 1: Fair Twins Warm-Up (Q1-Q6)
    { order_index: 1, prompt: '![Warm-Up #1](/images/lop1/diff_den_1912/q01.svg)\n\n👯 **Warm-Up #1:** Fair Twins! **$\\frac{1}{2} = \\frac{?}{4}$**', options: [{ id: 'A', text: '$\\frac{2}{4}$' }, { id: 'B', text: '$\\frac{1}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{4}{4}$' }], correct_option_id: 'A', explanation: 'Bottom $2 \\times 2 = 4$, so Top $1 \\times 2 = 2 \\implies \\frac{2}{4}$! 👯' },
    { order_index: 2, prompt: '![Warm-Up #2](/images/lop1/diff_den_1912/q02.svg)\n\n👯 **Warm-Up #2:** Fair Twins! **$\\frac{1}{2} = \\frac{?}{6}$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{1}{6}$' }], correct_option_id: 'B', explanation: 'Bottom $2 \\times 3 = 6$, so Top $1 \\times 3 = 3 \\implies \\frac{3}{6}$! 👯' },
    { order_index: 3, prompt: '![Warm-Up #3](/images/lop1/diff_den_1912/q03.svg)\n\n👯 **Warm-Up #3:** Fair Twins! **$\\frac{1}{3} = \\frac{?}{6}$**', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{2}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'C', explanation: 'Bottom $3 \\times 2 = 6$, so Top $1 \\times 2 = 2 \\implies \\frac{2}{6}$! 👯' },
    { order_index: 4, prompt: '![Warm-Up #4](/images/lop1/diff_den_1912/q04.svg)\n\n👯 **Warm-Up #4:** Fair Twins! **$\\frac{2}{3} = \\frac{?}{6}$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{3}{6}$' }, { id: 'C', text: '$\\frac{5}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'D', explanation: 'Bottom $3 \\times 2 = 6$, so Top $2 \\times 2 = 4 \\implies \\frac{4}{6}$! 👯' },
    { order_index: 5, prompt: '![Warm-Up #5](/images/lop1/diff_den_1912/q05.svg)\n\n👯 **Warm-Up #5:** Fair Twins! **$\\frac{3}{4} = \\frac{?}{8}$**', options: [{ id: 'A', text: '$\\frac{6}{8}$' }, { id: 'B', text: '$\\frac{3}{8}$' }, { id: 'C', text: '$\\frac{4}{8}$' }, { id: 'D', text: '$\\frac{7}{8}$' }], correct_option_id: 'A', explanation: 'Bottom $4 \\times 2 = 8$, so Top $3 \\times 2 = 6 \\implies \\frac{6}{8}$! 👯' },
    { order_index: 6, prompt: '![Warm-Up #6](/images/lop1/diff_den_1912/q06.svg)\n\n👯 **Warm-Up #6:** Fair Twins! **$\\frac{2}{5} = \\frac{?}{10}$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{5}{10}$' }, { id: 'D', text: '$\\frac{6}{10}$' }], correct_option_id: 'B', explanation: 'Bottom $5 \\times 2 = 10$, so Top $2 \\times 2 = 4 \\implies \\frac{4}{10}$! 👯' },

    // Tier 2: Friendly Bottoms ADD (Q7-Q16)
    { order_index: 7, prompt: '![Quest #7](/images/lop1/diff_den_1912/q07.svg)\n\n➕ **Quest #7:** Friendly Bottoms! **$\\frac{1}{2} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{2}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{1}{4}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$! ➕' },
    { order_index: 8, prompt: '![Quest #8](/images/lop1/diff_den_1912/q08.svg)\n\n➕ **Quest #8:** Friendly Bottoms! **$\\frac{1}{2} + \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{5}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6}$! ➕' },
    { order_index: 9, prompt: '![Quest #9](/images/lop1/diff_den_1912/q09.svg)\n\n➕ **Quest #9:** Friendly Bottoms! **$\\frac{1}{3} + \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{6}$' }, { id: 'B', text: '$\\frac{2}{9}$' }, { id: 'C', text: '$\\frac{2}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6}$! ➕' },
    { order_index: 10, prompt: '![Quest #10](/images/lop1/diff_den_1912/q10.svg)\n\n➕ **Quest #10:** Friendly Bottoms! **$\\frac{2}{3} + \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{9}$' }, { id: 'B', text: '$\\frac{5}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{4}{6}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{3} = \\frac{4}{6}$, so $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$! ➕' },
    { order_index: 11, prompt: '![Quest #11](/images/lop1/diff_den_1912/q11.svg)\n\n➕ **Quest #11:** Friendly Bottoms! **$\\frac{1}{4} + \\frac{3}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{4}{8}$' }, { id: 'C', text: '$\\frac{5}{8}$' }, { id: 'D', text: '$\\frac{6}{8}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{4} = \\frac{2}{8}$, so $\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$! ➕' },
    { order_index: 12, prompt: '![Quest #12](/images/lop1/diff_den_1912/q12.svg)\n\n➕ **Quest #12:** Friendly Bottoms! **$\\frac{3}{4} + \\frac{1}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{4}{8}$' }, { id: 'C', text: '$\\frac{6}{8}$' }, { id: 'D', text: '$\\frac{7}{8}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{4} = \\frac{6}{8}$, so $\\frac{6}{8} + \\frac{1}{8} = \\frac{7}{8}$! ➕' },
    { order_index: 13, prompt: '![Quest #13](/images/lop1/diff_den_1912/q13.svg)\n\n➕ **Quest #13:** Friendly Bottoms! **$\\frac{1}{2} + \\frac{3}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{8}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{5}{8}$' }, { id: 'D', text: '$\\frac{6}{8}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{4}{8}$, so $\\frac{4}{8} + \\frac{3}{8} = \\frac{7}{8}$! ➕' },
    { order_index: 14, prompt: '![Quest #14](/images/lop1/diff_den_1912/q14.svg)\n\n➕ **Quest #14:** Friendly Bottoms! **$\\frac{2}{5} + \\frac{3}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{15}$' }, { id: 'B', text: '$\\frac{7}{10}$' }, { id: 'C', text: '$\\frac{5}{10}$' }, { id: 'D', text: '$\\frac{8}{10}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{5} = \\frac{4}{10}$, so $\\frac{4}{10} + \\frac{3}{10} = \\frac{7}{10}$! ➕' },
    { order_index: 15, prompt: '![Quest #15](/images/lop1/diff_den_1912/q15.svg)\n\n➕ **Quest #15:** Friendly Bottoms! **$\\frac{1}{3} + \\frac{4}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{5}{9}$' }, { id: 'C', text: '$\\frac{7}{9}$' }, { id: 'D', text: '$\\frac{8}{9}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{3}{9}$, so $\\frac{3}{9} + \\frac{4}{9} = \\frac{7}{9}$! ➕' },
    { order_index: 16, prompt: '![Quest #16](/images/lop1/diff_den_1912/q16.svg)\n\n➕ **Quest #16:** Friendly Bottoms! **$\\frac{1}{4} + \\frac{5}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{16}$' }, { id: 'B', text: '$\\frac{6}{12}$' }, { id: 'C', text: '$\\frac{7}{12}$' }, { id: 'D', text: '$\\frac{8}{12}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{4} = \\frac{3}{12}$, so $\\frac{3}{12} + \\frac{5}{12} = \\frac{8}{12}$! ➕' },

    // Tier 3: Friendly Bottoms SUBTRACT (Q17-Q26)
    { order_index: 17, prompt: '![Quest #17](/images/lop1/diff_den_1912/q17.svg)\n\n➖ **Quest #17:** Friendly Bottoms! **$\\frac{1}{2} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{4}$' }, { id: 'B', text: '$\\frac{2}{4}$' }, { id: 'C', text: '$\\frac{3}{4}$' }, { id: 'D', text: '$\\frac{1}{2}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{2} = \\frac{2}{4}$, so $\\frac{2}{4} - \\frac{1}{4} = \\frac{1}{4}$! ➖' },
    { order_index: 18, prompt: '![Quest #18](/images/lop1/diff_den_1912/q18.svg)\n\n➖ **Quest #18:** Friendly Bottoms! **$\\frac{1}{2} - \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{4}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{3}{6}$, so $\\frac{3}{6} - \\frac{1}{6} = \\frac{2}{6}$! ➖' },
    { order_index: 19, prompt: '![Quest #19](/images/lop1/diff_den_1912/q19.svg)\n\n➖ **Quest #19:** Friendly Bottoms! **$\\frac{2}{3} - \\frac{1}{6} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{5}{6}$' }], correct_option_id: 'C', explanation: '$\\frac{2}{3} = \\frac{4}{6}$, so $\\frac{4}{6} - \\frac{1}{6} = \\frac{3}{6}$! ➖' },
    { order_index: 20, prompt: '![Quest #20](/images/lop1/diff_den_1912/q20.svg)\n\n➖ **Quest #20:** Friendly Bottoms! **$\\frac{5}{6} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{6}$' }, { id: 'B', text: '$\\frac{2}{6}$' }, { id: 'C', text: '$\\frac{1}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6}$! ➖' },
    { order_index: 21, prompt: '![Quest #21](/images/lop1/diff_den_1912/q21.svg)\n\n➖ **Quest #21:** Friendly Bottoms! **$\\frac{3}{4} - \\frac{1}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{8}$' }, { id: 'B', text: '$\\frac{2}{8}$' }, { id: 'C', text: '$\\frac{4}{8}$' }, { id: 'D', text: '$\\frac{7}{8}$' }], correct_option_id: 'A', explanation: '$\\frac{3}{4} = \\frac{6}{8}$, so $\\frac{6}{8} - \\frac{1}{8} = \\frac{5}{8}$! ➖' },
    { order_index: 22, prompt: '![Quest #22](/images/lop1/diff_den_1912/q22.svg)\n\n➖ **Quest #22:** Friendly Bottoms! **$\\frac{7}{8} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{6}{8}$' }, { id: 'B', text: '$\\frac{5}{8}$' }, { id: 'C', text: '$\\frac{4}{8}$' }, { id: 'D', text: '$\\frac{3}{8}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{4} = \\frac{2}{8}$, so $\\frac{7}{8} - \\frac{2}{8} = \\frac{5}{8}$! ➖' },
    { order_index: 23, prompt: '![Quest #23](/images/lop1/diff_den_1912/q23.svg)\n\n➖ **Quest #23:** Friendly Bottoms! **$\\frac{1}{2} - \\frac{1}{8} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{5}{8}$' }, { id: 'C', text: '$\\frac{3}{8}$' }, { id: 'D', text: '$\\frac{1}{8}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{4}{8}$, so $\\frac{4}{8} - \\frac{1}{8} = \\frac{3}{8}$! ➖' },
    { order_index: 24, prompt: '![Quest #24](/images/lop1/diff_den_1912/q24.svg)\n\n➖ **Quest #24:** Friendly Bottoms! **$\\frac{4}{5} - \\frac{3}{10} = ?$**', options: [{ id: 'A', text: '$\\frac{1}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{6}{10}$' }, { id: 'D', text: '$\\frac{5}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{4}{5} = \\frac{8}{10}$, so $\\frac{8}{10} - \\frac{3}{10} = \\frac{5}{10}$! ➖' },
    { order_index: 25, prompt: '![Quest #25](/images/lop1/diff_den_1912/q25.svg)\n\n➖ **Quest #25:** Friendly Bottoms! **$\\frac{2}{3} - \\frac{1}{9} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{9}$' }, { id: 'B', text: '$\\frac{1}{9}$' }, { id: 'C', text: '$\\frac{4}{9}$' }, { id: 'D', text: '$\\frac{7}{9}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} = \\frac{6}{9}$, so $\\frac{6}{9} - \\frac{1}{9} = \\frac{5}{9}$! ➖' },
    { order_index: 26, prompt: '![Quest #26](/images/lop1/diff_den_1912/q26.svg)\n\n➖ **Quest #26:** Friendly Bottoms! **$\\frac{5}{6} - \\frac{3}{12} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{12}$' }, { id: 'B', text: '$\\frac{7}{12}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{8}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{5}{6} = \\frac{10}{12}$, so $\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$! ➖' },

    // Tier 4: Swap-Multiply Trick ADD (Q27-Q33)
    { order_index: 27, prompt: '![Quest #27](/images/lop1/diff_den_1912/q27.svg)\n\n🦋 **Quest #27:** Swap-Multiply! **$\\frac{1}{2} + \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{5}$' }, { id: 'B', text: '$\\frac{4}{6}$' }, { id: 'C', text: '$\\frac{5}{6}$' }, { id: 'D', text: '$\\frac{3}{6}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{3}{6}$ and $\\frac{1}{3} = \\frac{2}{6} \\implies \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$! 🦋' },
    { order_index: 28, prompt: '![Quest #28](/images/lop1/diff_den_1912/q28.svg)\n\n🦋 **Quest #28:** Swap-Multiply! **$\\frac{1}{2} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{7}$' }, { id: 'B', text: '$\\frac{6}{10}$' }, { id: 'C', text: '$\\frac{8}{10}$' }, { id: 'D', text: '$\\frac{7}{10}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{1}{5} = \\frac{2}{10} \\implies \\frac{5}{10} + \\frac{2}{10} = \\frac{7}{10}$! 🦋' },
    { order_index: 29, prompt: '![Quest #29](/images/lop1/diff_den_1912/q29.svg)\n\n🦋 **Quest #29:** Swap-Multiply! **$\\frac{1}{3} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{7}{12}$' }, { id: 'B', text: '$\\frac{2}{7}$' }, { id: 'C', text: '$\\frac{5}{12}$' }, { id: 'D', text: '$\\frac{6}{12}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12} \\implies \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$! 🦋' },
    { order_index: 30, prompt: '![Quest #30](/images/lop1/diff_den_1912/q30.svg)\n\n🦋 **Quest #30:** Swap-Multiply! **$\\frac{2}{3} + \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{7}$' }, { id: 'B', text: '$\\frac{11}{12}$' }, { id: 'C', text: '$\\frac{9}{12}$' }, { id: 'D', text: '$\\frac{10}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{2}{3} = \\frac{8}{12}$ and $\\frac{1}{4} = \\frac{3}{12} \\implies \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$! 🦋' },
    { order_index: 31, prompt: '![Quest #31](/images/lop1/diff_den_1912/q31.svg)\n\n🦋 **Quest #31:** Swap-Multiply! **$\\frac{1}{3} + \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{8}$' }, { id: 'B', text: '$\\frac{7}{15}$' }, { id: 'C', text: '$\\frac{8}{15}$' }, { id: 'D', text: '$\\frac{9}{15}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{3} = \\frac{5}{15}$ and $\\frac{1}{5} = \\frac{3}{15} \\implies \\frac{5}{15} + \\frac{3}{15} = \\frac{8}{15}$! 🦋' },
    { order_index: 32, prompt: '![Quest #32](/images/lop1/diff_den_1912/q32.svg)\n\n🦋 **Quest #32:** Swap-Multiply! **$\\frac{2}{5} + \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{3}{8}$' }, { id: 'B', text: '$\\frac{9}{15}$' }, { id: 'C', text: '$\\frac{10}{15}$' }, { id: 'D', text: '$\\frac{11}{15}$' }], correct_option_id: 'D', explanation: '$\\frac{2}{5} = \\frac{6}{15}$ and $\\frac{1}{3} = \\frac{5}{15} \\implies \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$! 🦋' },
    { order_index: 33, prompt: '![Quest #33](/images/lop1/diff_den_1912/q33.svg)\n\n🦋 **Quest #33:** Swap-Multiply! **$\\frac{1}{4} + \\frac{2}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{13}{20}$' }, { id: 'B', text: '$\\frac{3}{9}$' }, { id: 'C', text: '$\\frac{11}{20}$' }, { id: 'D', text: '$\\frac{14}{20}$' }], correct_option_id: 'A', explanation: '$\\frac{1}{4} = \\frac{5}{20}$ and $\\frac{2}{5} = \\frac{8}{20} \\implies \\frac{5}{20} + \\frac{8}{20} = \\frac{13}{20}$! 🦋' },

    // Tier 5: Swap-Multiply SUBTRACT & Grand Boss (Q34-Q40)
    { order_index: 34, prompt: '![Boss #34](/images/lop1/diff_den_1912/q34.svg)\n\n👑 **Boss #34:** Swap-Multiply ($-$)! **$\\frac{1}{2} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{6}$' }, { id: 'B', text: '$\\frac{1}{6}$' }, { id: 'C', text: '$\\frac{3}{6}$' }, { id: 'D', text: '$\\frac{1}{5}$' }], correct_option_id: 'B', explanation: '$\\frac{1}{2} = \\frac{3}{6}$ and $\\frac{1}{3} = \\frac{2}{6} \\implies \\frac{3}{6} - \\frac{2}{6} = \\frac{1}{6}$! 👑' },
    { order_index: 35, prompt: '![Boss #35](/images/lop1/diff_den_1912/q35.svg)\n\n👑 **Boss #35:** Swap-Multiply ($-$)! **$\\frac{1}{2} - \\frac{1}{5} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{1}{3}$' }], correct_option_id: 'C', explanation: '$\\frac{1}{2} = \\frac{5}{10}$ and $\\frac{1}{5} = \\frac{2}{10} \\implies \\frac{5}{10} - \\frac{2}{10} = \\frac{3}{10}$! 👑' },
    { order_index: 36, prompt: '![Boss #36](/images/lop1/diff_den_1912/q36.svg)\n\n👑 **Boss #36:** Swap-Multiply ($-$)! **$\\frac{1}{3} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{12}$' }, { id: 'B', text: '$\\frac{3}{12}$' }, { id: 'C', text: '$\\frac{1}{7}$' }, { id: 'D', text: '$\\frac{1}{12}$' }], correct_option_id: 'D', explanation: '$\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12} \\implies \\frac{4}{12} - \\frac{3}{12} = \\frac{1}{12}$! 👑' },
    { order_index: 37, prompt: '![Boss #37](/images/lop1/diff_den_1912/q37.svg)\n\n👑 **Boss #37:** Swap-Multiply ($-$)! **$\\frac{2}{3} - \\frac{1}{4} = ?$**', options: [{ id: 'A', text: '$\\frac{5}{12}$' }, { id: 'B', text: '$\\frac{4}{12}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{1}{12}$' }], correct_option_id: 'A', explanation: '$\\frac{2}{3} = \\frac{8}{12}$ and $\\frac{1}{4} = \\frac{3}{12} \\implies \\frac{8}{12} - \\frac{3}{12} = \\frac{5}{12}$! 👑' },
    { order_index: 38, prompt: '![Boss #38](/images/lop1/diff_den_1912/q38.svg)\n\n👑 **Boss #38:** Swap-Multiply ($-$)! **$\\frac{3}{4} - \\frac{1}{3} = ?$**', options: [{ id: 'A', text: '$\\frac{4}{12}$' }, { id: 'B', text: '$\\frac{5}{12}$' }, { id: 'C', text: '$\\frac{6}{12}$' }, { id: 'D', text: '$\\frac{2}{12}$' }], correct_option_id: 'B', explanation: '$\\frac{3}{4} = \\frac{9}{12}$ and $\\frac{1}{3} = \\frac{4}{12} \\implies \\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$! 👑' },
    { order_index: 39, prompt: '![Boss #39](/images/lop1/diff_den_1912/q39.svg)\n\n👑 **Boss #39:** Swap-Multiply ($-$)! **$\\frac{4}{5} - \\frac{1}{2} = ?$**', options: [{ id: 'A', text: '$\\frac{2}{10}$' }, { id: 'B', text: '$\\frac{4}{10}$' }, { id: 'C', text: '$\\frac{3}{10}$' }, { id: 'D', text: '$\\frac{3}{7}$' }], correct_option_id: 'C', explanation: '$\\frac{4}{5} = \\frac{8}{10}$ and $\\frac{1}{2} = \\frac{5}{10} \\implies \\frac{8}{10} - \\frac{5}{10} = \\frac{3}{10}$! 👑' },
    { order_index: 40, prompt: '![Final Grand Boss #40](/images/lop1/diff_den_1912/q40.svg)\n\n👑 **FINAL GRAND BOSS #40:** Princess An had **$\\frac{3}{4}$** of a giant cake and gave **$\\frac{1}{5}$** to her puppy. How much cake is left? (**$\\frac{3}{4} - \\frac{1}{5} = ?$**)', options: [{ id: 'A', text: '$\\frac{10}{20}$' }, { id: 'B', text: '$\\frac{12}{20}$' }, { id: 'C', text: '$\\frac{2}{1}$' }, { id: 'D', text: '$\\frac{11}{20}$' }], correct_option_id: 'D', explanation: '$\\frac{3}{4} = \\frac{15}{20}$ and $\\frac{1}{5} = \\frac{4}{20} \\implies \\frac{15}{20} - \\frac{4}{20} = \\frac{11}{20}$! FRACTION WIZARD CROWN UNLOCKED! 🍕👑✨' },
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
    console.log('🛡️ Existing 2026-12-19 assignment found — updating IN-PLACE to preserve student progress!');
    const unit = existingAsgn.learning_units;
    await prisma.learning_units.update({
      where: { id: unit.id },
      data: {
        title: 'Fraction Magic: Different Bottoms! (40 Quests • 19/12)',
        lecture_content_markdown: lectureMarkdown,
      },
    });
    const assessment = unit.assessments[0];
    if (assessment) {
      await prisma.assessments.update({
        where: { id: assessment.id },
        data: { max_score: questionsData.length },
      });
      const existingByOrder = new Map(assessment.questions.map((q) => [q.order_index, q]));
      for (const q of questionsData) {
        const cur = existingByOrder.get(q.order_index);
        if (cur) {
          await prisma.questions.update({
            where: { id: cur.id },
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
    console.log('✓ In-place update complete (0 student answers touched)!');
    return;
  }

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Fraction Magic: Different Bottoms! (40 Quests • 19/12)',
      description: 'Super-visual step-by-step lesson + 40 quests for Princess an_lake on Adding & Subtracting Fractions with Different Denominators (Fair Twins Rule, Friendly Bottoms, and Swap-Multiply Trick).',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Fraction Wizard Arena: 40 Different-Bottom Quests 🍕👑',
      max_score: 40.0,
      time_limit_minutes: 45,
      instructions: 'Make the bottom numbers match first (Fair Twins Rule or Swap-Multiply Trick), then add or subtract the TOP numbers across 40 fun quests!',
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
        'Hello Princess An Lake! Today you unlock Fraction Wizard powers: adding & subtracting fractions with DIFFERENT bottoms using the Fair Twins Rule, Friendly Bottoms, and the Swap-Multiply Trick across 40 quests! 🍕🦋👑',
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

  console.log('✓ Successfully seeded Fraction Magic: Different Bottoms! (19/12/2026, 40 Quests) for an_lake!');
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
