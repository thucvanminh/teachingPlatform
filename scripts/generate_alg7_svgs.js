const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/geometry');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Helper: Academic Light Theme SVG wrapper (Warm Paper / crisp white card, kid-friendly fonts)
const wrap = (body, w = 560, h = 280, bg = '#FFFFFF') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="auto" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
  <rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="16" fill="${bg}" stroke="#CBD5E1" stroke-width="2"/>
  ${body}
</svg>\n`;

const defs = `
  <defs>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arrowDark" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="arrowOrange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#EA580C"/>
    </marker>
    <marker id="arrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
`;

const svgs = {};

// 1. Numeric vs Algebraic Expressions
svgs['alg7_box_expression.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Numbers Only vs. Numbers + Mystery Letters</text>

  <!-- Left Card: Numeric -->
  <rect x="28" y="54" width="236" height="196" rx="14" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
  <rect x="28" y="54" width="236" height="40" rx="14" fill="#475569"/>
  <rect x="28" y="74" width="236" height="20" fill="#475569"/>
  <text x="146" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">NUMERIC EXPRESSION</text>
  <text x="146" y="138" text-anchor="middle" font-size="26" font-weight="800" fill="#0F172A">23 + 8 × 9</text>
  <text x="146" y="176" text-anchor="middle" font-size="19" font-weight="700" fill="#334155">(3⁴ − 5) ÷ 8</text>
  <rect x="43" y="198" width="206" height="34" rx="17" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="146" y="220" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">Only numbers — NO letters</text>

  <!-- Right Card: Algebraic -->
  <rect x="296" y="54" width="236" height="196" rx="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
  <rect x="296" y="54" width="236" height="40" rx="14" fill="#2563EB"/>
  <rect x="296" y="74" width="236" height="20" fill="#2563EB"/>
  <text x="414" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">ALGEBRAIC EXPRESSION</text>
  <text x="380" y="142" text-anchor="middle" font-size="28" font-weight="800" fill="#0F172A">3 ·</text>
  <rect x="404" y="112" width="42" height="42" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
  <text x="425" y="141" text-anchor="middle" font-size="24" font-weight="800" fill="#B45309">a</text>
  <text x="476" y="142" text-anchor="middle" font-size="28" font-weight="800" fill="#0F172A">+ 7</text>
  <text x="414" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#B45309">↑ mystery box = variable</text>
  <rect x="311" y="198" width="206" height="34" rx="17" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
  <text x="414" y="220" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1D4ED8">Letters stand for numbers!</text>
`);

// 2. Plug-in Value Machine
svgs['alg7_plug_in_machine.svg'] = wrap(`
  ${defs}
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">The Value Machine: Plug In a Number, Get an Answer!</text>

  <!-- Input box -->
  <rect x="32" y="102" width="112" height="84" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
  <text x="88" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#92400E">INPUT</text>
  <text x="88" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="#B45309">x = 2.5</text>

  <!-- Arrow 1 -->
  <line x1="146" y1="144" x2="188" y2="144" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arrowBlue)"/>

  <!-- Machine -->
  <rect x="196" y="76" width="168" height="136" rx="18" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/>
  <rect x="218" y="92" width="124" height="30" rx="8" fill="#2563EB"/>
  <text x="280" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">RULE MACHINE</text>
  <text x="280" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="#0F172A">40x + 15</text>
  <text x="280" y="186" text-anchor="middle" font-size="14" font-weight="700" fill="#1D4ED8">40 × 2.5 + 15</text>

  <!-- Arrow 2 -->
  <line x1="366" y1="144" x2="408" y2="144" stroke="#059669" stroke-width="3.5" marker-end="url(#arrowGreen)"/>

  <!-- Output box -->
  <rect x="416" y="102" width="112" height="84" rx="14" fill="#ECFDF5" stroke="#059669" stroke-width="2.5"/>
  <text x="472" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#065F46">VALUE</text>
  <text x="472" y="164" text-anchor="middle" font-size="28" font-weight="800" fill="#047857">115</text>

  <text x="280" y="248" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Swap the letter x with 2.5, then calculate carefully.</text>
`);

