const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'spot_spell_2912');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawFrac(x, y, num, den, color = '#DB2777', size = 28) {
  const maxLen = Math.max(String(num).length, String(den).length);
  const half = maxLen >= 3 ? 32 : maxLen === 2 ? 25 : 20;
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
      <stop offset="0%" stop-color="#10B981"/>
      <stop offset="35%" stop-color="#EC4899"/>
      <stop offset="70%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
    <filter id="sh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#4C1D95" flood-opacity="0.12"/>
    </filter>
  </defs>

  <rect width="880" height="440" rx="26" fill="url(#bg)" stroke="#C4B5FD" stroke-width="4"/>
  <rect x="24" y="18" width="832" height="56" rx="18" fill="url(#hdr)"/>
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF" text-anchor="middle">SPOT THE SPELL: ALL 4 FRACTION OPERATIONS (+ − × ÷)</text>

  <!-- Card 1: + & - -->
  <rect x="24" y="92" width="268" height="324" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="24" y="92" width="268" height="44" rx="20" fill="#D1FAE5"/>
  <text x="158" y="120" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#047857" text-anchor="middle">1. ADD (+) &amp; SUBTRACT (−)</text>
  <rect x="44" y="152" width="228" height="46" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
  <text x="158" y="181" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#065F46" text-anchor="middle">MATCH BOTTOMS FIRST!</text>
  <text x="158" y="232" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#475569" text-anchor="middle">Friendly: 1/4 + 1/2 → 1/4 + 2/4</text>
  <text x="158" y="264" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#059669" text-anchor="middle">= 3/4</text>
  <line x1="56" y1="286" x2="260" y2="286" stroke="#E2E8F0" stroke-width="2"/>
  <text x="158" y="318" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#475569" text-anchor="middle">Swap: 1/3 + 1/5 → 5/15 + 3/15</text>
  <text x="158" y="350" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#E11D48" text-anchor="middle">= 8/15</text>
  <text x="158" y="392" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857" text-anchor="middle">Keep the matching bottom! ✓</text>

  <!-- Card 2: x -->
  <rect x="306" y="92" width="268" height="324" rx="20" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="92" width="268" height="44" rx="20" fill="#E0F2FE"/>
  <text x="440" y="120" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0369A1" text-anchor="middle">2. MULTIPLY (×)</text>
  <rect x="326" y="152" width="228" height="46" rx="12" fill="#F0F9FF" stroke="#7DD3FC" stroke-width="2"/>
  <text x="440" y="181" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0C4A6E" text-anchor="middle">GO STRAIGHT ACROSS!</text>
  ${drawFrac(380, 250, '2', '3', '#DB2777', 24)}
  <text x="420" y="258" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#0284C7" text-anchor="middle">×</text>
  ${drawFrac(458, 250, '1', '5', '#7C3AED', 24)}
  <text x="498" y="258" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(536, 250, '2', '15', '#059669', 22)}
  <line x1="338" y1="296" x2="542" y2="296" stroke="#E2E8F0" stroke-width="2"/>
  <text x="440" y="330" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#475569" text-anchor="middle">Whole Trick: 3 × 2/7 = 3/1 × 2/7</text>
  <text x="440" y="358" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0284C7" text-anchor="middle">= 6/7</text>
  <text x="440" y="392" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0369A1" text-anchor="middle">NO swapping needed! ✨</text>

  <!-- Card 3: / -->
  <rect x="588" y="92" width="268" height="324" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="588" y="92" width="268" height="44" rx="20" fill="#EDE9FE"/>
  <text x="722" y="120" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#6D28D9" text-anchor="middle">3. DIVIDE (÷)</text>
  <rect x="608" y="152" width="228" height="46" rx="12" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="2"/>
  <text x="722" y="181" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#5B21B6" text-anchor="middle">KEEP • CHANGE • FLIP!</text>
  ${drawFrac(656, 250, '2', '3', '#DB2777', 24)}
  <text x="694" y="258" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#E11D48" text-anchor="middle">÷</text>
  ${drawFrac(732, 250, '1', '4', '#7C3AED', 24)}
  <text x="770" y="258" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(812, 250, '8', '3', '#059669', 24)}
  <line x1="620" y1="296" x2="824" y2="296" stroke="#E2E8F0" stroke-width="2"/>
  <text x="722" y="330" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#475569" text-anchor="middle">10/11 ÷ 10/13 = 10/11 × 13/10</text>
  <text x="722" y="358" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#7C3AED" text-anchor="middle">= 130/110</text>
  <text x="722" y="392" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6D28D9" text-anchor="middle">Flip the 2nd fraction! 🔄</text>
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

