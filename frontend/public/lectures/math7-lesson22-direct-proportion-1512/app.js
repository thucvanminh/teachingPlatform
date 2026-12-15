/* Grade 7 Math (15 Dec 2026) — Chapter VI, Lesson 22: Directly Proportional Quantities
   Concise Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 15 DEC 2026',
    title: 'Chapter VI · Lesson 22: Directly Proportional Quantities',
    subtitle: 'Formula y = ax · Reciprocal Constant · Ratio Properties · Word Problems',
    badge: '3 PARTS · CONCISE'
  },
  explanations: {
    mc1: 'Direct proportionality has the exact form $y = ax$ with constant $a \\neq 0$. Here $y = -3x$ matches with $a = -3$.',
    mc2: 'If $y = ax$ with $a = -2$, then $x = \\dfrac{1}{a}y = -\\dfrac{1}{2}y$. So $x$ is directly proportional to $y$ with constant $-\\dfrac{1}{2}$.',
    mc3: 'Check $\\dfrac{y}{x}$ for every pair: $\\dfrac{15}{5} = 3$, $\\dfrac{27}{9} = 3$, $\\dfrac{45}{15} = 3$. All equal $3$, so yes, $a = 3$.',
    mc4: 'Substitute $x = 6z$ into $y = 0.4x$: $y = 0.4(6z) = 2.4z$. The constant is $0.4 \\cdot 6 = 2.4$.',
    mc5: 'Mass is proportional to volume: $\\dfrac{x}{10} = \\dfrac{y}{15} = \\dfrac{y-x}{15-10} = \\dfrac{40}{5} = 8 \\implies x = 80\\text{ g},\\; y = 120\\text{ g}$.',
    mc6: 'Sum of parts: $2 + 3 + 5 = 10$. Each unit is $\\dfrac{1000}{10} = 100\\text{ kg}$, so the largest share is $5 \\cdot 100 = 500\\text{ kg}$.'
  },
  stations: [
    {
      title: 'Part 1: Definition & Constant',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: The Formula y = ax',
          html: `
            <p class="intro">If <strong>$y = ax$</strong> ($a \\neq 0$), then $y$ is <strong>directly proportional</strong> to $x$ with constant of proportionality $a$.</p>
            <div class="interactive-sandbox">
              <strong>Live Explorer ($s = 60t$, constant speed $60\\text{ km/h}$):</strong>
              <label for="tSlider">Travel time $t$: <span id="tVal">2</span> h</label>
              <input id="tSlider" type="range" min="1" max="6" step="0.5" value="2">
              <p id="sOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Which formula shows $y$ is directly proportional to $x$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. $y = x + 3$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. $y = -3x$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. $y = \\dfrac{3}{x}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. $y = x^2$</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('tSlider');
            const tv = document.getElementById('tVal');
            const out = document.getElementById('sOut');
            function upd() {
              const t = Number(sl.value);
              const s = 60 * t;
              tv.textContent = t;
              out.textContent = `Distance s = 60 × ${t} = ${s} km  (Ratio s/t = 60)`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 2: Finding a & Reciprocal Constant',
          html: `
            <p class="intro">Find $a$ using <strong>$a = \\dfrac{y}{x}$</strong>. If $y = ax$, then $x = \\dfrac{1}{a}y$ ($x$ is proportional to $y$ with constant $\\dfrac{1}{a}$).</p>
            <div class="callout"><strong>Example (SGK Ex. 1):</strong> Given $x = 2$ when $y = -4$, we get $a = \\dfrac{-4}{2} = -2$, so $y = -2x$ and $x = -\\dfrac{1}{2}y$.</div>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check: If $y = -2x$, what is the constant of proportionality of $x$ with respect to $y$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. $-2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. $2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. $-\\dfrac{1}{2}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. $\\dfrac{1}{2}$</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Ratio Properties',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Constant Ratio in Tables',
          html: `
            <p class="intro">For any directly proportional pair: <strong>$\\dfrac{y_1}{x_1} = \\dfrac{y_2}{x_2} = \\dfrac{y_3}{x_3} = \\dots = a$</strong>. If even ONE ratio differs, they are NOT proportional.</p>
            <div class="callout"><strong>Check Table:</strong> $x: 5, 9, 15$ and $y: 15, 27, 45 \\implies \\dfrac{15}{5} = \\dfrac{27}{9} = \\dfrac{45}{15} = 3$ (Proportional!).</div>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check (SGK 6.18): For $(x, y) = (5, 15), (9, 27), (15, 45)$, are $x$ and $y$ directly proportional?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',true)">A. Yes, with $a = 3$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',false)">B. Yes, with $a = 5$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. No, ratios change</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. Yes, with $a = \\dfrac{1}{3}$</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Matching Ratios & Chained Proportionality',
          html: `
            <p class="intro">Two extra shortcuts: <strong>$\\dfrac{y_1}{y_2} = \\dfrac{x_1}{x_2}$</strong>, and if $y = ax$ and $x = bz$, then <strong>$y = (ab)z$</strong>.</p>
            <div class="callout"><strong>Chain Rule (SGK 6.19):</strong> Multiply the two constants to link the first quantity directly to the third!</div>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check (SBT 6.23): If $x = 0.4y$ and $y = 6z$, what is the constant of $x$ with respect to $z$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',false)">A. $6.4$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',false)">B. $15$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',false)">C. $0.24$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',true)">D. $2.4$</button>
              </div>
              <div class="quiz-feedback" id="mc4-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Word Problems',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Two Quantities with Sum or Difference',
          html: `
            <p class="intro">Identify the two proportional quantities, write <strong>$\\dfrac{x}{m} = \\dfrac{y}{n}$</strong>, and apply equal-ratio properties.</p>
            <div class="callout"><strong>Key Fact:</strong> For a uniform material, <strong>mass is directly proportional to volume</strong>.</div>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check (SGK Practice 2): Two uniform metal bars have volumes $10\\text{ cm}^3$ and $15\\text{ cm}^3$. One is $40\\text{ g}$ heavier. Find the lighter bar's mass.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. $60\\text{ g}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',true)">B. $80\\text{ g}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',false)">C. $100\\text{ g}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',false)">D. $120\\text{ g}$</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Splitting a Total into 3 Parts',
          html: `
            <p class="intro">To split total $S$ in ratio $p : q : r$, set <strong>$\\dfrac{x}{p} = \\dfrac{y}{q} = \\dfrac{z}{r} = \\dfrac{S}{p+q+r}$</strong>.</p>
            <div class="callout"><strong>Example (SGK Ex. 4):</strong> Split $635$ notebooks in ratio $40:42:45 \\implies k = \\dfrac{635}{127} = 5 \\implies 200, 210, 225$.</div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check (SGK Practice 3): Split $1\\text{ ton}$ ($1000\\text{ kg}$) of rice into three parts proportional to $2 : 3 : 5$. What is the largest part?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. $200\\text{ kg}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',false)">B. $300\\text{ kg}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',true)">C. $500\\text{ kg}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',false)">D. $600\\text{ kg}$</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
