const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/geometry');
fs.mkdirSync(OUT_DIR, { recursive: true });

function wrapSvg(title, body, w = 560, h = 280) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">
  <rect width="${w}" height="${h}" rx="14" fill="#FAF9F6" stroke="#E2E8F0" stroke-width="1.5"/>
  <g font-family="'Inter', system-ui, -apple-system, sans-serif">
    ${body}
  </g>
</svg>
`;
}

// 1. Column Addition with blank space for missing power
const columnAddSvg = wrapSvg('Column Addition of Polynomials', `
  <text x="280" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A">Vertical Column Addition: Match Every Power</text>
  <rect x="38" y="54" width="484" height="176" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>

  <!-- Column guide bands -->
  <rect x="78" y="64" width="76" height="156" rx="6" fill="#EFF6FF"/>
  <rect x="164" y="64" width="84" height="156" rx="6" fill="#F8FAFC"/>
  <rect x="258" y="64" width="84" height="156" rx="6" fill="#EFF6FF"/>
  <rect x="352" y="64" width="80" height="156" rx="6" fill="#F8FAFC"/>
  <rect x="442" y="64" width="68" height="156" rx="6" fill="#EFF6FF"/>

  <!-- Column headers -->
  <text x="116" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">x⁴</text>
  <text x="206" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">x³</text>
  <text x="300" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">x²</text>
  <text x="392" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">x¹</text>
  <text x="476" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">const</text>

  <!-- Row P -->
  <text x="58" y="118" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">P</text>
  <text x="116" y="118" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">x⁴</text>
  <text x="206" y="118" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">+ 3x³</text>
  <text x="300" y="118" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">− 5x²</text>
  <text x="392" y="118" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">+ 7x</text>
  <rect x="452" y="100" width="48" height="26" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-dasharray="3,2"/>
  <text x="476" y="118" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">blank</text>

  <!-- Plus sign -->
  <text x="58" y="152" text-anchor="middle" font-size="20" font-weight="700" fill="#2563EB">+</text>

  <!-- Row Q -->
  <rect x="92" y="136" width="48" height="26" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-dasharray="3,2"/>
  <text x="116" y="154" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">blank</text>
  <text x="206" y="154" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">− x³</text>
  <text x="300" y="154" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">+ 4x²</text>
  <text x="392" y="154" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">− 2x</text>
  <text x="476" y="154" text-anchor="middle" font-size="17" font-weight="600" fill="#0F172A">+ 1</text>

  <!-- Divider -->
  <line x1="52" y1="172" x2="508" y2="172" stroke="#0F172A" stroke-width="2"/>

  <!-- Sum row -->
  <text x="58" y="202" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">Sum</text>
  <text x="116" y="202" text-anchor="middle" font-size="17" font-weight="700" fill="#059669">x⁴</text>
  <text x="206" y="202" text-anchor="middle" font-size="17" font-weight="700" fill="#059669">+ 2x³</text>
  <text x="300" y="202" text-anchor="middle" font-size="17" font-weight="700" fill="#059669">− x²</text>
  <text x="392" y="202" text-anchor="middle" font-size="17" font-weight="700" fill="#059669">+ 5x</text>
  <text x="476" y="202" text-anchor="middle" font-size="17" font-weight="700" fill="#059669">+ 1</text>

  <text x="280" y="258" text-anchor="middle" font-size="13" fill="#475569">Tip: Leave a blank space whenever a polynomial is missing a power of x.</text>