// 3. Rectangle Perimeter
svgs['alg7_rect_perimeter.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Rectangle Perimeter: Walk All 4 Sides</text>

  <rect x="130" y="76" width="300" height="128" rx="6" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/>
  <!-- Right angle marks -->
  <path d="M 130 92 L 146 92 L 146 76" fill="none" stroke="#2563EB" stroke-width="2"/>
  <path d="M 414 76 L 414 92 L 430 92" fill="none" stroke="#2563EB" stroke-width="2"/>
  <path d="M 130 188 L 146 188 L 146 204" fill="none" stroke="#2563EB" stroke-width="2"/>
  <path d="M 414 204 L 414 188 L 430 188" fill="none" stroke="#2563EB" stroke-width="2"/>

  <!-- Side labels -->
  <text x="280" y="65" text-anchor="middle" font-size="16" font-weight="800" fill="#0F172A">x + 3 (cm)</text>
  <text x="280" y="226" text-anchor="middle" font-size="16" font-weight="800" fill="#0F172A">x + 3 (cm)</text>
  <text x="114" y="140" text-anchor="end" dominant-baseline="central" font-size="16" font-weight="800" fill="#D97706">x (cm)</text>
  <text x="446" y="140" text-anchor="start" dominant-baseline="central" font-size="16" font-weight="800" fill="#D97706">x (cm)</text>

  <text x="280" y="144" text-anchor="middle" font-size="17" font-weight="800" fill="#1D4ED8">P = 2(x + x + 3) = 4x + 6</text>
  <text x="280" y="256" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Length is 3 cm longer than width x.</text>
`);

// 4. Trapezoid Area
svgs['alg7_trapezoid_area.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Trapezoid Area Formula</text>

  <!-- Trapezoid -->
  <polygon points="180,82 380,82 446,204 114,204" fill="#ECFDF5" stroke="#059669" stroke-width="3"/>
  <!-- Dashed height line -->
  <line x1="216" y1="82" x2="216" y2="204" stroke="#EA580C" stroke-width="2.5" stroke-dasharray="6,5"/>
  <!-- Right angle mark -->
  <path d="M 216 188 L 232 188 L 232 204" fill="none" stroke="#EA580C" stroke-width="2"/>

  <!-- Labels -->
  <text x="280" y="68" text-anchor="middle" font-size="17" font-weight="800" fill="#065F46">top base = a</text>
  <text x="280" y="228" text-anchor="middle" font-size="17" font-weight="800" fill="#065F46">bottom base = b</text>
  <text x="206" y="144" text-anchor="end" dominant-baseline="central" font-size="17" font-weight="800" fill="#EA580C">h</text>
  <rect x="256" y="124" width="136" height="40" rx="10" fill="#FFFFFF" stroke="#059669" stroke-width="1.5"/>
  <text x="324" y="150" text-anchor="middle" font-size="16" font-weight="800" fill="#047857">S = (a + b)·h / 2</text>
  <text x="280" y="256" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">a, b, and h must use the same unit!</text>
`);

