/**
 * Physics 6 Interactive Lab — Earth, Moon, Solar System & Milky Way
 * Keithley Lake · Ultra-Minimalist Focus Studio
 */
const PLANET_DATA = {
  Mercury: { au: 0.39, orbit: 88, rot: 58.9, group: 'Inner (Rocky)' },
  Venus: { au: 0.72, orbit: 224.7, rot: 244, group: 'Inner (Rocky)' },
  Earth: { au: 1.00, orbit: 365.2, rot: 1, group: 'Inner (Rocky)' },
  Mars: { au: 1.52, orbit: 687, rot: 1.03, group: 'Inner (Rocky)' },
  Jupiter: { au: 5.20, orbit: 4343.5, rot: 0.41, group: 'Outer (Gas Giant)' },
  Saturn: { au: 9.54, orbit: 10767.5, rot: 0.43, group: 'Outer (Gas Giant)' },
  Uranus: { au: 19.20, orbit: 30587, rot: 0.72, group: 'Outer (Gas Giant)' },
  Neptune: { au: 30.07, orbit: 60152, rot: 0.67, group: 'Outer (Gas Giant)' }
};

const MOON_PHASES = [
  { pos: 1, day: 'Day 0–1', name: 'New Moon', desc: 'The dark half faces Earth completely. The Moon cannot be seen in the sky.' },
  { pos: 2, day: 'Day 4', name: 'Waxing Crescent', desc: 'A thin lit crescent appears on the right side as the Moon moves away from the Sun line.' },
  { pos: 3, day: 'Day 8', name: 'First Quarter (Half)', desc: 'Exactly half of the side facing Earth is sunlit.' },
  { pos: 4, day: 'Day 12', name: 'Waxing Gibbous', desc: 'More than half of the Moon is lit and growing toward a full circle.' },
  { pos: 5, day: 'Day 16', name: 'Full Moon', desc: 'The entire sunlit half faces Earth, so we see a bright full circle.' },
  { pos: 6, day: 'Day 19', name: 'Waning Gibbous', desc: 'More than half is still lit, slowly shrinking after the Full Moon.' },
  { pos: 7, day: 'Day 23', name: 'Last Quarter (Half)', desc: 'Half of the side facing Earth is lit (the opposite half from First Quarter).' },
  { pos: 8, day: 'Day 27', name: 'Waning Crescent', desc: 'Only a thin crescent remains lit before returning to New Moon.' }
];

function drillCard(id, prompt, opts, correctKey) {
  const btns = opts.map(([k, txt]) =>
    `<button type="button" class="quiz-btn" data-option="${k}" onclick="checkDrill('${id}','${k}',${k === correctKey})">${k}. ${txt}</button>`
  ).join('');
  return `<div class="quiz-box" id="${id}"><p class="quiz-q">${prompt}</p><div class="quiz-options">${btns}</div><div class="quiz-feedback" id="${id}-fb"></div></div>`;
}

