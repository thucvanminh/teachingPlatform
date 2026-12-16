const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/lop1/find_x_lv2_1612');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderCurvedX(str) {
  const parts = String(str).split('x');
  if (parts.length === 1) return esc(str);
  return parts
    .map((p, idx) =>
      idx === 0
        ? esc(p)
        : `<tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="bold" fill="#DC2626">x</tspan>${esc(p)}`
    )
    .join('');
}

function makeLectureSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 340" width="680" height="340">
  <rect width="680" height="340" rx="24" fill="#FFF5F9" stroke="#F9A8D4" stroke-width="4"/>
  <text x="340" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#9D174D">MAGIC BOX DETECTIVE: 3 GOLDEN QUESTIONS</text>

  <!-- Step 1 -->
  <rect x="24" y="56" width="632" height="76" rx="16" fill="#FFFFFF" stroke="#F472B6" stroke-width="2.5"/>
  <rect x="38" y="70" width="90" height="28" rx="14" fill="#DB2777"/>
  <text x="83" y="89" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">STEP 1</text>
  <text x="142" y="89" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">Wrap × or ÷ in a Box ➔ Addition (+) or Subtraction (−)?</text>
  <text x="142" y="116" font-family="Arial, sans-serif" font-size="15" fill="#475569">Example: [${renderCurvedX('x × 3')}] + 120 = 420  ➔  Addition (+) problem!</text>

  <!-- Step 2 -->
  <rect x="24" y="146" width="632" height="78" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>
  <rect x="38" y="160" width="90" height="28" rx="14" fill="#D97706"/>
  <text x="83" y="179" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">STEP 2</text>
  <text x="142" y="179" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#78350F">Where is the BIG Number? (1st, 2nd, or 3rd?)</text>
  <text x="142" y="207" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E">• Addition (+): BIG is 3rd (Result)    • Subtraction (−): BIG is 1st!</text>

  <!-- Step 3 -->
  <rect x="24" y="238" width="632" height="82" rx="16" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5"/>
  <rect x="38" y="252" width="90" height="28" rx="14" fill="#059669"/>
  <text x="83" y="271" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">STEP 3</text>
  <text x="142" y="271" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#065F46">Do we KNOW the BIG Number yet?</text>
  <text x="142" y="301" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857">• YES (known) ➔ SUBTRACT (−)      • NO (it is the Box!) ➔ ADD (+)</text>
