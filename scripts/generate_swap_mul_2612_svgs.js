const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'swap_mul_2612');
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
    out += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${color}" stroke="#9D174D" stroke-width="2"/>`;
  }
  return out;
}

function drawFrac(x, y, num, den, color = '#DB2777', size = 28) {
  return `
    <text x="${x}" y="${y - 8}" font-family="Arial, sans-serif" font-size="${size}" font-weight="bold" fill="${color}" text-anchor="middle">${esc(num)}</text>
    <line x1="${x - 20}" y1="${y}" x2="${x + 20}" y2="${y}" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>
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
    <filter id="sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#4C1D95" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="880" height="440" rx="26" fill="url(#bg)" stroke="#C4B5FD" stroke-width="4"/>
  <rect x="24" y="18" width="832" height="56" rx="18" fill="url(#hdr)"/>
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF" text-anchor="middle">SWAP-MULTIPLY ROUND 2: MASTER THE BUTTERFLY SPELL!</text>

  <!-- Card 1: Swap the Bottoms -->
  <rect x="26" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="26" y="90" width="268" height="42" rx="20" fill="#FCE7F3"/>
  <text x="160" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D" text-anchor="middle">1. SWAP THE BOTTOMS!</text>
  ${drawFrac(104, 184, '1', '3', '#DB2777', 28)}
  <text x="160" y="190" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawFrac(216, 184, '2', '5', '#7C3AED', 28)}
  <rect x="46" y="232" width="228" height="40" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="160" y="257" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309" text-anchor="middle">Left ×5 (other bot) • Right ×3</text>
  ${drawPie(96, 326, 38, 3, 1, '#F472B6', '#FFF1F2')}
  <text x="160" y="334" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawPie(224, 326, 38, 5, 2, '#A78BFA', '#F5F3FF')}
  <text x="160" y="394" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">Both bottoms become 3 × 5 = 15!</text>

  <!-- Card 2: Swap Addition -->
  <rect x="306" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="90" width="268" height="42" rx="20" fill="#D1FAE5"/>
  <text x="440" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">2. SWAP ADDITION (+)</text>
  ${drawFrac(388, 184, '1×5', '3×5', '#DB2777', 20)}
  <text x="440" y="190" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawFrac(492, 184, '2×3', '5×3', '#7C3AED', 20)}
  <text x="440" y="242" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#059669" text-anchor="middle">↓</text>
  ${drawFrac(366, 290, '5', '15', '#DB2777', 22)}
  <text x="403" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawFrac(440, 290, '6', '15', '#7C3AED', 22)}
  <text x="477" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(514, 290, '11', '15', '#059669', 22)}
  <rect x="320" y="346" width="240" height="58" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
  <text x="440" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46" text-anchor="middle">Add TOP: 5 + 6 = 11</text>
  <text x="440" y="391" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">Keep BOTTOM: 15!</text>

  <!-- Card 3: Swap Subtraction -->
  <rect x="586" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#FB7185" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="586" y="90" width="268" height="42" rx="20" fill="#FFE4E6"/>
  <text x="720" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE123C" text-anchor="middle">3. SWAP SUBTRACT (−)</text>
  ${drawFrac(668, 184, '3×5', '4×5', '#DB2777', 20)}
  <text x="720" y="190" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#E11D48" text-anchor="middle">−</text>
  ${drawFrac(772, 184, '1×4', '5×4', '#7C3AED', 20)}
  <text x="720" y="242" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#E11D48" text-anchor="middle">↓</text>
  ${drawFrac(646, 290, '15', '20', '#DB2777', 22)}
  <text x="683" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#E11D48" text-anchor="middle">−</text>
  ${drawFrac(720, 290, '4', '20', '#7C3AED', 22)}
  <text x="757" y="296" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(794, 290, '11', '20', '#059669', 22)}
  <rect x="600" y="346" width="240" height="58" rx="12" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.5"/>
  <text x="720" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9F1239" text-anchor="middle">Subtract TOP: 15 − 4 = 11</text>
  <text x="720" y="391" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE123C" text-anchor="middle">Keep BOTTOM: 20!</text>
</svg>`;
}

function wrapCard(badge, accent, badgeBg, bodySvg, footerText) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 310" width="760" height="310">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7FB"/>
      <stop offset="100%" stop-color="#EEF2FF"/>
    </linearGradient>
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

