const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'combine_x_1712');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Curved italic red serif x so An Lake never confuses variable x with multiplication sign ×
function fmtX(str) {
  return esc(str).replace(
    /\bx\b/g,
    `<tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="bold" fill="#DC2626" font-size="1.12em">x</tspan>`
  );
}

// Lecture overview SVG: Candy Bags Analogy + 3 Core Rules
function makeLectureSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 430" width="880" height="430">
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

  <rect width="880" height="430" rx="26" fill="url(#bg)" stroke="#F9A8D4" stroke-width="4"/>
  <rect x="24" y="18" width="832" height="58" rx="18" fill="url(#hdr)"/>
  <text x="440" y="55" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#FFFFFF" text-anchor="middle">MAGIC CANDY BAGS: COMBINING x TOGETHER!</text>

  <!-- Analogy Banner -->
  <rect x="28" y="90" width="824" height="84" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5" filter="url(#sh)"/>
  <text x="440" y="122" font-family="Arial, sans-serif" font-size="21" font-weight="bold" fill="#B45309" text-anchor="middle">3 Candy Bags + 5 Candy Bags = 8 Candy Bags!</text>
  <text x="440" y="156" font-family="Arial, sans-serif" font-size="23" font-weight="bold" fill="#1E293B" text-anchor="middle">${fmtX('x × 3  +  x × 5  =  x × (3 + 5)  =  x × 8')}</text>

  <!-- Card 1: Add Bags -->
  <rect x="28" y="192" width="262" height="214" rx="18" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="28" y="192" width="262" height="42" rx="18" fill="#FCE7F3"/>
  <text x="159" y="219" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE185D" text-anchor="middle">1. ADD CANDY BAGS</text>
  <text x="159" y="264" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#1E293B" text-anchor="middle">${fmtX('x × 3 + x × 5 = 640')}</text>
  <rect x="48" y="282" width="222" height="36" rx="10" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="1.5"/>
  <text x="159" y="306" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#9D174D" text-anchor="middle">${fmtX('x × (3 + 5) = 640')}</text>
  <text x="159" y="346" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0F766E" text-anchor="middle">${fmtX('x × 8 = 640')}</text>
  <text x="159" y="382" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#059669" text-anchor="middle">${fmtX('x = 640 ÷ 8 = 80')}</text>

  <!-- Card 2: Subtract Bags -->
  <rect x="309" y="192" width="262" height="214" rx="18" fill="#FFFFFF" stroke="#A78BFA" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="309" y="192" width="262" height="42" rx="18" fill="#EDE9FE"/>
  <text x="440" y="219" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#6D28D9" text-anchor="middle">2. SUBTRACT BAGS</text>
  <text x="440" y="264" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#1E293B" text-anchor="middle">${fmtX('x × 9 − x × 4 = 525')}</text>
  <rect x="329" y="282" width="222" height="36" rx="10" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="1.5"/>
  <text x="440" y="306" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#5B21B6" text-anchor="middle">${fmtX('x × (9 − 4) = 525')}</text>
  <text x="440" y="346" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0F766E" text-anchor="middle">${fmtX('x × 5 = 525')}</text>
  <text x="440" y="382" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#059669" text-anchor="middle">${fmtX('x = 525 ÷ 5 = 105')}</text>

  <!-- Card 3: Lone x Trap -->
  <rect x="590" y="192" width="262" height="214" rx="18" fill="#FFFFFF" stroke="#FB7185" stroke-width="2.5" filter="url(#sh)"/>
  <rect x="590" y="192" width="262" height="42" rx="18" fill="#FFE4E6"/>
  <text x="721" y="219" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE123C" text-anchor="middle">3. LONE x = x × 1 TRAP!</text>
  <text x="721" y="264" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#1E293B" text-anchor="middle">${fmtX('x × 6 + x = 735')}</text>
  <rect x="610" y="282" width="222" height="36" rx="10" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.5"/>
  <text x="721" y="306" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#BE123C" text-anchor="middle">${fmtX('x × (6 + 1) = 735')}</text>
  <text x="721" y="346" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0F766E" text-anchor="middle">${fmtX('x × 7 = 735')}</text>
  <text x="721" y="382" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#059669" text-anchor="middle">${fmtX('x = 735 ÷ 7 = 105')}</text>
</svg>`;
}

// Per-question SVG card with Candy Bag grouping hint
function makeQuestionSvg(q) {
  const accent = q.isBoss ? '#7C3AED' : q.isTrap ? '#E11D48' : '#DB2777';
  const badgeBg = q.isBoss ? '#EDE9FE' : q.isTrap ? '#FFE4E6' : '#FCE7F3';
  const eqSize = q.eq.length > 26 ? 30 : 34;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 290" width="760" height="290">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7FB"/>
      <stop offset="100%" stop-color="#F5F3FF"/>
    </linearGradient>
    <filter id="qsh" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#831843" flood-opacity="0.1"/>
    </filter>
  </defs>

  <rect width="760" height="290" rx="24" fill="url(#qbg)" stroke="#F9A8D4" stroke-width="3.5"/>

  <!-- Top Header Pill -->
  <rect x="24" y="18" width="712" height="44" rx="14" fill="${badgeBg}" stroke="${accent}" stroke-width="2"/>
  <text x="380" y="46" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="${accent}" text-anchor="middle">${esc(q.badge)}</text>

  <!-- Main Equation Box -->
  <rect x="44" y="78" width="672" height="92" rx="18" fill="#FFFFFF" stroke="#F472B6" stroke-width="3" filter="url(#qsh)"/>
  <text x="380" y="136" font-family="Arial, sans-serif" font-size="${eqSize}" font-weight="bold" fill="#1E293B" text-anchor="middle">${fmtX(q.eq)}</text>

  <!-- Step Hint Strip -->
  <rect x="44" y="188" width="672" height="78" rx="16" fill="#FEFCE8" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="7,5"/>
  <text x="380" y="218" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#B45309" text-anchor="middle">${fmtX(q.hintTop)}</text>
  <text x="380" y="248" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#0F766E" text-anchor="middle">${fmtX(q.hintBottom)}</text>
</svg>`;
}