`, 560, 276);

// 2. Subtraction Sign-Flip Rule
const signFlipSvg = wrapSvg('Subtraction Sign Flip Rule', `
  <text x="280" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A">Subtraction Rule: Flip Every Sign Inside the Second Brackets</text>

  <!-- Top box -->
  <rect x="44" y="58" width="472" height="58" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3"/>
  <text x="64" y="93" font-size="19" font-weight="700" fill="#DC2626">−</text>
  <text x="84" y="93" font-size="19" font-weight="600" fill="#0F172A">(</text>
  <rect x="98" y="70" width="76" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1"/>
  <text x="136" y="93" text-anchor="middle" font-size="18" font-weight="700" fill="#B91C1C">− x³</text>
  <rect x="190" y="70" width="84" height="34" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1"/>
  <text x="232" y="93" text-anchor="middle" font-size="18" font-weight="700" fill="#1D4ED8">+ 4x²</text>
  <rect x="290" y="70" width="76" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1"/>
  <text x="328" y="93" text-anchor="middle" font-size="18" font-weight="700" fill="#B91C1C">− 2x</text>
  <rect x="382" y="70" width="76" height="34" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1"/>
  <text x="420" y="93" text-anchor="middle" font-size="18" font-weight="700" fill="#1D4ED8">+ 1</text>
  <text x="476" y="93" font-size="19" font-weight="600" fill="#0F172A">)</text>

  <!-- Down arrows -->
  <defs>
    <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <line x1="136" y1="108" x2="136" y2="152" stroke="#475569" stroke-width="1.8" marker-end="url(#arrG)"/>
  <line x1="232" y1="108" x2="232" y2="152" stroke="#475569" stroke-width="1.8" marker-end="url(#arrG)"/>
  <line x1="328" y1="108" x2="328" y2="152" stroke="#475569" stroke-width="1.8" marker-end="url(#arrG)"/>
  <line x1="420" y1="108" x2="420" y2="152" stroke="#475569" stroke-width="1.8" marker-end="url(#arrG)"/>
  <text x="150" y="136" font-size="11" font-weight="700" fill="#059669">flip</text>
  <text x="246" y="136" font-size="11" font-weight="700" fill="#DC2626">flip</text>
  <text x="342" y="136" font-size="11" font-weight="700" fill="#059669">flip</text>
  <text x="434" y="136" font-size="11" font-weight="700" fill="#DC2626">flip</text>

  <!-- Bottom box -->
  <rect x="44" y="158" width="472" height="58" rx="10" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
  <rect x="98" y="170" width="76" height="34" rx="6" fill="#DCFCE7" stroke="#059669" stroke-width="1"/>
  <text x="136" y="193" text-anchor="middle" font-size="18" font-weight="700" fill="#047857">+ x³</text>
  <rect x="190" y="170" width="84" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1"/>
  <text x="232" y="193" text-anchor="middle" font-size="18" font-weight="700" fill="#B91C1C">− 4x²</text>
  <rect x="290" y="170" width="76" height="34" rx="6" fill="#DCFCE7" stroke="#059669" stroke-width="1"/>
  <text x="328" y="193" text-anchor="middle" font-size="18" font-weight="700" fill="#047857">+ 2x</text>
  <rect x="382" y="170" width="76" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1"/>
  <text x="420" y="193" text-anchor="middle" font-size="18" font-weight="700" fill="#B91C1C">− 1</text>

  <text x="280" y="246" text-anchor="middle" font-size="13" fill="#475569">−(−) becomes +, and −(+) becomes −. Every single term changes sign!</text>
`, 560, 266);

// 3. Swimming Pool inside Rectangular Land Plot
const poolAreaSvg = wrapSvg('Rectangular Land Plot with Swimming Pool', `
  <text x="280" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A">Swimming Pool Inside a Rectangular Plot</text>

  <!-- Outer land plot -->
  <rect x="115" y="76" width="330" height="170" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>

  <!-- Inner pool -->
  <rect x="115" y="128" width="234" height="66" fill="#BFDBFE" stroke="#2563EB" stroke-width="2"/>
  <text x="232" y="166" text-anchor="middle" font-size="15" font-weight="700" fill="#1E40AF">Pool (Area = 3x²)</text>

  <!-- Top dimension 65 m -->
  <line x1="115" y1="56" x2="445" y2="56" stroke="#0F172A" stroke-width="1.4"/>
  <line x1="115" y1="50" x2="115" y2="62" stroke="#0F172A" stroke-width="1.4"/>
  <line x1="445" y1="50" x2="445" y2="62" stroke="#0F172A" stroke-width="1.4"/>
  <text x="280" y="51" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">65 m</text>

  <!-- Pool length segments x | x | x -->
  <line x1="115" y1="114" x2="349" y2="114" stroke="#2563EB" stroke-width="1.4"/>
  <line x1="193" y1="109" x2="193" y2="119" stroke="#2563EB" stroke-width="1.4"/>
  <line x1="271" y1="109" x2="271" y2="119" stroke="#2563EB" stroke-width="1.4"/>
  <line x1="115" y1="109" x2="115" y2="119" stroke="#2563EB" stroke-width="1.4"/>
  <line x1="349" y1="109" x2="349" y2="119" stroke="#2563EB" stroke-width="1.4"/>
  <text x="154" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#2563EB">x</text>
  <text x="232" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#2563EB">x</text>
  <text x="310" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#2563EB">x</text>

  <!-- Left vertical labels: 4 m, x, 5 m -->
  <text x="103" y="106" text-anchor="end" font-size="13" font-weight="700" fill="#059669">4 m</text>
  <text x="103" y="166" text-anchor="end" font-size="14" font-weight="700" fill="#2563EB">x</text>
  <text x="103" y="222" text-anchor="end" font-size="13" font-weight="700" fill="#059669">5 m</text>

  <!-- Left vertical bracket ticks -->
  <line x1="109" y1="128" x2="115" y2="128" stroke="#0F172A" stroke-width="1.3"/>
  <line x1="109" y1="194" x2="115" y2="194" stroke="#0F172A" stroke-width="1.3"/>

  <!-- Summary note -->
  <text x="280" y="272" text-anchor="middle" font-size="13" fill="#475569">Plot width = x + 4 + 5 = x + 9 (m) · Plot length = 65 m</text>
