const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'div_frac_2812');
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
  const half = maxLen >= 3 ? 34 : maxLen === 2 ? 26 : 20;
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
      <stop offset="100%" stop-color="#0EA5E9"/>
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
  <text x="440" y="54" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF" text-anchor="middle">DIVIDING FRACTIONS: KEEP • CHANGE • FLIP! (÷)</text>

  <!-- Card 1: KEEP -->
  <rect x="26" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="26" y="90" width="268" height="42" rx="20" fill="#FCE7F3"/>
  <text x="160" y="117" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE185D" text-anchor="middle">1. KEEP • CHANGE • FLIP</text>

  <rect x="46" y="148" width="228" height="50" rx="14" fill="#FCE7F3" stroke="#F472B6" stroke-width="2"/>
  <text x="160" y="179" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE185D" text-anchor="middle">KEEP the 1st fraction</text>

  <rect x="46" y="212" width="228" height="50" rx="14" fill="#D1FAE5" stroke="#10B981" stroke-width="2"/>
  <text x="160" y="243" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#047857" text-anchor="middle">CHANGE  ÷  into  ×</text>

  <rect x="46" y="276" width="228" height="50" rx="14" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="2"/>
  <text x="160" y="307" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#6D28D9" text-anchor="middle">FLIP the 2nd fraction!</text>

  <rect x="46" y="344" width="228" height="56" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="160" y="369" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309" text-anchor="middle">Easy Song to Remember:</text>
  <text x="160" y="390" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E" text-anchor="middle">"Keep it! Change it! Flip it!"</text>

  <!-- Card 2: Warm-Up Example -->
  <rect x="306" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="306" y="90" width="268" height="42" rx="20" fill="#EDE9FE"/>
  <text x="440" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6D28D9" text-anchor="middle">2. SMALL EXAMPLE</text>

  ${drawFrac(376, 180, '3', '5', '#DB2777', 26)}
  <text x="440" y="188" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#E11D48" text-anchor="middle">÷</text>
  ${drawFrac(504, 180, '2', '3', '#7C3AED', 26)}

  <text x="440" y="238" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669" text-anchor="middle">↓  Change ÷ to ×  &amp;  Flip 2/3!  ↓</text>

  ${drawFrac(360, 294, '3', '5', '#DB2777', 24)}
  <text x="401" y="301" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
  ${drawFrac(440, 294, '3', '2', '#7C3AED', 24)}
  <text x="479" y="301" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(520, 294, '9', '10', '#059669', 24)}

  <rect x="326" y="346" width="228" height="54" rx="12" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.5"/>
  <text x="440" y="369" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#065F46" text-anchor="middle">TOP: 3 × 3 = 9</text>
  <text x="440" y="389" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#047857" text-anchor="middle">BOT: 5 × 2 = 10</text>

  <!-- Card 3: 2-Digit Example -->
  <rect x="586" y="90" width="268" height="328" rx="20" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="586" y="90" width="268" height="42" rx="20" fill="#E0F2FE"/>
  <text x="720" y="117" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0369A1" text-anchor="middle">3. 2-DIGIT SUPER POWER!</text>

  ${drawFrac(656, 180, '10', '11', '#DB2777', 24)}
  <text x="720" y="188" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#E11D48" text-anchor="middle">÷</text>
  ${drawFrac(784, 180, '10', '12', '#7C3AED', 24)}

  <text x="720" y="238" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0369A1" text-anchor="middle">↓  Flip 10/12  ➔  12/10!  ↓</text>

  ${drawFrac(634, 294, '10', '11', '#DB2777', 22)}
  <text x="676" y="301" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
  ${drawFrac(716, 294, '12', '10', '#7C3AED', 22)}
  <text x="757" y="301" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
  ${drawFrac(806, 294, '120', '110', '#059669', 20)}

  <rect x="606" y="346" width="228" height="54" rx="12" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="1.5"/>
  <text x="720" y="369" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#0C4A6E" text-anchor="middle">TOP: 10 × 12 = 120</text>
  <text x="720" y="389" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#0369A1" text-anchor="middle">BOT: 11 × 10 = 110</text>
