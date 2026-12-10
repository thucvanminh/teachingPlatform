/**
 * Grade 6 Physics Interactive Studio (Lessons 40, 41, 42)
 * Keithley Lake · Ultra-Minimalist ADHD-Friendly Micro-Step Deck
 */
(function () {
  'use strict';

  function quizBox(id, prompt, options) {
    const btns = options
      .map(
        (o) =>
          `<button type="button" class="quiz-btn" data-option="${o.id}" onclick="checkDrill('${id}','${o.id}',${o.ok})">${o.id}. ${o.text}</button>`
      )
      .join('');
    return `
      <div class="quiz-card" id="${id}">
        <p class="quiz-q">${prompt}</p>
        <div class="quiz-options">${btns}</div>
        <div class="quiz-feedback" id="${id}-fb"></div>
      </div>
    `;
  }

  function mountForceSlider(root) {
    const slider = root.querySelector('#forceMagSlider');
    const dirSel = root.querySelector('#forceDirSel');
    const readout = root.querySelector('#forceReadout');
    const svgBox = root.querySelector('#forceSimSvg');
    if (!slider || !dirSel || !readout || !svgBox) return;

    function draw() {
      const N = Number(slider.value);
      const segs = N / 10;
      const dir = dirSel.value;
      const len = segs * 44;
      let x1 = 110, y1 = 80, x2 = 110 + len, y2 = 80;
      let ticks = '';
      if (dir === 'right') {
        x1 = 110; y1 = 80; x2 = 110 + len; y2 = 80;
        for (let i = 1; i < segs; i++) {
          const tx = x1 + i * 44;
          ticks += `<line x1="${tx}" y1="74" x2="${tx}" y2="86" stroke="#DC2626" stroke-width="2"/>`;
        }
      } else if (dir === 'left') {
        x1 = 350; y1 = 80; x2 = 350 - len; y2 = 80;
        for (let i = 1; i < segs; i++) {
          const tx = x1 - i * 44;
          ticks += `<line x1="${tx}" y1="74" x2="${tx}" y2="86" stroke="#DC2626" stroke-width="2"/>`;
        }
      } else {
        x1 = 230; y1 = 22; x2 = 230; y2 = 22 + Math.min(len, 128);
        const step = (y2 - y1) / segs;
        for (let i = 1; i < segs; i++) {
          const ty = y1 + i * step;
          ticks += `<line x1="224" y1="${ty}" x2="236" y2="${ty}" stroke="#DC2626" stroke-width="2"/>`;
        }
      }
      const dirText =
        dir === 'right' ? 'Horizontal, left to right' : dir === 'left' ? 'Horizontal, right to left' : 'Vertical, downward';
      readout.innerHTML = `<strong>Magnitude:</strong> ${N} N &nbsp;|&nbsp; <strong>Length:</strong> ${segs} cm (Scale: 1 cm = 10 N) &nbsp;|&nbsp; <strong>Direction:</strong> ${dirText}`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 460 160" width="100%" style="max-width:460px;background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;">
          <defs>
            <marker id="simArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/>
            </marker>
          </defs>
          <circle cx="${x1}" cy="${y1}" r="5" fill="#DC2626"/>
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#DC2626" stroke-width="3.5" marker-end="url(#simArr)"/>
          ${ticks}
        </svg>
      `;
    }

    slider.addEventListener('input', draw);
    dirSel.addEventListener('change', draw);
    draw();
  }

  function mountSpringSlider(root) {
    const slider = root.querySelector('#massSlider');
    const readout = root.querySelector('#springReadout');
    const svgBox = root.querySelector('#springSimSvg');
    if (!slider || !readout || !svgBox) return;

    function draw() {
      const m = Number(slider.value);
      const l0 = 20;
      const dl = (m / 50) * 1.5;
      const l = l0 + dl;
      const yTop = 20;
      const yBottom = 80 + dl * 10;
      const turns = 7;
      let d = `M 160 ${yTop} L 160 ${yTop + 8}`;
      const step = (yBottom - yTop - 16) / turns;
      for (let i = 0; i < turns; i++) {
        d += ` L 148 ${yTop + 8 + i * step + step * 0.25} L 172 ${yTop + 8 + i * step + step * 0.75}`;
      }
      d += ` L 160 ${yBottom - 8} L 160 ${yBottom}`;
      readout.innerHTML = `<strong>Mass:</strong> ${m} g &nbsp;|&nbsp; $l_0 = 20\\text{ cm}$ &nbsp;|&nbsp; <strong>Extension:</strong> $\\Delta l = ${dl.toFixed(1)}\\text{ cm}$ &nbsp;|&nbsp; <strong>Total length:</strong> $l = ${l.toFixed(1)}\\text{ cm}$`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 320 220" width="100%" style="max-width:320px;background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;">
          <rect x="90" y="12" width="140" height="8" rx="3" fill="#475569"/>
          <line x1="80" y1="80" x2="240" y2="80" stroke="#94A3B8" stroke-dasharray="4 3"/>
          <text x="66" y="84" font-size="11" fill="#64748B" text-anchor="end">l₀=20</text>
          <path d="${d}" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
          ${m > 0 ? `<rect x="136" y="${yBottom}" width="48" height="32" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="160" y="${yBottom + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">${m} g</text>` : ''}
        </svg>
      `;
      if (window.Math7LabCore) window.Math7LabCore.renderMath(readout);
    }

    slider.addEventListener('input', draw);
    draw();
  }

  window.MATH7_LESSON = {
    meta: {
      cadet: 'GRADE 6 PHYSICS · KEITHLEY LAKE',
      title: 'Forces, Force Arrows & Spring Deformation',
      subtitle: 'Lessons 40–42 · Ultra-Minimalist Focus Guide',
      badge: 'PHYSICS 6'
    },
    explanations: {
      q1_1: 'A force is always a push or a pull from one object onto another.',
      q1_2: 'When a racket hits a tennis ball, it changes both the ball’s motion and its shape at the same time.',
      q1_3: 'Magnetic force and Earth’s gravity act across empty space without direct contact.',
      q2_1: 'Force is measured in newtons (N) using a spring balance (dynamometer).',
      q2_2: 'At scale 1 cm = 10 N, a 40 N force has length $40 \\div 10 = 4\\text{ cm}$.',
      q2_3: 'Always zero-adjust the pointer to 0 before hanging or pulling the object.',
      q3_1: 'A rubber band stretches and returns to its original shape, so it shows elastic deformation.',
      q3_2: 'Doubling the hanging mass doubles the extension: $2 \\times 1.5\\text{ cm} = 3.0\\text{ cm}$.',
      q3_3: 'Steel and brass have good elasticity; aluminum and lead bend permanently and do not spring back.',
      q4_1: 'A magnet pulling an iron nail acts across space, so it is a non-contact force.',
      q4_2: 'The arrow tail starts at the object receiving the force, and its length matches the chosen scale.',
      q4_3: 'With $l_0 = 15\\text{ cm}$ and $l = 18\\text{ cm}$, the extension is $\\Delta l = 18 - 15 = 3\\text{ cm}$.'
    },
    stations: [
      {
        title: 'Lesson 40: What is a Force?',
        badge: 'Push, Pull & Contact',
        steps: [
          {
            title: '1. Push and Pull',
            html: `
              <p class="intro">A <strong>force</strong> is a <strong>push</strong> or a <strong>pull</strong> that one object exerts on another.</p>
              <div class="formula-box">Push or Pull = Force &nbsp;·&nbsp; When A pushes or pulls B, A exerts a force on B.</div>
              ${quizBox('q1_1', 'Quick Check: A parent pushes a stroller forward, then gently pulls it to stop. Both actions are examples of:', [
                { id: 'A', text: 'Mass', ok: false },
                { id: 'B', text: 'Force', ok: true },
                { id: 'C', text: 'Length', ok: false }
              ])}
            `
          },
          {
            title: '2. Effects of a Force',
            html: `
              <p class="intro">A force can change an object’s <strong>motion</strong> (speed or direction), change its <strong>shape</strong> (deformation), or do <strong>both at once</strong>.</p>
              <ul class="clean-list">
                <li><strong>Motion:</strong> start moving, speed up, slow down, stop, or turn.</li>
                <li><strong>Shape:</strong> stretch a rubber band, squeeze a spring, flatten a ball.</li>
              </ul>
              ${quizBox('q1_2', 'Quick Check: When a tennis racket strikes a tennis ball, the force causes:', [
                { id: 'A', text: 'Only a change in speed', ok: false },
                { id: 'B', text: 'Only a change in shape', ok: false },
                { id: 'C', text: 'Both motion change and deformation', ok: true }
              ])}
            `
          },
          {
            title: '3. Contact vs. Non-Contact Forces',
            html: `
              <p class="intro"><strong>Contact forces</strong> need direct touch. <strong>Non-contact forces</strong> act across empty space (gravity, magnetism).</p>
              <img src="/images/physics/contact-vs-noncontact.svg" alt="Contact vs Non-Contact Force" style="width:100%;max-width:540px;display:block;margin:12px auto;border-radius:10px;">
              ${quizBox('q1_3', 'Quick Check: Which pair contains ONLY non-contact forces?', [
                { id: 'A', text: 'Magnetic force and Earth’s gravity', ok: true },
                { id: 'B', text: 'Spring push and kicking a ball', ok: false },
                { id: 'C', text: 'Wind on a sail and pulling a door', ok: false }
              ])}
            `
          }
        ]
      },
      {
        title: 'Lesson 41: Representing Forces',
        badge: 'Arrows & Newtons',
        steps: [
          {
            title: '1. Four Characteristics & Unit',
            html: `
              <p class="intro">Every force has <strong>4 characteristics</strong>: point of application, line of action, direction, and magnitude.</p>
              <div class="formula-box">SI Unit of Force: <strong>newton ($\text{N}$)</strong> &nbsp;·&nbsp; Tool: <strong>Spring balance (dynamometer)</strong></div>
              ${quizBox('q2_1', 'Quick Check: Which unit and instrument are used to measure force?', [
                { id: 'A', text: 'Kilogram (kg) and ruler', ok: false },
                { id: 'B', text: 'Newton (N) and spring balance', ok: true },
                { id: 'C', text: 'Meter (m) and stopwatch', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Force Arrow Builder',
            html: `
              <p class="intro">Move the slider to see how arrow length scales with force magnitude ($1\\text{ cm} = 10\\text{ N}$).</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
                  <label><strong>Force:</strong> <input id="forceMagSlider" type="range" min="10" max="50" step="10" value="30"></label>
                  <label><strong>Direction:</strong>
                    <select id="forceDirSel" style="padding:4px 8px;border:1px solid #CBD5E1;border-radius:6px;">
                      <option value="right">Horizontal (Right)</option>
                      <option value="left">Horizontal (Left)</option>
                      <option value="down">Vertical (Down)</option>
                    </select>
                  </label>
                </div>
                <p id="forceReadout" style="margin:6px 0 10px;font-size:0.95rem;"></p>
                <div id="forceSimSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q2_2', 'Quick Check: Using scale $1\\text{ cm} = 10\\text{ N}$, how long is the arrow for a $40\\text{ N}$ force?', [
                { id: 'A', text: '2 cm', ok: false },
                { id: 'B', text: '4 cm', ok: true },
                { id: 'C', text: '40 cm', ok: false }
              ])}
            `,
            onMount: mountForceSlider
          },
          {
            title: '3. Using a Spring Balance Correctly',
            html: `
              <p class="intro">Follow 5 clean steps: <strong>estimate</strong> $\\to$ <strong>choose range</strong> $\\to$ <strong>zero-adjust to 0</strong> $\\to$ <strong>pull along force line</strong> $\\to$ <strong>read</strong>.</p>
              <img src="/images/physics/force-arrow-scale.svg" alt="Scaled Force Arrow" style="width:100%;max-width:540px;display:block;margin:12px auto;border-radius:10px;">
              ${quizBox('q2_3', 'Quick Check: What must you check on a spring balance right before hooking an object?', [
                { id: 'A', text: 'The pointer is adjusted to 0', ok: true },
                { id: 'B', text: 'The spring is pulled past its max limit', ok: false },
                { id: 'C', text: 'The scale is held upside down', ok: false }
              ])}
            `
          }
        ]
      },
      {
        title: 'Lesson 42: Spring Deformation',
        badge: 'Extension & Mass',
        steps: [
          {
            title: '1. Elastic Deformation',
            html: `
              <p class="intro">A spring stretches under a pulling force and <strong>springs back</strong> to its original shape once the force stops.</p>
              <div class="formula-box"><strong>Elastic objects:</strong> spring, rubber band, rubber ball &nbsp;|&nbsp; <strong>Non-elastic:</strong> stone, glass, clay</div>
              ${quizBox('q3_1', 'Quick Check: Which object shows elastic deformation like a spring?', [
                { id: 'A', text: 'A piece of glass', ok: false },
                { id: 'B', text: 'A stretched rubber band', ok: true },
                { id: 'C', text: 'A bent aluminum rod', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Vertical Spring Lab',
            html: `
              <p class="intro">Extension $\\Delta l = l - l_0$ is <strong>directly proportional</strong> to the hanging mass $m$.</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <label><strong>Hanging Mass ($m$):</strong> <input id="massSlider" type="range" min="0" max="300" step="50" value="100"></label>
                <p id="springReadout" style="margin:8px 0;font-size:0.95rem;"></p>
                <div id="springSimSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q3_2', 'Quick Check: A $50\\text{ g}$ mass stretches a spring by $1.5\\text{ cm}$. What extension does a $100\\text{ g}$ mass produce?', [
                { id: 'A', text: '1.5 cm', ok: false },
                { id: 'B', text: '3.0 cm', ok: true },
                { id: 'C', text: '4.5 cm', ok: false }
              ])}
            `,
            onMount: mountSpringSlider
          },
          {
            title: '3. Elastic Force, Materials & Spring Fatigue',
            html: `
              <p class="intro">Springs are made of <strong>steel</strong> or <strong>brass</strong>. Exceeding the maximum limit causes <strong>spring fatigue</strong> (permanent stretch).</p>
              <img src="/images/physics/spring-extension-diagram.svg" alt="Vertical Spring Extension" style="width:100%;max-width:540px;display:block;margin:12px auto;border-radius:10px;">
              ${quizBox('q3_3', 'Quick Check: Why are springs made of steel or brass instead of aluminum or lead?', [
                { id: 'A', text: 'Steel and brass have good elasticity', ok: true },
                { id: 'B', text: 'Steel and brass are softer than lead', ok: false },
                { id: 'C', text: 'Aluminum cannot be shaped into coils', ok: false }
              ])}
            `
          }
        ]
      },
      {
        title: 'Fast Review Sprint',
        badge: '3-Tap Check',
        steps: [
          {
            title: 'Check 1: Contact vs. Non-Contact',
            html: `
              <p class="intro">Remember: Contact forces require touch; magnetic and gravitational forces act at a distance.</p>
              ${quizBox('q4_1', 'A bar magnet pulls a steel paperclip across a $2\\text{ cm}$ air gap. This force is:', [
                { id: 'A', text: 'A non-contact force', ok: true },
                { id: 'B', text: 'A contact force', ok: false },
                { id: 'C', text: 'An elastic force', ok: false }
              ])}
            `
          },
          {
            title: 'Check 2: Reading a Force Arrow',
            html: `
              <p class="intro">Every force arrow encodes <strong>tail = point of application</strong>, <strong>line/head = direction</strong>, and <strong>length = magnitude</strong>.</p>
              ${quizBox('q4_2', 'Where must the tail (starting point) of a force arrow be placed?', [
                { id: 'A', text: 'At the object exerting the force', ok: false },
                { id: 'B', text: 'At the object receiving the force', ok: true },
                { id: 'C', text: 'Halfway between the two objects', ok: false }
              ])}
            `
          },
          {
            title: 'Check 3: Calculating Spring Extension',
            html: `
              <p class="intro">Use $\\Delta l = l - l_0$ to find extension from natural length $l_0$ and stretched length $l$.</p>
              ${quizBox('q4_3', 'A spring has natural length $l_0 = 15\\text{ cm}$ and stretches to $l = 18\\text{ cm}$. What is $\\Delta l$?', [
                { id: 'A', text: '33 cm', ok: false },
                { id: 'B', text: '15 cm', ok: false },
                { id: 'C', text: '3 cm', ok: true }
              ])}
            `
          }
        ]
      }
    ]
  };
})();