`, 560, 290);

// 4. Two-car catch-up diagram
const catchupSvg = wrapSvg('Two Vehicles Catch-Up Diagram', `
  <text x="280" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A">Catch-Up Motion: When Does the Car Meet the Bus?</text>

  <!-- Road line -->
  <line x1="56" y1="158" x2="504" y2="158" stroke="#334155" stroke-width="3" stroke-linecap="round"/>

  <!-- Start point A -->
  <circle cx="76" cy="158" r="6" fill="#0F172A"/>
  <text x="76" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">Start</text>
  <text x="76" y="197" text-anchor="middle" font-size="11" fill="#64748B">0 km</text>

  <!-- Head start point B (25 km) -->
  <circle cx="196" cy="158" r="6" fill="#D97706"/>
  <text x="196" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#B45309">Bus head start</text>
  <text x="196" y="197" text-anchor="middle" font-size="11" fill="#B45309">25 km</text>

  <!-- Meeting point M (85 km) -->
  <circle cx="468" cy="158" r="7" fill="#059669"/>
  <text x="468" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Meet point</text>
  <text x="468" y="197" text-anchor="middle" font-size="11" fill="#047857">85 km (x = 1 h)</text>

  <!-- Top arrow: Car 85 km/h -->
  <line x1="76" y1="92" x2="462" y2="92" stroke="#2563EB" stroke-width="2.5"/>
  <polygon points="468,92 456,86 456,98" fill="#2563EB"/>
  <rect x="206" y="64" width="136" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" stroke-width="1"/>
  <text x="274" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">Car: D(x) = 85x</text>

  <!-- Middle arrow: Bus 25 km + 60x -->
  <line x1="76" y1="128" x2="192" y2="128" stroke="#D97706" stroke-width="2.5" stroke-dasharray="5,3"/>
  <text x="134" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">25 min = 25 km</text>
  <line x1="196" y1="128" x2="462" y2="128" stroke="#059669" stroke-width="2.5"/>
  <polygon points="468,128 456,122 456,134" fill="#059669"/>
  <text x="332" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Bus: +60x (total K(x) = 60x + 25)</text>

  <!-- Formula pill -->
  <rect x="130" y="218" width="300" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
  <text x="280" y="239" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">f(x) = K(x) − D(x) = 25 − 25x = 0  ⇒  x = 1</text>
`, 560, 266);

const files = [
  ['alg7_column_add.svg', columnAddSvg],
  ['alg7_subtract_signflip.svg', signFlipSvg],
  ['alg7_pool_area.svg', poolAreaSvg],
  ['alg7_catchup_motion.svg', catchupSvg],
];

for (const [name, content] of files) {
  const full = path.join(OUT_DIR, name);
  fs.writeFileSync(full, content, 'utf8');
  console.log(`✅ Wrote ${full}`);
}