</svg>`;
}

const ITEMS = [
  // Q1-Q6: Type 1 (Wrap -> Addition or Subtraction?)
  { id: 'q01', badge: 'DETECTIVE #1 · WRAP', p1: '[x × 3]', op: '+', p2: '120', p3: '420', boxPos: 1, hint: 'Wrap [x × 3] first! What sign is outside?' },
  { id: 'q02', badge: 'DETECTIVE #2 · WRAP', p1: '[x × 4]', op: '−', p2: '80', p3: '240', boxPos: 1, hint: 'Wrap [x × 4] first! What sign is outside?' },
  { id: 'q03', badge: 'DETECTIVE #3 · WRAP', p1: '150', op: '+', p2: '[x ÷ 5]', p3: '210', boxPos: 2, hint: 'Wrap [x ÷ 5] first! What sign is outside?' },
  { id: 'q04', badge: 'DETECTIVE #4 · WRAP', p1: '750', op: '−', p2: '[x × 6]', p3: '330', boxPos: 2, hint: 'Wrap [x × 6] first! What sign is outside?' },
  { id: 'q05', badge: 'DETECTIVE #5 · WRAP', p1: '[x ÷ 3]', op: '+', p2: '95', p3: '185', boxPos: 1, hint: 'Wrap [x ÷ 3] first! What sign is outside?' },
  { id: 'q06', badge: 'DETECTIVE #6 · WRAP', p1: '640', op: '−', p2: '[240 ÷ x]', p3: '600', boxPos: 2, hint: 'Wrap [240 ÷ x] first! What sign is outside?' },
  // Q7-Q13: Type 2 (Where is the BIG Number?)
  { id: 'q07', badge: 'DETECTIVE #7 · BIG NUMBER', p1: '[x × 5]', op: '+', p2: '110', p3: '460', boxPos: 1, hint: 'Addition (+): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q08', badge: 'DETECTIVE #8 · BIG NUMBER', p1: '[x × 3]', op: '−', p2: '75', p3: '165', boxPos: 1, hint: 'Subtraction (−): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q09', badge: 'DETECTIVE #9 · BIG NUMBER', p1: '820', op: '−', p2: '[x × 4]', p3: '340', boxPos: 2, hint: 'Subtraction (−): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q10', badge: 'DETECTIVE #10 · BIG NUMBER', p1: '215', op: '+', p2: '[x ÷ 4]', p3: '315', boxPos: 2, hint: 'Addition (+): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q11', badge: 'DETECTIVE #11 · BIG NUMBER', p1: '[x ÷ 6]', op: '−', p2: '45', p3: '55', boxPos: 1, hint: 'Subtraction (−): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q12', badge: 'DETECTIVE #12 · BIG NUMBER', p1: '900', op: '−', p2: '[360 ÷ x]', p3: '840', boxPos: 2, hint: 'Subtraction (−): Is the BIG Number 1st, 2nd, or 3rd?' },
  { id: 'q13', badge: 'DETECTIVE #13 · BIG NUMBER', p1: '[x × 2]', op: '+', p2: '180', p3: '500', boxPos: 1, hint: 'Addition (+): Is the BIG Number 1st, 2nd, or 3rd?' },
  // Q14-Q20: Type 3 (Know BIG Number? Which operation?)
  { id: 'q14', badge: 'DETECTIVE #14 · OPERATION', p1: '[x × 4]', op: '+', p2: '130', p3: '490', boxPos: 1, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q15', badge: 'DETECTIVE #15 · OPERATION', p1: '[x × 5]', op: '−', p2: '90', p3: '260', boxPos: 1, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q16', badge: 'DETECTIVE #16 · OPERATION', p1: '780', op: '−', p2: '[x × 3]', p3: '420', boxPos: 2, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q17', badge: 'DETECTIVE #17 · OPERATION', p1: '[x ÷ 4]', op: '−', p2: '55', p3: '65', boxPos: 1, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q18', badge: 'DETECTIVE #18 · OPERATION', p1: '240', op: '+', p2: '[x × 6]', p3: '600', boxPos: 2, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q19', badge: 'DETECTIVE #19 · OPERATION', p1: '850', op: '−', p2: '[x ÷ 5]', p3: '730', boxPos: 2, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  { id: 'q20', badge: 'DETECTIVE #20 · OPERATION', p1: '[x ÷ 3]', op: '−', p2: '110', p3: '90', boxPos: 1, hint: 'Do we know the BIG Number? Add (+) or Subtract (−)?' },
  // Q21-Q25: Full Solve Boss Quests
  { id: 'q21', badge: 'BOSS QUEST #21 · SOLVE x', p1: '[x × 4]', op: '+', p2: '120', p3: '440', boxPos: 1, hint: 'Step 1: Find the Magic Box. Step 2: Unlock x!' },
  { id: 'q22', badge: 'BOSS QUEST #22 · SOLVE x', p1: '[x ÷ 3]', op: '−', p2: '45', p3: '55', boxPos: 1, hint: 'Step 1: Find the Magic Box. Step 2: Unlock x!' },
  { id: 'q23', badge: 'BOSS QUEST #23 · SOLVE x', p1: '840', op: '−', p2: '[x × 5]', p3: '340', boxPos: 2, hint: 'Subtraction Trap! Step 1: Find the Box. Step 2: Unlock x!' },
  { id: 'q24', badge: 'BOSS QUEST #24 · SOLVE x', p1: '720', op: '−', p2: '[x ÷ 4]', p3: '630', boxPos: 2, hint: 'Subtraction Trap! Step 1: Find the Box. Step 2: Unlock x!' },
  { id: 'q25', badge: 'BOSS QUEST #25 · SOLVE x', p1: '900', op: '−', p2: '[450 ÷ x]', p3: '850', boxPos: 2, hint: 'Double Trap! Step 1: Find the Box. Step 2: Unlock x!' },
];

function makeQuestSvg(item) {
  const b1 = item.boxPos === 1;
  const b2 = item.boxPos === 2;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220" width="600" height="220">
  <rect width="600" height="220" rx="22" fill="#FFF5F9" stroke="#F9A8D4" stroke-width="4"/>
  <rect x="175" y="14" width="250" height="28" rx="14" fill="#DB2777"/>
  <text x="300" y="33" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">${esc(item.badge)}</text>

  <!-- Position 1 -->
  <rect x="28" y="64" width="150" height="72" rx="16" fill="${b1 ? '#FEF3C7' : '#FFFFFF'}" stroke="${b1 ? '#F59E0B' : '#CBD5E1'}" stroke-width="${b1 ? '3.5' : '2.5'}" ${b1 ? 'stroke-dasharray="8 5"' : ''}/>
  <text x="103" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="${b1 ? '#B45309' : '#1E293B'}">${renderCurvedX(item.p1)}</text>
  <text x="103" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">1st number</text>

  <!-- Operator -->
  <text x="206" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#DB2777">${esc(item.op)}</text>

  <!-- Position 2 -->
  <rect x="234" y="64" width="150" height="72" rx="16" fill="${b2 ? '#FEF3C7' : '#FFFFFF'}" stroke="${b2 ? '#F59E0B' : '#CBD5E1'}" stroke-width="${b2 ? '3.5' : '2.5'}" ${b2 ? 'stroke-dasharray="8 5"' : ''}/>
  <text x="309" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="${b2 ? '#B45309' : '#1E293B'}">${renderCurvedX(item.p2)}</text>
  <text x="309" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">2nd number</text>

  <!-- Equals -->
  <text x="412" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#64748B">=</text>

  <!-- Position 3 -->
  <rect x="440" y="64" width="132" height="72" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
  <text x="506" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="bold" fill="#1E293B">${esc(item.p3)}</text>
  <text x="506" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">3rd (Result)</text>

  <!-- Hint Footer -->
  <text x="300" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9D174D">${esc(item.hint)}</text>
</svg>`;
}

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_lv2_1612.svg'), makeLectureSvg(), 'utf8');
for (const item of ITEMS) {
  fs.writeFileSync(path.join(OUT_DIR, `${item.id}.svg`), makeQuestSvg(item), 'utf8');
}
console.log(`✅ Generated 26 SVGs in ${OUT_DIR}`);
