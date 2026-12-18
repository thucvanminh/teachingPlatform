const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'fractions_1812');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Draw a mathematically exact pie/pizza circle with `total` equal wedges and `shaded` wedges filled
function drawPie(cx, cy, r, total, shaded, fillColor = '#F472B6', emptyColor = '#FFF1F2', secondShaded = 0, secondColor = '#A78BFA') {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>`;
  if (total === 1) {
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${shaded >= 1 ? fillColor : emptyColor}" stroke="#9D174D" stroke-width="2.5"/>`;
    return out;
  }
  for (let i = 0; i < total; i++) {
    const startAngle = -Math.PI / 2 + (i * 2 * Math.PI) / total;
    const endAngle = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / total;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = (endAngle - startAngle) > Math.PI ? 1 : 0;
    let color = emptyColor;
    if (i < shaded) color = fillColor;
    else if (i < shaded + secondShaded) color = secondColor;

    out += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${color}" stroke="#9D174D" stroke-width="2.5"/>`;

    // Cute strawberry dot on shaded slices
    if (color !== emptyColor) {
      const midAngle = (startAngle + endAngle) / 2;
      const dx = cx + (r * 0.58) * Math.cos(midAngle);
      const dy = cy + (r * 0.58) * Math.sin(midAngle);
      out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="6" fill="#FFFFFF" opacity="0.65"/>`;
    }
  }
  return out;
}

// Draw a chocolate bar divided into `total` equal rectangles
function drawBar(x, y, w, h, total, shaded, fillColor = '#EC4899', emptyColor = '#FFF1F2', secondShaded = 0, secondColor = '#8B5CF6') {
  let out = `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="14" fill="#92400E" opacity="0.18"/>`;
  const cellW = w / total;
  for (let i = 0; i < total; i++) {
    let color = emptyColor;
    if (i < shaded) color = fillColor;
    else if (i < shaded + secondShaded) color = secondColor;
    const cx = x + i * cellW;
    out += `<rect x="${cx.toFixed(1)}" y="${y}" width="${cellW.toFixed(1)}" height="${h}" fill="${color}" stroke="#831843" stroke-width="3"/>`;
    if (color !== emptyColor) {
      out += `<rect x="${(cx + 8).toFixed(1)}" y="${y + 8}" width="${Math.max(8, cellW - 16).toFixed(1)}" height="${h - 16}" rx="6" fill="#FFFFFF" opacity="0.25"/>`;
    }
  }
  return out;
}

// Draw a stacked fraction label (numerator / line / denominator)
function drawFrac(x, y, num, den, color = '#9D174D', size = 28) {
  return `
    <text x="${x}" y="${y - 8}" font-family="Arial, sans-serif" font-size="${size}" font-weight="bold" fill="${color}" text-anchor="middle">${esc(num)}</text>
    <line x1="${x - 20}" y1="${y}" x2="${x + 20}" y2="${y}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
    <text x="${x}" y="${y + size}" font-family="Arial, sans-serif" font-size="${size}" font-weight="bold" fill="${color}" text-anchor="middle">${esc(den)}</text>
  `;
}

// Lecture Overview SVG: Princess Bakery Fraction Guide
function makeLectureSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 440" width="880" height="440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF5F9"/>
      <stop offset="100%" stop-color="#F5F3FF"/>
    </linearGradient>
    <linearGradient id="hdr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#EC4899"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <filter id="sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#9D174D" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="880" height="440" rx="26" fill="url(#bg)" stroke="#F9A8D4" stroke-width="4"/>
  <rect x="24" y="18" width="832" height="56" rx="18" fill="url(#hdr)"/>
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#FFFFFF" text-anchor="middle">PRINCESS BAKERY: WHAT IS A FRACTION?</text>

  <!-- Card 1: Top & Bottom Anatomy -->
  <rect x="26" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="26" y="90" width="268" height="42" rx="20" fill="#FCE7F3"/>
  <text x="160" y="117" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE185D" text-anchor="middle">1. TOP &amp; BOTTOM</text>
  ${drawPie(105, 220, 56, 4, 1, '#F472B6', '#FFF1F2')}
  ${drawFrac(228, 222, '1', '4', '#DB2777', 34)}
  <rect x="40" y="302" width="240" height="46" rx="12" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="1.5"/>
  <text x="160" y="322" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D" text-anchor="middle">TOP (1) = Slices we pick</text>
  <text x="160" y="341" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#6D28D9" text-anchor="middle">BOTTOM (4) = Total equal slices</text>
  <text x="160" y="388" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#059669" text-anchor="middle">Say: "One Quarter!"</text>

  <!-- Card 2: Bigger Slice Rule -->
  <rect x="306" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#A78BFA" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="90" width="268" height="42" rx="20" fill="#EDE9FE"/>
  <text x="440" y="117" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#6D28D9" text-anchor="middle">2. WHICH SLICE IS BIGGER?</text>
  ${drawPie(374, 212, 48, 2, 1, '#A78BFA', '#F5F3FF')}
  <text x="440" y="220" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#DB2777" text-anchor="middle">&gt;</text>
  ${drawPie(506, 212, 48, 4, 1, '#A78BFA', '#F5F3FF')}
  ${drawFrac(374, 300, '1', '2', '#6D28D9', 24)}
  <text x="440" y="306" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#DB2777" text-anchor="middle">&gt;</text>
  ${drawFrac(506, 300, '1', '4', '#6D28D9', 24)}
  <rect x="320" y="352" width="240" height="52" rx="12" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="1.5"/>
  <text x="440" y="374" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#5B21B6" text-anchor="middle">Fewer cuts = BIGGER slice!</text>
  <text x="440" y="394" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">Half a pizza beats a quarter!</text>

  <!-- Card 3: Adding & Subtracting Slices -->
  <rect x="586" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="586" y="90" width="268" height="42" rx="20" fill="#D1FAE5"/>
  <text x="720" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">3. ADD &amp; SUBTRACT SLICES</text>
  <rect x="602" y="148" width="236" height="86" rx="14" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="1.5"/>
  ${drawFrac(646, 190, '1', '4', '#DB2777', 22)}
  <text x="683" y="196" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">+</text>
  ${drawFrac(720, 190, '2', '4', '#7C3AED', 22)}
  <text x="757" y="196" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">=</text>
  ${drawFrac(794, 190, '3', '4', '#059669', 22)}
  <rect x="602" y="248" width="236" height="86" rx="14" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="1.5"/>
  ${drawFrac(646, 290, '5', '6', '#DB2777', 22)}
  <text x="683" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">−</text>
  ${drawFrac(720, 290, '2', '6', '#E11D48', 22)}
  <text x="757" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">=</text>
  ${drawFrac(794, 290, '3', '6', '#059669', 22)}
  <rect x="600" y="348" width="240" height="56" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
  <text x="720" y="371" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46" text-anchor="middle">Add/Sub ONLY the TOP!</text>
  <text x="720" y="392" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">Same BOTTOM stays the same!</text>
</svg>`;
}

// Base card wrapper for questions
function wrapCard(badge, accent, badgeBg, bodySvg, footerText) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 310" width="760" height="310">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7FB"/>
      <stop offset="100%" stop-color="#F5F3FF"/>
    </linearGradient>
  </defs>
  <rect width="760" height="310" rx="24" fill="url(#qbg)" stroke="#F9A8D4" stroke-width="3.5"/>
  <rect x="24" y="16" width="712" height="42" rx="14" fill="${badgeBg}" stroke="${accent}" stroke-width="2"/>
  <text x="380" y="43" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(badge)}</text>
  <rect x="34" y="70" width="692" height="176" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  ${bodySvg}
  <rect x="34" y="256" width="692" height="38" rx="12" fill="#FEFCE8" stroke="#F59E0B" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="380" y="281" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#B45309" text-anchor="middle">${esc(footerText)}</text>