// 5. Rectangular Box Volume
svgs['alg7_box_volume.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Box Volume: Length × Width × Height</text>

  <!-- 3D Box faces -->
  <!-- Front face -->
  <polygon points="150,126 350,126 350,214 150,214" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/>
  <!-- Top face -->
  <polygon points="150,126 220,76 420,76 350,126" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.5"/>
  <!-- Right face -->
  <polygon points="350,126 420,76 420,164 350,214" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.5"/>

  <!-- Labels -->
  <text x="250" y="236" text-anchor="middle" font-size="16" font-weight="800" fill="#0F172A">length = a</text>
  <text x="402" y="200" text-anchor="start" font-size="16" font-weight="800" fill="#0F172A">width = b</text>
  <text x="434" y="122" text-anchor="start" dominant-baseline="central" font-size="16" font-weight="800" fill="#D97706">height = a + b</text>

  <text x="250" y="176" text-anchor="middle" font-size="18" font-weight="800" fill="#1E3A8A">V = a · b · (a + b)</text>
  <text x="280" y="260" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Multiply all three edges together to find the volume.</text>
`);

// 6. Anatomy of a Monomial
svgs['alg7_monomial_anatomy.svg'] = wrap(`
  ${defs}
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Meet a Monomial: 3 Parts to Spot!</text>

  <!-- Big Monomial Card -->
  <rect x="160" y="64" width="240" height="106" rx="18" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.5"/>
  <text x="236" y="138" text-anchor="middle" font-size="56" font-weight="800" fill="#2563EB">−4</text>
  <text x="296" y="138" text-anchor="middle" font-size="56" font-weight="800" fill="#0F172A">x</text>
  <text x="330" y="108" text-anchor="middle" font-size="34" font-weight="800" fill="#EA580C">3</text>

  <!-- Callout 1: Coefficient -->
  <line x1="224" y1="154" x2="112" y2="196" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrowBlue)"/>
  <rect x="28" y="200" width="160" height="58" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
  <text x="108" y="224" text-anchor="middle" font-size="13" font-weight="800" fill="#1D4ED8">COEFFICIENT</text>
  <text x="108" y="246" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">−4 (number in front)</text>

  <!-- Callout 2: Variable -->
  <line x1="296" y1="154" x2="280" y2="196" stroke="#334155" stroke-width="2.5" marker-end="url(#arrowDark)"/>
  <rect x="200" y="200" width="160" height="58" rx="12" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>
  <text x="280" y="224" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">VARIABLE</text>
  <text x="280" y="246" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">x (the letter)</text>

  <!-- Callout 3: Degree -->
  <line x1="348" y1="108" x2="452" y2="196" stroke="#EA580C" stroke-width="2.5" marker-end="url(#arrowOrange)"/>
  <rect x="372" y="200" width="160" height="58" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="2"/>
  <text x="452" y="224" text-anchor="middle" font-size="13" font-weight="800" fill="#C2410C">DEGREE</text>
  <text x="452" y="246" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">3 (the power of x)</text>
`);

// 7. Combining Like Terms (Same Color Blocks!)
svgs['alg7_combine_like_terms.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Combine Like Terms: Match the Same Power!</text>

  <!-- Top row: unsimplified -->
  <text x="40" y="76" font-size="13" font-weight="700" fill="#64748B">BEFORE:</text>
  <rect x="112" y="54" width="84" height="40" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
  <text x="154" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#1D4ED8">6x³</text>

  <rect x="208" y="54" width="84" height="40" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
  <text x="250" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#BE185D">−5x²</text>

  <rect x="304" y="54" width="84" height="40" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
  <text x="346" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#1D4ED8">−4x³</text>

  <rect x="400" y="54" width="76" height="40" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="438" y="80" text-anchor="middle" font-size="18" font-weight="800" fill="#B45309">+7</text>

  <!-- Matching connectors -->
  <path d="M 154 96 C 154 126, 346 126, 346 96" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5,4"/>
  <text x="250" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">Same x³ team!  (6 − 4 = 2)</text>

  <!-- Bottom row: simplified -->
  <text x="40" y="198" font-size="13" font-weight="700" fill="#059669">AFTER:</text>
  <rect x="112" y="168" width="110" height="50" rx="12" fill="#2563EB"/>
  <text x="167" y="199" text-anchor="middle" font-size="21" font-weight="800" fill="#FFFFFF">2x³</text>

  <rect x="238" y="168" width="110" height="50" rx="12" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
  <text x="293" y="199" text-anchor="middle" font-size="21" font-weight="800" fill="#BE185D">−5x²</text>

  <rect x="364" y="168" width="100" height="50" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="414" y="199" text-anchor="middle" font-size="21" font-weight="800" fill="#B45309">+7</text>

  <text x="280" y="250" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Only blocks with the EXACT same power of x can add together.</text>
`);

