#!/usr/bin/env node
/**
 * Academic Light Chart & Data SVG Generator for Keithley Lake - Grade 7 Math (08 Dec 2026)
 * Chapter V (Lessons 17-19): Data Collection & Classification, Pie Charts, Line Graphs
 * Derived directly from SGK (pp. 89-106) & SBT (pp. 76-92).
 */
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/geometry');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const BG = '#FFFFFF';
const BORDER = '#E2E8F0';
const INK = '#0F172A';
const MUTED = '#475569';
const GRID = '#E2E8F0';
const PALETTE = ['#2563EB', '#059669', '#EA580C', '#7C3AED', '#D97706', '#0891B2'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function wrapSvg(body, title = '', subtitle = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 320" width="100%" height="auto">
  <rect x="2" y="2" width="536" height="316" rx="14" fill="${BG}" stroke="${BORDER}" stroke-width="2"/>
  ${title ? `<text x="270" y="24" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="${INK}">${esc(title)}</text>` : ''}
  ${subtitle ? `<text x="270" y="302" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="600" fill="${MUTED}">${esc(subtitle)}</text>` : ''}
  ${body}
</svg>\n`;
}

function pieChart(title, slices, subtitle = '') {
  const cx = 165, cy = 165, r = 104;
  let angle = -Math.PI / 2;
  let paths = '';
  let labels = '';
  let legend = '';

  slices.forEach((s, idx) => {
    const color = s.color || PALETTE[idx % PALETTE.length];
    const frac = s.pct / 100;
    const sweep = frac * Math.PI * 2;
    const endAngle = angle + sweep;
    const largeArc = sweep > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);

    paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${color}" stroke="#FFFFFF" stroke-width="2"/>`;

    const mid = angle + sweep / 2;
    const lr = s.pct <= 10 ? r * 0.72 : r * 0.60;
    const lx = cx + lr * Math.cos(mid);
    const ly = cy + lr * Math.sin(mid);
    const txt = s.hidePct ? '?' : `${s.pct}%`;
    labels += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="${s.pct <= 10 ? 11.5 : 13}" font-weight="700" fill="#FFFFFF">${esc(txt)}</text>`;

    const legY = 88 + idx * 34;
    legend += `<rect x="305" y="${legY - 8}" width="16" height="16" rx="4" fill="${color}"/>`;
    legend += `<text x="330" y="${legY}" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="${INK}">${esc(s.label)}</text>`;

    angle = endAngle;
  });

  return wrapSvg(paths + labels + legend, title, subtitle);
}

function lineGraph(title, { xLabels, series, yMin = 0, yMax, yStep, yUnit = '', xTitle = '', subtitle = '' }) {
  const left = 64, right = 508, top = 48, bottom = 248;
  const w = right - left, h = bottom - top;
  let body = '';

  // Horizontal grid + Y labels
  for (let v = yMin; v <= yMax + 1e-9; v += yStep) {
    const val = Math.round(v * 100) / 100;
    const y = bottom - ((val - yMin) / (yMax - yMin)) * h;
    body += `<line x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    body += `<text x="${left - 8}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="${MUTED}">${val}</text>`;
  }

  // Axes
  body += `<line x1="${left}" y1="${top - 4}" x2="${left}" y2="${bottom}" stroke="${INK}" stroke-width="2"/>`;
  body += `<line x1="${left}" y1="${bottom}" x2="${right + 4}" y2="${bottom}" stroke="${INK}" stroke-width="2"/>`;
  if (yUnit) {
    body += `<text x="${left - 4}" y="${top - 12}" text-anchor="start" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="${MUTED}">${esc(yUnit)}</text>`;
  }

  // X ticks & labels (padded away from Y-axis so first data label never touches the axis)
  const n = xLabels.length;
  const xStart = left + 36, xEnd = right - 14;
  const spanX = xEnd - xStart;
  const stepX = n > 1 ? spanX / (n - 1) : spanX;
  const xCoords = xLabels.map((lbl, i) => {
    const x = xStart + (n > 1 ? i * stepX : spanX / 2);
    body += `<line x1="${x.toFixed(1)}" y1="${bottom}" x2="${x.toFixed(1)}" y2="${bottom + 5}" stroke="${INK}" stroke-width="1.5"/>`;
    body += `<text x="${x.toFixed(1)}" y="${bottom + 18}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="${INK}">${esc(lbl)}</text>`;
    return x;
  });

  if (xTitle) {
    body += `<text x="${(left + right) / 2}" y="${bottom + 36}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="${MUTED}">${esc(xTitle)}</text>`;
  }

  // Series
  series.forEach((s, sIdx) => {
    const color = s.color || PALETTE[sIdx % PALETTE.length];
    const pts = s.values.map((val, i) => {
      const x = xCoords[i];
      const y = bottom - ((val - yMin) / (yMax - yMin)) * h;
      return { x, y, val };
    });
    const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    body += `<path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => {
      body += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${color}" stroke="#FFFFFF" stroke-width="1.5"/>`;
      const dy = (s.labelOffsets && s.labelOffsets[i] !== undefined) ? s.labelOffsets[i] : -12;
      body += `<text x="${p.x.toFixed(1)}" y="${(p.y + dy).toFixed(1)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="${color}">${p.val}</text>`;
    });
  });

  // Legend for multi-series
  if (series.length > 1) {
    series.forEach((s, idx) => {
      const color = s.color || PALETTE[idx % PALETTE.length];
      const lx = 175 + idx * 145;
      body += `<line x1="${lx}" y1="296" x2="${lx + 20}" y2="296" stroke="${color}" stroke-width="3"/>`;
      body += `<circle cx="${lx + 10}" cy="296" r="3.5" fill="${color}"/>`;
      body += `<text x="${lx + 26}" y="296" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${INK}">${esc(s.name)}</text>`;
    });
  }

  return wrapSvg(body, title, series.length === 1 ? subtitle : '');
}

