const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'friendly_bottom_2212');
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
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="23" font-weight="bold" fill="#FFFFFF" text-anchor="middle">FRIENDLY BOTTOMS: ONLY CHANGE ONE FRACTION!</text>

  <!-- Card 1: Fair Twins Rule -->
  <rect x="26" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="26" y="90" width="268" height="42" rx="20" fill="#FCE7F3"/>
  <text x="160" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D" text-anchor="middle">1. FAIR TWINS RULE</text>
  ${drawPie(96, 196, 44, 2, 1, '#F472B6', '#FFF1F2')}
  <text x="160" y="204" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">=</text>
  ${drawPie(224, 196, 44, 4, 2, '#F472B6', '#FFF1F2')}
  ${drawFrac(104, 286, '1', '2', '#DB2777', 24)}
  <text x="160" y="276" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">× 2</text>
  <text x="160" y="294" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#059669" text-anchor="middle">➔</text>
  <text x="160" y="312" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">× 2</text>
  ${drawFrac(216, 286, '2', '4', '#7C3AED', 24)}
  <rect x="40" y="346" width="240" height="58" rx="12" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="1.5"/>
  <text x="160" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D" text-anchor="middle">Multiply TOP &amp; BOTTOM</text>
  <text x="160" y="391" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">by the EXACT SAME number!</text>

  <!-- Card 2: Friendly Addition -->
  <rect x="306" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="90" width="268" height="42" rx="20" fill="#D1FAE5"/>
  <text x="440" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">2. FRIENDLY ADDITION (+)</text>
  ${drawFrac(388, 182, '1', '2', '#DB2777', 24)}
  <text x="440" y="188" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawFrac(492, 182, '1', '4', '#7C3AED', 24)}
  <text x="440" y="236" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">Change 1/2 into 2/4 (×2)!</text>
  ${drawFrac(366, 286, '2', '4', '#DB2777', 22)}
  <text x="403" y="292" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
  ${drawFrac(440, 286, '1', '4', '#7C3AED', 22)}
  <text x="477" y="292" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(514, 286, '3', '4', '#059669', 22)}
  <rect x="320" y="346" width="240" height="58" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
  <text x="440" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46" text-anchor="middle">Add TOP: 2 + 1 = 3</text>
  <text x="440" y="391" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">Keep BOTTOM: 4!</text>

  <!-- Card 3: Friendly Subtraction -->
  <rect x="586" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#FB7185" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="586" y="90" width="268" height="42" rx="20" fill="#FFE4E6"/>
  <text x="720" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE123C" text-anchor="middle">3. FRIENDLY SUBTRACT (−)</text>
  ${drawFrac(668, 182, '3', '4', '#DB2777', 24)}
  <text x="720" y="188" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#E11D48" text-anchor="middle">−</text>
  ${drawFrac(772, 182, '1', '8', '#7C3AED', 24)}
  <text x="720" y="236" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706" text-anchor="middle">Change 3/4 into 6/8 (×2)!</text>
  ${drawFrac(646, 286, '6', '8', '#DB2777', 22)}
  <text x="683" y="292" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#E11D48" text-anchor="middle">−</text>
  ${drawFrac(720, 286, '1', '8', '#7C3AED', 22)}
  <text x="757" y="292" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(794, 286, '5', '8', '#059669', 22)}
  <rect x="600" y="346" width="240" height="58" rx="12" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.5"/>
  <text x="720" y="370" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9F1239" text-anchor="middle">Subtract TOP: 6 − 1 = 5</text>
  <text x="720" y="391" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE123C" text-anchor="middle">Keep BOTTOM: 8!</text>
</svg>`;
}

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

function makeFriendlyQuest(badge, n1, d1, op, n2, d2, commonDen, footer, accent, badgeBg) {
  const opColor = op === '+' ? '#059669' : '#E11D48';
  const showPies = d1 <= 8 && d2 <= 8;
  let body = '';
  if (showPies) {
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
      ${drawFrac(220, 158, n1, d1, '#DB2777', 34)}
      <text x="295" y="166" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="${opColor}" text-anchor="middle">${esc(op)}</text>
      ${drawFrac(370, 158, n2, d2, '#7C3AED', 34)}
      <text x="445" y="166" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
      <rect x="492" y="124" width="60" height="68" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
      <text x="522" y="170" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
      <rect x="580" y="126" width="124" height="64" rx="14" fill="#F0FDF4" stroke="#34D399" stroke-width="2"/>
      <text x="642" y="152" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">SAME BOTTOM</text>
      <text x="642" y="178" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#059669" text-anchor="middle">${commonDen}</text>
    `;
  }
  return wrapCard(badge, accent, badgeBg, body, footer);
}

