/* Grade 7 Math (09 Dec 2026) — Chapter VI, Lesson 20: Proportions
   Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 09 DEC 2026',
    title: 'Chapter VI · Lesson 20: Proportions',
    subtitle: 'Identify proportions · Cross-product property · Build 4 proportions · Solve for x',
    badge: '4 PARTS · MICRO-STEPS'
  },
  explanations: {
    mc1: 'A proportion is an equality of two ratios $\\dfrac{a}{b} = \\dfrac{c}{d}$, where $a, b, c, d$ can be any rational numbers (not only integers).',
    mc2: '$10:15 = \\dfrac{2}{3}$ and $\\dfrac{2}{7}:\\dfrac{3}{7} = \\dfrac{2}{7} \\cdot \\dfrac{7}{3} = \\dfrac{2}{3}$. Since both equal $\\dfrac{2}{3}$, they form a proportion.',
    mc3: 'Cross-products: $6 \\cdot 1.2 = 7.2$ and $9 \\cdot 0.8 = 7.2$. Equal cross-products confirm a valid proportion.',
    mc4: 'From $2 \\cdot 45 = 6 \\cdot 15$, swapping terms gives $\\dfrac{2}{6} = \\dfrac{15}{45}$, $\\dfrac{2}{15} = \\dfrac{6}{45}$, $\\dfrac{45}{6} = \\dfrac{15}{2}$, and $\\dfrac{45}{15} = \\dfrac{6}{2}$.',
    mc5: 'Cross-multiply: $4x = 6 \\cdot (-3) = -18 \\implies x = \\dfrac{-18}{4} = -4.5$.',
    mc6: 'Cross-multiply: $15x = 5 \\cdot (-20) = -100 \\implies x = \\dfrac{-100}{15} = -\\dfrac{20}{3}$.',
    mc7: '$\\dfrac{14}{x} = \\dfrac{2}{3} \\implies x = \\dfrac{14 \\cdot 3}{2} = 21\\text{ cm}$.',
    mc8: 'Total work is constant: $14 \\cdot 18 = 12 \\cdot x \\implies x = \\dfrac{252}{12} = 21$ tractors.'
  },
  stations: [
    {
      title: 'Part 1: What Is a Proportion?',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Definition of a Proportion',
          html: `
            <p class="intro">A <strong>proportion</strong> is an equation stating that two ratios are equal: $\\dfrac{a}{b} = \\dfrac{c}{d}$ (also written $a : b = c : d$).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0912_flag_ratio.svg" alt="Two flags with equal 2:3 ratio"></div>
            <div class="callout"><strong>Key Distinction:</strong> A proportion can use decimals or fractions (like $0.8 : 1.2$), not only whole-number fractions.</div>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Is a proportion ONLY an equality between two integer fractions?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. Yes, only integers are allowed</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. No, any rational ratios work</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. Only positive integers work</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. Decimals are never allowed</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Simplify Ratios to Integers',
          html: `
            <p class="intro">To test if two ratios form a proportion, simplify each ratio to a <strong>reduced integer ratio</strong> and compare.</p>
            <div class="callout"><strong>Example (SGK):</strong> $10 : 15 = \\dfrac{2}{3}$ and $\\dfrac{2}{7} : \\dfrac{3}{7} = \\dfrac{2}{7} \\cdot \\dfrac{7}{3} = \\dfrac{2}{3} \\implies 10 : 15 = \\dfrac{2}{7} : \\dfrac{3}{7}$.</div>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check: Which ratio equals $10 : 15$ to form a valid proportion?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. $3 : 2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. $0.4 : 0.9$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. $\\dfrac{2}{7} : \\dfrac{3}{7}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. $4 : 10$</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 2: Cross-Product Property',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Multiply Across the Diagonals',
          html: `
            <p class="intro"><strong>Property 1:</strong> If $\\dfrac{a}{b} = \\dfrac{c}{d}$, then the cross-products are equal: <strong>$a \\cdot d = b \\cdot c$</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0912_cross_product.svg" alt="Cross-product diagram"></div>
            <div class="interactive-sandbox">
              <strong>Cross-Product Tester ($a/b$ vs. $c/d$):</strong>
              <label for="aSlider">Adjust $a$: <span id="aVal">6</span> (with $b=9, c=0.8, d=1.2$)</label>
              <input id="aSlider" type="range" min="1" max="12" step="1" value="6">
              <p id="crossOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check: For $\\dfrac{6}{9} = \\dfrac{0.8}{1.2}$, what is the common cross-product value?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',true)">A. $7.2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',false)">B. $5.4$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. $4.8$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. $10.8$</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('aSlider');
            const av = document.getElementById('aVal');
            const out = document.getElementById('crossOut');
            function upd() {
              const a = Number(sl.value);
              av.textContent = a;
              const lhs = Number((a * 1.2).toFixed(2));
              const rhs = 7.2;
              const ok = Math.abs(lhs - rhs) < 1e-9;
              out.style.color = ok ? '#059669' : '#DC2626';
              out.textContent = `${a} × 1.2 = ${lhs} vs. 9 × 0.8 = ${rhs} → ${ok ? 'PROPORTION!' : 'Not equal'}`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 2: Build 4 Proportions from One Product',
          html: `
            <p class="intro"><strong>Property 2:</strong> If $a \\cdot d = b \\cdot c$ ($a, b, c, d \\neq 0$), you can write <strong>4 valid proportions</strong> by swapping diagonal terms.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0912_four_proportions.svg" alt="Four proportions from 2 times 45 equals 6 times 15"></div>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check: Which proportion is NOT valid from $2 \\cdot 45 = 6 \\cdot 15$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',false)">A. $\\dfrac{2}{6} = \\dfrac{15}{45}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',false)">B. $\\dfrac{45}{6} = \\dfrac{15}{2}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',true)">C. $\\dfrac{2}{45} = \\dfrac{6}{15}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',false)">D. $\\dfrac{45}{15} = \\dfrac{6}{2}$</button>
              </div>
              <div class="quiz-feedback" id="mc4-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 3: Finding an Unknown Term (x)',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Solving When x Is in the Numerator',
          html: `
            <p class="intro">From $\\dfrac{a}{b} = \\dfrac{c}{d}$, multiply the diagonal pair without $x$ and divide by the remaining term: <strong>$a = \\dfrac{b \\cdot c}{d}$</strong>.</p>
            <div class="callout"><strong>Worked Example (SGK 6.3a):</strong> $\\dfrac{x}{6} = \\dfrac{-3}{4} \\implies x = \\dfrac{6 \\cdot (-3)}{4} = \\dfrac{-18}{4} = -4.5$.</div>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check: Solve $\\dfrac{x}{6} = \\dfrac{-3}{4}$ for $x$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. $x = -2$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',true)">B. $x = -4.5$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',false)">C. $x = 4.5$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',false)">D. $x = -8$</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Solving When x Is in the Denominator',
          html: `
            <p class="intro">When $x$ is on the bottom, still use cross-multiplication: $\\dfrac{a}{x} = \\dfrac{c}{d} \\implies x = \\dfrac{a \\cdot d}{c}$.</p>
            <div class="callout"><strong>Worked Example (SGK 6.3b):</strong> $\\dfrac{5}{x} = \\dfrac{15}{-20} \\implies x = \\dfrac{5 \\cdot (-20)}{15} = -\\dfrac{20}{3}$.</div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check: Solve $\\dfrac{5}{x} = \\dfrac{15}{-20}$ for $x$.</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. $x = -\\dfrac{3}{20}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',false)">B. $x = \\dfrac{20}{3}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',false)">C. $x = -12$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',true)">D. $x = -\\dfrac{20}{3}$</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Part 4: Real-Life Applications',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Scale Models & Direct Proportions',
          html: `
            <p class="intro">Use proportions to check <strong>scale drawings</strong> (maps, stadiums, flags) and scale up recipes or mixtures.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0912_stadium_scale.svg" alt="Stadium field vs scale drawing"></div>
            <div class="quiz-box" id="mc7">
              <div class="quiz-question">Quick Check (SGK Ex. 2): A paper flag has width $14\\text{ cm}$ and standard width-to-length ratio $2 : 3$. What is its length?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc7','A',false)">A. $18\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','B',false)">B. $28\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','C',true)">C. $21\\text{ cm}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','D',false)">D. $24\\text{ cm}$</button>
              </div>
              <div class="quiz-feedback" id="mc7-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Garden Area & Constant-Work Products',
          html: `
            <p class="intro">For area ratios, write sides as $2k$ and $5k$. For constant work (machines $\\times$ days), equate products: $14 \\cdot 18 = 12 \\cdot x$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0912_garden_ratio.svg" alt="Rectangular garden with 2:5 ratio and 160 square meter area"></div>
            <div class="quiz-box" id="mc8">
              <div class="quiz-question">Quick Check (SGK 6.6): $18$ tractors plow a field in $14$ days. How many tractors are needed to finish in $12$ days?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc8','A',false)">A. $15$ tractors</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','B',true)">B. $21$ tractors</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','C',false)">C. $24$ tractors</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','D',false)">D. $16$ tractors</button>
              </div>
              <div class="quiz-feedback" id="mc8-fb"></div>
            </div>`
        }
      ]
    }
  ]
};
