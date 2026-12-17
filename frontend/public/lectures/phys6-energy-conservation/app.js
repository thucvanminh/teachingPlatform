window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 6 PHYSICS · KEITHLEY LAKE',
    title: 'Energy, Forms & Conservation',
    subtitle: 'Concise Visual Guide & Interactive Physics Simulators',
    badge: 'PHYSICS 6'
  },
  stations: [
    {
      title: 'Part 1: Energy & Transfer',
      badge: 'Core Concepts',
      steps: [
        {
          title: 'What Is Energy?',
          html: `
            <p class="intro">We cannot see energy directly, but we observe its effects in every change around us.</p>
            <div class="rule-box">
              <strong>Core Rule:</strong> Energy measures the <strong>ability to exert a force</strong>.
              <ul>
                <li><strong>More energy &rarr; stronger force</strong> (gentle wind spins a pinwheel; strong wind spins a turbine).</li>
                <li><strong>More energy &rarr; longer duration</strong> that the force can act.</li>
                <li><strong>Fuels</strong> (gasoline, oil, coal, wood) release energy as <strong>heat and light</strong> when burned.</li>
              </ul>
            </div>
            <div class="formula-card">
              <strong>SI Unit of Energy: Joule ($\\text{J}$)</strong>
              <p>$1\\text{ J}$ lifts a $1\\text{ N}$ object by $1\\text{ m}$ &nbsp;|&nbsp; $1\\text{ kJ} = 1000\\text{ J}$ &nbsp;|&nbsp; $1\\text{ cal} \\approx 4.2\\text{ J}$ &nbsp;|&nbsp; $1\\text{ kcal} = 1000\\text{ cal} \\approx 4200\\text{ J}$</p>
            </div>
          `
        },
        {
          title: 'Interactive Lab: Lifting Energy Calculator',
          html: `
            <p class="intro">Use the sliders to lift a load. Since $1\\text{ J}$ lifts $1\\text{ N}$ by $1\\text{ m}$, the lifting energy is $E = P \\times h$.</p>
            <div class="sim-box" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;">
                <div>
                  <label style="display:block;font-weight:600;margin-bottom:6px;">Load Weight ($P$): <span id="liftPVal">100</span> N</label>
                  <input id="liftPSlider" type="range" min="10" max="200" step="10" value="100" style="width:100%;">
                  <label style="display:block;font-weight:600;margin:12px 0 6px;">Height ($h$): <span id="liftHVal">7</span> m</label>
                  <input id="liftHSlider" type="range" min="1" max="12" step="0.5" value="7" style="width:100%;">
                  <div id="liftReadout" style="margin-top:14px;padding:10px 12px;background:#EFF6FF;border-radius:8px;font-weight:700;color:#1D4ED8;">
                    Energy needed: 700 J (0.70 kJ)
                  </div>
                  <p style="font-size:0.85rem;color:#475569;margin-top:8px;">Tip: Walking from the 1st floor to the 3rd floor climbs <strong>2 floors</strong> (e.g., $2 \\times 3.5\\text{ m} = 7\\text{ m}$).</p>
                </div>
                <svg id="liftSvg" viewBox="0 0 220 200" style="width:100%;max-height:200px;background:#FAF9F6;border-radius:8px;border:1px solid #e5e7eb;">
                  <line x1="20" y1="180" x2="200" y2="180" stroke="#475569" stroke-width="3"/>
                  <line x1="40" y1="20" x2="40" y2="180" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
                  <text x="28" y="182" font-size="10" fill="#64748B">0m</text>
                  <text x="22" y="28" font-size="10" fill="#64748B">12m</text>
                  <line id="liftHeightLine" x1="110" y1="180" x2="110" y2="85" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 3"/>
                  <rect id="liftBox" x="85" y="55" width="50" height="32" rx="6" fill="#3B82F6" stroke="#1E40AF" stroke-width="2"/>
                  <text id="liftBoxTxt" x="110" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">100 N</text>
                  <text id="liftHTxt" x="150" y="135" font-size="11" font-weight="700" fill="#1D4ED8">h = 7.0 m</text>
                </svg>
              </div>
            </div>
          `,
          onMount: () => {
            const pS = document.getElementById('liftPSlider');
            const hS = document.getElementById('liftHSlider');
            const update = () => {
              const p = Number(pS.value);
              const h = Number(hS.value);
              const e = p * h;
              document.getElementById('liftPVal').textContent = p;
              document.getElementById('liftHVal').textContent = h.toFixed(1);
              document.getElementById('liftReadout').textContent = `Energy needed: ${e.toFixed(0)} J (${(e / 1000).toFixed(2)} kJ)`;
              const yBottom = 180 - (h / 12) * 130;
              document.getElementById('liftBox').setAttribute('y', (yBottom - 32).toFixed(1));
              document.getElementById('liftBoxTxt').setAttribute('y', (yBottom - 12).toFixed(1));
              document.getElementById('liftBoxTxt').textContent = `${p} N`;
              document.getElementById('liftHeightLine').setAttribute('y2', yBottom.toFixed(1));
              document.getElementById('liftHTxt').setAttribute('y', ((180 + yBottom) / 2).toFixed(1));
              document.getElementById('liftHTxt').textContent = `h = ${h.toFixed(1)} m`;
            };
            pS.addEventListener('input', update);
            hS.addEventListener('input', update);
            update();
          }
        },
        {
          title: 'Two Ways Energy Transfers + Quick Check',
          html: `
            <img src="/images/physics/phys6_energy_transfer.svg" alt="Two ways energy transfers" style="width:100%;border-radius:10px;margin-bottom:14px;">
            <div class="quiz-box" id="q1">
              <p><strong>Quick Check 1:</strong> A student carries a $100\\text{ N}$ backpack from the 1st floor to the 3rd floor (each floor is $3.5\\text{ m}$ tall). How much energy is used?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q1','A',false,'From 1st to 3rd floor is 2 floors, not 1 floor.')">A. $350\\text{ J}$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q1','B',true,'Height climbed $= 2 \\\\times 3.5\\\\text{ m} = 7\\\\text{ m}$, so $E = 100 \\\\times 7 = 700\\\\text{ J}$.')">B. $700\\text{ J}$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q1','C',false,'3 floors would take you from 1st to 4th floor.')">C. $1050\\text{ J}$</button>
              </div>
              <div class="quiz-feedback" id="q1-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 2: Forms of Energy',
      badge: 'Classification',
      steps: [
        {
          title: 'The 8 Common Forms of Energy',
          html: `
            <p class="intro">Energy is classified by its source or how it appears in everyday objects.</p>
            <img src="/images/physics/phys6_energy_forms_map.svg" alt="Common forms of energy" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="rule-box">
              <strong>Watch the difference:</strong>
              <ul>
                <li><strong>Gravitational potential</strong> = object is <em>high above the ground</em> (dam water, wall clock, kite).</li>
                <li><strong>Elastic potential</strong> = object is <em>stretched, compressed, or twisted</em> (rubber band, spring).</li>
                <li><strong>Thermal energy</strong> is needed to melt ice into liquid water.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'Quick Check: Identify the Energy Form',
          html: `
            <div class="quiz-box" id="q2">
              <p><strong>Quick Check 2:</strong> Which form of energy is stored in a stretched rubber band?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q2','A',false,'Kinetic energy belongs to moving objects.')">A. Kinetic energy</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q2','B',false,'Gravitational potential energy depends on height.')">B. Gravitational potential energy</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q2','C',true,'Stretched or compressed elastic objects store elastic potential energy.')">C. Elastic potential energy</button>
              </div>
              <div class="quiz-feedback" id="q2-fb"></div>
            </div>
            <div class="quiz-box" id="q3" style="margin-top:14px;">
              <p><strong>Quick Check 3:</strong> Which form of energy is mainly stored in water behind a high hydroelectric dam?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q3','A',true,'Water held high above the ground stores gravitational potential energy.')">A. Gravitational potential energy</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q3','B',false,'Chemical energy is stored in food, batteries, and fuels.')">B. Chemical energy</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q3','C',false,'Sound energy comes from vibrating sources.')">C. Sound energy</button>
              </div>
              <div class="quiz-feedback" id="q3-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 3: Energy Transformation',
      badge: 'Flow Chains',
      steps: [
        {
          title: 'Energy Flow in Everyday Devices',
          html: `
            <p class="intro">Energy constantly transforms from one form into one or more other forms.</p>
            <img src="/images/physics/phys6_hairdryer_flow.svg" alt="Energy flow diagrams" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="rule-box">
              <strong>Key Examples to Remember:</strong>
              <ul>
                <li><strong>Rubbing hands:</strong> Kinetic &rarr; Thermal energy.</li>
                <li><strong>Clapping hands:</strong> Kinetic &rarr; Sound + Thermal energy.</li>
                <li><strong>Striking a match:</strong> Chemical &rarr; Thermal + Light energy.</li>
                <li><strong>Winding a clock:</strong> Kinetic &rarr; Elastic potential energy.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'Motion & Height Transformations + Quick Check',
          html: `
            <img src="/images/physics/phys6_basketball_energy.svg" alt="Basketball energy transformation" style="width:100%;border-radius:10px;margin-bottom:14px;">
            <div class="quiz-box" id="q4">
              <p><strong>Quick Check 4:</strong> When a hair dryer runs, electrical energy transforms mainly into which three forms?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q4','A',false,'A hair dryer does not create chemical or elastic energy.')">A. Chemical, light, and elastic</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q4','B',true,'Heating coil creates thermal energy, fan creates kinetic energy, and motor creates sound energy.')">B. Thermal, kinetic, and sound</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q4','C',false,'Gravitational potential energy is not produced by a hair dryer.')">C. Thermal, light, and potential</button>
              </div>
              <div class="quiz-feedback" id="q4-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 4: Conservation Law',
      badge: 'Interactive Sim',
      steps: [
        {
          title: 'Interactive Lab: Pendulum Conservation Simulator',
          html: `
            <div class="formula-card">
              <strong>Law of Conservation of Energy:</strong> Energy is <em>never created or destroyed</em>; it only transforms from one form to another or transfers from one object to another.
            </div>
            <div class="sim-box" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-top:12px;">
              <label style="display:block;font-weight:600;margin-bottom:6px;">Drag Pendulum Position (Left $B$ &harr; Lowest $C$ &harr; Right $A$): <span id="pendAngleLbl">0&deg; (Lowest C)</span></label>
              <input id="pendSlider" type="range" min="-60" max="60" step="2" value="0" style="width:100%;margin-bottom:10px;">
              <div style="display:flex;gap:10px;margin-bottom:12px;">
                <button type="button" id="pendFrictionBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-weight:600;">Air Resistance: OFF (Ideal)</button>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center;">
                <svg viewBox="0 0 240 165" style="width:100%;background:#FAF9F6;border-radius:8px;border:1px solid #e5e7eb;">
                  <rect x="40" y="10" width="160" height="8" rx="3" fill="#334155"/>
                  <path d="M 55 110 A 110 110 0 0 0 185 110" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 3"/>
                  <line id="pendString" x1="120" y1="18" x2="120" y2="128" stroke="#334155" stroke-width="2.5"/>
                  <circle id="pendBob" cx="120" cy="128" r="12" fill="#2563EB" stroke="#1E3A8A" stroke-width="2"/>
                  <text x="42" y="114" font-size="11" font-weight="700" fill="#6D28D9">B</text>
                  <text x="120" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">C</text>
                  <text x="192" y="114" font-size="11" font-weight="700" fill="#6D28D9">A</text>
                </svg>
                <div style="font-size:0.9rem;">
                  <div style="margin-bottom:8px;"><strong>Potential Energy:</strong> <span id="pePct">0%</span>
                    <div style="height:12px;background:#e2e8f0;border-radius:6px;overflow:hidden;"><div id="peBar" style="height:100%;width:0%;background:#7C3AED;"></div></div>
                  </div>
                  <div style="margin-bottom:8px;"><strong>Kinetic Energy:</strong> <span id="kePct">100%</span>
                    <div style="height:12px;background:#e2e8f0;border-radius:6px;overflow:hidden;"><div id="keBar" style="height:100%;width:100%;background:#2563EB;"></div></div>
                  </div>
                  <div style="margin-bottom:8px;"><strong>Thermal (Friction):</strong> <span id="thPct">0%</span>
                    <div style="height:12px;background:#e2e8f0;border-radius:6px;overflow:hidden;"><div id="thBar" style="height:100%;width:0%;background:#DC2626;"></div></div>
                  </div>
                  <div style="padding:6px 10px;background:#F0FDF4;border-radius:6px;color:#15803D;font-weight:700;">Total Energy: 100% (Always Conserved!)</div>
                </div>
              </div>
            </div>
          `,
          onMount: () => {
            const slider = document.getElementById('pendSlider');
            const fBtn = document.getElementById('pendFrictionBtn');
            let frictionOn = false;
            const update = () => {
              const deg = Number(slider.value);
              const rad = (deg * Math.PI) / 180;
              const L = 110;
              const cx = 120 + L * Math.sin(rad);
              const cy = 18 + L * Math.cos(rad);
              document.getElementById('pendString').setAttribute('x2', cx.toFixed(1));
              document.getElementById('pendString').setAttribute('y2', cy.toFixed(1));
              document.getElementById('pendBob').setAttribute('cx', cx.toFixed(1));
              document.getElementById('pendBob').setAttribute('cy', cy.toFixed(1));
              const maxH = 1 - Math.cos((60 * Math.PI) / 180);
              const hRatio = (1 - Math.cos(rad)) / maxH;
              const th = frictionOn ? 15 : 0;
              const pe = Math.round(hRatio * (100 - th));
              const ke = 100 - th - pe;
              document.getElementById('pePct').textContent = `${pe}%`;
              document.getElementById('kePct').textContent = `${ke}%`;
              document.getElementById('thPct').textContent = `${th}%`;
              document.getElementById('peBar').style.width = `${pe}%`;
              document.getElementById('keBar').style.width = `${ke}%`;
              document.getElementById('thBar').style.width = `${th}%`;
              let tag = deg === 0 ? 'Lowest C' : (deg > 0 ? 'Toward A' : 'Toward B');
              if (deg === 60) tag = 'Peak A';
              if (deg === -60) tag = 'Peak B';
              document.getElementById('pendAngleLbl').textContent = `${deg}° (${tag})`;
            };
            slider.addEventListener('input', update);
            fBtn.addEventListener('click', () => {
              frictionOn = !frictionOn;
              fBtn.textContent = frictionOn ? 'Air Resistance: ON (Real World)' : 'Air Resistance: OFF (Ideal)';
              update();
            });
            update();
          }
        },
        {
          title: 'Bouncing Ball & Real-World Check',
          html: `
            <img src="/images/physics/phys6_vertical_bounce.svg" alt="Vertical throw and bouncing ball" style="width:100%;border-radius:10px;margin-bottom:14px;">
            <div class="quiz-box" id="q5">
              <p><strong>Quick Check 5:</strong> A rubber ball dropped from $1\\text{ m}$ bounces back to only $0.7\\text{ m}$. Does this break the Law of Conservation of Energy?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q5','A',false,'Energy is never destroyed; it only changes form.')">A. Yes, 30% of the energy disappeared</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q5','B',true,'Part of the energy transformed into thermal and sound energy during impact, so total energy is conserved.')">B. No, part turned into thermal and sound energy</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q5','C',false,'Gravity does not destroy energy.')">C. Yes, gravity erased the energy</button>
              </div>
              <div class="quiz-feedback" id="q5-fb"></div>
            </div>
          `
        }
      ]
    }
  ]
};