const files = {
  'lecture_friendly_bottom_2212.svg': makeLectureSvg(),

  // Tier 1: Friendly Bottoms ADD (Q1-Q10)
  'q01.svg': makeFriendlyQuest('QUEST #1 • FRIENDLY BOTTOMS (+)', 1, 2, '+', 1, 4, 4, 'Change 1/2 into 2/4 (×2), then add 2/4 + 1/4!', '#059669', '#D1FAE5'),
  'q02.svg': makeFriendlyQuest('QUEST #2 • FRIENDLY BOTTOMS (+)', 1, 6, '+', 1, 2, 6, 'Change 1/2 into 3/6 (×3), then add 1/6 + 3/6!', '#059669', '#D1FAE5'),
  'q03.svg': makeFriendlyQuest('QUEST #3 • FRIENDLY BOTTOMS (+)', 1, 3, '+', 2, 6, 6, 'Change 1/3 into 2/6 (×2), then add 2/6 + 2/6!', '#059669', '#D1FAE5'),
  'q04.svg': makeFriendlyQuest('QUEST #4 • FRIENDLY BOTTOMS (+)', 1, 6, '+', 2, 3, 6, 'Change 2/3 into 4/6 (×2), then add 1/6 + 4/6!', '#059669', '#D1FAE5'),
  'q05.svg': makeFriendlyQuest('QUEST #5 • FRIENDLY BOTTOMS (+)', 1, 4, '+', 1, 8, 8, 'Change 1/4 into 2/8 (×2), then add 2/8 + 1/8!', '#059669', '#D1FAE5'),
  'q06.svg': makeFriendlyQuest('QUEST #6 • FRIENDLY BOTTOMS (+)', 1, 8, '+', 1, 2, 8, 'Change 1/2 into 4/8 (×4), then add 1/8 + 4/8!', '#059669', '#D1FAE5'),
  'q07.svg': makeFriendlyQuest('QUEST #7 • FRIENDLY BOTTOMS (+)', 3, 8, '+', 1, 4, 8, 'Change 1/4 into 2/8 (×2), then add 3/8 + 2/8!', '#059669', '#D1FAE5'),
  'q08.svg': makeFriendlyQuest('QUEST #8 • FRIENDLY BOTTOMS (+)', 1, 5, '+', 2, 10, 10, 'Change 1/5 into 2/10 (×2), then add 2/10 + 2/10!', '#059669', '#D1FAE5'),
  'q09.svg': makeFriendlyQuest('QUEST #9 • FRIENDLY BOTTOMS (+)', 2, 3, '+', 1, 9, 9, 'Change 2/3 into 6/9 (×3), then add 6/9 + 1/9!', '#059669', '#D1FAE5'),
  'q10.svg': makeFriendlyQuest('QUEST #10 • FRIENDLY BOTTOMS (+)', 1, 4, '+', 3, 12, 12, 'Change 1/4 into 3/12 (×3), then add 3/12 + 3/12!', '#059669', '#D1FAE5'),

  // Tier 2: Friendly Bottoms SUBTRACT (Q11-Q20)
  'q11.svg': makeFriendlyQuest('QUEST #11 • FRIENDLY BOTTOMS (−)', 3, 4, '−', 1, 2, 4, 'Change 1/2 into 2/4 (×2), then subtract 3/4 − 2/4!', '#E11D48', '#FFE4E6'),
  'q12.svg': makeFriendlyQuest('QUEST #12 • FRIENDLY BOTTOMS (−)', 5, 6, '−', 1, 2, 6, 'Change 1/2 into 3/6 (×3), then subtract 5/6 − 3/6!', '#E11D48', '#FFE4E6'),
  'q13.svg': makeFriendlyQuest('QUEST #13 • FRIENDLY BOTTOMS (−)', 1, 3, '−', 1, 6, 6, 'Change 1/3 into 2/6 (×2), then subtract 2/6 − 1/6!', '#E11D48', '#FFE4E6'),
  'q14.svg': makeFriendlyQuest('QUEST #14 • FRIENDLY BOTTOMS (−)', 5, 6, '−', 2, 3, 6, 'Change 2/3 into 4/6 (×2), then subtract 5/6 − 4/6!', '#E11D48', '#FFE4E6'),
  'q15.svg': makeFriendlyQuest('QUEST #15 • FRIENDLY BOTTOMS (−)', 3, 4, '−', 3, 8, 8, 'Change 3/4 into 6/8 (×2), then subtract 6/8 − 3/8!', '#E11D48', '#FFE4E6'),
  'q16.svg': makeFriendlyQuest('QUEST #16 • FRIENDLY BOTTOMS (−)', 7, 8, '−', 1, 2, 8, 'Change 1/2 into 4/8 (×4), then subtract 7/8 − 4/8!', '#E11D48', '#FFE4E6'),
  'q17.svg': makeFriendlyQuest('QUEST #17 • FRIENDLY BOTTOMS (−)', 3, 5, '−', 1, 10, 10, 'Change 3/5 into 6/10 (×2), then subtract 6/10 − 1/10!', '#E11D48', '#FFE4E6'),
  'q18.svg': makeFriendlyQuest('QUEST #18 • FRIENDLY BOTTOMS (−)', 8, 9, '−', 1, 3, 9, 'Change 1/3 into 3/9 (×3), then subtract 8/9 − 3/9!', '#E11D48', '#FFE4E6'),
  'q19.svg': makeFriendlyQuest('QUEST #19 • FRIENDLY BOTTOMS (−)', 7, 10, '−', 2, 5, 10, 'Change 2/5 into 4/10 (×2), then subtract 7/10 − 4/10!', '#E11D48', '#FFE4E6'),
  'q20.svg': makeFriendlyQuest('FINAL BOSS #20 • BUNNY STRAWBERRY CAKE!', 11, 12, '−', 1, 4, 12, 'Change 1/4 into 3/12 (×3), then subtract 11/12 − 3/12!', '#7C3AED', '#EDE9FE'),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