window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 6 PHYSICS · KEITHLEY LAKE',
    title: 'Earth, Moon, Solar System & Milky Way',
    subtitle: 'Apparent Motion, Celestial Bodies, Moon Phases & Galaxies',
    badge: 'PHYSICS 6'
  },
  explanations: {
    q1: 'Earth rotates on its axis from West to East every 24 hours, so the Sun appears to move from East to West.',
    q2: 'Each hour on a 24-hour sundial covers $360^\\circ / 24 = 15^\\circ$, so 4 hours equal $4 \\times 15^\\circ = 60^\\circ$.',
    q3: 'A star emits its own light (like the Sun). Planets, moons, and comets only reflect starlight.',
    q4: 'Sputnik is man-made (artificial), so it is NOT a natural celestial body.',
    q5: 'The Moon is a natural satellite that reflects sunlight; it does not produce its own light.',
    q6: 'Going from New Moon to Full Moon takes about 2 weeks (half of one ~4-week cycle).',
    q7: 'The 4 inner rocky planets are Mercury, Venus, Earth, and Mars. Jupiter is an outer gas giant.',
    q8: 'Using $d = |R_y - R_x| = |5.20 - 1.00| = 4.20\\text{ AU}$, or $4.20 \\times 150 = 630$ million km.',
    q9: 'The Milky Way is a spiral galaxy with 4 main arms and diameter about 100,000 light-years.',
    q10: 'Our Solar System sits near the outer edge of one spiral arm, about 26,000 light-years from the center.'
  },
  stations: [
    {
      title: 'Part 1: Sun Motion & Earth Rotation',
      badge: 'Lesson 1',
      steps: [
        {
          title: 'Apparent Motion vs. Real Motion',
          html: `
            <p class="intro">When you spin around on a chair, objects around you seem to spin the opposite way. That is <strong>apparent motion</strong> — not real motion.</p>
            <div class="callout">
              <strong>Key Rule:</strong> The Sun appears to rise in the <strong>East</strong> and set in the <strong>West</strong> only because <strong>Earth rotates from West to East</strong> on its axis once every $24\\text{ hours}$.
            </div>
            <img src="/images/physics/phys6_earth_rotation_day_night.svg" alt="Earth rotation West to East" style="width:100%;max-width:640px;display:block;margin:14px auto;border-radius:10px;">
            <p>Because Earth is a sphere, sunlight always lights only <strong>half</strong> of it at one time. As Earth turns, every place cycles smoothly through <strong>day</strong> and <strong>night</strong>.</p>
          `
        },
        {
          title: 'Worked Calculation & Sundial Geometry',
          html: `
            <p class="intro">Ancient people built sundials to tell daytime hours from the Sun's moving shadow.</p>
            <img src="/images/physics/phys6_sundial_angles.svg" alt="24-hour sundial geometry" style="width:100%;max-width:580px;display:block;margin:12px auto;border-radius:10px;">
            <div class="formula-card">
              <p><strong>Angle per hour:</strong> $\\dfrac{360^\\circ}{24\\text{ h}} = 15^\\circ/\\text{h}$</p>
              <p><strong>Hours in 1 year (365 days):</strong> $365 \\times 24 = 8{,}760\\text{ hours}$</p>
              <p><strong>Gnomon tilt angle ($\\phi$):</strong> Equals local latitude (Hanoi $\\approx 21^\\circ$, Ho Chi Minh City $\\approx 11^\\circ$).</p>
            </div>
            <div class="sim-card" style="padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#ffffff;margin-top:12px;">
              <strong>Interactive Sundial Angle Explorer</strong>
              <div style="margin:10px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                <label for="hourSlider">Elapsed hours: <strong id="hourVal">3 h</strong></label>
                <input id="hourSlider" type="range" min="1" max="12" value="3" style="flex:1;min-width:140px;">
                <span id="angleOut" style="font-weight:700;color:#1d4ed8;">Shadow angle: 45°</span>
              </div>
            </div>
          `,
          onMount: () => {
            const sl = document.getElementById('hourSlider');
            const hv = document.getElementById('hourVal');
            const ao = document.getElementById('angleOut');
            if (sl) sl.oninput = () => {
              const h = Number(sl.value);
              hv.textContent = `${h} h`;
              ao.textContent = `Shadow angle: ${h * 15}°`;
            };
          }
        },
        {
          title: 'Quick Check: Earth Rotation',
          html: `
            ${drillCard('q1', '1. Why do we see the Sun rise in the East and set in the West each day?', [
              ['A', 'The Sun orbits Earth from East to West.'],
              ['B', 'Earth rotates on its axis from West to East.'],
              ['C', 'Earth moves around the Moon in 24 hours.'],
              ['D', 'Earth stands completely still at the center.']
            ], 'B')}
            ${drillCard('q2', '2. On a 24-hour sundial, what angle does the shadow turn in 4 hours?', [
              ['A', '$30^\\circ$'],
              ['B', '$45^\\circ$'],
              ['C', '$60^\\circ$'],
              ['D', '$90^\\circ$']
            ], 'C')}
          `
        }
      ]
    },
    {
      title: 'Part 2: Celestial Bodies',
      badge: 'Lesson 1',
      steps: [
        {
          title: 'Natural Objects in Space',
          html: `
            <p class="intro">A <strong>celestial body</strong> is any natural object existing in outer space.</p>
            <div class="grid-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:12px 0;">
              <div class="card" style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;">
                <strong>Star (e.g., Sun)</strong>
                <p>Emits its own light. Very hot sphere of glowing gas.</p>
              </div>
              <div class="card" style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;">
                <strong>Planet (e.g., Earth)</strong>
                <p>Does <strong>not</strong> emit light. Orbits a star and reflects starlight.</p>
              </div>
              <div class="card" style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;">
                <strong>Natural Satellite (e.g., Moon)</strong>
                <p>Does <strong>not</strong> emit light. Orbits a planet and reflects starlight.</p>
              </div>
              <div class="card" style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;">
                <strong>Comet &amp; Constellation</strong>
                <p>A <strong>comet</strong> is frozen gas and dust with a broom-like tail. A <strong>constellation</strong> is a star pattern (e.g., Big Dipper).</p>
              </div>
            </div>
            <div class="callout">
              <strong>Watch out!</strong> Artificial satellites (like Sputnik, launched in 1957) are <strong>man-made</strong>, so they are <strong>not</strong> celestial bodies.
            </div>
          `
        },
        {
          title: 'Quick Check: Celestial Bodies',
          html: `
            ${drillCard('q3', '3. Which object produces its own light?', [
              ['A', 'The Moon'],
              ['B', 'Jupiter'],
              ['C', 'The Sun'],
              ['D', 'A comet']
            ], 'C')}
            ${drillCard('q4', '4. Why is Sputnik NOT classified as a celestial body?', [
              ['A', 'It orbits Earth too quickly.'],
              ['B', 'It is a man-made artificial satellite.'],
              ['C', 'It does not emit its own light.'],
              ['D', 'It is smaller than the Moon.']
            ], 'B')}
          `
        }
      ]
    },
    {
      title: 'Part 3: The Moon & Phases',
      badge: 'Lesson 2',
      steps: [
        {
          title: 'Why the Moon Changes Shape',
          html: `
            <p class="intro">The Moon (Luna) is Earth's only natural satellite. We see it because it <strong>reflects sunlight</strong>.</p>
            <img src="/images/physics/phys6_moon_phases_orbit.svg" alt="Moon phases orbit diagram" style="width:100%;max-width:640px;display:block;margin:12px auto;border-radius:10px;">
            <div class="callout">
              <strong>Three Key Facts:</strong>
              <ul>
                <li>Always only <strong>half</strong> of the Moon is lit by the Sun.</li>
                <li>Phases change because we view that lit half from <strong>different angles</strong> as the Moon orbits Earth.</li>
                <li>One orbit takes about <strong>27.32 days</strong> (and ~2 weeks from New Moon to Full Moon).</li>
                <li>We always see the <strong>same side</strong> of the Moon because its rotation time equals its orbit time.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'Interactive Moon Phase Explorer',
          html: `
            <div style="padding:16px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;">
              <label for="phaseSlider"><strong>Orbit Position:</strong> <span id="phaseLabel">Position 1 · Day 0–1 (New Moon)</span></label>
              <input id="phaseSlider" type="range" min="1" max="8" value="1" style="width:100%;margin:12px 0;">
              <p id="phaseDesc" style="margin:6px 0 0;color:#334155;">The dark half faces Earth completely. The Moon cannot be seen in the sky.</p>
            </div>
            <div style="margin-top:14px;">
              ${drillCard('q5', '5. Why can we see the bright Moon at night?', [
                ['A', 'The Moon burns gas like a star.'],
                ['B', 'The Moon reflects sunlight toward Earth.'],
                ['C', 'The Moon produces electric light.'],
                ['D', 'Earth shines bright blue light onto it.']
              ], 'B')}
              ${drillCard('q6', '6. About how long does it take to go from New Moon to Full Moon?', [
                ['A', 'About 1 day'],
                ['B', 'About 1 week'],
                ['C', 'About 2 weeks'],
                ['D', 'About 2 months']
              ], 'C')}
            </div>
          `,
          onMount: () => {
            const sl = document.getElementById('phaseSlider');
            const lbl = document.getElementById('phaseLabel');
            const dsc = document.getElementById('phaseDesc');
            if (sl) sl.oninput = () => {
              const p = MOON_PHASES[Number(sl.value) - 1];
              lbl.textContent = `Position ${p.pos} · ${p.day} (${p.name})`;
              dsc.textContent = p.desc;
            };
          }
        }
      ]
    },
    {
      title: 'Part 4: The Solar System',
      badge: 'Lesson 3',
      steps: [
        {
          title: '8 Planets & Astronomical Units (AU)',
          html: `
            <p class="intro">The Solar System holds the Sun, <strong>8 planets</strong>, over 100 moons, comets, asteroids, and cosmic dust.</p>
            <img src="/images/physics/phys6_solar_system_au.svg" alt="Solar System 8 planets in AU" style="width:100%;max-width:650px;display:block;margin:12px auto;border-radius:10px;">
            <div class="formula-card">
              <p><strong>Inner (Rocky):</strong> Mercury (0.39 AU), Venus (0.72 AU), Earth (1.00 AU), Mars (1.52 AU)</p>
              <p><strong>Outer (Gas Giants):</strong> Jupiter (5.20 AU), Saturn (9.54 AU), Uranus (19.2 AU), Neptune (30.07 AU)</p>
              <p><strong>Unit:</strong> $1\\text{ AU} \\approx 150\\text{ million km}$ ($150{,}000{,}000\\text{ km}$). Never look directly at the Sun!</p>
            </div>
          `
        },
        {
          title: 'Interactive Planet Distance Calculator',
          html: `
            <img src="/images/physics/phys6_planet_distance_line.svg" alt="Distance between two planets" style="width:100%;max-width:580px;display:block;margin:10px auto;border-radius:10px;">
            <div style="padding:14px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;margin-bottom:12px;">
              <strong>Compare Any Two Planets (Same Side of the Sun):</strong>
              <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px;">
                <select id="planetA" style="padding:6px 10px;border-radius:6px;border:1px solid #94a3b8;"></select>
                <span>to</span>
                <select id="planetB" style="padding:6px 10px;border-radius:6px;border:1px solid #94a3b8;"></select>
                <span id="distOut" style="font-weight:700;color:#047857;">d = 4.20 AU (630 million km)</span>
              </div>
              <p id="planetMeta" style="font-size:0.9rem;color:#475569;margin-top:8px;"></p>
            </div>
            ${drillCard('q7', '7. Which list contains only the four inner rocky planets?', [
              ['A', 'Mercury, Venus, Earth, Mars'],
              ['B', 'Mercury, Mars, Jupiter, Saturn'],
              ['C', 'Venus, Earth, Uranus, Neptune'],
              ['D', 'Jupiter, Saturn, Uranus, Neptune']
            ], 'A')}
            ${drillCard('q8', '8. Earth is at $1.00\\text{ AU}$ and Jupiter is at $5.20\\text{ AU}$. What is their minimum distance?', [
              ['A', '$3.20\\text{ AU}$'],
              ['B', '$4.20\\text{ AU}$'],
              ['C', '$5.20\\text{ AU}$'],
              ['D', '$6.20\\text{ AU}$']
            ], 'B')}
          `,
          onMount: () => {
            const sA = document.getElementById('planetA');
            const sB = document.getElementById('planetB');
            const out = document.getElementById('distOut');
            const meta = document.getElementById('planetMeta');
            if (!sA || !sB) return;
            const names = Object.keys(PLANET_DATA);
            sA.innerHTML = names.map(n => `<option value="${n}"${n === 'Earth' ? ' selected' : ''}>${n}</option>`).join('');
            sB.innerHTML = names.map(n => `<option value="${n}"${n === 'Jupiter' ? ' selected' : ''}>${n}</option>`).join('');
            const update = () => {
              const a = PLANET_DATA[sA.value], b = PLANET_DATA[sB.value];
              const d = Math.abs(b.au - a.au);
              out.textContent = `d = ${d.toFixed(2)} AU (${Math.round(d * 150)} million km)`;
              meta.textContent = `${sA.value}: ${a.group}, orbit ${a.orbit} days | ${sB.value}: ${b.group}, orbit ${b.orbit} days`;
            };
            sA.onchange = update;
            sB.onchange = update;
            update();
          }
        }
      ]
    },
    {
      title: 'Part 5: The Milky Way',
      badge: 'Lesson 4',
      steps: [
        {
          title: 'Our Spiral Galaxy & Light-Years',
          html: `
            <p class="intro">The <strong>Milky Way</strong> is a huge spiral galaxy of hundreds of billions of celestial bodies bound by gravity.</p>
            <img src="/images/physics/phys6_milky_way_structure.svg" alt="Milky Way spiral structure" style="width:100%;max-width:620px;display:block;margin:12px auto;border-radius:10px;">
            <div class="formula-card">
              <p><strong>Diameter:</strong> $\\approx 100{,}000\\text{ light-years}$ &nbsp;|&nbsp; <strong>Thickness:</strong> $\\approx 300\\text{ light-years}$</p>
              <p><strong>Solar System location:</strong> Near the edge of one arm, $\\approx 26{,}000\\text{ light-years}$ from the center.</p>
              <p><strong>Speed around center:</strong> $\\approx 220{,}000\\text{ m/s}$ ($230\\text{ million years}$ per orbit).</p>
              <p><strong>Light-year (ly):</strong> Distance light travels in 1 year ($\\approx 9.46 \\times 10^{12}\\text{ km}$).</p>
            </div>
          `
        },
        {
          title: 'Quick Check: The Milky Way',
          html: `
            ${drillCard('q9', '9. What shape is the Milky Way galaxy when viewed face-on from above?', [
              ['A', 'A flat square with sharp corners'],
              ['B', 'A spiral with 4 main arms'],
              ['C', 'A single straight line of stars'],
              ['D', 'A hollow triangle']
            ], 'B')}
            ${drillCard('q10', '10. Where is our Solar System located inside the Milky Way?', [
              ['A', 'Exactly at the galaxy center'],
              ['B', 'Outside the galaxy completely'],
              ['C', 'Near the edge of one spiral arm'],
              ['D', 'Inside the core star cluster']
            ], 'C')}
            <div class="callout" style="margin-top:14px;">
              <strong>Ready for Practice!</strong> Open your 100-question graded set on the dashboard (20 Parts × 5 questions, ordered Easy → Hard). Take a 1-minute stretch break every 10 questions!
            </div>
          `
        }
      ]
    }
  ]
};