</svg>`;
}

// Q1: Equal vs Unequal Halves
function makeQ01() {
  // Left: equal halves
  const cake1 = drawPie(210, 154, 62, 2, 1, '#F472B6', '#FFF1F2') +
    `<text x="210" y="236" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#059669" text-anchor="middle">Cake 1</text>`;
  // Right: clean off-center horizontal cut (1 tiny pink top piece + 1 huge white bottom piece)
  const cake2 = `
    <defs><clipPath id="c2clip"><circle cx="550" cy="154" r="62"/></clipPath></defs>
    <circle cx="550" cy="154" r="67" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
    <circle cx="550" cy="154" r="62" fill="#FFF1F2" stroke="#9D174D" stroke-width="2.5"/>
    <rect x="488" y="92" width="124" height="34" fill="#F472B6" clip-path="url(#c2clip)"/>
    <line x1="496" y1="126" x2="604" y2="126" stroke="#9D174D" stroke-width="3"/>
    <circle cx="550" cy="154" r="62" fill="none" stroke="#9D174D" stroke-width="2.5"/>
    <text x="550" y="236" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#E11D48" text-anchor="middle">Cake 2</text>
  `;
  const vs = `<text x="380" y="164" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#94A3B8" text-anchor="middle">VS</text>`;
  return wrapCard('QUEST #1 • FAIR SHARING RULE!', '#DB2777', '#FCE7F3', cake1 + vs + cake2, 'A real fraction MUST have EQUAL slices (exact same size)!');
}