const QUESTIONS = [
  // Pattern 1: Add 2 Candy Bags
  { id: 'q01', badge: 'QUEST #1 • ADD CANDY BAGS', eq: 'x × 3 + x × 5 = 640', hintTop: 'Hint: Combine the bags of x first!', hintBottom: 'x × (3 + 5) = 640  →  Find x!' },
  { id: 'q02', badge: 'QUEST #2 • ADD CANDY BAGS', eq: 'x × 4 + x × 2 = 630', hintTop: 'Hint: 4 bags + 2 bags = ? bags', hintBottom: 'x × (4 + 2) = 630  →  Find x!' },
  { id: 'q03', badge: 'QUEST #3 • ADD CANDY BAGS', eq: 'x × 2 + x × 5 = 728', hintTop: 'Hint: 2 bags + 5 bags = ? bags', hintBottom: 'x × (2 + 5) = 728  →  Find x!' },
  { id: 'q04', badge: 'QUEST #4 • ADD CANDY BAGS', eq: 'x × 5 + x × 4 = 972', hintTop: 'Hint: 5 bags + 4 bags = ? bags', hintBottom: 'x × (5 + 4) = 972  →  Find x!' },

  // Pattern 2: Subtract 2 Candy Bags
  { id: 'q05', badge: 'QUEST #5 • SUBTRACT CANDY BAGS', eq: 'x × 9 − x × 4 = 525', hintTop: 'Hint: 9 bags minus 4 bags = ? bags', hintBottom: 'x × (9 − 4) = 525  →  Find x!' },
  { id: 'q06', badge: 'QUEST #6 • SUBTRACT CANDY BAGS', eq: 'x × 8 − x × 2 = 648', hintTop: 'Hint: 8 bags minus 2 bags = ? bags', hintBottom: 'x × (8 − 2) = 648  →  Find x!' },
  { id: 'q07', badge: 'QUEST #7 • SUBTRACT CANDY BAGS', eq: 'x × 7 − x × 3 = 432', hintTop: 'Hint: 7 bags minus 3 bags = ? bags', hintBottom: 'x × (7 − 3) = 432  →  Find x!' },
  { id: 'q08', badge: 'QUEST #8 • SUBTRACT CANDY BAGS', eq: 'x × 10 − x × 3 = 749', hintTop: 'Hint: 10 bags minus 3 bags = ? bags', hintBottom: 'x × (10 − 3) = 749  →  Find x!' },

  // Pattern 3: Lone x Addition Trap (x = x × 1)
  { id: 'q09', isTrap: true, badge: 'QUEST #9 • LONE x TRAP (x = x × 1)!', eq: 'x × 6 + x = 735', hintTop: 'Watch out! A lone x is ALWAYS 1 bag (x × 1)!', hintBottom: 'x × (6 + 1) = 735  →  Find x!' },
  { id: 'q10', isTrap: true, badge: 'QUEST #10 • LONE x TRAP (x = x × 1)!', eq: 'x × 4 + x = 540', hintTop: 'Remember: x = x × 1!', hintBottom: 'x × (4 + 1) = 540  →  Find x!' },
  { id: 'q11', isTrap: true, badge: 'QUEST #11 • LONE x TRAP (x = x × 1)!', eq: 'x + x × 5 = 624', hintTop: 'Lone x is at the front: 1 bag + 5 bags!', hintBottom: 'x × (1 + 5) = 624  →  Find x!' },
  { id: 'q12', isTrap: true, badge: 'QUEST #12 • LONE x TRAP (x = x × 1)!', eq: 'x + x × 7 = 864', hintTop: '1 bag + 7 bags = ? bags', hintBottom: 'x × (1 + 7) = 864  →  Find x!' },

  // Pattern 4: Lone x Subtraction Trap
  { id: 'q13', isTrap: true, badge: 'QUEST #13 • LONE x SUBTRACTION TRAP!', eq: 'x × 7 − x = 648', hintTop: 'Watch out! 7 bags minus 1 lone bag!', hintBottom: 'x × (7 − 1) = 648  →  Find x!' },
  { id: 'q14', isTrap: true, badge: 'QUEST #14 • LONE x SUBTRACTION TRAP!', eq: 'x × 5 − x = 428', hintTop: 'Remember: x = x × 1!', hintBottom: 'x × (5 − 1) = 428  →  Find x!' },
  { id: 'q15', isTrap: true, badge: 'QUEST #15 • LONE x SUBTRACTION TRAP!', eq: 'x × 9 − x = 840', hintTop: '9 bags minus 1 bag = ? bags', hintBottom: 'x × (9 − 1) = 840  →  Find x!' },
  { id: 'q16', isTrap: true, badge: 'QUEST #16 • LONE x SUBTRACTION TRAP!', eq: 'x × 6 − x = 535', hintTop: '6 bags minus 1 bag = ? bags', hintBottom: 'x × (6 − 1) = 535  →  Find x!' },

  // Pattern 5: Number First (a × x ± b × x)
  { id: 'q17', badge: 'QUEST #17 • NUMBER FIRST!', eq: '3 × x + 4 × x = 742', hintTop: 'Same magic! 3 × x is still 3 bags of x!', hintBottom: '(3 + 4) × x = 742  →  Find x!' },
  { id: 'q18', badge: 'QUEST #18 • NUMBER FIRST!', eq: '8 × x − 3 × x = 545', hintTop: '8 bags minus 3 bags = ? bags', hintBottom: '(8 − 3) × x = 545  →  Find x!' },
  { id: 'q19', isTrap: true, badge: 'QUEST #19 • NUMBER FIRST + LONE x!', eq: '5 × x + x = 654', hintTop: '5 bags + 1 lone bag = ? bags', hintBottom: '(5 + 1) × x = 654  →  Find x!' },
  { id: 'q20', isTrap: true, badge: 'QUEST #20 • NUMBER FIRST + LONE x!', eq: '9 × x − x = 856', hintTop: '9 bags − 1 lone bag = ? bags', hintBottom: '(9 − 1) × x = 856  →  Find x!' },

  // Pattern 6: Super Challenge — 3 Candy Bags!
  { id: 'q21', isBoss: true, badge: 'SUPER QUEST #21 • THREE CANDY BAGS!', eq: 'x × 2 + x × 3 + x = 636', hintTop: 'Count all three: 2 bags + 3 bags + 1 lone bag!', hintBottom: 'x × (2 + 3 + 1) = 636  →  Find x!' },
  { id: 'q22', isBoss: true, badge: 'SUPER QUEST #22 • THREE CANDY BAGS!', eq: 'x × 5 + x × 4 − x × 3 = 642', hintTop: 'Go left to right: 5 + 4 − 3 = ? bags', hintBottom: 'x × (5 + 4 − 3) = 642  →  Find x!' },
  { id: 'q23', isBoss: true, badge: 'SUPER QUEST #23 • THREE CANDY BAGS!', eq: 'x × 8 − x × 3 + x = 654', hintTop: 'Go left to right: 8 − 3 + 1 = ? bags', hintBottom: 'x × (8 − 3 + 1) = 654  →  Find x!' },
  { id: 'q24', isBoss: true, badge: 'SUPER QUEST #24 • THREE CANDY BAGS!', eq: 'x × 9 − x − x × 2 = 648', hintTop: 'Go left to right: 9 − 1 − 2 = ? bags', hintBottom: 'x × (9 − 1 − 2) = 648  →  Find x!' },

  // Pattern 7: Grand Boss Combo — Combine x + Simplify Right Side!
  { id: 'q25', isBoss: true, badge: 'BOSS QUEST #25 • COMBINE + RIGHT SIDE!', eq: 'x × 4 + x × 2 = 420 + 210', hintTop: 'Step 1: Combine left bags AND simplify right side!', hintBottom: 'x × (4 + 2) = ?  →  Find x!' },
  { id: 'q26', isBoss: true, badge: 'BOSS QUEST #26 • COMBINE + RIGHT SIDE!', eq: 'x × 7 − x × 3 = 800 − 360', hintTop: 'Step 1: Combine left bags AND subtract on the right!', hintBottom: 'x × (7 − 3) = ?  →  Find x!' },
  { id: 'q27', isBoss: true, badge: 'BOSS QUEST #27 • COMBINE + RIGHT SIDE!', eq: 'x × 5 + x = 900 − 252', hintTop: 'Don\'t forget lone x = x × 1, then simplify right!', hintBottom: 'x × (5 + 1) = ?  →  Find x!' },
  { id: 'q28', isBoss: true, badge: 'FINAL BOSS #28 • GRAND CROWN QUEST!', eq: 'x × 8 − x = 455 + 280', hintTop: 'Final Boss! Combine bags on left, add on right!', hintBottom: 'x × (8 − 1) = ?  →  Find x!' },
];

fs.writeFileSync(path.join(OUT_DIR, 'lecture_combine_x_1712.svg'), makeLectureSvg(), 'utf8');
for (const q of QUESTIONS) {
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), makeQuestionSvg(q), 'utf8');
}
console.log(`Generated ${QUESTIONS.length + 1} SVGs in ${OUT_DIR}`);
