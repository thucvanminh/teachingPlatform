const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'mul_frac_2712');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawPie(cx, cy, r, total, shaded, fillColor = '#F472B6', emptyColor = '#FFF1F2') {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>`;
  for (let i = 0; i < total; i++) {
    const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / total;
    const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / total;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = a2 - a1 > Math.PI ? 1 : 0;
    const color = i < shaded ? fillColor : emptyColor;
    out += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${color}" stroke="#9D174D" stroke-width="1.8"/>`;
  }
  return out;
}

function drawAreaGrid(x, y, w, h, n1, d1, n2, d2) {
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.5"/>`;
  const cw = w / d1;
  const ch = h / d2;
  for (let c = 0; c < d1; c++) {
    for (let r = 0; r < d2; r++) {
      const inFirst = c < n1;
      const inSecond = r < n2;
      let fill = '#F8FAFC';
      if (inFirst && inSecond) fill = '#A855F7';
      else if (inFirst) fill = '#FBCFE8';
      else if (inSecond) fill = '#DDD6FE';
      out += `<rect x="${(x + c * cw).toFixed(1)}" y="${(y + r * ch).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${fill}" stroke="#FFFFFF" stroke-width="1.8"/>`;
    }
  }
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#6D28D9" stroke-width="2.5"/>`;
  return out;
}

function drawFrac(x, y, num, den, color = '#DB2777', size = 28) {
  const half = Math.max(20, String(Math.max(String(num).length, String(den).length)) * 0 + (String(num).length > 2 || String(den).length > 2 ? 28 : 20));
  return `
    <text x="${x}" y="${y - 8}" font-family="Arial, sans-serif" font-size="${size}" font-weight="bold" fill="${color}" text-anchor="middle">${esc(num)}</text>
    <line x1="${x - half}" y1="${y}" x2="${x + half}" y2="${y}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
    <text x="${x}" y="${y + size}" font-family="Arial, sans-serif" font-size="${size}" font-weight="bold" fill="${color}" text-anchor="middle">${esc(den)}</text>
  `;
}

function makeLectureSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 440" width="880" height="440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF5F9"/>
      <stop offset="100%" stop-color="#EEF2FF"/>
    </linearGradient>
    <linearGradient id="hdr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#EC4899"/>
      <stop offset="50%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <marker id="arrPink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DB2777"/>
    </marker>
    <marker id="arrViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED"/>
    </marker>
    <filter id="sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#4C1D95" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="880" height="440" rx="26" fill="url(#bg)" stroke="#C4B5FD" stroke-width="4"/>
  <rect x="24" y="18" width="832" height="56" rx="18" fill="url(#hdr)"/>
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF" text-anchor="middle">FRACTION MAGIC: MULTIPLY STRAIGHT ACROSS! (×)</text>

  <!-- Card 1: The Golden Rule -->
  <rect x="26" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="26" y="90" width="268" height="42" rx="20" fill="#FCE7F3"/>
  <text x="160" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D" text-anchor="middle">1. NO SWAPPING NEEDED!</text>

  ${drawFrac(96, 198, '2', '3', '#DB2777', 30)}
  <text x="160" y="206" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
  ${drawFrac(224, 198, '1', '5', '#7C3AED', 30)}

  <!-- Straight arrows -->
  <line x1="118" y1="162" x2="200" y2="162" stroke="#DB2777" stroke-width="3" marker-end="url(#arrPink)"/>
  <text x="160" y="154" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#DB2777" text-anchor="middle">TOP × TOP</text>

  <line x1="118" y1="240" x2="200" y2="240" stroke="#7C3AED" stroke-width="3" marker-end="url(#arrViolet)"/>
  <text x="160" y="259" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#7C3AED" text-anchor="middle">BOT × BOT</text>

  <rect x="46" y="280" width="228" height="54" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
  <text x="160" y="303" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46" text-anchor="middle">2 × 1 = 2  (TOP)</text>
  <text x="160" y="323" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#047857" text-anchor="middle">3 × 5 = 15 (BOTTOM)</text>

  <text x="160" y="378" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE185D" text-anchor="middle">Answer: 2 / 15 !</text>
  <text x="160" y="400" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#64748B" text-anchor="middle">Just go straight across!</text>

  <!-- Card 2: Area Grid Picture -->
  <rect x="306" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="90" width="268" height="42" rx="20" fill="#EDE9FE"/>
  <text x="440" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6D28D9" text-anchor="middle">2. SEE IT IN A GRID!</text>
  <text x="440" y="156" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#4C1D95" text-anchor="middle">1/2 × 1/3 = 1/6</text>

  ${drawAreaGrid(365, 174, 150, 120, 1, 2, 1, 3)}
  <text x="440" y="322" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#475569" text-anchor="middle">Total boxes: 2 × 3 = 6</text>
  <text x="440" y="344" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#7C3AED" text-anchor="middle">Purple overlap: 1 × 1 = 1</text>

  <rect x="326" y="360" width="228" height="42" rx="12" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="1.5"/>
  <text x="440" y="386" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#5B21B6" text-anchor="middle">Purple = 1 out of 6 = 1/6!</text>

  <!-- Card 3: Whole Number Secret -->
  <rect x="586" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="586" y="90" width="268" height="42" rx="20" fill="#D1FAE5"/>
  <text x="720" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">3. WHOLE NUMBER TRICK!</text>

  <text x="646" y="196" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#DB2777" text-anchor="middle">2</text>
  <text x="698" y="196" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
  ${drawFrac(756, 188, '1', '5', '#7C3AED', 28)}

  <text x="720" y="242" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">Give "2" a secret bottom of 1!</text>

  ${drawFrac(646, 294, '2', '1', '#DB2777', 26)}
  <text x="688" y="301" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
  ${drawFrac(728, 294, '1', '5', '#7C3AED', 26)}
  <text x="768" y="301" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(806, 294, '2', '5', '#059669', 26)}

  <rect x="606" y="352" width="228" height="50" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
  <text x="720" y="373" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#065F46" text-anchor="middle">2 × 1 = 2  •  1 × 5 = 5</text>
  <text x="720" y="393" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#047857" text-anchor="middle">Same straight-across rule! ✨</text>
</svg>`;
}

function wrapCard(badge, accent, badgeBg, bodySvg, footerText) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 310" width="760" height="310">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7FB"/>
      <stop offset="100%" stop-color="#EEF2FF"/>
    </linearGradient>
    <marker id="aTop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DB2777"/>
    </marker>
    <marker id="aBot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED"/>
    </marker>
  </defs>
  <rect width="760" height="310" rx="24" fill="url(#qbg)" stroke="#C4B5FD" stroke-width="3.5"/>
  <rect x="24" y="16" width="712" height="42" rx="14" fill="${badgeBg}" stroke="${accent}" stroke-width="2"/>
  <text x="380" y="43" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(badge)}</text>
  <rect x="34" y="70" width="692" height="176" rx="18" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2.5"/>
  ${bodySvg}
  <rect x="34" y="256" width="692" height="38" rx="12" fill="#FEFCE8" stroke="#F59E0B" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="380" y="281" font-family="Arial, sans-serif" font-size="15.5" font-weight="bold" fill="#B45309" text-anchor="middle">${esc(footerText)}</text>
</svg>`;
}

