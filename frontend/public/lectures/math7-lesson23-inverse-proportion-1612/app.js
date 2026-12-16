/* Grade 7 Math (16 Dec 2026) — Chapter VI, Lesson 23: Inversely Proportional Quantities
   Concise Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 16 DEC 2026',
    title: 'Chapter VI · Lesson 23: Inversely Proportional Quantities',
    subtitle: 'Formula y = a/x · Constant Product · Inverse Ratios · Step-by-Step Word Problems',
    badge: '3 PARTS · CONCISE'
  },
  explanations: {
    mc1: 'Inverse proportionality has the form $y = \\dfrac{a}{x}$ ($a \\neq 0$). Here $y = \\dfrac{-12}{x}$ matches with $a = -12$.',
    mc2: 'Compute $a = xy = 4 \\cdot 15 = 60$. When $x = 6$, $y = \\dfrac{60}{6} = 10$.',
    mc3: 'Check $xy$ for each pair: $3\\cdot 160 = 480$, $6\\cdot 80 = 480$, $16\\cdot 30 = 480$, $24\\cdot 20 = 480$. Constant product $a = 480$.',
    mc4: 'Workers and days are inversely proportional: $30 \\cdot 8 = 40 \\cdot x \\implies x = 6$ h. Time saved is $8 - 6 = 2$ hours.',
    mc5: 'Divide $4x = 3y = 2z$ by $\\text{LCM}(4,3,2) = 12$ to get $\\dfrac{x}{3} = \\dfrac{y}{4} = \\dfrac{z}{6}$.',
    mc6: 'From $2x = 3y = 4z$, divide by $12$: $\\dfrac{x}{6} = \\dfrac{y}{4} = \\dfrac{z}{3} = \\dfrac{52}{13} = 4 \\implies x = 24$ workers.'
  },
  stations: [
    {
      title: 'Part 1: Definition & Constant',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: The Formula y = a/x',
          html: `
            <p class="intro">If <strong>$y = \\dfrac{a}{x}$</strong> ($a \\neq 0$), then $y$ is <strong>inversely proportional</strong> to $x$ with constant $a = xy$. As $x$ multiplies by $k$, $y$ divides by $k$.</p>
            <div class="interactive-sandbox">
              <strong>Live Explorer ($t = \\dfrac{180}{v}$, constant distance $180\\text{ km}$):</strong>
              <label for="vSlider">Speed $v$: <span id="vVal">60</span> km/h</label>
              <input id="vSlider" type="range" min="30" max="120" step="10" value="60">
              <p id="tOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Which formula shows $y$ is inversely proportional to $x$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. $y = -12x$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. $y = \\dfrac{-12}{x}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. $y = x - 12$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. $y = \\dfrac{x}{12}$</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('vSlider');
            const vv = document.getElementById('vVal');
            const out = document.getElementById('tOut');
            function upd() {
              const v = Number(sl.value);
              const t = (180 / v).toFixed(2).replace(/\.00$/, '');
              vv.textContent = v;
              out.textContent = `Time t = 180 / ${v} = ${t} h  (Product v × t = 180)`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 2: Finding a, y, and x (Worked Example)',
          html: `
            <p class="intro"><strong>Symmetry:</strong> If $y = \\dfrac{a}{x}$, then $x = \\dfrac{a}{y}$. Both $x$ and $y$ share the <strong>same constant $a = xy$</strong>.</p>
            <div class="callout">
              <strong>Worked Example:</strong> Suppose $x$ and $y$ are inversely proportional, and when $x = 2$, $y = -4$.<br>
              <strong>Step 1 (Find $a$):</strong> $a = xy = 2 \\cdot (-4) = -8 \\implies y = \\dfrac{-8}{x}$.<br>
              <strong>Step 2 (Find $y$ at $x = 4$):</strong> $y = \\dfrac{-8}{4} = -2$.<br>
              <strong>Step 3 (Find $x$ at $y = 0.5$):</strong> $x = \\dfrac{-8}{0.5} = -16$.
            </div>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check: $x$ and $y$ are inversely proportional with $x = 4, y = 15$. Find $y$ when $x = 6$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. $8$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. $9$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. $10$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. $12$</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Key Properties',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Constant Product in Tables',
          html: `
            <p class="intro"><strong>Property 1:</strong> The product of corresponding values is always constant: <strong>$x_1 y_1 = x_2 y_2 = x_3 y_3 = \\dots = a$</strong>.</p>
            <div class="callout">
              <strong>Worked Example:</strong> Suppose $y = \\dfrac{12}{x}$. Multiply each $(x, y)$ pair:<br>
              • $x_1 = 2 \\implies y_1 = 6$ ($2 \\cdot 6 = 12$)<br>
              • $x_2 = 3 \\implies y_2 = 4$ ($3 \\cdot 4 = 12$)<br>
              • $x_3 = 4 \\implies y_3 = 3$ ($4 \\cdot 3 = 12$)
            </div>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check: Do $(3, 160), (6, 80), (16, 30), (24, 20)$ show inverse proportionality?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',true)">A. Yes, $a = 480$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',false)">B. Yes, $a = 240$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. No, products differ</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. Direct proportion</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Inverse Ratio Property (Worked Example)',
          html: `
            <p class="intro"><strong>Property 2:</strong> The ratio of any two values of $y$ equals the <strong>reciprocal</strong> ratio of $x$: <strong>$\\dfrac{y_1}{y_2} = \\dfrac{x_2}{x_1}$</strong>.</p>
            <div class="callout">
              <strong>Worked Example:</strong> 4 workers build a wall in 9 days. How many days will 6 workers take?<br>
              <strong>Step 1:</strong> Let $x$ (days) be the time for 6 workers. Workers &amp; days are inversely proportional.<br>
              <strong>Step 2:</strong> Set ratio: $\\dfrac{x}{9} = \\dfrac{4}{6}$.<br>
              <strong>Step 3:</strong> Solve: $x = \\dfrac{4 \\cdot 9}{6} = 6$ days.
            </div>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check: 30 workers finish a job in 8 h. If 10 more workers join, how many hours are saved?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',false)">A. $6$ hours</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',true)">B. $2$ hours</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',false)">C. $3$ hours</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',false)">D. $4$ hours</button>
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
          title: 'Step 1: Dividing into Inversely Proportional Parts',
          html: `
            <p class="intro">When $k_1 x = k_2 y = k_3 z$, divide all terms by <strong>$\\text{LCM}(k_1, k_2, k_3)$</strong> to get an equal-ratio chain!</p>
            <div class="callout">
              <strong>Worked Example:</strong> A shopper buys 65 eggs of 3 types priced at $4, $3, and $2 each, spending the same amount on each type.<br>
              <strong>Step 1:</strong> $x + y + z = 65$ and $4x = 3y = 2z$.<br>
              <strong>Step 2 (Divide by $\\text{LCM}(4,3,2)=12$):</strong> $\\dfrac{x}{3} = \\dfrac{y}{4} = \\dfrac{z}{6} = \\dfrac{x+y+z}{3+4+6} = \\dfrac{65}{13} = 5$.<br>
              <strong>Step 3:</strong> $x = 15,\\; y = 20,\\; z = 30$ eggs.
            </div>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check: Dividing $4x = 3y = 2z$ by $\\text{LCM}(4,3,2) = 12$ gives which chain?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. $\\dfrac{x}{4} = \\dfrac{y}{3} = \\dfrac{z}{2}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',false)">B. $\\dfrac{x}{6} = \\dfrac{y}{4} = \\dfrac{z}{3}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',false)">C. $\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{z}{4}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',true)">D. $\\dfrac{x}{3} = \\dfrac{y}{4} = \\dfrac{z}{6}$</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Equal-Distance & Multi-Team Problems',
          html: `
            <p class="intro">For equal distances or equal workloads, <strong>speed $\\times$ time = const</strong> and <strong>workers $\\times$ days = const</strong>.</p>
            <div class="callout">
              <strong>Worked Example:</strong> A car drives 3 equal road segments at $60, 80, 120\\text{ km/h}$ in $3\\text{ h}$ total.<br>
              <strong>Step 1:</strong> $60x = 80y = 120z$ and $x + y + z = 3$.<br>
              <strong>Step 2 (Divide by $240$):</strong> $\\dfrac{x}{4} = \\dfrac{y}{3} = \\dfrac{z}{2} = \\dfrac{3}{9} = \\dfrac{1}{3} \\implies x = \\dfrac{4}{3}\\text{ h}$.<br>
              <strong>Step 3:</strong> Total distance $= 3 \\cdot 60 \\cdot \\dfrac{4}{3} = 240\\text{ km}$.
            </div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check: 52 workers in 3 teams finish the same job in 2, 3, and 4 days. How many in Team I?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. $12$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',false)">B. $16$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',true)">C. $24$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',false)">D. $26$</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