const diagrams = {
  // 1. Lesson 17: Data Classification Tree
  'math7_0812_data_tree.svg': wrapSvg(`
    <rect x="195" y="48" width="150" height="38" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
    <text x="270" y="67" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1E40AF">COLLECTED DATA</text>

    <line x1="230" y1="86" x2="135" y2="132" stroke="${INK}" stroke-width="2"/>
    <line x1="310" y1="86" x2="395" y2="132" stroke="${INK}" stroke-width="2"/>

    <rect x="35" y="132" width="200" height="58" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
    <text x="135" y="151" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#065F46">Numerical (Quantitative)</text>
    <text x="135" y="172" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="11.5" fill="${MUTED}">e.g., 43 kg, 12 medals, 3 hours</text>

    <rect x="285" y="132" width="220" height="44" rx="10" fill="#FFF7ED" stroke="#EA580C" stroke-width="2"/>
    <text x="395" y="154" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#9A3412">Non-Numerical (Categorical)</text>

    <line x1="345" y1="176" x2="300" y2="218" stroke="${INK}" stroke-width="2"/>
    <line x1="445" y1="176" x2="455" y2="218" stroke="${INK}" stroke-width="2"/>

    <rect x="200" y="218" width="160" height="60" rx="10" fill="#FAF9F6" stroke="#CBD5E1" stroke-width="1.8"/>
    <text x="280" y="238" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="${INK}">Cannot Be Ordered</text>
    <text x="280" y="259" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="11" fill="${MUTED}">Names, cities, planets</text>

    <rect x="372" y="218" width="150" height="60" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.8"/>
    <text x="447" y="238" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#5B21B6">Can Be Ordered</text>
    <text x="447" y="259" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="11" fill="${MUTED}">Good, Average, Poor</text>
  `, 'Lesson 17: Data Classification Map', 'Always check: Is it a number? If not, can it be ranked in order?'),

  // 2. Lesson 17: Biased vs Representative Sample
  'math7_0812_sample_bias.svg': wrapSvg(`
    <rect x="24" y="46" width="236" height="232" rx="12" fill="#FFF1F2" stroke="#FECDD3" stroke-width="1.8"/>
    <text x="142" y="70" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#BE123C">NOT Representative (Biased)</text>
    <text x="142" y="106" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="${INK}">Goal: Survey ALL students</text>
    <rect x="52" y="126" width="180" height="62" rx="10" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.5"/>
    <text x="142" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#BE123C">Only asks 1 small group</text>
    <text x="142" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="${MUTED}">(e.g., Football Club or Boys only)</text>
    <text x="142" y="220" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#9F1239">Misses the rest of the school!</text>
    <text x="142" y="244" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#BE123C">Conclusion is NOT valid</text>

    <rect x="280" y="46" width="236" height="232" rx="12" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.8"/>
    <text x="398" y="70" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#047857">Representative Sample</text>
    <text x="398" y="106" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="600" fill="${INK}">Goal: Survey ALL students</text>
    <rect x="308" y="126" width="180" height="62" rx="10" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="1.5"/>
    <text x="398" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#047857">Random &amp; fair selection</text>
    <text x="398" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="${MUTED}">(e.g., Every 10th house / all classes)</text>
    <text x="398" y="220" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#065F46">Reflects the whole target group!</text>
    <text x="398" y="244" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#047857">Conclusion is reasonable</text>
  `, 'Lesson 17: Representativeness of Data', 'A valid conclusion must match the exact target population'),

  // 3. Lesson 18: Competition Medals (SGK H.5.6)
  'math7_0812_pie_medals.svg': pieChart('Competition Medal Distribution (SGK Fig. 5.6)', [
    { label: 'Gold Medal (10%)', pct: 10, color: '#7C3AED' },
    { label: 'Silver Medal (20%)', pct: 20, color: '#D97706' },
    { label: 'Bronze Medal (20%)', pct: 20, color: '#059669' },
    { label: 'No Medal (50%)', pct: 50, color: '#EA580C' }
  ], 'Half a circle = 50% · Equal sectors represent equal percentages'),

  // 4. Lesson 18: Free-Time Activities of 200 Grade 7 Students (SGK H.5.16)
  'math7_0812_pie_freetime.svg': pieChart('Grade 7 Free-Time Activities (200 Students)', [
    { label: 'Listening to Music', pct: 20, color: '#059669' },
    { label: 'Watching TV', pct: 10, color: '#EA580C' },
    { label: 'Playing Sports', pct: 30, color: '#2563EB' },
    { label: 'Reading Books', pct: 25, color: '#7C3AED' },
    { label: 'Other Activities', pct: 15, color: '#D97706' }
  ], 'Total = 200 students (100%) · Quarter circle = 25%'),

  // 5. Lesson 18: Blood Types of 200 Volunteers (SGK Ex 5.8 / H.5.20)
  'math7_0812_pie_blood.svg': pieChart('Blood Types of 200 Volunteers (SGK Ex. 5.8)', [
    { label: 'Blood Type A', pct: 20, color: '#2563EB' },
    { label: 'Blood Type B', pct: 30, color: '#E11D48' },
    { label: 'Blood Type AB', pct: 10, color: '#059669' },
    { label: 'Blood Type O', pct: 40, color: '#7C3AED' }
  ], 'Total volunteers = 200 · Sum of sectors = 20% + 30% + 10% + 40% = 100%'),

  // 6. Lesson 18: Swimming Skills of 500 Students (SGK Ex 2 / H.5.12)
  'math7_0812_pie_swimming.svg': pieChart('Primary School Swimming Skills (500 Students)', [
    { label: 'Proficient Swimmer', pct: 50, color: '#059669' },
    { label: 'Basic Swimmer', pct: 35, color: '#EA580C' },
    { label: 'Cannot Swim Yet', pct: 15, color: '#D97706' }
  ], '500 students surveyed: 250 proficient, 175 basic, 75 cannot swim'),

  // 7. Lesson 18: Favorite Pets of 40 Classmates (SGK Ex 5.7)
  'math7_0812_pie_pets.svg': pieChart('Favorite Pets of 40 Students (SGK Ex. 5.7)', [
    { label: 'Dogs (10 students)', pct: 25, color: '#2563EB', hidePct: true },
    { label: 'Cats (20 students)', pct: 50, color: '#EA580C', hidePct: true },
    { label: 'Birds (7 students)', pct: 17.5, color: '#059669', hidePct: true },
    { label: 'Fish (3 students)', pct: 7.5, color: '#7C3AED', hidePct: true }
  ], 'Calculate each percentage from Total = 10 + 20 + 7 + 3 = 40 students'),

  // 8. Lesson 18: Nutrition Energy Structure (SBT Ex 5.16 / H.5.8)
  'math7_0812_pie_nutrition.svg': pieChart('Daily Diet Energy Structure (SBT Ex. 5.16)', [
    { label: 'Carbohydrates (Glucid)', pct: 63, color: '#2563EB' },
    { label: 'Fats (Lipid)', pct: 20, color: '#0891B2' },
    { label: 'Protein', pct: 17, color: '#64748B' }
  ], 'Check sum: 63% + 20% + 17% = 100%'),

  // 9. Lesson 18: Transport to School (SBT Ex 5.11 / H.5.3)
  'math7_0812_pie_transport.svg': pieChart('How Students Travel to School (SBT Ex. 5.11)', [
    { label: 'Bicycle', pct: 50, color: '#2563EB' },
    { label: 'Bus', pct: 20, color: '#059669' },
    { label: 'Walking', pct: 20, color: '#D97706' },
    { label: 'Car', pct: 10, color: '#7C3AED' }
  ], 'Each 10% slice equals 1/10 of the circle (36°)'),

  // 10. Lesson 19: Bean Plant Height (SGK Ex 1 / H.5.24)
  'math7_0812_line_plant.svg': lineGraph('Bean Plant Height Over 5 Days (SGK Fig. 5.24)', {
    xLabels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
    series: [{ name: 'Height', values: [0.5, 0.75, 1.0, 1.4, 2.5], color: '#2563EB' }],
    yMin: 0, yMax: 3, yStep: 0.5, yUnit: 'Height (cm)',
    subtitle: 'Steeper slope = faster growth (Day 4 to Day 5 grew +1.1 cm)'
  }),

  // 11. Lesson 19: International Visitors to Vietnam (SGK H.5.25)
  'math7_0812_line_visitors.svg': lineGraph('International Visitors to Vietnam (SGK Fig. 5.25)', {
    xLabels: ['2015', '2016', '2017', '2018', '2019', '2020'],
    series: [{ name: 'Visitors', values: [8, 10, 12.9, 15.5, 18, 4], color: '#2563EB', labelOffsets: [-12, -12, 16, 16, -12, -12] }],
    yMin: 0, yMax: 20, yStep: 5, yUnit: 'Million visitors',
    subtitle: 'Steady increase 2015–2019, followed by a sharp drop in 2020'
  }),

  // 12. Lesson 19: 100m World Record (SGK Ex 5.10 / H.5.32)
  'math7_0812_line_100m.svg': lineGraph('100m Sprint World Record (SGK Ex. 5.10)', {
    xLabels: ['1912', '1930', '1960', '1991', '2005', '2009'],
    series: [{ name: 'Time', values: [10.6, 10.3, 10.0, 9.86, 9.77, 9.58], color: '#059669' }],
    yMin: 9.0, yMax: 11.0, yStep: 0.5, yUnit: 'Time (seconds)',
    subtitle: 'Record time decreased steadily from 1912 to 2009'
  }),

  // 13. Lesson 19: Global Flood Events (SBT Ex 5.18 / H.5.12)
  'math7_0812_line_floods.svg': lineGraph('Global Flood Events 2013–2018 (SBT Ex. 5.18)', {
    xLabels: ['2013', '2014', '2015', '2016', '2017', '2018'],
    series: [{ name: 'Floods', values: [149, 135, 162, 159, 126, 127], color: '#0891B2', labelOffsets: [-12, 16, -12, -12, 16, -12] }],
    yMin: 100, yMax: 170, yStep: 10, yUnit: 'Flood events',
    subtitle: 'Peak year: 2015 (162 events) · Lowest year: 2017 (126 events)'
  }),

  // 14. Lesson 19: Electronics Imports China vs South Korea (SBT Ex 5.21 / H.5.15)
  'math7_0812_line_imports.svg': lineGraph('Electronics Imports: China vs. South Korea (SBT Ex. 5.21)', {
    xLabels: ['2016', '2017', '2018', '2019', '2020', '2021'],
    series: [
      { name: 'South Korea', values: [2.76, 4.34, 5.83, 5.79, 5.50, 5.84], color: '#64748B', labelOffsets: [-12, -12, -12, -12, -12, 16] },
      { name: 'China', values: [1.66, 2.10, 2.11, 3.94, 3.91, 6.30], color: '#2563EB', labelOffsets: [16, 16, 16, 16, 16, -12] }
    ],
    yMin: 0, yMax: 7, yStep: 1, yUnit: 'Billion USD'
  }),

  // 15. Lesson 19: Desktop vs Laptop Sales (SGK Ex 2 / H.5.26)
  'math7_0812_line_computers.svg': lineGraph('Monthly Computer Sales (SGK Fig. 5.26)', {
    xLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    series: [
      { name: 'Desktops', values: [80, 45, 25, 20, 10, 5], color: '#2563EB', labelOffsets: [-12, -12, 16, 16, 16, 16] },
      { name: 'Laptops', values: [30, 25, 35, 50, 45, 55], color: '#EA580C', labelOffsets: [-12, 16, -12, -12, -12, -12] }
    ],
    yMin: 0, yMax: 100, yStep: 20, yUnit: 'Units sold'
  })
};

let count = 0;
for (const [filename, content] of Object.entries(diagrams)) {
  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8');
  count++;
}
console.log(`✅ Generated ${count} Academic Light Chapter V SVGs in ${OUT_DIR}`);
