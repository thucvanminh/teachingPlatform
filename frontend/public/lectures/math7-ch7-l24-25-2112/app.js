/* Grade 7 Math (21 Dec 2026) — Chapter VII, Lessons 24 & 25
   Algebraic Expressions & Single-Variable Polynomials
   Ultra-Minimalist Visual Micro-Step Cards for Keithley Lake (Age 8) */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 21 DEC 2026',
    title: 'Chapter VII · Algebraic Expressions & Polynomials',
    subtitle: 'Visual Micro-Steps · Monomials · Combining & Sorting · Roots',
    badge: '4 PARTS · VISUAL'
  },
  explanations: {
    qc1: '$3a + 7$ has the letter $a$, so it is an algebraic expression with variable $a$.',
    qc2: 'Swap $x = 2.5$: $40(2.5) + 15 = 100 + 15 = 115$.',
    qc3: 'The rectangle has two widths $x$ and two lengths $x + 3$, so $P = 2(x + x + 3) = 4x + 6$.',
    qc4: 'In $-4x^3$, the number in front is $-4$ (coefficient) and the exponent is $3$ (degree).',
    qc5: 'Only same-power terms combine: $5x^3 + x^3 = (5 + 1)x^3 = 6x^3$.',
    qc6: 'Group $6x^3 - 4x^3 = 2x^3$. The others stay separate: $2x^3 - 5x^2 + 7$.',
    qc7: 'Put the biggest power first: $-3x^4 + 5x^2 - 2x + 1$. Its degree is $4$ and leading coefficient is $-3$.',
    qc8: 'Plug in $x = 2$: $G(2) = 2^2 - 4 = 0$. Output is zero, so $x = 2$ is a root!',
    qc9: 'Plug in $x = 3$: $H(3) = -5(3)^2 + 15(3) = -45 + 45 = 0$. The ball lands at $3$ seconds!'
  },
  stations: [
    {
      title: 'Part 1: Expressions & Values',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Step 1: Numbers vs. Letters',
          html: `
            <p class="intro">A <strong>variable</strong> is a letter (like $x, a, y$) that acts like a mystery box holding a number. We skip the $\\times$ sign: $3 \\cdot a = 3a$.</p>
            <img src="/images/geometry/alg7_box_expression.svg" alt="Numeric vs Algebraic Expressions" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc1">
              <div class="quiz-question">Quick Check: Which one is an algebraic expression with a variable?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc1','A',false)">A. $23 + 8 \\cdot 9$</button>
                <button class="quiz-btn" onclick="checkDrill('qc1','B',true)">B. $3a + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('qc1','C',false)">C. $(3^4 - 5) : 8$</button>
                <button class="quiz-btn" onclick="checkDrill('qc1','D',false)">D. $100 - 37$</button>
              </div>
              <div class="quiz-feedback" id="qc1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: The Value Machine',
          html: `
            <p class="intro">To find the <strong>value</strong> of an expression, drop the given number into the letter spot and calculate.</p>
            <img src="/images/geometry/alg7_plug_in_machine.svg" alt="Plug in Value Machine" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="interactive-sandbox">
              <strong>Try the Machine ($40x + 15$):</strong>
              <label for="xSlider">Input $x$: <span id="xVal">2.5</span></label>
              <input id="xSlider" type="range" min="0" max="5" step="0.5" value="2.5">
              <p id="xOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="qc2">
              <div class="quiz-question">Quick Check: What is the value of $40x + 15$ when $x = 2.5$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc2','A',false)">A. $95$</button>
                <button class="quiz-btn" onclick="checkDrill('qc2','B',false)">B. $100$</button>
                <button class="quiz-btn" onclick="checkDrill('qc2','C',true)">C. $115$</button>
                <button class="quiz-btn" onclick="checkDrill('qc2','D',false)">D. $125$</button>
              </div>
              <div class="quiz-feedback" id="qc2-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('xSlider');
            const xv = document.getElementById('xVal');
            const out = document.getElementById('xOut');
            function upd() {
              const x = Number(sl.value);
              const val = 40 * x + 15;
              xv.textContent = x;
              out.textContent = `40 × ${x} + 15 = ${val}`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 3: Geometry Formulas',
          html: `
            <p class="intro">Letters help us write one short rule for <strong>any</strong> rectangle, trapezoid, or box.</p>
            <img src="/images/geometry/alg7_rect_perimeter.svg" alt="Rectangle Perimeter" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <img src="/images/geometry/alg7_trapezoid_area.svg" alt="Trapezoid Area" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc3">
              <div class="quiz-question">Quick Check: A rectangle has width $x$ and length $x + 3$. What is its perimeter?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc3','A',false)">A. $2x + 3$</button>
                <button class="quiz-btn" onclick="checkDrill('qc3','B',false)">B. $4x + 3$</button>
                <button class="quiz-btn" onclick="checkDrill('qc3','C',true)">C. $4x + 6$</button>
                <button class="quiz-btn" onclick="checkDrill('qc3','D',false)">D. $x(x + 3)$</button>
              </div>
              <div class="quiz-feedback" id="qc3-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Monomials',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Meet a Monomial',
          html: `
            <p class="intro">A <strong>monomial</strong> is a single building block: a <strong>number × a power of $x$</strong>. (A nonzero number like $2 = 2x^0$ has degree $0$; the number $0$ has no degree.)</p>
            <img src="/images/geometry/alg7_monomial_anatomy.svg" alt="Monomial Anatomy" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc4">
              <div class="quiz-question">Quick Check: In $-4x^3$, what are the coefficient and degree?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc4','A',true)">A. $-4$ and $3$</button>
                <button class="quiz-btn" onclick="checkDrill('qc4','B',false)">B. $4$ and $3$</button>
                <button class="quiz-btn" onclick="checkDrill('qc4','C',false)">C. $3$ and $-4$</button>
                <button class="quiz-btn" onclick="checkDrill('qc4','D',false)">D. $-4$ and $1$</button>
              </div>
              <div class="quiz-feedback" id="qc4-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Add, Subtract & Multiply Monomials',
          html: `
            <div class="callout">
              <strong>Same power (add/subtract):</strong> Add the numbers, keep the power.<br>
              $-3x^4 + x^4 = (-3 + 1)x^4 = -2x^4$<br><br>
              <strong>Multiply any two:</strong> Multiply the numbers, <strong>add</strong> the exponents.<br>
              $(0.5x)(6x^2) = (0.5 \\cdot 6)(x^1 \\cdot x^2) = 3x^3$
            </div>
            <div class="quiz-box" id="qc5">
              <div class="quiz-question">Quick Check: Calculate $5x^3 + x^3$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc5','A',false)">A. $5x^6$</button>
                <button class="quiz-btn" onclick="checkDrill('qc5','B',true)">B. $6x^3$</button>
                <button class="quiz-btn" onclick="checkDrill('qc5','C',false)">C. $6x^6$</button>
                <button class="quiz-btn" onclick="checkDrill('qc5','D',false)">D. $5x^3$</button>
              </div>
              <div class="quiz-feedback" id="qc5-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Polynomials',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Step 1: Combine Like Terms',
          html: `
            <p class="intro">A <strong>polynomial</strong> is a sum of monomials. To <strong>simplify</strong>, snap blocks with the exact same power of $x$ together.</p>
            <img src="/images/geometry/alg7_combine_like_terms.svg" alt="Combine Like Terms" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc6">
              <div class="quiz-question">Quick Check: Simplify $6x^3 - 5x^2 - 4x^3 + 7$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc6','A',false)">A. $10x^3 - 5x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('qc6','B',false)">B. $-3x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('qc6','C',true)">C. $2x^3 - 5x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('qc6','D',false)">D. $2x^6 - 5x^2 + 7$</button>
              </div>
              <div class="quiz-feedback" id="qc6-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Sort from Biggest Power Down',
          html: `
            <p class="intro">Line up terms like a train from the <strong>highest power</strong> to the <strong>constant</strong>. Missing powers have coefficient $0$.</p>
            <img src="/images/geometry/alg7_sorting_train.svg" alt="Descending Order Train" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc7">
              <div class="quiz-question">Quick Check: Arrange $5x^2 - 2x + 1 - 3x^4$ in descending powers of $x$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc7','A',false)">A. $1 - 2x + 5x^2 - 3x^4$</button>
                <button class="quiz-btn" onclick="checkDrill('qc7','B',true)">B. $-3x^4 + 5x^2 - 2x + 1$</button>
                <button class="quiz-btn" onclick="checkDrill('qc7','C',false)">C. $3x^4 + 5x^2 - 2x + 1$</button>
                <button class="quiz-btn" onclick="checkDrill('qc7','D',false)">D. $5x^2 - 3x^4 - 2x + 1$</button>
              </div>
              <div class="quiz-feedback" id="qc7-fb"></div>
            </div>`
        },
        {
          title: 'Step 3: 3 Special Numbers',
          html: `
            <p class="intro"><strong>Always simplify first!</strong> Then read off the degree, leading coefficient, and constant term.</p>
            <img src="/images/geometry/alg7_poly_parts.svg" alt="Polynomial Key Parts" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="callout">
              <strong>Remember:</strong> If there is no plain number at the end, the constant term is $0$.
            </div>`
        }
      ]
    },
    {
      title: 'Part 4: Roots & Word Pictures',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: The Root Detector',
          html: `
            <p class="intro">A number $a$ is a <strong>root</strong> of $F(x)$ if plugging it in gives <strong>$F(a) = 0$</strong>. If the constant term is $0$, then $x = 0$ is always a root!</p>
            <img src="/images/geometry/alg7_root_machine.svg" alt="Root Detector Machine" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc8">
              <div class="quiz-question">Quick Check: Which number is a root of $G(x) = x^2 - 4$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc8','A',false)">A. $x = 0$</button>
                <button class="quiz-btn" onclick="checkDrill('qc8','B',false)">B. $x = 1$</button>
                <button class="quiz-btn" onclick="checkDrill('qc8','C',true)">C. $x = 2$</button>
                <button class="quiz-btn" onclick="checkDrill('qc8','D',false)">D. $x = 3$</button>
              </div>
              <div class="quiz-feedback" id="qc8-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Real-Life Pictures',
          html: `
            <p class="intro">Polynomials model real stories — like a ball flying in the air, water pumps, and brick walls!</p>
            <img src="/images/geometry/alg7_ball_height.svg" alt="Ball Height Parabola" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <img src="/images/geometry/alg7_two_pumps.svg" alt="Two Water Pumps" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="qc9">
              <div class="quiz-question">Quick Check: For $H(x) = -5x^2 + 15x$, when does the ball land back on the ground?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('qc9','A',false)">A. $1$ s</button>
                <button class="quiz-btn" onclick="checkDrill('qc9','B',false)">B. $2$ s</button>
                <button class="quiz-btn" onclick="checkDrill('qc9','C',true)">C. $3$ s</button>
                <button class="quiz-btn" onclick="checkDrill('qc9','D',false)">D. $4$ s</button>
              </div>
              <div class="quiz-feedback" id="qc9-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