function makeQuestSvg(badge, n1, d1, op, n2, d2, commonDen, isSwap, footer, accent, badgeBg) {
  const opColor = op === '+' ? '#059669' : '#E11D48';
  let body = '';
  if (!isSwap) {
    body = `
      ${drawPie(148, 158, 52, d1, n1, '#F472B6', '#FFF1F2')}
      ${drawFrac(252, 158, n1, d1, '#DB2777', 30)}
      <text x="310" y="166" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="${opColor}" text-anchor="middle">${esc(op)}</text>
      ${drawFrac(368, 158, n2, d2, '#7C3AED', 30)}
      ${drawPie(472, 158, 52, d2, n2, '#A78BFA', '#F5F3FF')}
      <text x="556" y="166" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
      <rect x="592" y="128" width="54" height="62" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
      <text x="619" y="170" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
    `;
  } else {
    body = `
      ${drawPie(116, 158, 44, d1, n1, '#F472B6', '#FFF1F2')}
      ${drawFrac(214, 158, n1, d1, '#DB2777', 32)}
      <text x="272" y="166" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="${opColor}" text-anchor="middle">${esc(op)}</text>
      ${drawFrac(330, 158, n2, d2, '#7C3AED', 32)}
      ${drawPie(428, 158, 44, d2, n2, '#A78BFA', '#F5F3FF')}
      <text x="504" y="166" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
      <rect x="530" y="126" width="52" height="64" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
      <text x="556" y="168" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
      <rect x="598" y="122" width="112" height="72" rx="14" fill="#EEF2FF" stroke="#818CF8" stroke-width="2"/>
      <text x="654" y="147" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#4338CA" text-anchor="middle">SWAP BOTTOM</text>
      <text x="654" y="166" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6366F1" text-anchor="middle">${d1} × ${d2} =</text>
      <text x="654" y="187" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#4F46E5" text-anchor="middle">${commonDen}</text>
      <text x="214" y="99" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#D97706" text-anchor="middle">×${d2} top &amp; bot</text>
      <text x="330" y="99" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#D97706" text-anchor="middle">×${d1} top &amp; bot</text>
    `;
  }
  return wrapCard(badge, accent, badgeBg, body, footer);
}

