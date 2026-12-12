/**
 * Grade 6 Physics Interactive Studio (Lesson 45: Water Resistance + Lessons 40–44 Review)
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

  function mountWaterTankSim(root) {
    const medSel = root.querySelector('#tankMediumSel');
    const areaSlider = root.querySelector('#plateAreaSlider');
    const readout = root.querySelector('#tankReadout');
    const svgBox = root.querySelector('#tankSimSvg');
    if (!medSel || !areaSlider || !readout || !svgBox) return;

    const media = {
      air: { label: 'Empty Tank (Air)', fill: '#F8FAFC', factor: 0.2, dragColor: '#64748B', waterLine: false },
      fresh: { label: 'Fresh Water', fill: '#DBEAFE', factor: 1.0, dragColor: '#DC2626', waterLine: true },
      salt: { label: 'Saturated Saltwater', fill: '#BFDBFE', factor: 1.35, dragColor: '#991B1B', waterLine: true }
    };

    function draw() {
      const m = media[medSel.value] || media.fresh;
      const area = Number(areaSlider.value); // 1 to 5
      const baseFric = 0.4;
      const drag = Number((area * 0.6 * m.factor).toFixed(2));
      const scaleReading = (baseFric + drag).toFixed(2);
      const plateH = 22 + area * 9;
      const dragLen = Math.min(105, Math.max(14, drag * 24));

      readout.innerHTML = `<strong>Medium:</strong> ${m.label} &nbsp;|&nbsp; <strong>Plate Size:</strong> Level ${area} &nbsp;|&nbsp; <strong>Drag:</strong> $${drag.toFixed(2)}\\text{ N}$ &nbsp;|&nbsp; <strong>Spring Scale:</strong> $${scaleReading}\\text{ N}$`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 460 180" width="100%" style="max-width:460px;background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;">
          <defs>
            <marker id="simDragArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="${m.dragColor}"/>
            </marker>
            <marker id="simPullArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/>
            </marker>
          </defs>
          <rect x="24" y="56" width="286" height="104" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="25" y="68" width="284" height="91" fill="${m.fill}"/>
          ${m.waterLine ? `<line x1="25" y1="68" x2="309" y2="68" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="6 3"/>` : ''}
          <line x1="18" y1="56" x2="326" y2="56" stroke="#334155" stroke-width="3"/>
          <rect x="148" y="28" width="54" height="22" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
          <circle cx="160" cy="52" r="4.5" fill="#334155"/>
          <circle cx="190" cy="52" r="4.5" fill="#334155"/>
          <rect x="172" y="50" width="7" height="${plateH}" rx="1.5" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>
          <line x1="168" y1="${50 + plateH * 0.65}" x2="${168 - dragLen}" y2="${50 + plateH * 0.65}" stroke="${m.dragColor}" stroke-width="3.2" marker-end="url(#simDragArr)"/>
          <text x="${Math.max(58, 162 - dragLen / 2)}" y="${42 + plateH * 0.65}" text-anchor="middle" font-size="11" font-weight="700" fill="${m.dragColor}">Drag = ${drag.toFixed(2)} N</text>
          <line x1="202" y1="39" x2="326" y2="39" stroke="#475569" stroke-width="1.6"/>
          <circle cx="326" cy="47" r="8" fill="#E2E8F0" stroke="#334155" stroke-width="1.8"/>
          <line x1="334" y1="47" x2="334" y2="82" stroke="#475569" stroke-width="1.6"/>
          <rect x="325" y="82" width="18" height="58" rx="4" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
          <line x1="334" y1="140" x2="334" y2="162" stroke="#2563EB" stroke-width="2.4" marker-end="url(#simPullArr)"/>
          <rect x="356" y="86" width="88" height="46" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="400" y="104" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1E40AF">Spring Scale</text>
          <text x="400" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1D4ED8">${scaleReading} N</text>
        </svg>
      `;
      if (window.Math7LabCore) window.Math7LabCore.renderMath(readout);
    }

    medSel.addEventListener('change', draw);
    areaSlider.addEventListener('input', draw);
    draw();
  }

  function mountForceStateSim(root) {
    const modeSel = root.querySelector('#forceStateSel');
    const readout = root.querySelector('#forceStateReadout');
    const svgBox = root.querySelector('#forceStateSvg');
    if (!modeSel || !readout || !svgBox) return;

    const states = {
      table: {
        title: 'Resting on Table (Balanced)',
        upLabel: 'Support Force = 4.0 N',
        upColor: '#16A34A',
        upLen: 52,
        downLen: 52,
        bg: '#FFFFFF',
        note: 'Gravity ($4.0\\text{ N}$ down) balances Support Force ($4.0\\text{ N}$ up), so the pencil case stays at rest.'
      },
      air: {
        title: 'Falling in Air (Unbalanced)',
        upLabel: 'Air Resistance = 1.0 N',
        upColor: '#DC2626',
        upLen: 22,
        downLen: 56,
        bg: '#F8FAFC',
        note: 'Gravity ($4.0\\text{ N}$) is much greater than Air Resistance ($1.0\\text{ N}$), so it falls quickly.'
      },
      water: {
        title: 'Sinking in Fresh Water',
        upLabel: 'Water Resistance = 2.6 N',
        upColor: '#DC2626',
        upLen: 36,
        downLen: 56,
        bg: '#EFF6FF',
        note: 'Water resistance is stronger than air resistance, so the object sinks more slowly.'
      },
      salt: {
        title: 'Sinking in Saturated Saltwater',
        upLabel: 'Saltwater Resistance = 3.2 N',
        upColor: '#991B1B',
        upLen: 44,
        downLen: 56,
        bg: '#DBEAFE',
        note: 'Different liquids exert different drag: saturated saltwater resists motion more strongly than fresh water.'
      }
    };

    function draw() {
      const s = states[modeSel.value] || states.table;
      readout.innerHTML = `<strong>State:</strong> ${s.title} &mdash; ${s.note}`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 400 185" width="100%" style="max-width:400px;background:${s.bg};border:1px solid #CBD5E1;border-radius:10px;">
          <defs>
            <marker id="stUp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="${s.upColor}"/>
            </marker>
            <marker id="stDown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/>
            </marker>
          </defs>
          ${modeSel.value === 'table' ? `<rect x="65" y="106" width="270" height="10" rx="2" fill="#CBD5E1" stroke="#64748B" stroke-width="1.4"/>` : ''}
          <rect x="148" y="78" width="104" height="28" rx="8" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
          <text x="200" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E3A8A">Object (4.0 N)</text>
          <line x1="200" y1="78" x2="200" y2="${78 - s.upLen}" stroke="${s.upColor}" stroke-width="3.2" marker-end="url(#stUp)"/>
          <text x="212" y="${78 - s.upLen / 2 + 4}" font-size="11.5" font-weight="700" fill="${s.upColor}">${s.upLabel}</text>
          <line x1="200" y1="106" x2="200" y2="${106 + s.downLen}" stroke="#2563EB" stroke-width="3.2" marker-end="url(#stDown)"/>
          <text x="212" y="${106 + s.downLen / 2 + 6}" font-size="11.5" font-weight="700" fill="#1D4ED8">Gravity = 4.0 N</text>
        </svg>
      `;
      if (window.Math7LabCore) window.Math7LabCore.renderMath(readout);
    }

    modeSel.addEventListener('change', draw);
    draw();
  }

  window.MATH7_LESSON = {
    meta: {
      cadet: 'GRADE 6 PHYSICS · KEITHLEY LAKE',
      title: 'Water Resistance & Forces Review',
      subtitle: 'Lesson 45 (+ Lessons 40–44 Review) · Ultra-Minimalist Focus Guide',
      badge: 'PHYSICS 6'
    },
    explanations: {
      q1_1: 'Water exerts a strong resistance force opposing the plate’s motion, so the spring scale must pull harder.',
      q1_2: 'Increasing the frontal surface area of the plate increases water resistance, raising the spring scale reading.',
      q2_1: 'A streamlined (pointed, smooth) body lets water flow smoothly around it, minimizing water resistance.',
      q2_2: 'Sharks, swordfish, and tuna live in water where drag is very large, so streamlined bodies help them swim fast.',
      q3_1: 'Crouching low and wearing an aerodynamic helmet reduces frontal area facing the wind, lowering air resistance.',
      q3_2: 'A falling pencil case is pulled down by gravity while air resistance pushes upward against its downward motion.',
      q4_1: 'Water resistance is much larger than air resistance, which is why walking in a pool feels much harder than on land.',
      q4_2: 'Using $P = 10 \\times m$, a $4.5\\text{ kg}$ submarine model has Earth weight $P = 10 \\times 4.5 = 45\\text{ N}$.'
    },
    stations: [
      {
        title: 'Part 1: Water Resistance Experiment',
        badge: 'Lesson 45.I',
        steps: [
          {
            title: '1. Why Submarines Move Slower Than Airplanes',
            html: `
              <p class="intro">Every object moving through water experiences a force opposing its motion called <strong>water resistance</strong> (or water drag).</p>
              <ul class="clean-list">
                <li><strong>Airplane vs. Submarine:</strong> A submarine moves much slower than an airplane because <strong>water resistance is much greater than air resistance</strong>.</li>
                <li><strong>Experiment (Fig 45.1):</strong> Pull a cart with an attached rectangular plate along a track using a spring scale ($5\\text{ N}$ limit).</li>
                <li><strong>Result:</strong> The spring scale reading <strong>with water</strong> in the tank is <strong>larger</strong> than when the tank is empty.</li>
              </ul>
              <img src="/images/physics/phys6_water_tank_experiment.svg" alt="Water tank experiment" style="width:100%;max-width:640px;display:block;margin:10px auto;border-radius:8px;">
              ${quizBox('q1_1', 'Quick Check: Why does the spring scale show a larger reading when water is poured into the tank?', [
                { id: 'A', text: 'Water exerts resistance opposing the plate', ok: true },
                { id: 'B', text: 'The cart becomes heavier in water', ok: false },
                { id: 'C', text: 'The pulley stops turning completely', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Water Tank & Drag Simulator',
            html: `
              <p class="intro">Switch the medium (Air, Fresh Water, Saturated Saltwater) and change the plate size to observe the spring scale reading.</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
                  <label><strong>Medium:</strong>
                    <select id="tankMediumSel" style="padding:4px 8px;border:1px solid #CBD5E1;border-radius:6px;">
                      <option value="air">Empty Tank (Air)</option>
                      <option value="fresh" selected>Fresh Water</option>
                      <option value="salt">Saturated Saltwater</option>
                    </select>
                  </label>
                  <label><strong>Plate Area (1–5):</strong> <input id="plateAreaSlider" type="range" min="1" max="5" step="1" value="3"></label>
                </div>
                <p id="tankReadout" style="margin:6px 0 10px;font-size:0.95rem;"></p>
                <div id="tankSimSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q1_2', 'Quick Check: If you replace the small plate with a larger plate at the same speed in water, what happens?', [
                { id: 'A', text: 'Water resistance increases', ok: true },
                { id: 'B', text: 'Water resistance disappears', ok: false },
                { id: 'C', text: 'The spring scale reads zero', ok: false }
              ])}
            `,
            onMount: mountWaterTankSim
          }
        ]
      },
      {
        title: 'Part 2: Surface Area & Streamlined Shapes',
        badge: 'Lesson 45.II',
        steps: [
          {
            title: '1. Frontal Surface Area & Object Shape',
            html: `
              <ul class="clean-list">
                <li><strong>Key rule:</strong> Water resistance is <strong>stronger</strong> when the <strong>frontal surface area</strong> facing the water is <strong>larger</strong>.</li>
                <li><strong>Shape matters:</strong> A flat, blunt front pushes a lot of water and creates strong drag. A pointed <strong>streamlined shape</strong> lets water glide past smoothly.</li>
              </ul>
              <img src="/images/physics/phys6_plate_area_compare.svg" alt="Plate area comparison" style="width:100%;max-width:620px;display:block;margin:8px auto;border-radius:8px;">
              <img src="/images/physics/phys6_streamlined_shapes.svg" alt="Streamlined vs flat shape" style="width:100%;max-width:620px;display:block;margin:8px auto;border-radius:8px;">
              ${quizBox('q2_1', 'Quick Check: Which shape experiences the LEAST water resistance when moving forward?', [
                { id: 'A', text: 'Wide flat wooden board', ok: false },
                { id: 'B', text: 'Streamlined fish-like hull', ok: true },
                { id: 'C', text: 'Large open umbrella', ok: false }
              ])}
            `
          },
          {
            title: '2. Underwater vs. Land Animals',
            html: `
              <ul class="clean-list">
                <li><strong>Underwater animals (shark, swordfish, tuna):</strong> All have sleek, <strong>streamlined bodies</strong> because water resistance is very large.</li>
                <li><strong>Land animals (humans, elephants, bears):</strong> Do not need streamlined bodies because air resistance at normal walking speeds is small.</li>
                <li><strong>Engineering:</strong> Speedboats, kayaks, submarines, and swimmers diving head-first copy streamlined shapes to cut drag.</li>
              </ul>
              ${quizBox('q2_2', 'Quick Check: Why do tuna and sharks have streamlined bodies while elephants do not?', [
                { id: 'A', text: 'Water drag is much larger than air drag', ok: true },
                { id: 'B', text: 'Air has no resistance at all', ok: false },
                { id: 'C', text: 'Sharks have zero mass underwater', ok: false }
              ])}
            `
          }
        ]
      },
      {
        title: 'Part 3: Air Resistance & Force Diagrams',
        badge: 'SBT 45.1–45.5',
        steps: [
          {
            title: '1. Air Resistance in Cycling & Running',
            html: `
              <ul class="clean-list">
                <li><strong>Air resistance:</strong> Like water, air also resists moving objects. Larger frontal area &rarr; stronger air resistance.</li>
                <li><strong>Racing cyclists:</strong> Saddle is set <strong>higher than the handlebars</strong> so riders crouch low and wear <strong>aerodynamic helmets</strong> to cut air drag.</li>
                <li><strong>Long-distance runners:</strong> Experienced runners stay behind others for most of the race to reduce air drag and save energy for the final sprint.</li>
              </ul>
              <img src="/images/physics/phys6_cyclist_air_drag.svg" alt="Cyclist air drag" style="width:100%;max-width:620px;display:block;margin:8px auto;border-radius:8px;">
              ${quizBox('q3_1', 'Quick Check: Why is a racing bike saddle set higher than the handlebars?', [
                { id: 'A', text: 'To help the rider crouch and cut air drag', ok: true },
                { id: 'B', text: 'To make the bicycle heavier on hills', ok: false },
                { id: 'C', text: 'To increase wind resistance on the chest', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Force Diagram Lab (Rest, Air, Water, Saltwater)',
            html: `
              <p class="intro">Explore SBT 45.4* and 45.5*: compare forces on an object at rest, falling in air, and sinking in fresh water vs. saturated saltwater.</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <label><strong>Choose Situation:</strong>
                  <select id="forceStateSel" style="padding:4px 8px;border:1px solid #CBD5E1;border-radius:6px;margin-left:6px;">
                    <option value="table">a) Resting on a table</option>
                    <option value="air">b) Falling through air</option>
                    <option value="water">c) Sinking in fresh water</option>
                    <option value="salt">d) Sinking in saturated saltwater</option>
                  </select>
                </label>
                <p id="forceStateReadout" style="margin:8px 0 10px;font-size:0.95rem;"></p>
                <div id="forceStateSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q3_2', 'Quick Check: Which direction does air resistance point on a falling pencil case?', [
                { id: 'A', text: 'Vertically downward', ok: false },
                { id: 'B', text: 'Vertically upward', ok: true },
                { id: 'C', text: 'Horizontally to the right', ok: false }
              ])}
            `,
            onMount: mountForceStateSim
          }
        ]
      },
      {
        title: 'Part 4: Lessons 40–45 Review Summary',
        badge: 'Cumulative',
        steps: [
          {
            title: '1. Complete Forces Cheatsheet (Lessons 40–45)',
            html: `
              <table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:0.91rem;background:#FFFFFF;border:1px solid #E2E8F0;">
                <thead><tr style="background:#F8FAFC;"><th style="padding:7px;border:1px solid #E2E8F0;text-align:left;">Lesson</th><th style="padding:7px;border:1px solid #E2E8F0;text-align:left;">Core Concept</th><th style="padding:7px;border:1px solid #E2E8F0;text-align:left;">Key Formula / Rule</th></tr></thead>
                <tbody>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">40 · Forces</td><td style="padding:7px;border:1px solid #E2E8F0;">Push/pull, contact vs. non-contact</td><td style="padding:7px;border:1px solid #E2E8F0;">Unit: Newton ($\\text{N}$)</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">41 · Arrows</td><td style="padding:7px;border:1px solid #E2E8F0;">Origin, direction, scaled length</td><td style="padding:7px;border:1px solid #E2E8F0;">$F = \\text{segments} \\times \\text{scale}$</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">42 · Springs</td><td style="padding:7px;border:1px solid #E2E8F0;">Elastic extension &amp; spring scale</td><td style="padding:7px;border:1px solid #E2E8F0;">$\\Delta l = l - l_0$ (proportional to $m$)</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">43 · Gravity</td><td style="padding:7px;border:1px solid #E2E8F0;">Mass ($\\text{kg}$) vs. Weight ($\\text{N}$)</td><td style="padding:7px;border:1px solid #E2E8F0;">$P = 10 \\times m$ (on Earth)</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">44 · Friction</td><td style="padding:7px;border:1px solid #E2E8F0;">Static vs. sliding friction</td><td style="padding:7px;border:1px solid #E2E8F0;">Opposes sliding; ball bearings cut drag</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">45 · Water Drag</td><td style="padding:7px;border:1px solid #E2E8F0;">Water &amp; air resistance</td><td style="padding:7px;border:1px solid #E2E8F0;">Larger frontal area &rarr; stronger drag</td></tr>
                </tbody>
              </table>
              ${quizBox('q4_1', 'Quick Check: Why is walking in waist-deep water harder than walking on dry land?', [
                { id: 'A', text: 'Water resistance is greater than air resistance', ok: true },
                { id: 'B', text: 'Gravity doubles underwater', ok: false },
                { id: 'C', text: 'Air exerts zero resistance on land', ok: false }
              ])}
            `
          },
          {
            title: '2. Ready for the 70-Question Sprint Deck!',
            html: `
              <img src="/images/physics/phys6_saltwater_experiment.svg" alt="Fresh water vs saturated saltwater" style="width:100%;max-width:600px;display:block;margin:8px auto;border-radius:8px;">
              <p class="intro">Your practice set has <strong>70 fresh questions</strong> split into <strong>14 sprints (5 questions per part)</strong> covering Lessons 40–45 with automatic stretch breaks.</p>
              ${quizBox('q4_2', 'Final Check: What is the Earth weight of a $4.5\\text{ kg}$ submarine model?', [
                { id: 'A', text: '4.5 N', ok: false },
                { id: 'B', text: '45 N', ok: true },
                { id: 'C', text: '450 N', ok: false }
              ])}
            `
          }
        ]
      }
    ]
  };
})();