function makeOpSvg(badge, spellLabel, n1, d1, op, n2, d2, footer, accent, badgeBg, isWhole = false) {
  const fSize = Math.max(String(n1).length, String(d1).length, String(n2).length, String(d2).length) >= 2 ? 29 : 34;
  const leftPart = isWhole
    ? `<text x="200" y="170" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="#DB2777" text-anchor="middle">${esc(n1)}</text>`
    : drawFrac(200, 158, n1, d1, '#DB2777', fSize);
  const body = `
    <rect x="54" y="114" width="104" height="88" rx="16" fill="${badgeBg}" stroke="${accent}" stroke-width="2.5"/>
    <text x="106" y="149" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="${accent}" text-anchor="middle">SPELL</text>
    <text x="106" y="178" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(spellLabel)}</text>

    ${leftPart}
    <text x="278" y="168" font-family="Arial, sans-serif" font-size="38" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(op)}</text>
    ${drawFrac(356, 158, n2, d2, '#7C3AED', fSize)}
    <text x="444" y="168" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>

    <rect x="488" y="116" width="194" height="84" rx="18" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6,4"/>
    <text x="585" y="170" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

function makeBossSvg() {
  const body = `
    <text x="82" y="170" font-family="Arial, sans-serif" font-size="68" font-weight="bold" fill="#7C3AED" text-anchor="middle">(</text>
    ${drawFrac(146, 158, '1', '2', '#DB2777', 30)}
    <text x="202" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#059669" text-anchor="middle">+</text>
    ${drawFrac(258, 158, '1', '3', '#7C3AED', 30)}
    <text x="320" y="170" font-family="Arial, sans-serif" font-size="68" font-weight="bold" fill="#7C3AED" text-anchor="middle">)</text>
    <text x="378" y="168" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#0284C7" text-anchor="middle">×</text>
    ${drawFrac(444, 158, '2', '5', '#0284C7', 30)}
    <text x="518" y="168" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
    <rect x="556" y="116" width="136" height="84" rx="18" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6,4"/>
    <text x="624" y="170" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
  `;
  return wrapCard('FINAL BOSS #20 • TWO-STEP ROYAL MIX!', '#B45309', '#FEF3C7', body, 'Step 1: (1/2 + 1/3) = 5/6   •   Step 2: 5/6 × 2/5 = ?');
}

const files = {
  'lecture_spot_spell_2912.svg': makeLectureSvg(),

  // Q1-Q4: ADD (+)
  'q01.svg': makeOpSvg('QUEST #1 • ADD (+)', 'SAME', 2, 7, '+', 3, 7, 'Same bottom 7! Add tops: 2 + 3!', '#059669', '#D1FAE5'),
  'q02.svg': makeOpSvg('QUEST #2 • ADD (+)', 'FRIENDLY', 1, 4, '+', 1, 2, '1/2 = 2/4! Now add 1/4 + 2/4!', '#059669', '#D1FAE5'),
  'q03.svg': makeOpSvg('QUEST #3 • ADD (+)', 'SWAP', 1, 3, '+', 1, 5, 'Swap bottoms to 15: 5/15 + 3/15!', '#059669', '#D1FAE5'),
  'q04.svg': makeOpSvg('QUEST #4 • ADD (+)', 'SWAP', 1, 2, '+', 2, 5, 'Swap bottoms to 10: 5/10 + 4/10!', '#059669', '#D1FAE5'),

  // Q5-Q8: SUBTRACT (−)
  'q05.svg': makeOpSvg('QUEST #5 • SUBTRACT (−)', 'SAME', 7, 9, '−', 2, 9, 'Same bottom 9! Subtract tops: 7 − 2!', '#E11D48', '#FFE4E6'),
  'q06.svg': makeOpSvg('QUEST #6 • SUBTRACT (−)', 'FRIENDLY', 5, 6, '−', 1, 2, '1/2 = 3/6! Now subtract 5/6 − 3/6!', '#E11D48', '#FFE4E6'),
  'q07.svg': makeOpSvg('QUEST #7 • SUBTRACT (−)', 'SWAP', 2, 3, '−', 1, 4, 'Swap bottoms to 12: 8/12 − 3/12!', '#E11D48', '#FFE4E6'),
  'q08.svg': makeOpSvg('QUEST #8 • SUBTRACT (−)', 'SWAP', 3, 4, '−', 2, 5, 'Swap bottoms to 20: 15/20 − 8/20!', '#E11D48', '#FFE4E6'),

  // Q9-Q12: MULTIPLY (×)
  'q09.svg': makeOpSvg('QUEST #9 • MULTIPLY (×)', 'ACROSS', 2, 3, '×', 1, 5, 'Go straight across! (2 × 1) / (3 × 5)!', '#0284C7', '#E0F2FE'),
  'q10.svg': makeOpSvg('QUEST #10 • MULTIPLY (×)', 'ACROSS', 3, 4, '×', 2, 5, 'Go straight across! (3 × 2) / (4 × 5)!', '#0284C7', '#E0F2FE'),
  'q11.svg': makeOpSvg('QUEST #11 • MULTIPLY (×)', 'WHOLE', 3, 1, '×', 2, 7, 'Write 3 as 3/1, then multiply across!', '#0284C7', '#E0F2FE', true),
  'q12.svg': makeOpSvg('QUEST #12 • MULTIPLY (×)', 'ACROSS', 4, 5, '×', 3, 7, 'Go straight across! (4 × 3) / (5 × 7)!', '#0284C7', '#E0F2FE'),

  // Q13-Q16: DIVIDE (÷)
  'q13.svg': makeOpSvg('QUEST #13 • DIVIDE (÷)', 'K•C•F', 2, 3, '÷', 1, 4, 'Keep 2/3, change ÷ to ×, flip 1/4 → 4/1!', '#7C3AED', '#EDE9FE'),
  'q14.svg': makeOpSvg('QUEST #14 • DIVIDE (÷)', 'K•C•F', 3, 5, '÷', 2, 3, 'Keep 3/5, change ÷ to ×, flip 2/3 → 3/2!', '#7C3AED', '#EDE9FE'),
  'q15.svg': makeOpSvg('QUEST #15 • DIVIDE (÷)', 'K•C•F', 10, 11, '÷', 10, 13, '2-Digit KCF: 10/11 × 13/10!', '#7C3AED', '#EDE9FE'),
  'q16.svg': makeOpSvg('QUEST #16 • DIVIDE (÷)', 'K•C•F', 12, 15, '÷', 10, 11, '2-Digit KCF: 12/15 × 11/10!', '#7C3AED', '#EDE9FE'),

  // Q17-Q19: SPEED-SWITCH MIX!
  'q17.svg': makeOpSvg('QUEST #17 • SPEED SWITCH (+)', 'SPOT IT!', 1, 6, '+', 1, 4, 'It is PLUS! Swap bottoms to 24: 4/24 + 6/24!', '#059669', '#D1FAE5'),
  'q18.svg': makeOpSvg('QUEST #18 • SPEED SWITCH (×)', 'SPOT IT!', 3, 5, '×', 2, 3, 'It is TIMES! Go straight across!', '#0284C7', '#E0F2FE'),
  'q19.svg': makeOpSvg('QUEST #19 • SPEED SWITCH (÷)', 'SPOT IT!', 4, 7, '÷', 1, 2, 'It is DIVIDE! KCF: 4/7 × 2/1!', '#7C3AED', '#EDE9FE'),

  // Q20: FINAL BOSS
  'q20.svg': makeBossSvg(),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
