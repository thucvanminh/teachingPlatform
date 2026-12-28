window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE',
    title: 'Multiplying One-Variable Polynomials',
    subtitle: 'Distributive Law, Column Method, Properties & Real-World Problems',
    badge: 'MATH 7'
  },
  stations: [
    {
      title: 'Monomial × Polynomial',
      badge: 'Part 1',
      steps: [
        {
          title: 'Watch the Video Lesson',
          html: `
            <p class="intro">Watch this short animated walkthrough first (3 min 22 sec), then flip through the cards to practice!</p>
            <div style="position:relative;width:100%;max-width:760px;margin:14px auto;aspect-ratio:16/9;border-radius:12px;overflow:hidden;border:2px solid #CBD5E1;background:#0F172A;">
              <iframe
                src="https://www.youtube-nocookie.com/embed/SAz8PoXsJgQ?rel=0"
                title="Lesson 27: Multiplying One-Variable Polynomials"
                style="position:absolute;inset:0;width:100%;height:100%;border:0;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            <p class="intro" style="text-align:center;font-size:13px;color:#64748B;">If the video doesn’t load, <a href="https://youtu.be/SAz8PoXsJgQ" target="_blank" rel="noopener noreferrer" style="color:#2563EB;font-weight:600;">open it directly on YouTube ↗</a>.</p>
          `
        },
        {
          title: 'Warm-Up: Monomial × Monomial',
          html: `
            <p class="intro">Before multiplying a polynomial, remember how to multiply two monomials:</p>
            <div class="callout">
              <strong>Multiply coefficients</strong> (numbers) and <strong>add exponents</strong> of $x$:
              $$(12x^3) \\cdot (-5x^2) = (12 \\cdot (-5)) \\cdot x^{3+2} = -60x^5$$
            </div>
            <p class="intro">Always check the sign rule: $(+) \\cdot (-) = (-)$ and $(-) \\cdot (-) = (+)$.</p>
          `
        },
        {
          title: 'The Distributive Rule',
          html: `
            <p class="intro">To multiply a <strong>monomial</strong> by a <strong>polynomial</strong>, multiply the monomial by <em>every term</em> inside the parentheses, then add all products.</p>
            <img src="/images/geometry/math7_poly_multiply_dist.svg" alt="Distributing a monomial to every term" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>$(-2x^3) \\cdot (\\frac{1}{2}x^2) = -x^5$</li>
              <li>$(-2x^3) \\cdot (+3x) = -6x^4$</li>
              <li>$(-2x^3) \\cdot (-5) = +10x^3$</li>
            </ul>
            <div class="callout"><strong>Result:</strong> $-x^5 - 6x^4 + 10x^3$</div>
          `
        },
        {
          title: 'Quick Check 1',
          html: `
            <div class="quiz-box" id="d1">
              <p><strong>Check 1:</strong> Expand $(-2x^2)(3x - 4x^3 + 7 - x^2)$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d1','A',false,'Check signs: $(-2x^2)(-4x^3) = +8x^5$.')">A. $-8x^5 + 2x^4 - 6x^3 - 14x^2$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d1','B',true,'Exact! Multiply $-2x^2$ by each term and order from highest degree.')">B. $8x^5 + 2x^4 - 6x^3 - 14x^2$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d1','C',false,'Check $(-2x^2)(+7) = -14x^2$.')">C. $8x^5 - 2x^4 - 6x^3 + 14x^2$</button>
              </div>
              <div class="quiz-feedback" id="d1-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Simplify & Evaluate',
      badge: 'Part 2',
      steps: [
        {
          title: 'Worked Example: Simplify P(x)',
          html: `
            <div class="callout">
              <strong>Problem:</strong> Simplify $P(x) = 7x^2(x^2 - 5x + 2) - 5x(x^3 - 7x^2 + 3x)$.
            </div>
            <ul class="clean-list">
              <li><strong>Step 1 (Expand first part):</strong> $7x^4 - 35x^3 + 14x^2$.</li>
              <li><strong>Step 2 (Expand second part):</strong> $-5x^4 + 35x^3 - 15x^2$.</li>
              <li><strong>Step 3 (Combine like terms):</strong> $(7x^4 - 5x^4) + (-35x^3 + 35x^3) + (14x^2 - 15x^2) = 2x^4 - x^2$.</li>
            </ul>
            <p class="intro">Notice how $-35x^3$ and $+35x^3$ cancel out to $0$!</p>
          `
        },
        {
          title: 'Evaluate at a Value of x',
          html: `
            <div class="callout">
              <strong>Evaluate $P(x) = 2x^4 - x^2$ at $x = -\\frac{1}{2}$:</strong>
              $$P\\left(-\\frac{1}{2}\\right) = 2\\left(-\\frac{1}{2}\\right)^4 - \\left(-\\frac{1}{2}\\right)^2 = 2 \\cdot \\frac{1}{16} - \\frac{1}{4} = \\frac{1}{8} - \\frac{2}{8} = -\\frac{1}{8}$$
            </div>
            <div class="quiz-box" id="d2">
              <p><strong>Check 2:</strong> Simplify $x^3(x + 2) - x(x^3 + 8) - 2x(x^2 - 4)$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d2','A',true,'$x^4+2x^3-x^4-8x-2x^3+8x = 0$! Everything cancels!')">A. $0$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d2','B',false,'Check $-8x + 8x = 0$.')">B. $16x$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d2','C',false,'Check $2x^3 - 2x^3 = 0$.')">C. $4x^3$</button>
              </div>
              <div class="quiz-feedback" id="d2-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Polynomial × Polynomial',
      badge: 'Part 3',
      steps: [
        {
          title: 'Horizontal Split Method',
          html: `
            <p class="intro">To multiply two polynomials, multiply <strong>every term</strong> of the first polynomial by <strong>every term</strong> of the second, then combine like terms.</p>
            <div class="callout">
              <strong>Example:</strong> $(x + 3)(2x^2 - 3x - 5)$
              $$= x(2x^2 - 3x - 5) + 3(2x^2 - 3x - 5)$$
              $$= (2x^3 - 3x^2 - 5x) + (6x^2 - 9x - 15)$$
              $$= 2x^3 + (-3x^2 + 6x^2) + (-5x - 9x) - 15 = 2x^3 + 3x^2 - 14x - 15$$
            </div>
          `
        },
        {
          title: 'Quick Check 3',
          html: `
            <div class="quiz-box" id="d3">
              <p><strong>Check 3:</strong> What is the coefficient of $x^2$ in $(x^2 - x)(2x^2 - x - 10)$?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d3','A',false,'We get $x^2(-10) + (-x)(-x) = -10x^2 + x^2 = -9x^2$.')">A. $-11$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d3','B',true,'Exact! $-10x^2 + x^2 = -9x^2$, so the coefficient is $-9$.')">B. $-9$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d3','C',false,'Remember $(-x)(-x) = +x^2$.')">C. $+9$</button>
              </div>
              <div class="quiz-feedback" id="d3-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Column Method & Properties',
      badge: 'Part 4',
      steps: [
        {
          title: 'Vertical (Column) Multiplication',
          html: `
            <p class="intro">Stack the longer polynomial on top and align <strong>matching powers of $x$</strong> in columns, then add straight down:</p>
            <div class="callout" style="font-family:'Space Mono',monospace;font-size:15px;line-height:1.9;">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2x² − 3x − 5<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;×&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x + 3<br>
              ─────────────────────<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;6x² − 9x − 15 &nbsp;<em>(3 times top)</em><br>
              &nbsp;+ 2x³ − 3x² − 5x &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em>(x times top)</em><br>
              ─────────────────────<br>
              &nbsp;&nbsp;&nbsp;2x³ + 3x² − 14x − 15
            </div>
          `
        },
        {
          title: 'Three Golden Properties',
          html: `
            <div class="formula-grid">
              <div class="formula-card"><strong>Commutative</strong><br>$A \\cdot B = B \\cdot A$</div>
              <div class="formula-card"><strong>Associative</strong><br>$(A \\cdot B) \\cdot C = A \\cdot (B \\cdot C)$</div>
              <div class="formula-card"><strong>Distributive</strong><br>$A(B + C) = AB + AC$</div>
            </div>
            <div class="quiz-box" id="d4">
              <p><strong>Check 4:</strong> If $(x^2 - 2x + 5)(x - 2) = x^3 - 4x^2 + 9x - 10$, what is $(x^2 - 2x + 5)(2 - x)$?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d4','A',true,'Since $2 - x = -(x - 2)$, flip every sign of the product!')">A. $-x^3 + 4x^2 - 9x + 10$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d4','B',false,'Switching $(x-2)$ to $(2-x)$ multiplies the result by $-1$.')">B. $x^3 - 4x^2 + 9x - 10$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d4','C',false,'Every term changes sign, not just the constant.')">C. $x^3 - 4x^2 + 9x + 10$</button>
              </div>
              <div class="quiz-feedback" id="d4-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Word Problems & Age Trick',
      badge: 'Part 5',
      steps: [
        {
          title: 'Box Volume Polynomial',
          html: `
            <p class="intro">A rectangular box has edge lengths $x$, $x + 1$, and $x - 1$ ($\text{cm}$), with $x > 1$.</p>
            <img src="/images/geometry/math7_poly_box_volume.svg" alt="Rectangular box volume diagram" style="width:100%;max-width:560px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>First multiply $(x + 1)(x - 1) = x^2 - x + x - 1 = x^2 - 1$.</li>
              <li>Then multiply by $x$: $V = x(x^2 - 1) = x^3 - x\\text{ (cm}^3\\text{)}$.</li>
            </ul>
          `
        },
        {
          title: 'Secret of the Age-Guessing Trick',
          html: `
            <p class="intro">Let your age be $x$. Compute $(x + 1)^2 - (x - 1)^2$:</p>
            <ul class="clean-list">
              <li>$(x + 1)^2 = (x + 1)(x + 1) = x^2 + 2x + 1$.</li>
              <li>$(x - 1)^2 = (x - 1)(x - 1) = x^2 - 2x + 1$.</li>
              <li>Subtract: $(x^2 + 2x + 1) - (x^2 - 2x + 1) = 4x$.</li>
            </ul>
            <div class="callout">
              <strong>Secret formula:</strong> Just divide the final result by $4$! Example: if you get $52$, your age is $52 \\div 4 = 13$.
            </div>
          `
        }
      ]
    }
  ]
};