function makePieQuest(num, badge, total, shaded, footer, accent = '#DB2777', badgeBg = '#FCE7F3', fill = '#F472B6') {
  const body = `
    ${drawPie(260, 158, 68, total, shaded, fill, '#FFF1F2')}
    <text x="495" y="142" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#475569" text-anchor="middle">Total equal slices: ${total}</text>
    <text x="495" y="180" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#DB2777" text-anchor="middle">Shaded slices: ${shaded}</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

function makeBarQuest(num, badge, total, shaded, footer, accent = '#7C3AED', badgeBg = '#EDE9FE', fill = '#EC4899') {
  const body = `
    ${drawBar(110, 108, 540, 74, total, shaded, fill, '#FFF1F2')}
    <text x="380" y="220" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#475569" text-anchor="middle">Count colored squares (TOP) over total equal squares (BOTTOM)!</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

function makeLeftQuest(badge, total, eaten, isBar) {
  const left = total - eaten;
  const visual = isBar
    ? drawBar(110, 104, 540, 72, total, left, '#34D399', '#F1F5F9')
    : drawPie(250, 158, 68, total, left, '#34D399', '#F1F5F9');
  const label = isBar
    ? `<text x="380" y="218" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#047857" text-anchor="middle">Princess An ate ${eaten} pieces (gray). How many green pieces are LEFT?</text>`
    : `<text x="505" y="146" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#64748B" text-anchor="middle">Eaten (gray): ${eaten} slice(s)</text>
       <text x="505" y="182" font-family="Arial, sans-serif" font-size="21" font-weight="bold" fill="#059669" text-anchor="middle">LEFT (green): ? / ${total}</text>`;
  return wrapCard(badge, '#059669', '#D1FAE5', visual + label, 'Count the slices that are STILL LEFT on the plate!');
}

function makeCompareQuest(badge, n1, d1, n2, d2) {
  const body = `
    ${drawPie(215, 152, 62, d1, n1, '#F472B6', '#FFF1F2')}
    ${drawFrac(108, 154, n1, d1, '#DB2777', 28)}
    <text x="380" y="164" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#94A3B8" text-anchor="middle">?</text>
    ${drawPie(545, 152, 62, d2, n2, '#8B5CF6', '#F5F3FF')}
    ${drawFrac(652, 154, n2, d2, '#7C3AED', 28)}
  `;
  return wrapCard(badge, '#7C3AED', '#EDE9FE', body, 'Look closely at the colored areas — which one gives you MORE yummy pizza?');
}

function makeAddQuest(badge, n1, n2, den, isBar) {
  const visual = isBar
    ? drawBar(130, 96, 500, 62, den, n1, '#EC4899', '#FFF1F2', n2, '#8B5CF6')
    : drawPie(240, 158, 66, den, n1, '#EC4899', '#FFF1F2', n2, '#8B5CF6');
  const eq = isBar
    ? `${drawFrac(290, 204, n1, den, '#DB2777', 22)}
       <text x="335" y="210" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">+</text>
       ${drawFrac(380, 204, n2, den, '#7C3AED', 22)}
       <text x="425" y="210" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
       <text x="468" y="212" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#059669" text-anchor="middle">?</text>`
    : `${drawFrac(420, 158, n1, den, '#DB2777', 28)}
       <text x="475" y="166" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1E293B" text-anchor="middle">+</text>
       ${drawFrac(530, 158, n2, den, '#7C3AED', 28)}
       <text x="585" y="166" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
       <text x="632" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">?</text>`;
  return wrapCard(badge, '#059669', '#D1FAE5', visual + eq, `Add the pink slices + purple slices! Remember: the bottom number stays ${den}!`);
}

function makeSubQuest(badge, n1, n2, den, isBar) {
  const left = n1 - n2;
  // Remaining slices in emerald green, taken-away slices in light rose/gray, originally empty in soft white
  const visual = isBar
    ? drawBar(130, 96, 500, 62, den, left, '#34D399', '#F8FAFC', n2, '#FECDD3')
    : drawPie(240, 158, 66, den, left, '#34D399', '#F8FAFC', n2, '#FECDD3');
  const eq = isBar
    ? `${drawFrac(290, 204, n1, den, '#DB2777', 22)}
       <text x="335" y="210" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">−</text>
       ${drawFrac(380, 204, n2, den, '#E11D48', 22)}
       <text x="425" y="210" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
       <text x="468" y="212" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#059669" text-anchor="middle">?</text>`
    : `${drawFrac(420, 158, n1, den, '#DB2777', 28)}
       <text x="475" y="166" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1E293B" text-anchor="middle">−</text>
       ${drawFrac(530, 158, n2, den, '#E11D48', 28)}
       <text x="585" y="166" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
       <text x="632" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">?</text>`;
  return wrapCard(badge, '#E11D48', '#FFE4E6', visual + eq, `Start with ${n1}, take away ${n2} (light pink)! Count the green slices left — bottom stays ${den}!`);
}

// Render a sequence of tokens (fractions [n, d], whole numbers, operators, parens, or '?') centered horizontally
function makeHardEqQuest(badge, tokens, footer, accent = '#7C3AED', badgeBg = '#EDE9FE') {
  // Compute total width to center nicely inside x=[50..710] (width 660)
  const widths = tokens.map(t => {
    if (t.type === 'frac') return 58;
    if (t.type === 'box') return 62;
    if (t.type === 'op') return 36;
    if (t.type === 'paren') return 22;
    return 44; // whole
  });
  const totalW = widths.reduce((a, b) => a + b, 0);
  let curX = 380 - totalW / 2;
  let body = '';
  tokens.forEach((t, idx) => {
    const w = widths[idx];
    const cx = curX + w / 2;
    if (t.type === 'frac') {
      body += drawFrac(cx, 158, t.n, t.d, t.color || '#DB2777', 26);
    } else if (t.type === 'box') {
      body += `<rect x="${(cx - 24).toFixed(1)}" y="128" width="48" height="60" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>`;
      body += `<text x="${cx.toFixed(1)}" y="169" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>`;
    } else if (t.type === 'whole') {
      body += `<text x="${cx.toFixed(1)}" y="170" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="${t.color || '#059669'}" text-anchor="middle">${esc(t.val)}</text>`;
    } else if (t.type === 'paren') {
      body += `<text x="${cx.toFixed(1)}" y="170" font-family="Arial, sans-serif" font-size="42" font-weight="bold" fill="#64748B" text-anchor="middle">${esc(t.val)}</text>`;
    } else {
      body += `<text x="${cx.toFixed(1)}" y="168" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1E293B" text-anchor="middle">${esc(t.val)}</text>`;
    }
    curX += w;
  });
  return wrapCard(badge, accent, badgeBg, body, footer);
}

const F = (n, d, color = '#DB2777') => ({ type: 'frac', n, d, color });
const OP = (val) => ({ type: 'op', val });
const W = (val, color = '#059669') => ({ type: 'whole', val, color });
const P = (val) => ({ type: 'paren', val });
const BOX = () => ({ type: 'box' });

// Q13: Whole cake (4/4 = 1)
function makeQ13() {
  const body = `
    ${drawPie(260, 158, 68, 4, 4, '#F59E0B', '#FFFBEB')}
    ${drawFrac(455, 158, '4', '4', '#D97706', 34)}
    <text x="520" y="166" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
    <text x="585" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">?</text>
  `;
  return wrapCard('QUEST #13 • WHOLE CAKE MAGIC!', '#D97706', '#FEF3C7', body, 'All 4 out of 4 slices are here — how many WHOLE cakes is that?');
}

// Q14: Meaning of Bottom Number in 3/5
function makeQ14() {
  const body = `
    ${drawFrac(220, 158, '3', '5', '#DB2777', 42)}
    <rect x="330" y="102" width="350" height="46" rx="12" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="2"/>
    <text x="505" y="131" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#BE185D" text-anchor="middle">Top number = 3</text>
    <rect x="330" y="168" width="350" height="50" rx="12" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="3"/>
    <text x="505" y="199" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#6D28D9" text-anchor="middle">Bottom number = 5 ➔ Means what?</text>
  `;
  return wrapCard('QUEST #14 • FRACTION DETECTIVE!', '#7C3AED', '#EDE9FE', body, 'Remember: TOP = slices picked, BOTTOM = total equal slices in the whole!');
}

const files = {
  'lecture_fractions_1812.svg': makeLectureSvg(),
  'q01.svg': makeQ01(),
  'q02.svg': makeBarQuest(2, 'QUEST #2 • CHOCOLATE BAR FRACTION!', 4, 1, '1 pink piece out of 4 equal pieces = ?'),
  'q03.svg': makePieQuest(3, 'QUEST #3 • ONE HALF PIZZA!', 2, 1, '1 shaded slice out of 2 equal slices = ?'),
  'q04.svg': makePieQuest(4, 'QUEST #4 • ONE THIRD CAKE!', 3, 1, '1 shaded slice out of 3 equal slices = ?'),
  'q05.svg': makePieQuest(5, 'QUEST #5 • TWO THIRDS CAKE!', 3, 2, '2 shaded slices out of 3 equal slices = ?'),
  'q06.svg': makePieQuest(6, 'QUEST #6 • THREE QUARTERS PIZZA!', 4, 3, '3 shaded slices out of 4 equal slices = ?'),
  'q07.svg': makeBarQuest(7, 'QUEST #7 • SWEET CHOCOLATE BAR!', 5, 2, '2 colored squares out of 5 equal squares = ?'),
  'q08.svg': makeBarQuest(8, 'QUEST #8 • ROYAL CHOCOLATE BAR!', 6, 5, '5 colored squares out of 6 equal squares = ?'),
  'q09.svg': makePieQuest(9, 'QUEST #9 • 8-SLICE PARTY PIE!', 8, 3, '3 shaded slices out of 8 equal slices = ?'),
  'q10.svg': makePieQuest(10, 'QUEST #10 • 6-SLICE STRAWBERRY PIE!', 6, 3, '3 shaded slices out of 6 equal slices = ?'),
  'q11.svg': makeLeftQuest('QUEST #11 • HOW MUCH PIZZA IS LEFT?', 4, 1, false),
  'q12.svg': makeLeftQuest('QUEST #12 • HOW MUCH CHOCOLATE IS LEFT?', 5, 2, true),
  'q13.svg': makeQ13(),
  'q14.svg': makeQ14(),
  'q15.svg': makeCompareQuest('QUEST #15 • WHICH PIZZA PORTION IS BIGGER?', 1, 4, 3, 4),
  'q16.svg': makeCompareQuest('QUEST #16 • WHICH SLICE IS BIGGER?', 1, 2, 1, 4),
  'q17.svg': makeCompareQuest('QUEST #17 • WHICH SLICE IS BIGGER?', 1, 3, 1, 6),
  'q18.svg': makeAddQuest('QUEST #18 • ADD PIZZA SLICES!', 1, 2, 4, false),
  'q19.svg': makeAddQuest('QUEST #19 • ADD CHOCOLATE PIECES!', 2, 2, 5, true),
  'q20.svg': makeAddQuest('QUEST #20 • PRINCESS CAKE PARTY!', 2, 3, 6, false),
  'q21.svg': makeAddQuest('QUEST #21 • ADD SAME-BOTTOM FRACTIONS!', 1, 1, 3, false),
  'q22.svg': makeAddQuest('QUEST #22 • ADD CHOCOLATE PIECES!', 1, 3, 5, true),
  'q23.svg': makeAddQuest('QUEST #23 • ADD PIZZA SLICES!', 1, 4, 6, false),
  'q24.svg': makeAddQuest('QUEST #24 • ADD PARTY PIE SLICES!', 3, 2, 8, false),
  'q25.svg': makeAddQuest('QUEST #25 • ADD SWEET BAR SQUARES!', 2, 4, 7, true),
  'q26.svg': makeAddQuest('QUEST #26 • ADD 8-SLICE PIZZA!', 4, 3, 8, false),
  'q27.svg': makeAddQuest('QUEST #27 • MAKE A WHOLE PIZZA!', 3, 1, 4, false),
  'q28.svg': makeAddQuest('QUEST #28 • ADD 9-PIECE BAR!', 4, 3, 9, true),
  'q29.svg': makeAddQuest('QUEST #29 • ADD 10-SLICE CAKE!', 3, 4, 10, false),
  'q30.svg': makeAddQuest('QUEST #30 • ADD 8-PIECE BAR!', 5, 2, 8, true),
  'q31.svg': makeSubQuest('QUEST #31 • SUBTRACT PIZZA SLICES!', 3, 1, 4, false),
  'q32.svg': makeSubQuest('QUEST #32 • SUBTRACT CHOCOLATE PIECES!', 4, 1, 5, true),
  'q33.svg': makeSubQuest('QUEST #33 • SUBTRACT CAKE SLICES!', 5, 2, 6, false),
  'q34.svg': makeSubQuest('QUEST #34 • SUBTRACT PARTY PIE!', 7, 3, 8, false),
  'q35.svg': makeSubQuest('QUEST #35 • SUBTRACT 7-PIECE BAR!', 6, 2, 7, true),
  'q36.svg': makeSubQuest('QUEST #36 • SUBTRACT 8-SLICE PIZZA!', 6, 1, 8, false),
  'q37.svg': makeSubQuest('QUEST #37 • EAT FROM A WHOLE CAKE!', 5, 2, 5, false),
  'q38.svg': makeSubQuest('QUEST #38 • EAT FROM A WHOLE BAR!', 6, 4, 6, true),
  'q39.svg': makeSubQuest('QUEST #39 • SUBTRACT 9-SLICE PIE!', 8, 5, 9, false),
  'q40.svg': makeSubQuest('QUEST #40 • ROYAL BIRTHDAY CAKE!', 9, 4, 10, false),
  // 25 Harder Add & Subtract Fraction Quests (Q41–Q65)
  'q41.svg': makeHardEqQuest('HARD QUEST #41 • 3-FRACTION CHAIN!', [F(1,7), OP('+'), F(2,7,'#7C3AED'), OP('+'), F(3,7,'#059669'), OP('='), BOX()], 'Add all 3 TOP numbers (1 + 2 + 3) and keep 7 on the bottom!'),
  'q42.svg': makeHardEqQuest('HARD QUEST #42 • 3-FRACTION CHAIN!', [F(2,9), OP('+'), F(3,9,'#7C3AED'), OP('+'), F(2,9,'#059669'), OP('='), BOX()], 'Add all 3 TOP numbers (2 + 3 + 2) and keep 9 on the bottom!'),
  'q43.svg': makeHardEqQuest('HARD QUEST #43 • 3-FRACTION CHAIN!', [F(3,10), OP('+'), F(2,10,'#7C3AED'), OP('+'), F(4,10,'#059669'), OP('='), BOX()], 'Add all 3 TOP numbers (3 + 2 + 4) and keep 10 on the bottom!'),
  'q44.svg': makeHardEqQuest('HARD QUEST #44 • DOUBLE SUBTRACTION!', [F(7,8), OP('−'), F(2,8,'#E11D48'), OP('−'), F(1,8,'#E11D48'), OP('='), BOX()], 'Go left to right on TOP: 7 − 2 − 1, and keep 8 on the bottom!', '#E11D48', '#FFE4E6'),
  'q45.svg': makeHardEqQuest('HARD QUEST #45 • DOUBLE SUBTRACTION!', [F(9,10), OP('−'), F(3,10,'#E11D48'), OP('−'), F(2,10,'#E11D48'), OP('='), BOX()], 'Go left to right on TOP: 9 − 3 − 2, and keep 10 on the bottom!', '#E11D48', '#FFE4E6'),
  'q46.svg': makeHardEqQuest('HARD QUEST #46 • MIXED − AND + CHAIN!', [F(5,6), OP('−'), F(3,6,'#E11D48'), OP('+'), F(2,6,'#059669'), OP('='), BOX()], 'Go left to right on TOP: 5 − 3 = 2, then 2 + 2 = ? (keep 6)!', '#D97706', '#FEF3C7'),
  'q47.svg': makeHardEqQuest('HARD QUEST #47 • MIXED + AND − CHAIN!', [F(4,10), OP('+'), F(5,10,'#7C3AED'), OP('−'), F(3,10,'#E11D48'), OP('='), BOX()], 'Go left to right on TOP: 4 + 5 = 9, then 9 − 3 = ? (keep 10)!', '#D97706', '#FEF3C7'),
  'q48.svg': makeHardEqQuest('HARD QUEST #48 • MIXED − AND + CHAIN!', [F(8,12), OP('−'), F(5,12,'#E11D48'), OP('+'), F(4,12,'#059669'), OP('='), BOX()], 'Go left to right on TOP: 8 − 5 = 3, then 3 + 4 = ? (keep 12)!', '#D97706', '#FEF3C7'),
  'q49.svg': makeHardEqQuest('HARD QUEST #49 • WHOLE 1 MINUS FRACTION!', [W('1'), OP('−'), F(1,4,'#E11D48'), OP('='), BOX()], 'Magic Trick: Turn 1 whole into 4/4 first, then do 4/4 − 1/4!', '#059669', '#D1FAE5'),
  'q50.svg': makeHardEqQuest('HARD QUEST #50 • WHOLE 1 MINUS FRACTION!', [W('1'), OP('−'), F(3,7,'#E11D48'), OP('='), BOX()], 'Magic Trick: Turn 1 whole into 7/7 first, then do 7/7 − 3/7!', '#059669', '#D1FAE5'),
  'q51.svg': makeHardEqQuest('HARD QUEST #51 • WHOLE 1 MINUS FRACTION!', [W('1'), OP('−'), F(5,8,'#E11D48'), OP('='), BOX()], 'Magic Trick: Turn 1 whole into 8/8 first, then do 8/8 − 5/8!', '#059669', '#D1FAE5'),
  'q52.svg': makeHardEqQuest('HARD QUEST #52 • WHOLE 1 MINUS FRACTION!', [W('1'), OP('−'), F(3,10,'#E11D48'), OP('='), BOX()], 'Magic Trick: Turn 1 whole into 10/10 first, then subtract!', '#059669', '#D1FAE5'),
  'q53.svg': makeHardEqQuest('HARD QUEST #53 • WHOLE 1 MINUS FRACTION!', [W('1'), OP('−'), F(7,12,'#E11D48'), OP('='), BOX()], 'Magic Trick: Turn 1 whole into 12/12 first, then subtract!', '#059669', '#D1FAE5'),
  'q54.svg': makeHardEqQuest('HARD QUEST #54 • WHOLE 1 DOUBLE SUBTRACT!', [W('1'), OP('−'), F(2,9,'#E11D48'), OP('−'), F(3,9,'#E11D48'), OP('='), BOX()], 'Turn 1 into 9/9, then do 9 − 2 − 3 on top (keep 9)!', '#059669', '#D1FAE5'),
  'q55.svg': makeHardEqQuest('DETECTIVE #55 • FIND THE MISSING FRACTION!', [F(2,7), OP('+'), BOX(), OP('='), F(6,7,'#059669')], '2 plus WHAT equals 6? Keep the bottom number 7!', '#DB2777', '#FCE7F3'),
  'q56.svg': makeHardEqQuest('DETECTIVE #56 • FIND THE MISSING FRACTION!', [BOX(), OP('+'), F(3,8,'#7C3AED'), OP('='), F(7,8,'#059669')], 'WHAT plus 3 equals 7? Keep the bottom number 8!', '#DB2777', '#FCE7F3'),
  'q57.svg': makeHardEqQuest('DETECTIVE #57 • SUBTRACTION TRAP!', [F(7,9), OP('−'), BOX(), OP('='), F(2,9,'#059669')], '7 minus WHAT equals 2? Subtract: 7 − 2 = ? (keep 9)!', '#E11D48', '#FFE4E6'),
  'q58.svg': makeHardEqQuest('DETECTIVE #58 • FIND THE BIG START!', [BOX(), OP('−'), F(3,10,'#E11D48'), OP('='), F(4,10,'#059669')], 'The missing box is the BIG start! Add: 4/10 + 3/10 = ?', '#E11D48', '#FFE4E6'),
  'q59.svg': makeHardEqQuest('DETECTIVE #59 • COMPLETE THE WHOLE 1!', [F(3,8), OP('+'), BOX(), OP('='), W('1')], 'Remember 1 = 8/8! What plus 3/8 makes 8/8?', '#7C3AED', '#EDE9FE'),
  'q60.svg': makeHardEqQuest('DETECTIVE #60 • WHOLE 1 SUBTRACTION TRAP!', [W('1'), OP('−'), BOX(), OP('='), F(4,9,'#059669')], 'Remember 1 = 9/9! 9/9 minus WHAT equals 4/9?', '#7C3AED', '#EDE9FE'),
  'q61.svg': makeHardEqQuest('DETECTIVE #61 • 3-PART MISSING FRACTION!', [F(2,12), OP('+'), F(3,12,'#7C3AED'), OP('+'), BOX(), OP('='), F(11,12,'#059669')], 'First add 2/12 + 3/12 = 5/12. Then 5 plus WHAT equals 11?', '#7C3AED', '#EDE9FE'),
  'q62.svg': makeHardEqQuest('BOSS #62 • PARENTHESES FIRST!', [F(11,12), OP('−'), P('('), F(3,12,'#7C3AED'), OP('+'), F(4,12,'#7C3AED'), P(')'), OP('='), BOX()], 'Step 1: Add inside ( ) first! Step 2: Subtract from 11/12!', '#7C3AED', '#EDE9FE'),
  'q63.svg': makeHardEqQuest('BOSS #63 • WHOLE 1 & PARENTHESES!', [W('1'), OP('−'), P('('), F(2,10,'#7C3AED'), OP('+'), F(5,10,'#7C3AED'), P(')'), OP('='), BOX()], 'Step 1: Add inside ( ) = 7/10. Step 2: Do 10/10 − 7/10!', '#7C3AED', '#EDE9FE'),
  'q64.svg': makeHardEqQuest('BOSS #64 • ROYAL CAKE WORD PROBLEM!', [W('1'), OP('−'), F(4,12,'#E11D48'), OP('−'), F(3,12,'#E11D48'), OP('='), BOX()], 'Whole 12-slice cake (12/12) minus Mom (4/12) minus Dad (3/12)!', '#D97706', '#FEF3C7'),
  'q65.svg': makeHardEqQuest('FINAL GRAND BOSS #65 • 4-TERM CHALLENGE!', [F(15,15,'#059669'), OP('−'), F(4,15,'#E11D48'), OP('−'), F(6,15,'#E11D48'), OP('+'), F(2,15,'#7C3AED'), OP('='), BOX()], 'Go calmly left to right on TOP: 15 − 4 − 6 + 2 (keep 15)!', '#7C3AED', '#EDE9FE'),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
