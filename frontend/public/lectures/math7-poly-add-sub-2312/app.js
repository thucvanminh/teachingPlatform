/* Grade 7 Math (23 Dec 2026) — Adding & Subtracting Single-Variable Polynomials
   Ultra-Minimalist Visual Micro-Step Cards for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 23 DEC 2026',
    title: 'Adding & Subtracting Polynomials',
    subtitle: 'Column Method · Sign-Flip Rule · Unknown Polynomials · Real-World Practice',
    badge: '4 PARTS · VISUAL'
  },
  explanations: {
    q1: 'Combine like powers: $(x^3 + x^3) - x^2 + (-5x + 6x) + (2 - 4) = 2x^3 - x^2 + x - 2$.',
    q2: 'Properties of addition keep the sum identical: $A + B = B + A$, and $A + 0 = A$.',
    q3: 'Flip every sign inside the second brackets: $-(3x + 8) = -3x - 8$. Then $-5x - 3x = -8x$ and $2 - 8 = -6$.',
    q4: 'Notice $C\'(x) = -(A(x) - B(x)) = -C(x)$. Every coefficient has the opposite sign.',
    q5: 'Since $A + B = P$, we subtract: $B = P - A$. Check: $A + (P - A) = P$.',
    q6: 'Plot area is $65(x + 9) = 65x + 585$. Pool area is $3x^2$. Subtract: $-3x^2 + 65x + 585$.',
    q7: 'Plug $x = 35$ into $T(x) = 1.8x + 32$: $1.8(35) + 32 = 63 + 32 = 95^\\circ\\text{F}$.',
    q8: 'Set $f(x) = 25 - 25x = 0$, giving $x = 1$. The car catches the bus after $1$ hour of driving.'
  },
  stations: [
    {
      title: 'Part 1: Add Polynomials',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Two Ways to Add',
          html: `
            <p class="intro">To find $P + Q$, either <strong>group like powers</strong> in one line or <strong>align columns</strong> vertically. Leave a blank space for any missing power.</p>
            <img src="/images/geometry/alg7_column_add.svg" alt="Vertical column addition of polynomials" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="q1">
              <div class="quiz-question">Quick Check: Find $(x^3 - 5x + 2) + (x^3 - x^2 + 6x - 4)$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q1','A',false)">A. $2x^3 + x^2 + x - 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q1','B',true)">B. $2x^3 - x^2 + x - 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q1','C',false)">C. $x^3 - x^2 + 11x - 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q1','D',false)">D. $2x^6 - x^2 + x + 6$</button>
              </div>
              <div class="quiz-feedback" id="q1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Properties of Addition',
          html: `
            <div class="callout">
              <strong>Commutative:</strong> $A + B = B + A$<br>
              <strong>Associative:</strong> $(A + B) + C = A + (B + C)$<br>
              <strong>Zero identity:</strong> $A + 0 = 0 + A = A$
            </div>
            <p class="intro">Tip: You can add three polynomials in any order, grouping opposite terms first so they cancel to $0$.</p>
            <div class="quiz-box" id="q2">
              <div class="quiz-question">Quick Check: Which equation shows the commutative property?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q2','A',true)">A. $A + B = B + A$</button>
                <button class="quiz-btn" onclick="checkDrill('q2','B',false)">B. $A - B = B - A$</button>
                <button class="quiz-btn" onclick="checkDrill('q2','C',false)">C. $A + 0 = 0$</button>
                <button class="quiz-btn" onclick="checkDrill('q2','D',false)">D. $A + B = A - B$</button>
              </div>
              <div class="quiz-feedback" id="q2-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Subtract Polynomials',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Flip Every Sign!',
          html: `
            <p class="intro">When removing brackets after a minus sign, <strong>flip the sign of every term inside</strong>. Then group like powers and simplify.</p>
            <img src="/images/geometry/alg7_subtract_signflip.svg" alt="Subtraction sign-flip rule" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="q3">
              <div class="quiz-question">Quick Check: Calculate $(-x^3 - 5x + 2) - (3x + 8)$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q3','A',false)">A. $-x^3 - 2x + 10$</button>
                <button class="quiz-btn" onclick="checkDrill('q3','B',false)">B. $-x^3 - 8x + 10$</button>
                <button class="quiz-btn" onclick="checkDrill('q3','C',true)">C. $-x^3 - 8x - 6$</button>
                <button class="quiz-btn" onclick="checkDrill('q3','D',false)">D. $-x^3 - 2x - 6$</button>
              </div>
              <div class="quiz-feedback" id="q3-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Opposite Differences',
          html: `
            <div class="callout">
              If $C(x) = A(x) - B(x)$ and $C'(x) = B(x) - A(x)$, then:<br><br>
              &bull; Both have the <strong>same degree</strong>.<br>
              &bull; Every coefficient of $C'(x)$ is the <strong>opposite</strong> of $C(x)$.
            </div>
            <div class="quiz-box" id="q4">
              <div class="quiz-question">Quick Check: If $A - B = 3x^2 - 5x + 2$, what is $B - A$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q4','A',false)">A. $3x^2 - 5x + 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q4','B',true)">B. $-3x^2 + 5x - 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q4','C',false)">C. $-3x^2 - 5x + 2$</button>
                <button class="quiz-btn" onclick="checkDrill('q4','D',false)">D. $3x^2 + 5x - 2$</button>
              </div>
              <div class="quiz-feedback" id="q4-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Unknown Polynomials',
      badge: '1 STEP',
      steps: [
        {
          title: 'Solve for a Missing Polynomial',
          html: `
            <div class="callout">
              <strong>Addition rule:</strong> If $A + B = P$, then $B = P - A$.<br>
              <strong>Subtraction rule:</strong> If $A - C = D$, then $C = A - D$.<br>
              <strong>Sum root rule:</strong> If $a$ is a root of $A$ and $B$, then $a$ is a root of $A + B$.
            </div>
            <p class="intro">Example: If $A = x^4 - 3x^2 - 2x + 1$ and $A - C = x^3$, then $C = A - x^3 = x^4 - x^3 - 3x^2 - 2x + 1$.</p>
            <div class="quiz-box" id="q5">
              <div class="quiz-question">Quick Check: If $Q + R = P$, which formula finds $R$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q5','A',false)">A. $R = Q + P$</button>
                <button class="quiz-btn" onclick="checkDrill('q5','B',false)">B. $R = Q - P$</button>
                <button class="quiz-btn" onclick="checkDrill('q5','C',true)">C. $R = P - Q$</button>
                <button class="quiz-btn" onclick="checkDrill('q5','D',false)">D. $R = -P - Q$</button>
              </div>
              <div class="quiz-feedback" id="q5-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 4: Real-World Practice',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Step 1: Area Difference (Pool & Plot)',
          html: `
            <p class="intro">Subtract the pool area from the full land plot area to find the surrounding land area.</p>
            <img src="/images/geometry/alg7_pool_area.svg" alt="Pool inside rectangular land plot" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="q6">
              <div class="quiz-question">Quick Check: What is the land area around the pool?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q6','A',false)">A. $3x^2 + 65x + 585$</button>
                <button class="quiz-btn" onclick="checkDrill('q6','B',false)">B. $-3x^2 + 65x + 9$</button>
                <button class="quiz-btn" onclick="checkDrill('q6','C',true)">C. $-3x^2 + 65x + 585$</button>
                <button class="quiz-btn" onclick="checkDrill('q6','D',false)">D. $65x - 3x^2$</button>
              </div>
              <div class="quiz-feedback" id="q6-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Temperature Formula',
          html: `
            <div class="callout">
              To convert $x^\\circ\\text{C}$ to Fahrenheit:<br><br>
              $$T(x) = 1.8x + 32$$<br>
              Example: $0^\\circ\\text{C} \\implies T(0) = 32^\\circ\\text{F}$.
            </div>
            <div class="quiz-box" id="q7">
              <div class="quiz-question">Quick Check: Convert $35^\\circ\\text{C}$ to Fahrenheit.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q7','A',false)">A. $63^\\circ\\text{F}$</button>
                <button class="quiz-btn" onclick="checkDrill('q7','B',false)">B. $85^\\circ\\text{F}$</button>
                <button class="quiz-btn" onclick="checkDrill('q7','C',false)">C. $92^\\circ\\text{F}$</button>
                <button class="quiz-btn" onclick="checkDrill('q7','D',true)">D. $95^\\circ\\text{F}$</button>
              </div>
              <div class="quiz-feedback" id="q7-fb"></div>
            </div>`
        },
        {
          title: 'Step 3: Catch-Up Motion Problem',
          html: `
            <p class="intro">A bus at $60\\text{ km/h}$ starts $25\\text{ min}$ ($\\frac{5}{12}\\text{ h}$) before a car at $85\\text{ km/h}$. Compare their distances using $f(x) = K(x) - D(x)$.</p>
            <img src="/images/geometry/alg7_catchup_motion.svg" alt="Catch-up motion diagram" style="width:100%;max-width:560px;display:block;margin:10px auto;">
            <div class="quiz-box" id="q8">
              <div class="quiz-question">Quick Check: What does the root $x = 1$ of $f(x) = 25 - 25x$ mean?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('q8','A',false)">A. The bus stops after 1 km</button>
                <button class="quiz-btn" onclick="checkDrill('q8','B',true)">B. The car catches the bus in 1 h</button>
                <button class="quiz-btn" onclick="checkDrill('q8','C',false)">C. Both vehicles drive 1 km</button>
                <button class="quiz-btn" onclick="checkDrill('q8','D',false)">D. The car is 25 km behind</button>
              </div>
              <div class="quiz-feedback" id="q8-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
