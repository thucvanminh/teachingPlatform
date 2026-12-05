/* Chapter 4 General Review (Lessons 12-16): Congruent Triangles
   Astronaut Cadet Keithley Lake • Grade 7 Math • 05 Dec 2026 */
window.MATH7_LESSON = {
  meta: {
    cadet: 'CADET KEITHLEY LAKE · GRADE 7 MATH · 05 DEC 2026',
    title: 'Chapter 4 General Review (Lessons 12–16)',
    subtitle: 'Triangle Angles · SSS / SAS / ASA · Right Triangles · Isosceles & Perpendicular Bisector',
    badge: '4 STATIONS · COSMIC LAB'
  },
  explanations: {
    q1: 'In $\\triangle ABC$, $x + (x + 18^\\circ) + (x + 12^\\circ) = 180^\\circ \\implies 3x = 150^\\circ \\implies x = 50^\\circ$.',
    q2: 'The triangles share diagonal $PQ$, and have $\\widehat{RPQ} = 42^\\circ$, $\\widehat{PQR} = 180^\\circ - 42^\\circ - 80^\\circ = 58^\\circ$, so $\\triangle PQR = \\triangle PQS$ by ASA (giving $a = 4.2\\text{ cm}$ and $b = 5\\text{ cm}$).',
    q3: 'Panel (b) has common hypotenuse $HG$ and equal legs $EH = FG$ with $\\widehat{E} = \\widehat{F} = 90^\\circ$, which is Hypotenuse–Leg (HL).',
    q4: 'Since $M$ and $N$ lie on the perpendicular bisector $d$ of $PQ$, $MP = MQ$ and $NP = NQ$, so $\\triangle PMN = \\triangle QMN$ by SSS.'
  },
  stations: [
    {
      title: 'Master Summary & Mind Map',
      badge: 'MIND MAP',
      subtitle: 'Visual Chapter 4 mind map and condensed formula sheet covering Lessons 12–16.',
      html: `
        <div class="cosmic-card" style="margin-bottom:1.1rem;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:12px;flex-wrap:wrap;">
            <span class="cosmic-badge badge-cyan">CHAPTER 4 MIND MAP · LESSONS 12–16</span>
            <a href="/images/geometry/math7_ch4_mindmap.svg" target="_blank" rel="noopener" style="color:#67e8f9;font-size:13px;font-weight:700;text-decoration:none;border:1px solid #29435c;padding:4px 10px;border-radius:8px;background:#172b44;">Open Full Screen &nearr;</a>
          </div>
          <img src="/images/geometry/math7_ch4_mindmap.svg" alt="Chapter 4 Mind Map (Lessons 12 to 16)" style="width:100%;max-width:100%;height:auto;border-radius:12px;border:1px solid rgba(56,189,248,0.35);display:block;">
        </div>
        <table class="proof-table">
          <thead>
            <tr>
              <th>Lesson</th>
              <th>Core Theorem / Rule</th>
              <th>Key Formula &amp; Watch-Out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lesson 12</strong><br>Triangle Angles</td>
              <td>Sum of interior angles is $180^\\circ$. Exterior angle equals sum of two non-adjacent interior angles.</td>
              <td>$\\widehat{A}+\\widehat{B}+\\widehat{C}=180^\\circ$; Right $\\triangle$: $\\widehat{B}+\\widehat{C}=90^\\circ$; $\\widehat{ACx}=\\widehat{A}+\\widehat{B}$.</td>
            </tr>
            <tr>
              <td><strong>Lesson 13</strong><br>Congruence &amp; SSS</td>
              <td>Two triangles are congruent if corresponding sides and angles are equal. <strong>SSS</strong>: 3 pairs of equal sides.</td>
              <td>Match vertex order strictly! $\\triangle ABC = \\triangle DEF \\implies AB=DE, \\widehat{B}=\\widehat{E}$.</td>
            </tr>
            <tr>
              <td><strong>Lesson 14</strong><br>SAS &amp; ASA</td>
              <td><strong>SAS</strong>: 2 sides and the <em>included</em> angle.<br><strong>ASA</strong>: 1 side and the 2 <em>adjacent</em> angles.</td>
              <td>Angle must sit <strong>between</strong> the two sides for SAS (SSA is NOT a valid test!).</td>
            </tr>
            <tr>
              <td><strong>Lesson 15</strong><br>Right Triangles</td>
              <td>4 criteria: <strong>LL</strong> (two legs), <strong>LA</strong> (leg + adjacent acute angle), <strong>HA</strong> (hypotenuse + acute angle), <strong>HL</strong> (hypotenuse + leg).</td>
              <td>Always state which vertex has the $90^\\circ$ right angle before applying HL or HA.</td>
            </tr>
            <tr>
              <td><strong>Lesson 16</strong><br>Isosceles &amp; Bisector</td>
              <td>Isosceles ($AB=AC \\iff \\widehat{B}=\\widehat{C}$). Equilateral: 3 equal sides ($60^\\circ$ each). Perpendicular bisector $d \\perp AB$ at midpoint $O$.</td>
              <td>$M \\in d \\iff MA = MB$. An isosceles triangle with any $60^\\circ$ angle is <strong>equilateral</strong>.</td>
            </tr>
          </tbody>
        </table>
        <div class="card-grid" style="margin-top:1.1rem;">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">CONGRUENCE QUICK CHECK</span>
            <p style="margin:0.4rem 0 0;">Valid general tests: <strong>SSS, SAS, ASA</strong>. Valid right-triangle shortcuts: <strong>LL, LA, HA, HL</strong>. Invalid tests: <strong>AAA</strong> and <strong>SSA</strong>.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">PROOF STRATEGY</span>
            <p style="margin:0.4rem 0 0;">Always look for <strong>hidden equalities</strong>: shared sides, vertical angles, linear pairs, midpoint halves, and base angles of isosceles triangles.</p>
          </div>
        </div>
      `
    },
    {
      title: 'Angles & Congruence (L12–L14)',
      badge: 'SIMULATOR',
      subtitle: 'Interactive triangle classifier plus algebraic angle and SSS / SAS / ASA visual models.',
      html: `
        <div class="card-grid">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-emerald">INTERACTIVE ANGLE CLASSIFIER</span>
            <p style="margin:0.4rem 0;">Adjust $\\widehat{A}$ and $\\widehat{B}$ to calculate $\\widehat{C}$, exterior angle at $C$, and triangle type:</p>
            <label for="angA" style="display:block;font-weight:700;color:#38bdf8;margin:0.35rem 0;">Angle $\\widehat{A}$: <span id="valA">50</span>°</label>
            <input id="angA" type="range" min="15" max="120" step="5" value="50" style="width:100%;accent-color:#38bdf8;">
            <label for="angB" style="display:block;font-weight:700;color:#a78bfa;margin:0.35rem 0;">Angle $\\widehat{B}$: <span id="valB">40</span>°</label>
            <input id="angB" type="range" min="15" max="120" step="5" value="40" style="width:100%;accent-color:#a78bfa;">
            <p id="triOut" style="margin:0.65rem 0 0;font-weight:700;color:#34d399;"></p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">ALGEBRAIC ANGLES (L12)</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_alg_triangles.svg" alt="Algebraic Triangle Angles"></div>
            <p style="margin:0;">Set the sum of all three expressions equal to $180^\\circ$ to solve for $x$ or $y$.</p>
          </div>
        </div>
        <div class="card-grid" style="margin-top:1rem;">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">SSS KITE PATTERN (L13)</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_sss_kite.svg" alt="SSS Kite"></div>
            <p style="margin:0;">$PR=PS$, $QR=QS$, common $PQ \\implies \\triangle PQR = \\triangle PQS$ (SSS), so $\\widehat{PSQ} = \\widehat{PRQ} = 180^\\circ - 38^\\circ - 62^\\circ = 80^\\circ$.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-rose">ASA SPLIT QUAD (L14)</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_sas_asa_quad.svg" alt="ASA Split Quad"></div>
            <p style="margin:0;">Find $y = 180^\\circ - 42^\\circ - 80^\\circ = 58^\\circ$ and $x = 180^\\circ - 58^\\circ - 80^\\circ = 42^\\circ \\implies \\triangle PQR = \\triangle PQS$ (ASA).</p>
          </div>
        </div>
        <div class="quiz-box" id="q1">
          <div class="quiz-question">Quick Check 1: In Triangle 1 above ($x, x+18^\\circ, x+12^\\circ$), what is the value of $x$?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q1','A',false)">A. 45°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','B',true)">B. 50°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','C',false)">C. 55°</button>
            <button class="quiz-btn" onclick="checkDrill('q1','D',false)">D. 60°</button>
          </div>
          <div class="quiz-feedback" id="q1-fb"></div>
        </div>
        <div class="quiz-box" id="q2">
          <div class="quiz-question">Quick Check 2: In the ASA Split Quad above, what are the side lengths $a$ and $b$?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q2','A',true)">A. $a = 4.2\\text{ cm},\\; b = 5\\text{ cm}$</button>
            <button class="quiz-btn" onclick="checkDrill('q2','B',false)">B. $a = 5\\text{ cm},\\; b = 4.2\\text{ cm}$</button>
            <button class="quiz-btn" onclick="checkDrill('q2','C',false)">C. $a = 4.2\\text{ cm},\\; b = 4.2\\text{ cm}$</button>
            <button class="quiz-btn" onclick="checkDrill('q2','D',false)">D. $a = 5\\text{ cm},\\; b = 5\\text{ cm}$</button>
          </div>
          <div class="quiz-feedback" id="q2-fb"></div>
        </div>
      `,
      onMount: function () {
        const sA = document.getElementById('angA');
        const sB = document.getElementById('angB');
        const vA = document.getElementById('valA');
        const vB = document.getElementById('valB');
        const out = document.getElementById('triOut');
        function update() {
          const a = Number(sA.value);
          let b = Number(sB.value);
          if (a + b >= 170) { b = 170 - a; sB.value = b; }
          const c = 180 - a - b;
          const extC = a + b;
          vA.textContent = a;
          vB.textContent = b;
          const maxAng = Math.max(a, b, c);
          const kind = maxAng === 90 ? 'Right Triangle' : maxAng > 90 ? 'Obtuse Triangle' : 'Acute Triangle';
          out.innerHTML = `$\\widehat{C} = ${c}^\\circ$ · Exterior at $C = ${extC}^\\circ$ · Type: <strong>${kind}</strong>`;
          if (window.Math7LabCore) window.Math7LabCore.renderMath(out);
        }
        if (sA && sB) { sA.oninput = update; sB.oninput = update; update(); }
      }
    },
    {
      title: 'Right, Isosceles & Bisector (L15–L16)',
      badge: 'TOOLKIT',
      subtitle: 'Master the 4 right-triangle tests, isosceles angle formulas, and perpendicular bisector symmetry.',
      html: `
        <div class="diagram-wrap"><img src="/images/geometry/math7_ch4_rev_right_panels.svg" alt="Right Triangle Congruence 4 Panels"></div>
        <div class="card-grid" style="margin-top:1rem;">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">ISOSCELES ANGLE SCANNER (L16)</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_isosceles_angles.svg" alt="Isosceles Angle Scanner"></div>
            <p style="margin:0;"><strong>Fig A:</strong> $x = 180^\\circ - 2(68^\\circ) = 44^\\circ$.<br><strong>Fig B:</strong> $y = \\dfrac{180^\\circ - 84^\\circ}{2} = 48^\\circ$.</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-emerald">PERPENDICULAR BISECTOR AXIS (L16)</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_perp_bisector.svg" alt="Perpendicular Bisector Axis"></div>
            <p style="margin:0;">Line $d \\perp PQ$ at midpoint $O$. Every point $M, N \\in d$ satisfies $MP = MQ$ and $NP = NQ$. If $OM = ON$, then $\\triangle PMN$ is also isosceles at $P$!</p>
          </div>
        </div>
        <div class="quiz-box" id="q3">
          <div class="quiz-question">Quick Check 3: In Panel (b) of the Right Triangle Scan above, which criterion proves $\\triangle EHG = \\triangle FGH$?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q3','A',false)">A. Two Legs (LL)</button>
            <button class="quiz-btn" onclick="checkDrill('q3','B',false)">B. Leg–Acute Angle (LA)</button>
            <button class="quiz-btn" onclick="checkDrill('q3','C',true)">C. Hypotenuse–Leg (HL)</button>
            <button class="quiz-btn" onclick="checkDrill('q3','D',false)">D. Hypotenuse–Acute Angle (HA)</button>
          </div>
          <div class="quiz-feedback" id="q3-fb"></div>
        </div>
        <div class="quiz-box" id="q4">
          <div class="quiz-question">Quick Check 4: In the Perpendicular Bisector Axis diagram ($d$ bisects $PQ$), which criterion proves $\\triangle PMN = \\triangle QMN$?</div>
          <div class="quiz-options">
            <button class="quiz-btn" onclick="checkDrill('q4','A',false)">A. Hypotenuse–Acute Angle (HA)</button>
            <button class="quiz-btn" onclick="checkDrill('q4','B',true)">B. Side–Side–Side (SSS)</button>
            <button class="quiz-btn" onclick="checkDrill('q4','C',false)">C. Angle–Side–Angle (ASA)</button>
            <button class="quiz-btn" onclick="checkDrill('q4','D',false)">D. Two Legs (LL)</button>
          </div>
          <div class="quiz-feedback" id="q4-fb"></div>
        </div>
      `
    },
    {
      title: 'Chapter 4 Proof Blueprints',
      badge: 'PROOFS',
      subtitle: 'Three classic multi-step proof patterns to prepare you for Sector 8 (Questions 43–50).',
      html: `
        <div class="card-grid">
          <div class="cosmic-card">
            <span class="cosmic-badge badge-cyan">BLUEPRINT 1 · CROSSED BEAMS</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_crossed_oa_ob.svg" alt="Crossed Beams Proof"></div>
            <p style="margin:0;">Given $OP=OQ, OR=OS$:<br>1. $\\triangle POR = \\triangle QOS$ (SAS via vertical angles at $O$) $\\implies PR = QS$.<br>2. Also $PS = PO+OS = QO+OR = QR$, common $RS \\implies \\triangle PRS = \\triangle QSR$ (SSS).</p>
          </div>
          <div class="cosmic-card">
            <span class="cosmic-badge badge-amber">BLUEPRINT 2 · 30°-60°-90° SPLIT</span>
            <div class="diagram-wrap" style="margin:0.5rem 0;"><img src="/images/geometry/math7_ch4_rev_30_60_90_median.svg" alt="30-60-90 Split"></div>
            <p style="margin:0;">Right $\\triangle PQR$ ($\\widehat{P}=90^\\circ, \\widehat{Q}=60^\\circ, \\widehat{KPR}=30^\\circ$):<br>1. $\\widehat{R} = 30^\\circ = \\widehat{KPR} \\implies \\triangle KPR$ is isosceles at $K$ ($KP = KR$).<br>2. $\\widehat{QPK} = 60^\\circ, \\widehat{Q} = 60^\\circ \\implies \\triangle PQK$ is equilateral ($KQ = KP = KR \\implies K$ is midpoint of $QR$).</p>
          </div>
        </div>
        <div class="cosmic-card" style="margin-top:1rem;">
          <span class="cosmic-badge badge-emerald">50-QUESTION MISSION BRIEFING</span>
          <p style="margin:0.4rem 0 0;">Your Chapter 4 General Review Mission spans all <strong>8 Planetary Sectors</strong> (50 questions, 0.2 points each = 10.00 points): <strong>Q1–Q42</strong> test rapid angle telemetry, congruence matching, and special triangles; <strong>Q43–Q50</strong> are full written proof problems—write clean step-by-step proofs on paper and upload photos of your work!</p>
        </div>
      `
    }
  ]
};