// 8. Sorting Train (Descending Powers + Missing Power Ghost Car)
svgs['alg7_sorting_train.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Descending Order Train: Biggest Power First!</text>

  <!-- Track -->
  <line x1="28" y1="202" x2="532" y2="202" stroke="#64748B" stroke-width="4"/>

  <!-- Car 1: x^4 -->
  <rect x="34" y="102" width="90" height="74" rx="12" fill="#1D4ED8"/>
  <text x="79" y="136" text-anchor="middle" font-size="21" font-weight="800" fill="#FFFFFF">−3x⁴</text>
  <text x="79" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#DBEAFE">power 4</text>
  <circle cx="56" cy="188" r="10" fill="#334155"/><circle cx="102" cy="188" r="10" fill="#334155"/>

  <!-- Car 2: missing x^3 -->
  <rect x="136" y="102" width="90" height="74" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="6,4"/>
  <text x="181" y="136" text-anchor="middle" font-size="19" font-weight="700" fill="#64748B">+0x³</text>
  <text x="181" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#94A3B8">missing!</text>
  <circle cx="158" cy="188" r="10" fill="#CBD5E1"/><circle cx="204" cy="188" r="10" fill="#CBD5E1"/>

  <!-- Car 3: x^2 -->
  <rect x="238" y="114" width="88" height="62" rx="12" fill="#2563EB"/>
  <text x="282" y="144" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">+5x²</text>
  <text x="282" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="#DBEAFE">power 2</text>
  <circle cx="260" cy="188" r="10" fill="#334155"/><circle cx="304" cy="188" r="10" fill="#334155"/>

  <!-- Car 4: x^1 -->
  <rect x="338" y="122" width="88" height="54" rx="12" fill="#3B82F6"/>
  <text x="382" y="149" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">−2x</text>
  <text x="382" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#EFF6FF">power 1</text>
  <circle cx="360" cy="188" r="10" fill="#334155"/><circle cx="404" cy="188" r="10" fill="#334155"/>

  <!-- Car 5: constant -->
  <rect x="438" y="130" width="88" height="46" rx="12" fill="#059669"/>
  <text x="482" y="154" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">+1</text>
  <text x="482" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#ECFDF5">power 0</text>
  <circle cx="460" cy="188" r="10" fill="#334155"/><circle cx="504" cy="188" r="10" fill="#334155"/>

  <text x="280" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">4  &gt;  (3)  &gt;  2  &gt;  1  &gt;  0</text>
  <text x="280" y="242" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">A missing term simply has coefficient 0.</text>
`);

// 9. Polynomial Key Numbers (Degree, Leading Coefficient, Constant Term)
svgs['alg7_poly_parts.svg'] = wrap(`
  ${defs}
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">The 3 Special Numbers of a Simplified Polynomial</text>

  <rect x="64" y="66" width="432" height="74" rx="16" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.5"/>
  <text x="160" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="#2563EB">−3</text>
  <text x="200" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="#0F172A">x</text>
  <text x="224" y="96" text-anchor="middle" font-size="24" font-weight="800" fill="#EA580C">4</text>
  <text x="320" y="114" text-anchor="middle" font-size="32" font-weight="700" fill="#475569">+ 5x² − 2x</text>
  <text x="434" y="114" text-anchor="middle" font-size="36" font-weight="800" fill="#059669">+ 1</text>

  <!-- Leading coeff -->
  <line x1="158" y1="126" x2="112" y2="182" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrowBlue)"/>
  <rect x="26" y="188" width="164" height="68" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
  <text x="108" y="213" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">LEADING COEFFICIENT</text>
  <text x="108" y="241" text-anchor="middle" font-size="24" font-weight="800" fill="#0F172A">−3</text>

  <!-- Degree -->
  <line x1="230" y1="112" x2="280" y2="182" stroke="#EA580C" stroke-width="2.5" marker-end="url(#arrowOrange)"/>
  <rect x="198" y="188" width="164" height="68" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="2"/>
  <text x="280" y="213" text-anchor="middle" font-size="12" font-weight="800" fill="#C2410C">DEGREE (HIGHEST)</text>
  <text x="280" y="241" text-anchor="middle" font-size="24" font-weight="800" fill="#0F172A">4</text>

  <!-- Constant -->
  <line x1="434" y1="126" x2="452" y2="182" stroke="#059669" stroke-width="2.5" marker-end="url(#arrowGreen)"/>
  <rect x="370" y="188" width="164" height="68" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <text x="452" y="213" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">CONSTANT TERM</text>
  <text x="452" y="241" text-anchor="middle" font-size="24" font-weight="800" fill="#0F172A">1</text>