</svg>`;
}

function wrapCard(badge, accent, badgeBg, bodySvg, footerText) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 310" width="760" height="310">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7FB"/>
      <stop offset="100%" stop-color="#EEF2FF"/>
    </linearGradient>
    <marker id="aFlip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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

function makeDivQuestSvg(badge, n1, d1, n2, d2, footer, accent, badgeBg) {
  const fSize = Math.max(n1, d1, n2, d2) >= 10 ? 28 : 34;
  const body = `
    <!-- Step 1: Original division -->
    <rect x="52" y="92" width="218" height="132" rx="16" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="2"/>
    <text x="161" y="116" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#BE123C" text-anchor="middle">DIVIDE PROBLEM</text>
    ${drawFrac(106, 166, n1, d1, '#DB2777', fSize)}
    <text x="161" y="174" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#E11D48" text-anchor="middle">÷</text>
    ${drawFrac(216, 166, n2, d2, '#7C3AED', fSize)}

    <!-- KCF Arrow -->
    <line x1="278" y1="158" x2="322" y2="158" stroke="#7C3AED" stroke-width="3.5" marker-end="url(#aFlip)"/>
    <text x="300" y="144" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#6D28D9" text-anchor="middle">K • C • F</text>

    <!-- Step 2: Keep Change Flip -->
    <rect x="330" y="92" width="218" height="132" rx="16" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="2"/>
    <text x="439" y="116" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#047857" text-anchor="middle">KEEP • CHANGE • FLIP</text>
    ${drawFrac(384, 166, n1, d1, '#DB2777', fSize)}
    <text x="439" y="174" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#059669" text-anchor="middle">×</text>
    ${drawFrac(494, 166, d2, n2, '#7C3AED', fSize)}

    <!-- Equals + Answer Box -->
    <text x="580" y="168" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#1E293B" text-anchor="middle">=</text>
    <rect x="610" y="118" width="88" height="80" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="5,3"/>
    <text x="654" y="171" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#D97706" text-anchor="middle">?</text>
  `;
  return wrapCard(badge, accent, badgeBg, body, footer);
}

const files = {
  'lecture_div_frac_2812.svg': makeLectureSvg(),

  // Warm-Up Q1-Q3 (1-digit)
  'q01.svg': makeDivQuestSvg('WARM-UP #1 • KEEP • CHANGE • FLIP', 1, 2, 1, 3, 'Keep 1/2, change ÷ to ×, flip 1/3 ➔ 3/1!', '#7C3AED', '#EDE9FE'),
  'q02.svg': makeDivQuestSvg('WARM-UP #2 • KEEP • CHANGE • FLIP', 2, 3, 1, 4, 'Keep 2/3, change ÷ to ×, flip 1/4 ➔ 4/1!', '#7C3AED', '#EDE9FE'),
  'q03.svg': makeDivQuestSvg('WARM-UP #3 • KEEP • CHANGE • FLIP', 3, 5, 2, 3, 'Keep 3/5, change ÷ to ×, flip 2/3 ➔ 3/2!', '#7C3AED', '#EDE9FE'),

  // 2-Digit Quests Q4-Q19
  'q04.svg': makeDivQuestSvg('QUEST #4 • 2-DIGIT DIVIDE (÷)', 10, 11, 10, 12, 'TOP: 10 × 12  •  BOT: 11 × 10!', '#0284C7', '#E0F2FE'),
  'q05.svg': makeDivQuestSvg('QUEST #5 • 2-DIGIT DIVIDE (÷)', 10, 13, 10, 15, 'TOP: 10 × 15  •  BOT: 13 × 10!', '#0284C7', '#E0F2FE'),
  'q06.svg': makeDivQuestSvg('QUEST #6 • 2-DIGIT DIVIDE (÷)', 11, 12, 10, 11, 'TOP: 11 × 11  •  BOT: 12 × 10!', '#0284C7', '#E0F2FE'),
  'q07.svg': makeDivQuestSvg('QUEST #7 • 2-DIGIT DIVIDE (÷)', 12, 15, 10, 12, 'TOP: 12 × 12  •  BOT: 15 × 10!', '#0284C7', '#E0F2FE'),
  'q08.svg': makeDivQuestSvg('QUEST #8 • 2-DIGIT DIVIDE (÷)', 10, 20, 11, 13, 'TOP: 10 × 13  •  BOT: 20 × 11!', '#059669', '#D1FAE5'),
  'q09.svg': makeDivQuestSvg('QUEST #9 • 2-DIGIT DIVIDE (÷)', 12, 20, 10, 14, 'TOP: 12 × 14  •  BOT: 20 × 10!', '#059669', '#D1FAE5'),
  'q10.svg': makeDivQuestSvg('QUEST #10 • 2-DIGIT DIVIDE (÷)', 11, 15, 10, 13, 'TOP: 11 × 13  •  BOT: 15 × 10!', '#059669', '#D1FAE5'),
  'q11.svg': makeDivQuestSvg('QUEST #11 • 2-DIGIT DIVIDE (÷)', 14, 20, 11, 10, 'TOP: 14 × 10  •  BOT: 20 × 11!', '#059669', '#D1FAE5'),
  'q12.svg': makeDivQuestSvg('QUEST #12 • 2-DIGIT DIVIDE (÷)', 15, 20, 10, 12, 'TOP: 15 × 12  •  BOT: 20 × 10!', '#DB2777', '#FCE7F3'),
  'q13.svg': makeDivQuestSvg('QUEST #13 • 2-DIGIT DIVIDE (÷)', 12, 25, 10, 20, 'TOP: 12 × 20  •  BOT: 25 × 10!', '#DB2777', '#FCE7F3'),
  'q14.svg': makeDivQuestSvg('QUEST #14 • 2-DIGIT DIVIDE (÷)', 13, 20, 10, 11, 'TOP: 13 × 11  •  BOT: 20 × 10!', '#DB2777', '#FCE7F3'),
  'q15.svg': makeDivQuestSvg('QUEST #15 • 2-DIGIT DIVIDE (÷)', 20, 30, 10, 15, 'TOP: 20 × 15  •  BOT: 30 × 10!', '#DB2777', '#FCE7F3'),
  'q16.svg': makeDivQuestSvg('QUEST #16 • 2-DIGIT DIVIDE (÷)', 16, 25, 10, 12, 'TOP: 16 × 12  •  BOT: 25 × 10!', '#7C3AED', '#EDE9FE'),
  'q17.svg': makeDivQuestSvg('QUEST #17 • 2-DIGIT DIVIDE (÷)', 21, 25, 10, 11, 'TOP: 21 × 11  •  BOT: 25 × 10!', '#7C3AED', '#EDE9FE'),
  'q18.svg': makeDivQuestSvg('QUEST #18 • 2-DIGIT DIVIDE (÷)', 20, 35, 12, 10, 'TOP: 20 × 10  •  BOT: 35 × 12!', '#7C3AED', '#EDE9FE'),
  'q19.svg': makeDivQuestSvg('QUEST #19 • 2-DIGIT DIVIDE (÷)', 24, 30, 10, 11, 'TOP: 24 × 11  •  BOT: 30 × 10!', '#7C3AED', '#EDE9FE'),

  // Final Boss #20
  'q20.svg': makeDivQuestSvg('FINAL BOSS #20 • STARLIGHT RIBBON!', 20, 25, 10, 15, 'Flip 10/15 ➔ 15/10, then multiply 20/25 × 15/10!', '#BE123C', '#FFE4E6'),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, 'utf8');
}
console.log(`Generated ${Object.keys(files).length} SVGs in ${OUT_DIR}`);