const files = {
  'lecture_swap_mul_2612.svg': makeLectureSvg(),

  // Tier 1: Friendly Subtract Quick Check (Q1-Q2)
  'q01.svg': makeQuestSvg('WARM-UP #1 • FRIENDLY CHECK (−)', 5, 8, '−', 1, 4, 8, false, 'Change 1/4 into 2/8 (×2), then 5/8 − 2/8!', '#7C3AED', '#EDE9FE'),
  'q02.svg': makeQuestSvg('WARM-UP #2 • FRIENDLY CHECK (−)', 7, 8, '−', 1, 2, 8, false, 'Change 1/2 into 4/8 (×4), then 7/8 − 4/8!', '#7C3AED', '#EDE9FE'),

  // Tier 2: Swap-Multiply Addition (Q3-Q11)
  'q03.svg': makeQuestSvg('QUEST #3 • SWAP-MULTIPLY (+)', 1, 3, '+', 2, 5, 15, true, '1/3 = 5/15 and 2/5 = 6/15 ➔ Add 5/15 + 6/15!', '#059669', '#D1FAE5'),
  'q04.svg': makeQuestSvg('QUEST #4 • SWAP-MULTIPLY (+)', 1, 4, '+', 3, 5, 20, true, '1/4 = 5/20 and 3/5 = 12/20 ➔ Add 5/20 + 12/20!', '#059669', '#D1FAE5'),
  'q05.svg': makeQuestSvg('QUEST #5 • SWAP-MULTIPLY (+)', 1, 2, '+', 1, 7, 14, true, '1/2 = 7/14 and 1/7 = 2/14 ➔ Add 7/14 + 2/14!', '#059669', '#D1FAE5'),
  'q06.svg': makeQuestSvg('QUEST #6 • SWAP-MULTIPLY (+)', 1, 3, '+', 1, 7, 21, true, '1/3 = 7/21 and 1/7 = 3/21 ➔ Add 7/21 + 3/21!', '#059669', '#D1FAE5'),
  'q07.svg': makeQuestSvg('QUEST #7 • SWAP-MULTIPLY (+)', 1, 4, '+', 1, 6, 24, true, '1/4 = 6/24 and 1/6 = 4/24 ➔ Add 6/24 + 4/24!', '#059669', '#D1FAE5'),
  'q08.svg': makeQuestSvg('QUEST #8 • SWAP-MULTIPLY (+)', 1, 2, '+', 2, 7, 14, true, '1/2 = 7/14 and 2/7 = 4/14 ➔ Add 7/14 + 4/14!', '#059669', '#D1FAE5'),
  'q09.svg': makeQuestSvg('QUEST #9 • SWAP-MULTIPLY (+)', 1, 5, '+', 1, 6, 30, true, '1/5 = 6/30 and 1/6 = 5/30 ➔ Add 6/30 + 5/30!', '#059669', '#D1FAE5'),
  'q10.svg': makeQuestSvg('QUEST #10 • SWAP-MULTIPLY (+)', 3, 5, '+', 1, 3, 15, true, '3/5 = 9/15 and 1/3 = 5/15 ➔ Add 9/15 + 5/15!', '#059669', '#D1FAE5'),
  'q11.svg': makeQuestSvg('QUEST #11 • SWAP-MULTIPLY (+)', 1, 3, '+', 2, 7, 21, true, '1/3 = 7/21 and 2/7 = 6/21 ➔ Add 7/21 + 6/21!', '#059669', '#D1FAE5'),

  // Tier 3: Swap-Multiply Subtraction (Q12-Q19)
  'q12.svg': makeQuestSvg('QUEST #12 • SWAP-MULTIPLY (−)', 2, 3, '−', 1, 2, 6, true, '2/3 = 4/6 and 1/2 = 3/6 ➔ Subtract 4/6 − 3/6!', '#E11D48', '#FFE4E6'),
  'q13.svg': makeQuestSvg('QUEST #13 • SWAP-MULTIPLY (−)', 3, 5, '−', 1, 2, 10, true, '3/5 = 6/10 and 1/2 = 5/10 ➔ Subtract 6/10 − 5/10!', '#E11D48', '#FFE4E6'),
  'q14.svg': makeQuestSvg('QUEST #14 • SWAP-MULTIPLY (−)', 4, 5, '−', 1, 2, 10, true, '4/5 = 8/10 and 1/2 = 5/10 ➔ Subtract 8/10 − 5/10!', '#E11D48', '#FFE4E6'),
  'q15.svg': makeQuestSvg('QUEST #15 • SWAP-MULTIPLY (−)', 2, 5, '−', 1, 3, 15, true, '2/5 = 6/15 and 1/3 = 5/15 ➔ Subtract 6/15 − 5/15!', '#E11D48', '#FFE4E6'),
  'q16.svg': makeQuestSvg('QUEST #16 • SWAP-MULTIPLY (−)', 3, 5, '−', 1, 3, 15, true, '3/5 = 9/15 and 1/3 = 5/15 ➔ Subtract 9/15 − 5/15!', '#E11D48', '#FFE4E6'),
  'q17.svg': makeQuestSvg('QUEST #17 • SWAP-MULTIPLY (−)', 2, 5, '−', 1, 4, 20, true, '2/5 = 8/20 and 1/4 = 5/20 ➔ Subtract 8/20 − 5/20!', '#E11D48', '#FFE4E6'),
  'q18.svg': makeQuestSvg('QUEST #18 • SWAP-MULTIPLY (−)', 3, 5, '−', 1, 4, 20, true, '3/5 = 12/20 and 1/4 = 5/20 ➔ Subtract 12/20 − 5/20!', '#E11D48', '#FFE4E6'),
  'q19.svg': makeQuestSvg('QUEST #19 • SWAP-MULTIPLY (−)', 4, 5, '−', 1, 3, 15, true, '4/5 = 12/15 and 1/3 = 5/15 ➔ Subtract 12/15 − 5/15!', '#E11D48', '#FFE4E6'),

  // Final Boss #20
  'q20.svg': makeQuestSvg('FINAL BOSS #20 • STARLIGHT CAKE SHARING!', 3, 4, '−', 1, 5, 20, true, '3/4 = 15/20 and 1/5 = 4/20 ➔ Subtract 15/20 − 4/20!', '#7C3AED', '#EDE9FE'),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