`);

// 10. Root Test Machine
svgs['alg7_root_machine.svg'] = wrap(`
  ${defs}
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Root Detector: Does the Output Equal ZERO?</text>

  <!-- Row 1: Root -->
  <rect x="38" y="64" width="106" height="62" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <text x="91" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="#047857">x = 2</text>
  <line x1="146" y1="95" x2="188" y2="95" stroke="#059669" stroke-width="3" marker-end="url(#arrowGreen)"/>
  <rect x="196" y="64" width="168" height="62" rx="12" fill="#F8FAFC" stroke="#334155" stroke-width="2"/>
  <text x="280" y="92" text-anchor="middle" font-size="15" font-weight="800" fill="#0F172A">G(x) = x² − 4</text>
  <text x="280" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">2² − 4 = 4 − 4</text>
  <line x1="366" y1="95" x2="408" y2="95" stroke="#059669" stroke-width="3" marker-end="url(#arrowGreen)"/>
  <rect x="416" y="64" width="112" height="62" rx="12" fill="#059669"/>
  <text x="472" y="94" text-anchor="middle" font-size="22" font-weight="800" fill="#FFFFFF">0</text>
  <text x="472" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#ECFDF5">YES, A ROOT!</text>

  <!-- Row 2: Not a root -->
  <rect x="38" y="156" width="106" height="62" rx="12" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
  <text x="91" y="194" text-anchor="middle" font-size="20" font-weight="800" fill="#334155">x = 3</text>
  <line x1="146" y1="187" x2="188" y2="187" stroke="#334155" stroke-width="3" marker-end="url(#arrowDark)"/>
  <rect x="196" y="156" width="168" height="62" rx="12" fill="#F8FAFC" stroke="#334155" stroke-width="2"/>
  <text x="280" y="184" text-anchor="middle" font-size="15" font-weight="800" fill="#0F172A">G(x) = x² − 4</text>
  <text x="280" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">3² − 4 = 9 − 4</text>
  <line x1="366" y1="187" x2="408" y2="187" stroke="#334155" stroke-width="3" marker-end="url(#arrowDark)"/>
  <rect x="416" y="156" width="112" height="62" rx="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
  <text x="472" y="186" text-anchor="middle" font-size="22" font-weight="800" fill="#B91C1C">5</text>
  <text x="472" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="#B91C1C">NOT a root</text>

  <text x="280" y="252" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Rule: a is a root of F(x) when F(a) = 0.</text>
