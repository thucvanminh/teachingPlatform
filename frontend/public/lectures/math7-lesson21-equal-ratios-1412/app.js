/* Grade 7 Math (14 Dec 2026) — Chapter VI, Lesson 21: Properties of a Series of Equal Ratios
   Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 14 DEC 2026',
    title: 'Chapter VI · Lesson 21: Properties of Equal Ratios',
    subtitle: 'Sum & Difference Property · 3-Term Series · Scaling Coefficients · Real-Life Models',
    badge: '4 PARTS · MICRO-STEPS'
  },
  explanations: {
    mc1: 'From $\\dfrac{a}{b} = \\dfrac{c}{d}$, we can add or subtract matching numerators and denominators: $\\dfrac{a+c}{b+d} = \\dfrac{a-c}{b-d}$. Never multiply tops and bottoms.',
    mc2: '$\\dfrac{x}{5} = \\dfrac{y}{11} = \\dfrac{x+y}{5+11} = \\dfrac{32}{16} = 2 \\implies x = 10,\\; y = 22$.',
    mc3: '$\\dfrac{x}{3} = \\dfrac{y}{5} = \\dfrac{z}{7} = \\dfrac{450}{3+5+7} = \\dfrac{450}{15} = 30 \\implies y = 5 \\cdot 30 = 150$.',
    mc4: '$\\dfrac{x}{3} = \\dfrac{y}{5} = \\dfrac{z}{7} = \\dfrac{x-y+z}{3-5+7} = \\dfrac{35}{5} = 7 \\implies x = 21$.',
    mc5: 'From $5x = 2y$, swap cross-terms to get $\\dfrac{x}{2} = \\dfrac{y}{5} = \\dfrac{x+y}{2+5} = \\dfrac{-21}{7} = -3 \\implies x = -6$.',
    mc6: 'Scale first: $\\dfrac{x}{2} = \\dfrac{2y}{6} = \\dfrac{3z}{12} = \\dfrac{x+2y-3z}{2+6-12} = \\dfrac{-12}{-4} = 3 \\implies z = 4 \\cdot 3 = 12$.',
    mc7: '$\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{z}{4} = \\dfrac{z-x}{4-2} = \\dfrac{6}{2} = 3 \\implies y = 3 \\cdot 3 = 9\\text{ cm}$.',
    mc8: 'Half-perimeter is $a + b = 24$. Then $\\dfrac{a}{3} = \\dfrac{b}{5} = \\dfrac{24}{8} = 3 \\implies a = 9,\\; b = 15$, so Area $= 9 \\cdot 15 = 135\\text{ m}^2$.'
  },
  stations: [
    {
      title: 'Part 1: Two Equal Ratios',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Add or Subtract Tops & Bottoms',
          html: `
            <p class="intro">From $\\dfrac{a}{b} = \\dfrac{c}{d}$, you get <strong>$\\dfrac{a}{b} = \\dfrac{c}{d} = \\dfrac{a+c}{b+d} = \\dfrac{a-c}{b-d}$</strong> (when denominators $\\neq 0$).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_1412_two_ratios_bar.svg" alt="Visual proof of equal ratio sum property"></div>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Given $\\dfrac{a}{b} = \\dfrac{c}{d}$ (all ratios defined), which equality is ALWAYS valid?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. $\\dfrac{a}{b} = \\dfrac{a \\cdot c}{b \\cdot d}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. $\\dfrac{a}{b} = \\dfrac{a - c}{b - d}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. $\\dfrac{a}{b} = \\dfrac{a + c}{b - d}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. $\\dfrac{a}{b} = \\dfrac{a + d}{b + c}$</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Find Two Unknowns with Sum (or Difference)',
          html: `
            <p class="intro">Set the common ratio value $k = \\dfrac{x+y}{m+n}$. Then multiply each denominator by $k$ to find $x$ and $y$.</p>
            <div class="interactive-sandbox">
              <strong>Live Unit-Value Explorer ($x/5 = y/11 = k$):</strong>
              <label for="kSlider">Slide common value $k$: <span id="kVal">2</span></label>
              <input id="kSlider" type="range" min="-5" max="6" step="1" value="2">
              <p id="kOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check (SGK Ex. 1): Find $x$ and $y$ if $\\dfrac{x}{5} = \\dfrac{y}{11}$ and $x + y = 32$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. $x = 12,\\; y = 20$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. $x = 15,\\; y = 17$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. $x = 10,\\; y = 22$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. $x = 8,\\; y = 24$</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('kSlider');
            const kv = document.getElementById('kVal');
            const out = document.getElementById('kOut');
            function upd() {
              const k = Number(sl.value);
              kv.textContent = k;
              const x = 5 * k, y = 11 * k, sum = x + y;
              out.style.color = sum === 32 ? '#059669' : '#2563EB';
              out.textContent = `x = ${x}, y = ${y}  →  x + y = ${sum}${sum === 32 ? '  (Matches SGK Ex. 1!)' : ''}`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        }
      ]
    },
    {
      title: 'Part 2: Series of Three Ratios',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Extend to Three Equal Ratios',
          html: `
            <p class="intro">Writing <strong>$x : y : z = 3 : 5 : 7$</strong> means $\\dfrac{x}{3} = \\dfrac{y}{5} = \\dfrac{z}{7} = \\dfrac{x+y+z}{3+5+7}$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_1412_three_ratio_parts.svg" alt="Bar model for ratio 3:5:7"></div>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check (SGK Ex. 2): Three donors give $450$ million VND in ratio $3 : 5 : 7$. How much does the second donor give?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',true)">A. $150$ million VND</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',false)">B. $90$ million VND</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. $210$ million VND</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. $120$ million VND</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Match Signs in Numerator & Denominator',
          html: `
            <p class="intro">You can mix $+$ and $-$ signs, as long as the <strong>same sign pattern</strong> is used on top and bottom: $\\dfrac{a - c + e}{b - d + f}$.</p>
            <div class="callout"><strong>Rule:</strong> If the condition is $x - y + z = 35$, divide by $3 - 5 + 7 = 5$ (NOT $3 + 5 + 7$).</div>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check (SBT 6.11): Given $x : y : z = 3 : 5 : 7$ and $x - y + z = 35$, find $x$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',false)">A. $x = 15$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',false)">B. $x = 35$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',false)">C. $x = 49$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',true)">D. $x = 21$</button>
              </div>
              <div class="quiz-feedback" id="mc4-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Rewriting & Scaling Tricks',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Rewrite $ax = by$ Before Combining',
          html: `
            <p class="intro">First turn $5x = 2y$ into a standard series: <strong>$\\dfrac{x}{2} = \\dfrac{y}{5}$</strong> (each variable goes over the OTHER coefficient).</p>
            <div class="callout"><strong>Worked Example (SBT Ex. 1):</strong> $5x = 2y$ and $x + y = -21 \\implies \\dfrac{x}{2} = \\dfrac{y}{5} = \\dfrac{-21}{7} = -3$.</div>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check: If $5x = 2y$ and $x + y = -21$, what is $x$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. $x = -15$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',true)">B. $x = -6$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',false)">C. $x = 6$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',false)">D. $x = -3$</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Scale Top & Bottom for Linear Combinations',
          html: `
            <p class="intro">Need $x + 2y - 3z$? Multiply each ratio's top and bottom by its coefficient: $\\dfrac{x}{2} = \\dfrac{2y}{6} = \\dfrac{3z}{12}$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_1412_weighted_scales.svg" alt="Scaling ratios for linear combinations"></div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check (SGK 6.16): If $\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{z}{4}$ and $x + 2y - 3z = -12$, find $z$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. $z = 6$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',false)">B. $z = 9$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',true)">C. $z = 12$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',false)">D. $z = -12$</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 4: Geometry & Real-Life Models',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Triangle Sides & Angle Sums',
          html: `
            <p class="intro">Label sides $x, y, z$ from shortest to longest. Use the given difference ($z - x$) or perimeter ($x + y + z$).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_1412_triangle_234.svg" alt="Triangle with side ratio 2:3:4"></div>
            <div class="quiz-box" id="mc7">
              <div class="quiz-question">Quick Check (SGK Ex. 3): A triangle's sides have ratio $2 : 3 : 4$ and $z - x = 6\\text{ cm}$. Find the middle side $y$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc7','A',true)">A. $9\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','B',false)">B. $6\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','C',false)">C. $12\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','D',false)">D. $15\\text{ cm}$</button>
              </div>
              <div class="quiz-feedback" id="mc7-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Rectangular Garden Perimeter & Area',
          html: `
            <p class="intro">Watch the perimeter trap! For a rectangle with perimeter $P$, the sum of width and length is the <strong>half-perimeter $a + b = \\dfrac{P}{2}$</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_1412_rect_garden_35.svg" alt="Rectangular garden with 3:5 ratio and 48m perimeter"></div>
            <div class="quiz-box" id="mc8">
              <div class="quiz-question">Quick Check (SBT 6.12): A rectangular garden has side ratio $3 : 5$ and perimeter $48\\text{ m}$. What is its area?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc8','A',false)">A. $540\\text{ m}^2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','B',false)">B. $90\\text{ m}^2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','C',false)">C. $120\\text{ m}^2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','D',true)">D. $135\\text{ m}^2$</button>
              </div>
              <div class="quiz-feedback" id="mc8-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
