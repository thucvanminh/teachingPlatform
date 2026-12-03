/* Lesson 16: Isosceles Triangles & Perpendicular Bisector of a Line Segment
   Astronaut Cadet Keithley Lake • Grade 7 Math • 03 Nov 2026 */
window.MATH7_LESSON = {
  meta: {
    cadet: 'CADET KEITHLEY LAKE · GRADE 7 MATH · 03 NOV 2026',
    title: 'Lesson 16: Isosceles Triangles & Perpendicular Bisector',
    subtitle: 'Core Theorems · Special Triangles · Equidistant Property · Geometric Proofs',
    badge: '4 STATIONS · COSMIC LAB'
  },
  explanations: {
    q1: 'In $\\triangle ABC$ with $AB = AC$, $\\widehat{B} = \\widehat{C} = \\dfrac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.',
    q2: 'An isosceles triangle with a $60^\\circ$ angle is always equilateral, so all angles are $60^\\circ$ and all sides are equal.',
    q3: 'Line (a) is both perpendicular to $AB$ and passes through the midpoint of $AB$.',
    q4: 'Since $M$ lies on the perpendicular bisector of $AB$, $MB = MA = 5\\text{ cm}$ and $\\widehat{MBA} = \\widehat{MAB} = 55^\\circ$.'
  },
  stations: [
    {
      title: 'Core Knowledge Summary',
      badge: 'CHEAT SHEET',
      subtitle: 'All essential definitions, theorems, special triangles, and formulas at a glance.',
      html: `
        <table class="proof-table">
          <thead>
            <tr>
              <th>Concept</th>
              <th>Definition &amp; Key Formula</th>
              <th>Property &amp; Converse</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Isosceles Triangle</strong><br>($\\triangle ABC$, $AB = AC$)</td>
              <td>A triangle with <strong>two equal sides</strong> (legs $AB, AC$; base $BC$; vertex $\\widehat{A}$; base angles $\\widehat{B}, \\widehat{C}$).</td>
              <td><strong>Property:</strong> $\\widehat{B} = \\widehat{C}$.<br><strong>Converse:</strong> If $\\widehat{B} = \\widehat{C}$, then $AB = AC$.</td>
            </tr>
            <tr>
              <td><strong>2. Angle Formulas</strong></td>
              <td>Vertex from base: $\\widehat{A} = 180^\\circ - 2\\widehat{B}$.</td>
              <td>Base from vertex: $\\widehat{B} = \\widehat{C} = \\dfrac{180^\\circ - \\widehat{A}}{2}$.</td>
            </tr>
            <tr>
              <td><strong>3. Equilateral Triangle</strong></td>
              <td>A triangle with <strong>three equal sides</strong> ($AB = BC = CA$).</td>
              <td>All three angles equal $60^\\circ$. An isosceles triangle with any $60^\\circ$ angle is equilateral.</td>
            </tr>
            <tr>
              <td><strong>4. Right Isosceles</strong></td>
              <td>A right triangle with <strong>two equal legs</strong> (e.g., $\\widehat{A} = 90^\\circ, AB = AC$).</td>
              <td>Both acute angles equal $45^\\circ$. Any right triangle with a $45^\\circ$ angle is right isosceles.</td>
            </tr>
            <tr>
              <td><strong>5. Perpendicular Bisector</strong></td>
              <td>Line $d \\perp AB$ at the <strong>midpoint $O$</strong> of $AB$ (also the axis of symmetry of $AB$).</td>
              <td><strong>Property:</strong> $M \\in d \\implies MA = MB$.<br><strong>Converse:</strong> $MA = MB \\implies M \\in d$.</td>
            </tr>
          </tbody>
        </table>
        <div class="card-grid" style="margin-top:1.1rem;">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">QUICK CHECK · ANGLES</span>
            <p style="margin:0.4rem 0 0;">Base angles of an isosceles triangle are always <strong>acute ($&lt; 90^\\circ$)</strong>. Only the vertex angle can be acute, right ($90^\\circ$), or obtuse ($&gt; 90^\\circ$).</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">QUICK CHECK · BISECTOR</span>
            <p style="margin:0.4rem 0 0;">To be a perpendicular bisector, a line must satisfy <strong>BOTH</strong> conditions: (1) perpendicular ($90^\\circ$) and (2) passes through the midpoint.</p>
          </div>
        </div>
      `
    },
    {
      title: 'Isosceles & Special Triangles',
      badge: 'EXPLORER',
      subtitle: 'Interactive angle simulator, triangle anatomy, and worked textbook examples.',
      html: `
        <div class="card-grid">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">ANATOMY · AB = AC</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_isosceles_anatomy.svg" alt="Isosceles Triangle Anatomy"></div>
            <p style="margin:0;">Legs $AB = AC$ meet at vertex $A$. Base angles $\\widehat{B} = \\widehat{C}$ lie opposite the equal legs.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-emerald">INTERACTIVE ANGLE SIMULATOR</span>
            <p style="margin:0.4rem 0;">Drag the vertex angle $\\widehat{A}$ to compute base angles $\\widehat{B} = \\widehat{C}$ in real time:</p>
            <label for="vertexSlider" style="display:block;font-weight:700;color:#38bdf8;margin:0.5rem 0;">Vertex Angle $\\widehat{A}$: <span id="vertexVal">40</span>°</label>
            <input id="vertexSlider" type="range" min="10" max="160" step="2" value="40" style="width:100%;accent-color:#38bdf8;">
            <p id="angleOutput" style="margin:0.75rem 0 0;font-weight:700;color:#34d399;"></p>
          </div>
        </div>
        <div class="card-grid" style="margin-top:1rem;">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">WORKED EXAMPLE 1 (SBT 4.42)</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_angle_calc_pair.svg" alt="Angle Calculation Examples"></div>
            <p style="margin:0;"><strong>Fig 1:</strong> $AB = AC, \\widehat{B} = 65^\\circ \\implies \\widehat{C} = 65^\\circ$ and $\\widehat{A} = 180^\\circ - 2(65^\\circ) = 50^\\circ$.<br><strong>Fig 2:</strong> $MN = MP, \\widehat{M} = 75^\\circ \\implies \\widehat{N} = \\widehat{P} = \\dfrac{180^\\circ - 75^\\circ}{2} = 52.5^\\circ$.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-rose">WORKED EXAMPLE 2 (SGK H.4.62)</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_equilateral_60.svg" alt="Equilateral Triangle Recognition"></div>
            <p style="margin:0;">Since $EF = DF = 4\\text{ cm}$, $\\triangle DEF$ is isosceles at $F$. Because $\\widehat{E} = 60^\\circ$, $\\widehat{D} = 60^\\circ$ and $\\widehat{F} = 60^\\circ$, so $\\triangle DEF$ is <strong>equilateral</strong> ($DE = 4\\text{ cm}$).</p>
          </div>
        </div>
        <div class="quiz-box" id="q1">
          <div class="quiz-question">Quick Check 1: Isosceles $\\triangle ABC$ ($AB = AC$) has vertex angle $\\widehat{A} = 40^\\circ$. Find $\\widehat{B}$.</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q1','A',false)">A. 40°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','B',true)">B. 70°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','C',false)">C. 80°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','D',false)">D. 100°</button>
          </div>
          <div class="quiz-feedback" id="q1-fb"></div>
        </div>
        <div class="quiz-box" id="q2">
          <div class="quiz-question">Quick Check 2: An isosceles triangle has one angle measuring $60^\\circ$. What type of triangle must it be?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q2','A',false)">A. Right triangle</button>
            <button class="quiz-btn" onclick="checkDrill('q2','B',false)">B. Obtuse triangle</button>
            <button class="quiz-btn" onclick="checkDrill('q2','C',true)">C. Equilateral triangle</button>
            <button class="quiz-btn" onclick="checkDrill('q2','D',false)">D. Scalene triangle</button>
          </div>
          <div class="quiz-feedback" id="q2-fb"></div>
        </div>
      `,
      onMount: function () {
        const slider = document.getElementById('vertexSlider');
        const vVal = document.getElementById('vertexVal');
        const out = document.getElementById('angleOutput');
        function update() {
          const a = Number(slider.value);
          const b = (180 - a) / 2;
          vVal.textContent = a;
          let type = a === 90 ? 'Right Isosceles' : a === 60 ? 'Equilateral!' : a < 90 ? 'Acute Isosceles' : 'Obtuse Isosceles';
          out.innerHTML = `Base Angles: $\\widehat{B} = \\widehat{C} = ${b}^\\circ$ · Classification: ${type}`;
          if (window.Math7LabCore) window.Math7LabCore.renderMath(out);
        }
        if (slider) { slider.oninput = update; update(); }
      }
    },
    {
      title: 'Perpendicular Bisector',
      badge: 'CONSTRUCTION',
      subtitle: 'Equidistant property, straightedge-and-compass steps, and grid verification.',
      html: `
        <div class="card-grid">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">EQUIDISTANT THEOREM</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_perp_bisector_prop.svg" alt="Perpendicular Bisector Property"></div>
            <p style="margin:0;">If $d$ is the perpendicular bisector of $AB$ at $O$ and $M \\in d$, then $\\triangle OMA = \\triangle OMB$ (SAS) $\\implies MA = MB$, and $\\triangle MAB$ is isosceles at $M$.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-emerald">COMPASS CONSTRUCTION</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_compass_bisector.svg" alt="Compass Construction"></div>
            <p style="margin:0;">1. Draw segment $AB$.<br>2. With center $A$ and radius $R &gt; \\frac{AB}{2}$, draw an arc.<br>3. With center $B$ and the <strong>same radius $R$</strong>, draw an intersecting arc at $M$ and $N$.<br>4. Line $MN$ is the perpendicular bisector of $AB$.</p>
          </div>
        </div>
        <div class="diagram-wrap" style="margin-top:1rem;"><img src="/images/geometry/math7_l16_grid_bisectors.svg" alt="Grid Bisector Recognition"></div>
        <div class="quiz-box" id="q3">
          <div class="quiz-question">Quick Check 3: In the Grid Scan above, which diagram shows line $d$ as the perpendicular bisector of $AB$?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q3','A',true)">A. Panel (a) only</button>
            <button class="quiz-btn" onclick="checkDrill('q3','B',false)">B. Panel (b) only</button>
            <button class="quiz-btn" onclick="checkDrill('q3','C',false)">C. Panel (c) only</button>
            <button class="quiz-btn" onclick="checkDrill('q3','D',false)">D. Both (a) and (c)</button>
          </div>
          <div class="quiz-feedback" id="q3-fb"></div>
        </div>
        <div class="quiz-box" id="q4">
          <div class="quiz-question">Quick Check 4: Point $M$ lies on the perpendicular bisector of $AB$. Given $MA = 5\\text{ cm}$ and $\\widehat{MAB} = 55^\\circ$, find $MB$ and $\\widehat{MBA}$.</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q4','A',false)">A. $MB = 2.5\\text{ cm}, \\widehat{MBA} = 55^\\circ$</button>
            <button class="quiz-btn" onclick="checkDrill('q4','B',true)">B. $MB = 5\\text{ cm}, \\widehat{MBA} = 55^\\circ$</button>
            <button class="quiz-btn" onclick="checkDrill('q4','C',false)">C. $MB = 5\\text{ cm}, \\widehat{MBA} = 70^\\circ$</button>
            <button class="quiz-btn" onclick="checkDrill('q4','D',false)">D. $MB = 10\\text{ cm}, \\widehat{MBA} = 35^\\circ$</button>
          </div>
          <div class="quiz-feedback" id="q4-fb"></div>
        </div>
      `
    },
    {
      title: 'Classic Proof Blueprints',
      badge: 'PROOFS',
      subtitle: 'Step-by-step proof patterns from SGK & SBT for paper-based written problems.',
      html: `
        <div class="card-grid">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">PATTERN 1 · ALTITUDES BE = CF (SGK 4.23)</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_altitudes_be_cf.svg" alt="Altitudes BE and CF"></div>
            <p style="margin:0;">Given $\\triangle ABC$ isosceles at $A$, $BE \\perp AC$, $CF \\perp AB$.<br>Consider right $\\triangle BEC$ and $\\triangle CFB$: common hypotenuse $BC$, $\\widehat{ECB} = \\widehat{FBC}$ (base angles of isosceles $\\triangle ABC$). By <strong>HA</strong>, $\\triangle BEC = \\triangle CFB \\implies BE = CF$.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">PATTERN 2 · 60° RIGHT TRIANGLE (SBT 4.47)</span>
            <div class="diagram-wrap" style="margin:0.6rem 0;"><img src="/images/geometry/math7_l16_30_60_90_bh.svg" alt="60 Degree Right Triangle"></div>
            <p style="margin:0;">Right $\\triangle ABH$ ($\\widehat{H}=90^\\circ, \\widehat{B}=60^\\circ$), extend $HB$ to $C$ with $HC = HB$.<br>$AH$ is the perpendicular bisector of $BC \\implies AB = AC \\implies \\triangle ABC$ is isosceles at $A$ with $\\widehat{B} = 60^\\circ \\implies \\triangle ABC$ is <strong>equilateral</strong>, so $BH = \\dfrac{BC}{2} = \\dfrac{AB}{2}$.</p>
          </div>
        </div>
        <div class="cosmic-card" style="margin-top:1rem;">
          <span class="cosmic-badge badge-emerald">MISSION BRIEF · PAPER-BASED PROOFS</span>
          <p style="margin:0.4rem 0 0;">In your 50-question mission today, Questions 41–50 are <strong>Written Proof Problems</strong> (from SGK 4.23–4.28 &amp; SBT 4.43–4.50). Write full, neat proofs on paper using <strong>SSS / SAS / ASA / HL / HA</strong> and the <strong>Perpendicular Bisector</strong> theorems, then upload photos of your notebook!</p>
        </div>
      `
    }
  ]
};
