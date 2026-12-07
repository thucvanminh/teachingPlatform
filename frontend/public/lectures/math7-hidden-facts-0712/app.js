/* Grade 7 Math (07 Dec 2026) — Spotting Hidden Facts (SSS/SAS/ASA) & Chapter 4 (L12-L16)
   Ultra-Minimalist Micro-Step Cards (45-60s per step) for Keithley Lake */
window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 MATH · KEITHLEY LAKE · 07 DEC 2026',
    title: 'Spotting Hidden Facts (SSS · SAS · ASA) & Chapter 4',
    subtitle: 'One hidden fact per step · Reveal & check in 60 seconds',
    badge: '4 PARTS · MICRO-STEPS'
  },
  explanations: {
    mc1: 'Side $AC$ belongs to both $\\triangle ABC$ and $\\triangle ADC$, so $AC$ is the shared side ($\\text{SSS}$).',
    mc2: 'Lines $AD$ and $BC$ cross at $O$, so vertical angles $\\widehat{AOB} = \\widehat{DOC}$ give $\\text{SAS}$.',
    mc3: 'Both $\\triangle ABE$ and $\\triangle ACD$ share the exact same corner angle $\\widehat{A}$ ($\\text{SAS}$).',
    mc4: '"Midpoint of $BC$" means $MB = MC$. With $AB = AC$ and shared $AM$, we get $\\text{SSS}$.',
    mc5: '$AB \\parallel CD$ makes alternate interior (Z) angles $\\widehat{BAC} = \\widehat{DCA}$. With $AB=CD$ and shared $AC$, we get $\\text{SAS}$.',
    mc6: 'In $\\triangle DEF$, the marked angle $\\widehat{E}$ is NOT between $DE$ and $DF$ — that is $\\text{SSA}$ (invalid).',
    mc7: 'In $\\triangle ABC$, $\\widehat{C} = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ$. In $\\triangle DEF$, $\\widehat{E} = 68^\\circ$. So $\\triangle ABC = \\triangle DEF$ by $\\text{ASA}$.',
    mc8: 'Both right triangles share hypotenuse $BC$, plus $BE = CF$, which proves congruence by $\\text{HL}$ (Hypotenuse–Leg).',
    mc9: 'Because $AB = AC$, $\\triangle ABC$ is isosceles, hiding equal base angles $\\widehat{B} = \\widehat{C}$ ($\\text{SAS}$).'
  },
  stations: [
    {
      title: 'Hidden on the Picture',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Hidden Fact #1: Shared Side',
          html: `
            <p class="intro">Two triangles touching along one edge always share that side — even with <strong>no tick marks</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_shared_side_sss.svg" alt="Shared side AC"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Fact:</strong> $AC$ is a <strong>common side</strong> ($AC = AC$). Together with $AB=AD$ and $CB=CD$, $\\triangle ABC = \\triangle ADC$ by <strong>SSS</strong>.</div></details>
            <div class="quiz-box" id="mc1">
              <div class="quiz-question">Quick Check: Which unmarked fact completes SSS for $\\triangle ABC$ and $\\triangle ADC$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc1','A',false)">A. $\\widehat{B} = \\widehat{D}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','B',true)">B. $AC$ is a shared side</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','C',false)">C. $AB \\parallel CD$</button>
                <button class="quiz-btn" onclick="checkDrill('mc1','D',false)">D. $BD$ is a shared side</button>
              </div>
              <div class="quiz-feedback" id="mc1-fb"></div>
            </div>`
        },
        {
          title: 'Hidden Fact #2: Vertical Angles (X-Shape)',
          html: `
            <p class="intro">Whenever two straight lines cross like an <strong>X</strong>, the opposite angles at the crossing point are always equal.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_vertical_sas.svg" alt="Vertical angles at O"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Fact:</strong> $\\widehat{AOB} = \\widehat{DOC}$ (vertical angles). Since this angle sits between the two equal sides, $\\triangle AOB = \\triangle DOC$ by <strong>SAS</strong>.</div></details>
            <div class="quiz-box" id="mc2">
              <div class="quiz-question">Quick Check: Which congruence test proves $\\triangle AOB = \\triangle DOC$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc2','A',false)">A. SSS</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','B',false)">B. ASA</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','C',true)">C. SAS</button>
                <button class="quiz-btn" onclick="checkDrill('mc2','D',false)">D. HL</button>
              </div>
              <div class="quiz-feedback" id="mc2-fb"></div>
            </div>`
        },
        {
          title: 'Hidden Fact #3: Shared Angle',
          html: `
            <p class="intro">When two triangles overlap at the same corner, they share that exact angle — even with <strong>no arc drawn</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_shared_angle_sas.svg" alt="Shared angle A"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Fact:</strong> $\\widehat{A}$ is a <strong>common angle</strong> for both $\\triangle ABE$ and $\\triangle ACD$. With $AB=AC$ and $AE=AD$, they are congruent by <strong>SAS</strong>.</div></details>
            <div class="quiz-box" id="mc3">
              <div class="quiz-question">Quick Check: What is the hidden equal part shared by $\\triangle ABE$ and $\\triangle ACD$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc3','A',true)">A. Common angle $\\widehat{A}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','B',false)">B. Common side $BC$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','C',false)">C. Right angle at $D$</button>
                <button class="quiz-btn" onclick="checkDrill('mc3','D',false)">D. Parallel lines $BE \\parallel CD$</button>
              </div>
              <div class="quiz-feedback" id="mc3-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Hidden in Words & Lines',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Hidden Fact #4: Clue Words in the Text',
          html: `
            <p class="intro">Always translate clue words into equal signs: <strong>Midpoint</strong> $\\to$ equal halves · <strong>Bisector</strong> $\\to$ equal angles · <strong>Perpendicular</strong> $\\to 90^\\circ$.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_midpoint_bisector.svg" alt="Midpoint M of BC"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Facts:</strong> "Midpoint $M$" gives $MB = MC$, and $AM$ is a shared side. With $AB = AC$, $\\triangle ABM = \\triangle ACM$ by <strong>SSS</strong>.</div></details>
            <div class="quiz-box" id="mc4">
              <div class="quiz-question">Quick Check: Given $AB = AC$ and $M$ is the midpoint of $BC$, why is $\\triangle ABM = \\triangle ACM$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc4','A',false)">A. ASA</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','B',true)">B. SSS</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','C',false)">C. HL</button>
                <button class="quiz-btn" onclick="checkDrill('mc4','D',false)">D. AAA</button>
              </div>
              <div class="quiz-feedback" id="mc4-fb"></div>
            </div>`
        },
        {
          title: 'Hidden Fact #5: Parallel Lines (Z-Angles)',
          html: `
            <p class="intro">Parallel arrows ($AB \\parallel CD$) plus a diagonal create equal <strong>alternate interior (Z) angles</strong>.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_parallel_z_asa.svg" alt="Parallel lines Z-angles"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Facts:</strong> $\\widehat{BAC} = \\widehat{DCA}$ (alternate interior angles) AND shared side $AC$. With $AB=CD$, $\\triangle ABC = \\triangle CDA$ by <strong>SAS</strong>.</div></details>
            <div class="quiz-box" id="mc5">
              <div class="quiz-question">Quick Check: Which hidden angle pair comes from $AB \\parallel CD$ with diagonal $AC$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc5','A',false)">A. $\\widehat{B} = \\widehat{C}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','B',false)">B. $\\widehat{A} = \\widehat{D}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','C',true)">C. $\\widehat{BAC} = \\widehat{DCA}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc5','D',false)">D. $\\widehat{BCA} = \\widehat{ACD}$</button>
              </div>
              <div class="quiz-feedback" id="mc5-fb"></div>
            </div>`
        },
        {
          title: 'Watch Out: SAS vs. SSA Trap',
          html: `
            <p class="intro">For <strong>SAS</strong>, the equal angle MUST sit right <strong>between</strong> the two equal sides.</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_trap_ssa_vs_sas.svg" alt="SAS vs SSA"></div>
            <div class="quiz-box" id="mc6">
              <div class="quiz-question">Quick Check: Which panel shows an INVALID test (SSA) that cannot prove congruence?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc6','A',false)">A. Left panel ($\\triangle ABC$)</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','B',true)">B. Right panel ($\\triangle DEF$)</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','C',false)">C. Both panels are valid</button>
                <button class="quiz-btn" onclick="checkDrill('mc6','D',false)">D. Both panels are invalid</button>
              </div>
              <div class="quiz-feedback" id="mc6-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: 'Chapter 4 Theorems (L12–L16)',
      badge: '3 STEPS',
      steps: [
        {
          title: 'Lesson 12: Find the Hidden 3rd Angle',
          html: `
            <p class="intro">If two triangles look like they have different angles, subtract from $180^\\circ$ to reveal the hidden match!</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_calc_third_angle.svg" alt="Calculate 3rd angle"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Angles:</strong> $\\widehat{C} = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ$ and $\\widehat{E} = 180^\\circ - 52^\\circ - 60^\\circ = 68^\\circ$. Now $BC=EF=6\\text{ cm}$ sits between equal angles ($68^\\circ$ and $60^\\circ$) $\\implies$ <strong>ASA</strong>.</div></details>
            <div class="quiz-box" id="mc7">
              <div class="quiz-question">Quick Check: After finding $\\widehat{C}$ and $\\widehat{E}$, which test proves $\\triangle ABC = \\triangle DEF$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc7','A',true)">A. ASA</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','B',false)">B. SSS</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','C',false)">C. HL</button>
                <button class="quiz-btn" onclick="checkDrill('mc7','D',false)">D. SSA</button>
              </div>
              <div class="quiz-feedback" id="mc7-fb"></div>
            </div>`
        },
        {
          title: 'Lesson 15: Right Triangles (Hidden Hypotenuse)',
          html: `
            <p class="intro">In right triangles, check if the two $90^\\circ$ triangles share a <strong>hypotenuse</strong> ($\\text{HL}$ / $\\text{HA}$) or a <strong>leg</strong> ($\\text{LL}$ / $\\text{LA}$).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_right_hidden_hl.svg" alt="Right triangle shared hypotenuse"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Fact:</strong> $BC$ is the <strong>shared hypotenuse</strong> opposite $\\widehat{E}=\\widehat{F}=90^\\circ$. With $BE=CF$, $\\triangle BEC = \\triangle CFB$ by <strong>HL</strong>.</div></details>
            <div class="quiz-box" id="mc8">
              <div class="quiz-question">Quick Check: Which right-triangle test proves $\\triangle BEC = \\triangle CFB$?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc8','A',false)">A. Two Legs (LL)</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','B',false)">B. Leg–Acute Angle (LA)</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','C',true)">C. Hypotenuse–Leg (HL)</button>
                <button class="quiz-btn" onclick="checkDrill('mc8','D',false)">D. Hypotenuse–Acute Angle (HA)</button>
              </div>
              <div class="quiz-feedback" id="mc8-fb"></div>
            </div>`
        },
        {
          title: 'Lesson 16: Isosceles & Perpendicular Bisector',
          html: `
            <p class="intro">Isosceles ($AB=AC$) hides equal base angles ($\\widehat{B}=\\widehat{C}$). A perpendicular bisector hides equal distances ($MP=MQ$).</p>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_isosceles_hidden_base.svg" alt="Isosceles hidden base angles"></div>
            <details><summary>Reveal Hidden Fact</summary><div class="callout"><strong>Hidden Fact:</strong> Since $AB = AC$, $\\triangle ABC$ is isosceles $\\implies \\widehat{B} = \\widehat{C}$. With $BD = CE$, $\\triangle ABD = \\triangle ACE$ by <strong>SAS</strong>.</div></details>
            <div class="quiz-box" id="mc9">
              <div class="quiz-question">Quick Check: In the diagram above ($AB=AC, BD=CE$), which hidden fact proves $\\triangle ABD = \\triangle ACE$ by SAS?</div>
              <div class="quiz-options">
                <button class="quiz-btn" onclick="checkDrill('mc9','A',false)">A. $AD = AE$ is given</button>
                <button class="quiz-btn" onclick="checkDrill('mc9','B',true)">B. Base angles $\\widehat{B} = \\widehat{C}$</button>
                <button class="quiz-btn" onclick="checkDrill('mc9','C',false)">C. Shared side $DE$</button>
                <button class="quiz-btn" onclick="checkDrill('mc9','D',false)">D. $\\widehat{A} = 90^\\circ$</button>
              </div>
              <div class="quiz-feedback" id="mc9-fb"></div>
            </div>`
        }
      ]
    },
    {
      title: '3-Step Proof Checklist',
      badge: 'SUMMARY',
      steps: [
        {
          title: 'Your 3-Step Detective Checklist',
          html: `
            <p class="intro">Use these 3 fast steps whenever a congruence proof looks missing a marker:</p>
            <div class="callout"><strong>Step 1 — List the 2 Marked Facts:</strong> Write down the equal sides/angles already shown with ticks or arcs.</div>
            <div class="callout"><strong>Step 2 — Hunt the 1 Hidden Fact:</strong> Check the 6 hiding places: (1) Shared side, (2) Vertical X-angles, (3) Shared angle, (4) Words (midpoint / bisector / $\\perp$), (5) Parallel Z-angles, (6) $180^\\circ$ sum / Isosceles / Bisector.</div>
            <div class="callout"><strong>Step 3 — Pick the Valid Rule:</strong> <strong>SSS · SAS · ASA</strong> (or <strong>LL · LA · HA · HL</strong> for right triangles). Never use <strong>SSA</strong> or <strong>AAA</strong>!</div>
            <div class="diagram-wrap"><img src="/images/geometry/math7_0712_ch4_mixed_proof.svg" alt="Guided proof example"></div>`
        }
      ]
    }
  ]
};
