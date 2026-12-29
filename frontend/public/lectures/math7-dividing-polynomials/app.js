window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE',
    title: 'Dividing One-Variable Polynomials',
    subtitle: 'Monomial Division, Column Long Division, Remainders & Divisibility',
    badge: 'MATH 7'
  },
  stations: [
    {
      title: 'Monomial ÷ Monomial',
      badge: 'Part 1',
      steps: [
        {
          title: 'Watch the Video Lesson',
          html: `
            <p class="intro">Watch Aria and Guy walk through every division method step by step (7 min 20 sec), then flip through the cards to practice!</p>
            <div style="position:relative;width:100%;max-width:760px;margin:14px auto;aspect-ratio:16/9;border-radius:12px;overflow:hidden;border:2px solid #CBD5E1;background:#0F172A;">
              <iframe
                src="https://www.youtube-nocookie.com/embed/tNcpXUD1poQ?rel=0"
                title="Lesson 28: Dividing One-Variable Polynomials"
                style="position:absolute;inset:0;width:100%;height:100%;border:0;"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            <p class="intro" style="text-align:center;font-size:13px;color:#64748B;">If the video doesn’t load, <a href="https://youtu.be/tNcpXUD1poQ" target="_blank" rel="noopener noreferrer" style="color:#2563EB;font-weight:600;">open it directly on YouTube ↗</a>.</p>
          `
        },
        {
          title: 'What Is Exact Division?',
          html: `
            <p class="intro">Given two polynomials $A$ and $B$ ($B \\ne 0$), if there is a polynomial $Q$ such that:</p>
            <div class="callout">
              $$A = B \\cdot Q \\quad \\Longleftrightarrow \\quad A : B = Q \\text{ or } \\frac{A}{B} = Q$$
            </div>
            <ul class="clean-list">
              <li>$A$ is the <strong>dividend</strong>.</li>
              <li>$B$ is the <strong>divisor</strong> ($B \\ne 0$ means $B$ is not the zero polynomial).</li>
              <li>$Q$ is the <strong>quotient</strong>.</li>
            </ul>
            <p class="intro">We say that $A$ is <strong>divisible by</strong> $B$.</p>
          `
        },
        {
          title: 'Rule for Dividing Two Monomials',
          html: `
            <p class="intro">To divide $ax^m$ by $bx^n$ (with $m, n \\in \\mathbb{N}$, $b \\ne 0$), we need <strong>$m \\ge n$</strong>:</p>
            <img src="/images/geometry/math7_poly_div_monomial.svg" alt="Rule for dividing two monomials" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>$12x^3 : 4x = (12 : 4)x^{3-1} = 3x^2$.</li>
              <li>$(-2x^4) : x^4 = (-2)x^{4-4} = -2 \\cdot 1 = -2$ (convention $x^0 = 1$).</li>
              <li>$2x^5 : 5x^2 = \\frac{2}{5}x^3 = 0.4x^3$.</li>
            </ul>
          `
        },
        {
          title: 'Quick Check 1',
          html: `
            <div class="quiz-box" id="d1">
              <p><strong>Check 1:</strong> Compute $3x^7 : \\left(\\frac{1}{2}x^4\\right)$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d1','A',false,'Check $3 \\div \\frac{1}{2} = 3 \\times 2 = 6$, not $1.5$.')">A. $\\frac{3}{2}x^3$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d1','B',true,'Exact! $3 \\div \\frac{1}{2} = 6$ and $x^{7-4} = x^3$.')">B. $6x^3$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d1','C',false,'Remember to subtract exponents: $7 - 4 = 3$.')">C. $6x^{11}$</button>
              </div>
              <div class="quiz-feedback" id="d1-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Polynomial ÷ Monomial',
      badge: 'Part 2',
      steps: [
        {
          title: 'Divide Every Term Separately',
          html: `
            <p class="intro">When dividing a <strong>polynomial</strong> by a <strong>monomial</strong>, you do <em>not</em> need long division! Just divide each term by the monomial and add the results:</p>
            <div class="callout">
              $$(-6x^5 + 7x^4 - 6x^3) : 3x^3$$
              $$= (-6x^5 : 3x^3) + (7x^4 : 3x^3) + (-6x^3 : 3x^3)$$
              $$= -2x^2 + \\frac{7}{3}x - 2$$
            </div>
            <p class="intro">A polynomial is divisible by $x^n$ when <strong>every term</strong> has degree at least $n$.</p>
          `
        },
        {
          title: 'Quick Check 2',
          html: `
            <div class="quiz-box" id="d2">
              <p><strong>Check 2:</strong> Simplify $(-x^6 + 5x^4 - 2x^3) : 0.5x^2$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d2','A',false,'Dividing by $0.5$ is the same as multiplying by $2$!')">A. $-0.5x^4 + 2.5x^2 - x$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d2','B',false,'Check the sign of the last term: $(-2) : 0.5 = -4$.')">B. $-2x^4 + 10x^2 + 4x$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d2','C',true,'Spot on! Multiply each coefficient by $2$ and subtract $2$ from each exponent.')">C. $-2x^4 + 10x^2 - 4x$</button>
              </div>
              <div class="quiz-feedback" id="d2-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Exact Long Division',
      badge: 'Part 3',
      steps: [
        {
          title: 'Step-by-Step Column Division',
          html: `
            <p class="intro">To divide a polynomial $A$ by a polynomial $B$ (ordered from highest to lowest degree), repeat three steps: <strong>Divide leading terms → Multiply → Subtract</strong>.</p>
            <img src="/images/geometry/math7_poly_long_division.svg" alt="Exact polynomial long division example" style="width:100%;max-width:700px;display:block;margin:14px auto;border-radius:10px;">
            <p class="intro"><strong>Helpful tip:</strong> If a degree term is missing (like $0x$ in $9x^2 - 4$), write a placeholder $+0x$ or leave a blank space so like terms stay aligned!</p>
          `
        },
        {
          title: 'Quick Check 3',
          html: `
            <div class="quiz-box" id="d3">
              <p><strong>Check 3:</strong> Find the quotient $(9x^2 - 4) : (3x + 2)$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d3','A',true,'Exact! $(3x + 2)(3x - 2) = 9x^2 - 4$ with remainder $0$.')">A. $3x - 2$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d3','B',false,'Check: $(3x + 2)(3x + 2) = 9x^2 + 12x + 4$.')">B. $3x + 2$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d3','C',false,'Check the leading term: $9x^2 : 3x = 3x$.')">C. $x - 2$</button>
              </div>
              <div class="quiz-feedback" id="d3-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Division with Remainder',
      badge: 'Part 4',
      steps: [
        {
          title: 'When Do We Stop Dividing?',
          html: `
            <p class="intro">Divide $D = 5x^3 - 3x^2 - x + 7$ by $E = x^2 + 1$:</p>
            <ul class="clean-list">
              <li>First quotient term: $5x^3 : x^2 = 5x$. Subtract $5x^3 + 5x$ → remainder $-3x^2 - 6x + 7$.</li>
              <li>Second quotient term: $(-3x^2) : x^2 = -3$. Subtract $-3x^2 - 3$ → remainder $-6x + 10$.</li>
              <li><strong>STOP!</strong> Degree of $-6x + 10$ is $1$, which is <strong>less than</strong> degree $2$ of $x^2 + 1$.</li>
            </ul>
            <div class="callout">
              <strong>Golden Rule of Division:</strong> $A = B \\cdot Q + R$, where either $R = 0$ or $\\deg(R) < \\deg(B)$.
            </div>
          `
        },
        {
          title: 'Quick Check 4',
          html: `
            <div class="quiz-box" id="d4">
              <p><strong>Check 4:</strong> When dividing a polynomial by $2x + 1$, can the remainder be $4x + 2$?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d4','A',false,'The degree of $4x + 2$ is $1$, NOT less than the degree of $2x + 1$ ($1$).')">A. Yes, because $4x + 2 \\ne 0$.</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d4','B',true,'Right! $\\deg(4x+2) = \\deg(2x+1) = 1$, so you can still divide ($4x+2 = 2(2x+1)$).')">B. No, its degree must be less than $1$.</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d4','C',false,'The remainder rule depends on degree, not whether coefficients are even.')">C. Yes, because all coefficients are even.</button>
              </div>
              <div class="quiz-feedback" id="d4-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Divisibility & Unknowns',
      badge: 'Part 5',
      steps: [
        {
          title: 'Finding a Constant or Checking a Root',
          html: `
            <p class="intro">Two very useful applications of $A = B \\cdot Q + R$:</p>
            <div class="callout">
              <strong>1. Find $m$ so $P(x) = 2x^3 - 3x^2 + x + m$ is divisible by $x + 2$:</strong><br>
              If $P(x) = (x + 2) \\cdot Q(x)$, plugging in $x = -2$ gives $P(-2) = 0$:<br>
              $$2(-8) - 3(4) + (-2) + m = 0 \\implies -30 + m = 0 \\implies m = 30$$
            </div>
            <div class="callout">
              <strong>2. Low-degree dividend shortcut:</strong><br>
              When dividing $21x - 4$ by $3x^2$, since $\\deg(21x - 4) = 1 < 2 = \\deg(3x^2)$:<br>
              Quotient $Q = 0$ and Remainder $R = 21x - 4$!
            </div>
          `
        },
        {
          title: 'Quick Check 5',
          html: `
            <div class="quiz-box" id="d5">
              <p><strong>Check 5:</strong> What is the remainder when $x^3 - 3x^2 + x - 1$ is divided by $x^2 - 3x$?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d5','A',false,'Notice $x^3 - 3x^2 = x(x^2 - 3x)$, so the leftover is $x - 1$.')">A. $0$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d5','B',true,'Awesome shortcut! $x^3 - 3x^2 + x - 1 = x(x^2 - 3x) + (x - 1)$.')">B. $x - 1$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d5','C',false,'Keep the sign of $+x$ and $-1$.')">C. $-x + 1$</button>
              </div>
              <div class="quiz-feedback" id="d5-fb"></div>
            </div>
          `
        }
      ]
    }
  ]
};