`);

// 11. Two Water Pumps Filling a Tank
svgs['alg7_two_pumps.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Two Water Pumps Filling a Tank</text>

  <!-- Pump 1 -->
  <rect x="44" y="76" width="136" height="66" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
  <text x="112" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#1D4ED8">PUMP 1</text>
  <text x="112" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">22 m³/h × x h</text>
  <line x1="180" y1="109" x2="218" y2="109" stroke="#2563EB" stroke-width="5"/>

  <!-- Pump 2 -->
  <rect x="34" y="162" width="146" height="66" rx="12" fill="#ECFEFF" stroke="#0891B2" stroke-width="2.5"/>
  <text x="107" y="188" text-anchor="middle" font-size="14" font-weight="800" fill="#0E7490">PUMP 2</text>
  <text x="107" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F172A">16 m³/h × (x + 0.5) h</text>
  <line x1="180" y1="195" x2="218" y2="195" stroke="#0891B2" stroke-width="5"/>

  <!-- Water Tank -->
  <rect x="218" y="66" width="194" height="176" rx="10" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"/>
  <rect x="220" y="196" width="190" height="44" rx="8" fill="#BAE6FD"/>
  <rect x="220" y="126" width="190" height="70" fill="#60A5FA" opacity="0.5"/>
  <text x="315" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#0E7490">Pump 2: 16x + 8</text>
  <text x="315" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#1E3A8A">Pump 1: 22x</text>
  <text x="315" y="222" text-anchor="middle" font-size="13" font-weight="800" fill="#0369A1">Start: 1.5 m³</text>

  <!-- Summary pill -->
  <rect x="428" y="106" width="110" height="96" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
  <text x="483" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46">TOTAL</text>
  <text x="483" y="158" text-anchor="middle" font-size="18" font-weight="800" fill="#047857">38x + 9.5</text>
  <text x="483" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#065F46">(m³)</text>
`);

// 12. Ball Height Parabola H(x) = -5x^2 + 15x
svgs['alg7_ball_height.svg'] = wrap(`
  ${defs}
  <text x="280" y="32" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Ball Height: H(x) = −5x² + 15x</text>

  <!-- Axes -->
  <line x1="90" y1="224" x2="490" y2="224" stroke="#334155" stroke-width="2.5" marker-end="url(#arrowDark)"/>
  <line x1="110" y1="238" x2="110" y2="54" stroke="#334155" stroke-width="2.5" marker-end="url(#arrowDark)"/>
  <text x="502" y="228" font-size="13" font-weight="700" fill="#334155">x (s)</text>
  <text x="108" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">H (m)</text>

  <!-- Parabola from x=0 (110,224) to x=3 (410,224), peak x=1.5 H=11.25 (260, 74) -->
  <!-- Points: x=0->(110,224), x=0.5->H=6.25->(160,141), x=1->H=10->(210,91), x=1.5->H=11.25->(260,74), x=2->H=10->(310,91), x=2.5->H=6.25->(360,141), x=3->(410,224) -->
  <path d="M 110 224 Q 260 -76 410 224" fill="none" stroke="#2563EB" stroke-width="3.5"/>

  <!-- Grid dots -->
  <circle cx="110" cy="224" r="6" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>
  <circle cx="210" cy="91" r="5" fill="#2563EB"/>
  <circle cx="310" cy="91" r="5" fill="#2563EB"/>
  <circle cx="410" cy="224" r="6" fill="#EA580C" stroke="#FFFFFF" stroke-width="2"/>

  <!-- Tick labels -->
  <text x="110" y="246" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">0</text>
  <text x="210" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">1</text>
  <text x="310" y="246" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">2</text>
  <text x="410" y="246" text-anchor="middle" font-size="13" font-weight="800" fill="#EA580C">3</text>

  <!-- Annotations -->
  <text x="260" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1D4ED8">H(1) = 10 m,  H(2) = 10 m</text>
  <text x="166" y="206" text-anchor="start" font-size="12" font-weight="800" fill="#059669">Start: H(0) = 0</text>
  <text x="418" y="204" text-anchor="start" font-size="12" font-weight="800" fill="#EA580C">Lands: H(3) = 0</text>
`);

