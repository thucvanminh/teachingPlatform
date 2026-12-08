/* Grade 7 Math (08 Dec 2026) — Chapter V (Lessons 17-19): Data, Pie Charts & Line Graphs
   Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 08 DEC 2026',
    title: 'Chapter V: Data, Pie Charts & Line Graphs (L17–L19)',
    subtitle: 'Classify data · Read & calculate pie charts · Analyze line graphs',
    badge: '4 PARTS · MICRO-STEPS'
  },
  explanations: {
    mc1: 'Measuring electric current in a circuit requires performing a scientific experiment.',
    mc2: 'Ratings (Very Hard to Very Easy) are words, not numbers, and can be ranked in order (Categorical — Ordered).',
    mc3: 'Surveying only the Football Club ignores non-athletes, so the sample is NOT representative of the whole school.',
    mc4: 'Half of a circle is always $50\\%$, and Silver and Bronze both occupy $20\\%$ (equal sectors).',
    mc5: '$30\\%$ of $200$ students is $200 \\times \\dfrac{30}{100} = 60$ students.',
    mc6: 'Total classmates $= 10 + 20 + 7 + 3 = 40$. Cats $= \\dfrac{20}{40} \\times 100\\% = 50\\%$.',
    mc7: 'The steepest jump is from Day 4 ($1.4\\text{ cm}$) to Day 5 ($2.5\\text{ cm}$), an increase of $+1.1\\text{ cm}$.',
    mc8: 'In 2021, China reached $6.30$ billion USD, passing South Korea ($5.84$ billion USD) for the first time.'
  },
  stations: [
    {
      title: 'Lesson 17: Collecting & Classifying Data',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Step 1: 4 Ways to Collect Data',
          html: `
            <p class="intro">Choose the right method: <strong>Observation</strong> (watching), <strong>Experiment</strong> (testing/measuring), <strong>Survey / Questionnaire</strong> (written form), or <strong>Interview</strong> (asking directly).</p>
            <div class="callout"><strong>Examples (SBT 5.2):</strong> Electric current $\\to$ Experiment · Daily study time $\\to$ Survey/Interview · Littering behavior $\\to$ Observation.</div>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Which method best collects data on the electric current in a series circuit?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. Interview</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. Experiment</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. Questionnaire</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. Guessing</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Classifying Data (3 Types)',
          html: `
            <p class="intro">Split data into <strong>Numerical</strong> (numbers) or <strong>Non-Numerical</strong> (words: either <em>Unordered</em> or <em>Ordered</em>).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_data_tree.svg" alt="Data classification map"></div>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check: Exam difficulty ratings (Very Hard, Hard, Medium, Easy, Very Easy) belong to which type?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. Numerical data</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. Categorical — Unordered</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. Categorical — Ordered</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. Random numbers</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`
        },
        {
          title: 'Step 3: Is the Sample Representative?',
          html: `
            <p class="intro">For a fair conclusion, your sample must represent the <strong>entire target group</strong> — not just one biased club or city.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_sample_bias.svg" alt="Biased vs representative sample"></div>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check: A PE teacher tests ONLY the Football Club to rate the fitness of the entire school. Is this representative?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',false)">A. Yes, because athletes run fast</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',true)">B. No, it excludes non-club students</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. Yes, any 20 students is enough</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. Cannot be determined</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Lesson 18: Pie Charts',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Step 1: Pie Chart Benchmarks',
          html: `
            <p class="intro">A full pie chart always equals <strong>$100\\%$</strong>. Half a circle is <strong>$50\\%$</strong>; a quarter circle is <strong>$25\\%$</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_pie_medals.svg" alt="Competition medals pie chart"></div>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check: In the medal pie chart above, which two categories share the exact same percentage?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',true)">A. Silver and Bronze ($20\\%$ each)</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',false)">B. Gold and Silver ($10\\%$ each)</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',false)">C. Gold and No Medal ($50\\%$ each)</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',false)">D. Bronze and No Medal ($20\\%$ each)</button>
              </div>
              <div class="quiz-feedback" id="mc4-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Calculate Counts from Percentages',
          html: `
            <p class="intro">Formula: $\\text{Count} = \\text{Total} \\times \\dfrac{\\text{Percent}}{100}$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_pie_freetime.svg" alt="Free-time activities pie chart"></div>
            <div class="interactive-sandbox">
              <strong>Quick Percentage Calculator (Total = 200 students):</strong>
              <label for="pctSlider">Slide percentage: <span id="pctVal">30</span>%</label>
              <input id="pctSlider" type="range" min="5" max="100" step="5" value="30">
              <p id="pctOut" style="margin:6px 0 0;font-weight:700;color:#2563eb;"></p>
            </div>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check: Out of $200$ Grade 7 students, how many prefer Playing Sports ($30\\%$)?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. 30 students</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',false)">B. 50 students</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',true)">C. 60 students</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',false)">D. 80 students</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`,
          onMount: function () {
            const sl = document.getElementById('pctSlider');
            const pv = document.getElementById('pctVal');
            const out = document.getElementById('pctOut');
            function upd() {
              const p = Number(sl.value);
              pv.textContent = p;
              out.textContent = `200 × ${p}% = ${(200 * p) / 100} students`;
            }
            if (sl) { sl.oninput = upd; upd(); }
          }
        },
        {
          title: 'Step 3: Convert Counts to Percentages',
          html: `
            <p class="intro">Formula: $\\text{Percent} = \\dfrac{\\text{Part}}{\\text{Total}} \\times 100\\%$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_pie_pets.svg" alt="Favorite pets pie chart"></div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check: Out of $40$ classmates, $20$ chose Cats. What percentage is the Cats sector?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. $20\\%$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',true)">B. $50\\%$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',false)">C. $25\\%$</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',false)">D. $40\\%$</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Lesson 19: Line Graphs',
      badge: '2 STEPS',
      steps: [
        {
          title: 'Step 1: Reading Line Graphs & Slope',
          html: `
            <p class="intro">A <strong>line graph</strong> shows how a quantity changes over <strong>time</strong>. A steeper upward segment means faster growth!</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_line_plant.svg" alt="Bean plant height line graph"></div>
            <div class="quiz-box" id="mc7">
              <div class="quiz-question">Quick Check: Between which two consecutive days did the bean plant grow the MOST?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc7','A',false)">A. Day 1 to Day 2</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','B',false)">B. Day 2 to Day 3</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','C',false)">C. Day 3 to Day 4</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','D',true)">D. Day 4 to Day 5</button>
              </div>
              <div class="quiz-feedback" id="mc7-fb"></div>
            </div>`
        },
        {
          title: 'Step 2: Comparing Two Lines (Crossovers & Trends)',
          html: `
            <p class="intro">Double line graphs let us compare two trends over time and spot the exact year one line passes the other.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0812_line_imports.svg" alt="Electronics imports line graph"></div>
            <div class="quiz-box" id="mc8">
              <div class="quiz-question">Quick Check: In which year did imports from China become GREATER than imports from South Korea?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc8','A',false)">A. 2018</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','B',false)">B. 2019</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','C',false)">C. 2020</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','D',true)">D. 2021</button>
              </div>
              <div class="quiz-feedback" id="mc8-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Chapter V Summary',
      badge: 'CHEAT SHEET',
      steps: [
        {
          title: 'Chapter V Quick Reference (Lessons 17–19)',
          html: `
            <div class="callout"><strong>Lesson 17 (Data):</strong> 3 data types: <em>Numerical</em>, <em>Categorical Unordered</em>, <em>Categorical Ordered</em>. Always check if the sample represents the full group!</div>
            <div class="callout"><strong>Lesson 18 (Pie Chart):</strong> Full circle $= 100\\%$. Count $= \\text{Total} \\times \\dfrac{\\%}{100}$ · Percent $= \\dfrac{\\text{Part}}{\\text{Total}} \\times 100\\%$.</div>
            <div class="callout"><strong>Lesson 19 (Line Graph):</strong> Horizontal axis $=$ Time · Vertical axis $=$ Quantity · Steeper slope $=$ faster increase or decrease.</div>`
        }
      ]
    }
  ]
};
