/**
 * Grade 6 Physics Interactive Studio (Lessons 43 & 44)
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

  function mountPlanetCalculator(root) {
    const slider = root.querySelector('#planetMassSlider');
    const planetSel = root.querySelector('#planetSel');
    const readout = root.querySelector('#planetReadout');
    const svgBox = root.querySelector('#planetSimSvg');
    if (!slider || !planetSel || !readout || !svgBox) return;

    const planets = {
      earth: { name: 'Earth', g: 9.8, color: '#2563EB', ground: '#DCFCE7', stroke: '#16A34A' },
      moon: { name: 'Moon', g: 1.7, color: '#64748B', ground: '#E2E8F0', stroke: '#64748B' },
      mars: { name: 'Mars', g: 3.6, color: '#EA580C', ground: '#FFEDD5', stroke: '#EA580C' }
    };

    function draw() {
      const m = Number(slider.value);
      const p = planets[planetSel.value] || planets.earth;
      const weight = (m * p.g).toFixed(1);
      const arrowLen = Math.max(24, Math.min(106, (m * p.g) / 9.8 + 18));
      const yStart = 58;
      const yEnd = yStart + arrowLen;
      readout.innerHTML = `<strong>Planet:</strong> ${p.name} ($g = ${p.g}\\text{ N/kg}$) &nbsp;|&nbsp; <strong>Mass:</strong> $m = ${m}\\text{ kg}$ &nbsp;|&nbsp; <strong>Weight:</strong> $P = ${weight}\\text{ N}$`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 380 190" width="100%" style="max-width:380px;background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;">
          <defs>
            <marker id="gravArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="${p.color}"/>
            </marker>
          </defs>
          <rect x="0" y="168" width="380" height="22" fill="${p.ground}"/>
          <line x1="0" y1="168" x2="380" y2="168" stroke="${p.stroke}" stroke-width="2"/>
          <rect x="155" y="18" width="70" height="40" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.2"/>
          <text x="190" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">${m} kg</text>
          <circle cx="190" cy="${yStart}" r="4.5" fill="${p.color}"/>
          <line x1="190" y1="${yStart}" x2="190" y2="${yEnd}" stroke="${p.color}" stroke-width="3.5" marker-end="url(#gravArr)"/>
          <text x="206" y="${(yStart + yEnd) / 2 + 4}" font-size="13" font-weight="700" fill="${p.color}">P = ${weight} N</text>
          <text x="18" y="183" font-size="11" font-weight="600" fill="#334155">${p.name} Surface (Downward toward center)</text>
        </svg>
      `;
      if (window.Math7LabCore) window.Math7LabCore.renderMath(readout);
    }

    slider.addEventListener('input', draw);
    planetSel.addEventListener('change', draw);
    draw();
  }

  function mountFrictionSim(root) {
    const slider = root.querySelector('#pushForceSlider');
    const readout = root.querySelector('#frictionReadout');
    const svgBox = root.querySelector('#frictionSimSvg');
    if (!slider || !readout || !svgBox) return;

    function draw() {
      const fPush = Number(slider.value);
      const maxStatic = 30;
      const slidingVal = 24;
      const isMoving = fPush > maxStatic;
      const fFric = fPush === 0 ? 0 : isMoving ? slidingVal : fPush;
      const pushLen = fPush * 1.9;
      const fricLen = fFric * 1.9;
      const statusBadge = fPush === 0
        ? 'At Rest (No push)'
        : isMoving
          ? 'SLIDING! Push exceeds 30 N'
          : 'AT REST — Static friction balances push';
      const badgeColor = isMoving ? '#DC2626' : '#0F766E';
      const fricLabel = isMoving ? `Sliding Friction = ${fFric} N` : `Static Friction = ${fFric} N`;

      readout.innerHTML = `<strong>Push:</strong> $${fPush}\\text{ N}$ &nbsp;|&nbsp; <strong>Friction:</strong> $${fFric}\\text{ N}$ &nbsp;|&nbsp; <strong style="color:${badgeColor};">${statusBadge}</strong>`;
      svgBox.innerHTML = `
        <svg viewBox="0 0 460 165" width="100%" style="max-width:460px;background:#FAF9F6;border:1px solid #E2E8F0;border-radius:10px;">
          <defs>
            <marker id="pushArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/>
            </marker>
            <marker id="fricArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/>
            </marker>
            <marker id="motArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0 1 L9 5 L0 9 z" fill="#16A34A"/>
            </marker>
          </defs>
          <rect x="0" y="124" width="460" height="41" fill="#F1F5F9"/>
          <line x1="0" y1="124" x2="460" y2="124" stroke="#475569" stroke-width="2"/>
          <rect x="180" y="64" width="100" height="60" rx="5" fill="#FEF3C7" stroke="#92400E" stroke-width="2.2"/>
          <text x="230" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#78350F">CRATE</text>
          ${fPush > 0 ? `<line x1="280" y1="94" x2="${280 + pushLen}" y2="94" stroke="#2563EB" stroke-width="3.5" marker-end="url(#pushArr)"/>
          <text x="${286 + pushLen / 2}" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Push = ${fPush} N</text>` : ''}
          ${fFric > 0 ? `<line x1="180" y1="122" x2="${180 - fricLen}" y2="122" stroke="#DC2626" stroke-width="3.5" stroke-dasharray="${isMoving ? 'none' : '6 4'}" marker-end="url(#fricArr)"/>
          <text x="${Math.max(76, 174 - fricLen / 2)}" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">${fricLabel}</text>` : ''}
          ${isMoving ? `<line x1="190" y1="36" x2="275" y2="36" stroke="#16A34A" stroke-width="3" marker-end="url(#motArr)"/>
          <text x="232" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#16A34A">Motion Direction</text>` : `<text x="230" y="34" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Crate stays still (Max static = 30 N)</text>`}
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
      title: 'Weight, Gravity & Friction',
      subtitle: 'Lessons 43 & 44 · Ultra-Minimalist Focus Guide',
      badge: 'PHYSICS 6'
    },
    explanations: {
      q1_1: 'Weight is the magnitude of Earth’s gravitational pull, always pointing vertically downward toward Earth’s center.',
      q1_2: 'Using $P = 10 \\times m$, a $12\\text{ kg}$ crate has weight $P = 10 \\times 12 = 120\\text{ N}$. Mass stays $12\\text{ kg}$ on the Moon.',
      q2_1: 'Friction is a contact force created by microscopic bumps and roughness where two surfaces touch.',
      q2_2: 'While the box stays at rest, static friction exactly matches your push force: $20\\text{ N}$.',
      q3_1: 'When you walk, static friction between your shoe sole and the floor pushes you forward.',
      q3_2: 'Ball bearings replace high sliding friction with much smaller rolling friction, reducing wear and heat.',
      q4_1: 'Deep tire grooves channel rainwater away so rubber stays in direct contact with the road.',
      q4_2: 'Wet roads reduce tire-road friction, so drivers need a lower speed limit ($100\\text{ km/h}$) to brake safely.'
    },
    stations: [
      {
        title: 'Part 1: Gravity, Weight & Mass',
        badge: 'Lesson 43',
        steps: [
          {
            title: '1. Earth’s Gravity & Weight vs. Mass',
            html: `
              <ul class="clean-list">
                <li><strong>Gravitational force:</strong> Earth pulls every object vertically downward toward its center.</li>
                <li><strong>Weight ($P$):</strong> the strength of Earth’s pull on an object, measured in <strong>newtons (N)</strong>.</li>
                <li><strong>Mass ($m$):</strong> the amount of matter in an object, measured in <strong>kilograms (kg)</strong>.</li>
              </ul>
              <div class="formula-box">On Earth: &nbsp; $P = 10 \\times m$ &nbsp; ($m$ in $\\text{kg}$, $P$ in $\\text{N}$)</div>
              <table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:0.92rem;background:#FFFFFF;border:1px solid #E2E8F0;">
                <thead><tr style="background:#F8FAFC;"><th style="padding:8px;border:1px solid #E2E8F0;text-align:left;">Property</th><th style="padding:8px;border:1px solid #E2E8F0;text-align:left;">Mass ($m$)</th><th style="padding:8px;border:1px solid #E2E8F0;text-align:left;">Weight ($P$)</th></tr></thead>
                <tbody>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">SI Unit</td><td style="padding:7px;border:1px solid #E2E8F0;">Kilogram ($\\text{kg}$)</td><td style="padding:7px;border:1px solid #E2E8F0;">Newton ($\\text{N}$)</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">Tool</td><td style="padding:7px;border:1px solid #E2E8F0;">Balance scale</td><td style="padding:7px;border:1px solid #E2E8F0;">Spring balance</td></tr>
                  <tr><td style="padding:7px;border:1px solid #E2E8F0;">Changes on Moon?</td><td style="padding:7px;border:1px solid #E2E8F0;">No (stays constant)</td><td style="padding:7px;border:1px solid #E2E8F0;">Yes (drops by ~6x)</td></tr>
                </tbody>
              </table>
              ${quizBox('q1_1', 'Quick Check: In which direction does Earth’s gravitational force always point?', [
                { id: 'A', text: 'Vertically downward', ok: true },
                { id: 'B', text: 'Horizontally forward', ok: false },
                { id: 'C', text: 'Vertically upward', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Planet Weight Calculator',
            html: `
              <p class="intro">Slide the mass and switch planets. Notice that <strong>mass stays constant</strong> while <strong>weight changes</strong>!</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
                  <label><strong>Mass ($1$–$100\\text{ kg}$):</strong> <input id="planetMassSlider" type="range" min="1" max="100" step="1" value="50"></label>
                  <label><strong>Planet:</strong>
                    <select id="planetSel" style="padding:4px 8px;border:1px solid #CBD5E1;border-radius:6px;">
                      <option value="earth">Earth (9.8 N/kg)</option>
                      <option value="moon">Moon (1.7 N/kg)</option>
                      <option value="mars">Mars (3.6 N/kg)</option>
                    </select>
                  </label>
                </div>
                <p id="planetReadout" style="margin:6px 0 10px;font-size:0.95rem;"></p>
                <div id="planetSimSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q1_2', 'Quick Check: Using $P = 10 \\times m$, what is the Earth weight of a $12\\text{ kg}$ crate?', [
                { id: 'A', text: '1.2 N', ok: false },
                { id: 'B', text: '120 N', ok: true },
                { id: 'C', text: '22 N', ok: false }
              ])}
            `,
            onMount: mountPlanetCalculator
          }
        ]
      },
      {
        title: 'Part 2: Friction · Static vs. Sliding',
        badge: 'Lesson 44',
        steps: [
          {
            title: '1. What Causes Friction?',
            html: `
              <p class="intro"><strong>Friction</strong> is a <strong>contact force</strong> between two touching surfaces that resists sliding.</p>
              <ul class="clean-list">
                <li><strong>Cause:</strong> Even smooth-looking surfaces have tiny <strong>microscopic bumps</strong> that catch on each other.</li>
                <li><strong>Static friction:</strong> keeps a resting object from starting to slide when pushed.</li>
                <li><strong>Sliding friction:</strong> opposes an object that is already sliding across a surface.</li>
              </ul>
              ${quizBox('q2_1', 'Quick Check: Why does friction occur between two touching objects?', [
                { id: 'A', text: 'Microscopic surface roughness', ok: true },
                { id: 'B', text: 'Magnetic pull through air', ok: false },
                { id: 'C', text: 'Changes in object color', ok: false }
              ])}
            `
          },
          {
            title: '2. Interactive Friction Simulator',
            html: `
              <p class="intro">Push a heavy crate (max static friction $= 30\\text{ N}$). Slide from $0\\text{ N}$ to $60\\text{ N}$ to see the switch from <strong>static</strong> to <strong>sliding</strong> friction!</p>
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:14px;margin:10px 0;">
                <label><strong>Push Force ($0$–$60\\text{ N}$):</strong> <input id="pushForceSlider" type="range" min="0" max="60" step="2" value="16"></label>
                <p id="frictionReadout" style="margin:8px 0;font-size:0.95rem;"></p>
                <div id="frictionSimSvg" style="text-align:center;"></div>
              </div>
              ${quizBox('q2_2', 'Quick Check: You push the crate with $20\\text{ N}$ and it stays still. How large is the static friction?', [
                { id: 'A', text: '30 N', ok: false },
                { id: 'B', text: '0 N', ok: false },
                { id: 'C', text: '20 N', ok: true }
              ])}
            `,
            onMount: mountFrictionSim
          }
        ]
      },
      {
        title: 'Part 3: Helpful vs. Harmful Friction',
        badge: 'Bearings & Daily Life',
        steps: [
          {
            title: '1. Driving Motion vs. Opposing Motion',
            html: `
              <ul class="clean-list">
                <li><strong>Helpful friction:</strong> lets you <strong>walk</strong> without slipping, helps bicycle <strong>brakes</strong> stop wheels, and lets you grip a pen.</li>
                <li><strong>Low-friction hazard:</strong> car tires spinning in <strong>wet mud</strong> or slipping on <strong>worn-out shoe soles</strong>.</li>
                <li><strong>Harmful friction:</strong> wears down gears, heats up moving parts, and wastes energy.</li>
              </ul>
              ${quizBox('q3_1', 'Quick Check: In which situation is friction HELPFUL and needed?', [
                { id: 'A', text: 'Walking forward on a sidewalk', ok: true },
                { id: 'B', text: 'Worn-out bicycle chains grinding', ok: false },
                { id: 'C', text: 'Engine pistons rubbing dry', ok: false }
              ])}
            `
          },
          {
            title: '2. Ball Bearings & Reducing Friction',
            html: `
              <p class="intro">Engineers reduce harmful friction using <strong>lubricating oil</strong>, smoother surfaces, or <strong>ball bearings</strong>.</p>
              <div class="formula-box"><strong>Ball Bearings:</strong> Convert high sliding friction $\\to$ much smaller rolling friction.</div>
              <ul class="clean-list">
                <li>Used inside bicycle wheels, skateboards, fans, and car axles.</li>
                <li>Adding oil creates a thin slippery layer between metal bumps.</li>
              </ul>
              ${quizBox('q3_2', 'Quick Check: How do ball bearings reduce friction in a bicycle wheel axle?', [
                { id: 'A', text: 'They make the axle heavier', ok: false },
                { id: 'B', text: 'They turn sliding into rolling', ok: true },
                { id: 'C', text: 'They remove Earth’s gravity', ok: false }
              ])}
            `
          }
        ]
      },
      {
        title: 'Part 4: Friction in Road Safety',
        badge: 'Tires & Wet Roads',
        steps: [
          {
            title: '1. Tire Treads & Sudden Braking',
            html: `
              <ul class="clean-list">
                <li><strong>Tire treads (grooves):</strong> increase grip and push rainwater out from under the tire.</li>
                <li><strong>Sudden braking:</strong> locks the wheels and turns rolling into intense <strong>sliding friction</strong>, leaving dark skid marks.</li>
                <li><strong>Walking vs. tennis shoes:</strong> tennis shoes have deep rubber patterns for quick stops and sharp turns.</li>
              </ul>
              ${quizBox('q4_1', 'Quick Check: Why do car tires have deep grooves instead of smooth surfaces?', [
                { id: 'A', text: 'To channel water and boost grip', ok: true },
                { id: 'B', text: 'To reduce the tire’s total mass', ok: false },
                { id: 'C', text: 'To make the car slide farther', ok: false }
              ])}
            `
          },
          {
            title: '2. Rainy Highway Speed Sign',
            html: `
              <p class="intro">Water forms a thin slippery film on asphalt, lowering tire friction. Highway signs require slower speeds in rain ($120 \\to 100\\text{ km/h}$).</p>
              <img src="/images/physics/phys6_highway_rain_sign.svg" alt="Highway Rain Speed Limit Sign" style="width:100%;max-width:420px;display:block;margin:12px auto;border-radius:10px;">
              ${quizBox('q4_2', 'Quick Check: Why does the highway speed limit drop from $120\\text{ km/h}$ to $100\\text{ km/h}$ in the rain?', [
                { id: 'A', text: 'Rain increases the car’s mass', ok: false },
                { id: 'B', text: 'Gravity gets weaker in rain', ok: false },
                { id: 'C', text: 'Wet roads reduce braking friction', ok: true }
              ])}
            `
          }
        ]
      }
    ]
  };
})();
