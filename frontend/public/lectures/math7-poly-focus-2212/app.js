/* Grade 7 Math (22 Dec 2026) — Single-Variable Polynomials Focus Lab
   Ultra-Minimalist Visual Micro-Step Cards for Keithley Lake (Age 8) */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 22 DEC 2026',
    title: 'Single-Variable Polynomials',
    subtitle: 'Monomials · Simplifying · Sorting · Degree & Coefficients · Roots',
    badge: '4 PARTS · VISUAL'
  },
  explanations: {
    pc1: 'In $-4x^3$, the number in front is $-4$ (coefficient) and the exponent is $3$ (degree).',
    pc2: 'Multiply numbers and add exponents: $(-0.25 \\cdot 8) x^{2+3} = -2x^5$.',
    pc3: 'Combine $6x^3 - 4x^3 = 2x^3$. The other terms stay the same: $2x^3 - 5x^2 + 7$.',
    pc4: 'Put the biggest exponent first: $-3x^4 + 5x^2 - 2x + 1$. The missing $x^3$ term has coefficient $0$.',
    pc5: 'Simplify first! $-x^3 + x^3 = 0$, leaving $-2x^2 + 4x + 5$. Its degree is $2$.',
    pc6: 'A root makes the output $0$: $G(2) = 2^2 - 4 = 0$, so $x = 2$ is a root!',
    pc7: 'Try $x = 3$: $H(3) = -5(9) + 15(3) = -45 + 45 = 0$. The ball lands at $3$ seconds!'
  },
  stations: [
    {
      title: 'Part 1: Monomials',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Meet a Monomial',
          html: `
            <p class="intro">A <strong>monomial</strong> is a <strong>number × a power of $x$</strong>. A nonzero number like $-8$ has degree $0$; the number $0$ has no degree.</p>
            <img src="/images/geometry/alg7_monomial_anatomy.svg" alt="Monomial Anatomy" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="pc1">
              <div class="quiz-question">Quick Check: What are the coefficient and degree of $-4x^3$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc1','A',true)">A. $-4$ and $3$</button>
                <button class="quiz-btn" onclick="checkDrill('pc1','B',false)">B. $4$ and $3$</button>
                <button class="quiz-btn" onclick="checkDrill('pc1','C',false)">C. $3$ and $-4$</button>
                <button class="quiz-btn" onclick="checkDrill('pc1','D',false)">D. $-4$ and $1$</button>
              </div>
              <div class="quiz-feedback" id="pc1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Add & Multiply Monomials',
          html: `
            <div class="callout">
              <strong>Add / Subtract (same power):</strong> add the numbers, keep the power.<br>
              $-3x^4 + x^4 = (-3 + 1)x^4 = -2x^4$<br><br>
              <strong>Multiply (any two):</strong> multiply numbers, <strong>add exponents</strong>.<br>
              $(0.5x)(6x^2) = 3x^3$
            </div>
            <div class="quiz-box" id="pc2">
              <div class="quiz-question">Quick Check: Calculate $(-0.25x^2) \\cdot (8x^3)$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc2','A',false)">A. $-2x^6$</button>
                <button class="quiz-btn" onclick="checkDrill('pc2','B',true)">B. $-2x^5$</button>
                <button class="quiz-btn" onclick="checkDrill('pc2','C',false)">C. $2x^5$</button>
                <button class="quiz-btn" onclick="checkDrill('pc2','D',false)">D. $-4x^5$</button>
              </div>
              <div class="quiz-feedback" id="pc2-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Simplify & Sort',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Combine Like Terms',
          html: `
            <p class="intro">Only blocks with the <strong>exact same power of $x$</strong> can add or subtract together.</p>
            <img src="/images/geometry/alg7_combine_like_terms.svg" alt="Combine Like Terms" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="pc3">
              <div class="quiz-question">Quick Check: Simplify $6x^3 - 5x^2 - 4x^3 + 7$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc3','A',false)">A. $10x^3 - 5x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('pc3','B',false)">B. $-3x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('pc3','C',true)">C. $2x^3 - 5x^2 + 7$</button>
                <button class="quiz-btn" onclick="checkDrill('pc3','D',false)">D. $2x^6 - 5x^2 + 7$</button>
              </div>
              <div class="quiz-feedback" id="pc3-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Descending Order Train',
          html: `
            <p class="intro">Line up terms from the <strong>highest power</strong> down to the plain number. A missing power has coefficient $0$.</p>
            <img src="/images/geometry/alg7_sorting_train.svg" alt="Descending Order Train" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="pc4">
              <div class="quiz-question">Quick Check: Arrange $5x^2 - 2x + 1 - 3x^4$ in descending order.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc4','A',false)">A. $1 - 2x + 5x^2 - 3x^4$</button>
                <button class="quiz-btn" onclick="checkDrill('pc4','B',true)">B. $-3x^4 + 5x^2 - 2x + 1$</button>
                <button class="quiz-btn" onclick="checkDrill('pc4','C',false)">C. $3x^4 + 5x^2 - 2x + 1$</button>
                <button class="quiz-btn" onclick="checkDrill('pc4','D',false)">D. $5x^2 - 3x^4 - 2x + 1$</button>
              </div>
              <div class="quiz-feedback" id="pc4-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Degree & Coefficients',
      badge: '1 STEP',
      steps: [
        {
          title: '3 Special Numbers (Simplify First!)',
          html: `
            <p class="intro">Always combine like terms <strong>before</strong> reading the degree, leading coefficient, and constant term.</p>
            <img src="/images/geometry/alg7_poly_parts.svg" alt="Polynomial Parts" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="pc5">
              <div class="quiz-question">Quick Check: What is the degree of $P = -x^3 - 2x^2 + x^3 + 4x + 5$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc5','A',false)">A. $3$</button>
                <button class="quiz-btn" onclick="checkDrill('pc5','B',true)">B. $2$</button>
                <button class="quiz-btn" onclick="checkDrill('pc5','C',false)">C. $1$</button>
                <button class="quiz-btn" onclick="checkDrill('pc5','D',false)">D. $5$</button>
              </div>
              <div class="quiz-feedback" id="pc5-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 4: Root Detector',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Output = 0 Means a Root!',
          html: `
            <p class="intro">A number $a$ is a <strong>root</strong> of $F(x)$ when <strong>$F(a) = 0$</strong>. If the constant term is $0$, then $x = 0$ is always a root!</p>
            <img src="/images/geometry/alg7_root_machine.svg" alt="Root Detector Machine" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="interactive-sandbox">
              <strong>Test the Root Detector ($G(x) = x^2 - 4$):</strong>
              <label for="rSlider">Try $x = $ <span id="rVal">2</span></label>
              <input id="rSlider" type="range" min="-3" max="3" step="1" value="2">
              <p id="rOut" style="margin:6px 0 0;font-weight:700;color:#059669;"></p>
            </div>
            <div class="quiz-box" id="pc6">
              <div class="quiz-question">Quick Check: Which value is a root of $G(x) = x^2 - 4$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc6','A',false)">A. $x = 0$</button>
                <button class="quiz-btn" onclick="checkDrill('pc6','B',false)">B. $x = 1$</button>
                <button class="quiz-btn" onclick="checkDrill('pc6','C',true)">C. $x = 2$</button>
                <button class="quiz-btn" onclick="checkDrill('pc6','D',false)">D. $x = 3$</button>
              </div>
              <div class="quiz-feedback" id="pc6-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('rSlider');
            const rv = document.getElementById('rVal');
            const out = document.getElementById('rOut');
            function upd() {
              const x = Number(sl.value);
              const val = x * x - 4;
              rv.textContent = x;
              out.textContent = `G(${x}) = ${val} ${val === 0 ? '→ YES, a ROOT!' : '→ not a root'}`;
              out.style.color = val === 0 ? '#059669' : '#dc2626';
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 2: Real-Life Polynomial Picture',
          html: `
            <p class="intro">Finding a root answers real questions — like when a kicked ball touches the ground ($H = 0$)!</p>
            <img src="/images/geometry/alg7_ball_height.svg" alt="Ball Height Parabola" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="pc7">
              <div class="quiz-question">Quick Check: For $H(x) = -5x^2 + 15x$, when does the ball land back on the ground?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('pc7','A',false)">A. $1$ s</button>
                <button class="quiz-btn" onclick="checkDrill('pc7','B',false)">B. $2$ s</button>
                <button class="quiz-btn" onclick="checkDrill('pc7','C',true)">C. $3$ s</button>
                <button class="quiz-btn" onclick="checkDrill('pc7','D',false)">D. $4$ s</button>
              </div>
              <div class="quiz-feedback" id="pc7-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