function makeFracQuestSvg(badge, n1, d1, n2, d2, footer, accent, badgeBg, showGrid = false) {
  let leftVisual = '';
  if (showGrid) {
    leftVisual = `
      ${drawAreaGrid(58, 108, 128, 102, n1, d1, n2, d2)}
      <text x="122" y="232" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6D28D9" text-anchor="middle">${d1} × ${d2} = ${d1 * d2} boxes</text>
    `;
  } else {
    leftVisual = `
      ${drawPie(104, 158, 44, d1, n1, '#F472B6', '#FFF1F2')}
      <text x="104" y="226" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#BE185D" text-anchor="middle">${n1}/${d1}</text>
    `;
  }

  const body = `
    ${leftVisual}
    ${drawFrac(266, 158, n1, d1, '#DB2777', 34)}
    <text x="330" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
    ${drawFrac(394, 158, n2, d2, '#7C3AED', 34)}

    <line x1="292" y1="118" x2="368" y2="118" stroke="#DB2777" stroke-width="3" marker-end="url(#aTop)"/>
    <text x="330" y="109" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#DB2777" text-anchor="middle">TOP × TOP</text>
    <line x1="292" y1="202" x2="368" y2="202" stroke="#7C3AED" stroke-width="3" marker-end="url(#aBot)"/>
    <text x="330" y="221" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#7C3AED" text-anchor="middle">BOT × BOT</text>

    <text x="458" y="168" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
    <rect x="492" y="122" width="60" height="72" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
    <text x="522" y="170" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>

    <rect x="572" y="114" width="134" height="88" rx="14" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
    <text x="639" y="139" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#047857" text-anchor="middle">MULTIPLY ACROSS</text>
    <text x="639" y="164" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#DB2777" text-anchor="middle">Top: ${n1} × ${n2}</text>
    <text x="639" y="188" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#7C3AED" text-anchor="middle">Bot: ${d1} × ${d2}</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

function makeWholeQuestSvg(badge, whole, n2, d2, footer, accent, badgeBg) {
  const body = `
    <rect x="64" y="114" width="110" height="88" rx="16" fill="#FCE7F3" stroke="#F472B6" stroke-width="2.5"/>
    <text x="119" y="150" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#BE185D" text-anchor="middle">SECRET TRICK</text>
    <text x="119" y="182" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#9D174D" text-anchor="middle">${whole} = ${whole}/1</text>

    ${drawFrac(266, 158, whole, '1', '#DB2777', 34)}
    <text x="330" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
    ${drawFrac(394, 158, n2, d2, '#7C3AED', 34)}

    <line x1="292" y1="118" x2="368" y2="118" stroke="#DB2777" stroke-width="3" marker-end="url(#aTop)"/>
    <text x="330" y="109" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#DB2777" text-anchor="middle">TOP × TOP</text>
    <line x1="292" y1="202" x2="368" y2="202" stroke="#7C3AED" stroke-width="3" marker-end="url(#aBot)"/>
    <text x="330" y="221" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#7C3AED" text-anchor="middle">BOT × BOT</text>

    <text x="458" y="168" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
    <rect x="492" y="122" width="60" height="72" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
    <text x="522" y="170" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>

    <rect x="572" y="114" width="134" height="88" rx="14" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
    <text x="639" y="139" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#047857" text-anchor="middle">MULTIPLY ACROSS</text>
    <text x="639" y="164" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#DB2777" text-anchor="middle">Top: ${whole} × ${n2}</text>
    <text x="639" y="188" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#7C3AED" text-anchor="middle">Bot: 1 × ${d2}</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

const files = {
  'lecture_mul_frac_2712.svg': makeLectureSvg(),

  // Tier 1: Unit Fractions × Unit Fractions (Q1-Q5) — with Area Grids!
  'q01.svg': makeFracQuestSvg('QUEST #1 • UNIT FRACTIONS (×)', 1, 2, 1, 3, 'Top: 1 × 1 = 1  •  Bottom: 2 × 3 = 6!', '#7C3AED', '#EDE9FE', true),
  'q02.svg': makeFracQuestSvg('QUEST #2 • UNIT FRACTIONS (×)', 1, 2, 1, 4, 'Top: 1 × 1 = 1  •  Bottom: 2 × 4 = 8!', '#7C3AED', '#EDE9FE', true),
  'q03.svg': makeFracQuestSvg('QUEST #3 • UNIT FRACTIONS (×)', 1, 3, 1, 4, 'Top: 1 × 1 = 1  •  Bottom: 3 × 4 = 12!', '#7C3AED', '#EDE9FE', true),
  'q04.svg': makeFracQuestSvg('QUEST #4 • UNIT FRACTIONS (×)', 1, 3, 1, 5, 'Top: 1 × 1 = 1  •  Bottom: 3 × 5 = 15!', '#7C3AED', '#EDE9FE', true),
  'q05.svg': makeFracQuestSvg('QUEST #5 • UNIT FRACTIONS (×)', 1, 4, 1, 5, 'Top: 1 × 1 = 1  •  Bottom: 4 × 5 = 20!', '#7C3AED', '#EDE9FE', true),

  // Tier 2: Friendly Proper Fractions (Q6-Q11)
  'q06.svg': makeFracQuestSvg('QUEST #6 • STRAIGHT ACROSS (×)', 2, 3, 1, 5, 'Go straight across! (2 × 1) over (3 × 5)!', '#059669', '#D1FAE5', true),
  'q07.svg': makeFracQuestSvg('QUEST #7 • STRAIGHT ACROSS (×)', 3, 4, 1, 2, 'Go straight across! (3 × 1) over (4 × 2)!', '#059669', '#D1FAE5', true),
  'q08.svg': makeFracQuestSvg('QUEST #8 • STRAIGHT ACROSS (×)', 2, 5, 2, 3, 'Go straight across! (2 × 2) over (5 × 3)!', '#059669', '#D1FAE5', true),
  'q09.svg': makeFracQuestSvg('QUEST #9 • STRAIGHT ACROSS (×)', 3, 5, 1, 4, 'Go straight across! (3 × 1) over (5 × 4)!', '#059669', '#D1FAE5', false),
  'q10.svg': makeFracQuestSvg('QUEST #10 • STRAIGHT ACROSS (×)', 2, 3, 2, 7, 'Go straight across! (2 × 2) over (3 × 7)!', '#059669', '#D1FAE5', false),
  'q11.svg': makeFracQuestSvg('QUEST #11 • STRAIGHT ACROSS (×)', 3, 4, 3, 5, 'Go straight across! (3 × 3) over (4 × 5)!', '#059669', '#D1FAE5', true),

  // Tier 3: Bigger Tops & Whole Number Magic (Q12-Q19)
  'q12.svg': makeFracQuestSvg('QUEST #12 • ROYAL MULTIPLY (×)', 2, 5, 3, 7, 'Top: 2 × 3  •  Bottom: 5 × 7 — No swapping!', '#DB2777', '#FCE7F3', false),
  'q13.svg': makeFracQuestSvg('QUEST #13 • ROYAL MULTIPLY (×)', 3, 4, 1, 6, 'Top: 3 × 1  •  Bottom: 4 × 6 — Easy peasy!', '#DB2777', '#FCE7F3', false),
  'q14.svg': makeFracQuestSvg('QUEST #14 • ROYAL MULTIPLY (×)', 4, 5, 2, 3, 'Top: 4 × 2  •  Bottom: 5 × 3 — You got this!', '#DB2777', '#FCE7F3', false),
  'q15.svg': makeFracQuestSvg('QUEST #15 • ROYAL MULTIPLY (×)', 5, 6, 1, 4, 'Top: 5 × 1  •  Bottom: 6 × 4 — Keep going!', '#DB2777', '#FCE7F3', false),
  'q16.svg': makeFracQuestSvg('QUEST #16 • ROYAL MULTIPLY (×)', 2, 3, 4, 5, 'Top: 2 × 4  •  Bottom: 3 × 5 — Super star!', '#DB2777', '#FCE7F3', false),
  'q17.svg': makeFracQuestSvg('QUEST #17 • ROYAL MULTIPLY (×)', 3, 7, 2, 5, 'Top: 3 × 2  •  Bottom: 7 × 5 — Almost there!', '#DB2777', '#FCE7F3', false),
  'q18.svg': makeWholeQuestSvg('QUEST #18 • WHOLE NUMBER MAGIC (×)', 2, 1, 5, 'Write 2 as 2/1, then multiply straight across!', '#2563EB', '#DBEAFE'),
  'q19.svg': makeWholeQuestSvg('QUEST #19 • WHOLE NUMBER MAGIC (×)', 3, 2, 7, 'Write 3 as 3/1, then multiply straight across!', '#2563EB', '#DBEAFE'),

  // Final Boss #20
  'q20.svg': makeFracQuestSvg('FINAL BOSS #20 • MAGIC RIBBON BOW!', 3, 4, 2, 5, 'Multiply 3/4 × 2/5 to unlock the Ribbon Crown!', '#7C3AED', '#EDE9FE', true),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