// 13. Two Trains 105 km Apart
svgs['alg7_two_trains.svg'] = wrap(`
  ${defs}
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Two Trains Moving Toward Each Other</text>

  <!-- Distance bar -->
  <line x1="60" y1="90" x2="500" y2="90" stroke="#334155" stroke-width="2" marker-start="url(#arrowDark)" marker-end="url(#arrowDark)"/>
  <rect x="234" y="72" width="92" height="32" rx="16" fill="#FFFFFF" stroke="#334155" stroke-width="1.5"/>
  <text x="280" y="93" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">105 km</text>

  <!-- Track -->
  <line x1="50" y1="178" x2="510" y2="178" stroke="#94A3B8" stroke-width="4"/>

  <!-- City A & B -->
  <circle cx="60" cy="178" r="8" fill="#2563EB"/>
  <text x="60" y="204" text-anchor="middle" font-size="13" font-weight="800" fill="#1D4ED8">City A</text>
  <circle cx="500" cy="178" r="8" fill="#EA580C"/>
  <text x="500" y="204" text-anchor="middle" font-size="13" font-weight="800" fill="#C2410C">City B</text>

  <!-- Train 1 -->
  <rect x="86" y="136" width="110" height="34" rx="8" fill="#2563EB"/>
  <text x="141" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">x km/h (1 h)</text>
  <line x1="200" y1="153" x2="236" y2="153" stroke="#2563EB" stroke-width="3" marker-end="url(#arrowBlue)"/>

  <!-- Gap -->
  <rect x="242" y="136" width="84" height="34" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="284" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">Gap D</text>

  <!-- Train 2 -->
  <line x1="366" y1="153" x2="332" y2="153" stroke="#EA580C" stroke-width="3" marker-end="url(#arrowOrange)"/>
  <rect x="370" y="136" width="112" height="34" rx="8" fill="#EA580C"/>
  <text x="426" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">y km/h (2/3 h)</text>

  <text x="280" y="246" text-anchor="middle" font-size="15" font-weight="800" fill="#0F172A">D = 105 − (x + 2/3 · y)</text>
`);

// 14. Brick Wall Volume
svgs['alg7_brick_wall.svg'] = wrap(`
  <text x="280" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#0F172A">Brick Wall Problem: 542 Bricks per m³</text>

  <!-- Wall front face -->
  <rect x="96" y="88" width="320" height="122" rx="4" fill="#FED7AA" stroke="#C2410C" stroke-width="2.5"/>
  <!-- Brick lines -->
  <line x1="96" y1="118" x2="416" y2="118" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="96" y1="148" x2="416" y2="148" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="96" y1="178" x2="416" y2="178" stroke="#EA580C" stroke-width="1.5"/>
  <!-- Vertical brick seams -->
  <line x1="160" y1="88" x2="160" y2="118" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="256" y1="88" x2="256" y2="118" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="352" y1="88" x2="352" y2="118" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="128" y1="118" x2="128" y2="148" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="224" y1="118" x2="224" y2="148" stroke="#EA580C" stroke-width="1.5"/>
  <line x1="320" y1="118" x2="320" y2="148" stroke="#EA580C" stroke-width="1.5"/>
  <!-- Side thickness -->
  <polygon points="416,88 446,72 446,194 416,210" fill="#FDBA74" stroke="#C2410C" stroke-width="2.5"/>
  <polygon points="96,88 126,72 446,72 416,88" fill="#FFEDD5" stroke="#C2410C" stroke-width="2.5"/>

  <!-- Dimension Labels -->
  <text x="256" y="232" text-anchor="middle" font-size="16" font-weight="800" fill="#0F172A">length = 6 m</text>
  <text x="80" y="150" text-anchor="end" dominant-baseline="central" font-size="16" font-weight="800" fill="#1D4ED8">x m</text>
  <text x="456" y="138" text-anchor="start" font-size="14" font-weight="800" fill="#B45309">0.2 m</text>
  <text x="456" y="156" text-anchor="start" font-size="12" font-weight="700" fill="#92400E">(20 cm)</text>

  <!-- Formula Badge -->
  <rect x="130" y="126" width="252" height="44" rx="10" fill="#FFFFFF" stroke="#C2410C" stroke-width="2" opacity="0.96"/>
  <text x="256" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#9A3412">Bricks needed = 650.4x − 450</text>
  <text x="280" y="260" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">V = 6 × 0.2 × x = 1.2x (m³)   ·   Already have 450 bricks.</text>
`);

let count = 0;
for (const [name, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
  count++;
}
console.log(`Generated ${count} SVGs in ${OUT_DIR}`);
