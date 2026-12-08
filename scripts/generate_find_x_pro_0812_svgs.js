#!/usr/bin/env node
/**
 * Generate 21 Dual Magic Triangle (+ / - and × / ÷) "Find x" SVGs
 * for An Lake's 08/12/2026 lesson.
 * Output: frontend/public/images/lop1/find_x_pro_0812/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'find_x_pro_0812');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const magicTriangle = (cx, cy, topText, leftText, rightText, mode = 'addsub', scale = 1) => {
  const isAddSub = mode === 'addsub';
  const border = isAddSub ? '#EC4899' : '#3B82F6';
  const innerLine = isAddSub ? '#F472B6' : '#60A5FA';
  const topSym = isAddSub ? '−' : '÷';
  const botSym = isAddSub ? '+' : '×';
  const topFill = isAddSub ? '#FCE7F3' : '#FEF3C7';
  const topStroke = isAddSub ? '#EC4899' : '#F59E0B';
  const topColor = isAddSub ? '#BE185D' : '#B45309';
  const botFill = isAddSub ? '#D1FAE5' : '#DBEAFE';
  const botStroke = isAddSub ? '#10B981' : '#3B82F6';
  const botColor = isAddSub ? '#047857' : '#1D4ED8';

  return `
  <g transform="translate(${cx}, ${cy}) scale(${scale})">
    <polygon points="0,-54 -64,46 64,46" fill="#FFFFFF" stroke="${border}" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-32" y1="-4" x2="32" y2="-4" stroke="${innerLine}" stroke-width="2.4"/>
    <line x1="0" y1="-4" x2="0" y2="46" stroke="${innerLine}" stroke-width="2.4"/>
    <circle cx="-18" cy="-4" r="9" fill="${topFill}" stroke="${topStroke}" stroke-width="1.4"/>
    <text x="-18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="${topColor}">${topSym}</text>
    <circle cx="18" cy="-4" r="9" fill="${topFill}" stroke="${topStroke}" stroke-width="1.4"/>
    <text x="18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="${topColor}">${topSym}</text>
    <circle cx="0" cy="24" r="9" fill="${botFill}" stroke="${botStroke}" stroke-width="1.4"/>
    <text x="0" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="${botColor}">${botSym}</text>
    <text x="0" y="-20" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="${topText === 'x' ? '#DC2626' : '#9D174D'}">${topText}</text>
    <text x="-30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="${leftText === 'x' ? '#DC2626' : '#1E293B'}">${leftText}</text>
    <text x="30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="${rightText === 'x' ? '#DC2626' : '#1E293B'}">${rightText}</text>
  </g>
`;
};

// 1. Main Lecture SVG: 2 Magic Triangles (+ / - and × / ÷) (760 x 430)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 430" width="100%" height="auto">
  <defs>
    <linearGradient id="bgE" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="50%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="760" height="430" rx="28" fill="url(#bgE)" stroke="#F472B6" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="85" y="14" width="590" height="40" rx="20" fill="#EC4899"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">2 MAGIC TRIANGLES: COVER x TO SOLVE (+ , - , × , ÷)!</text>

  <!-- Left: Add & Subtract Magic Triangle -->
  <rect x="22" y="70" width="348" height="336" rx="22" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="40" y="84" width="312" height="30" rx="14" fill="#FCE7F3"/>
  <text x="196" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">TRIANGLE 1: ADD (+) &amp; SUBTRACT (-)</text>
  ${magicTriangle(196, 184, 'BIG', 'a', 'b', 'addsub', 1.12)}

  <rect x="38" y="252" width="316" height="136" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="196" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857">• x on TOP (x - 12 = 30) ➔ ADD: 30 + 12 = 42</text>
  <text x="196" y="304" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">• x at BOTTOM (x + 15 = 40) ➔ SUB: 40 - 15 = 25</text>
  <text x="196" y="332" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8">• x at BOTTOM (50 - x = 18) ➔ SUB: 50 - 18 = 32</text>
  <text x="196" y="366" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">BIG total / BIG start ALWAYS goes on TOP!</text>

  <!-- Right: Multiply & Divide Magic Triangle -->
  <rect x="390" y="70" width="348" height="336" rx="22" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="408" y="84" width="312" height="30" rx="14" fill="#DBEAFE"/>
  <text x="564" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">TRIANGLE 2: MULTIPLY (×) &amp; DIVIDE (÷)</text>
  ${magicTriangle(564, 184, 'BIG', 'a', 'b', 'muldiv', 1.12)}

  <rect x="406" y="252" width="316" height="136" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="564" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857">• x on TOP (x ÷ 5 = 12) ➔ MUL: 12 × 5 = 60</text>
  <text x="564" y="304" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">• x at BOTTOM (x × 4 = 36) ➔ DIV: 36 ÷ 4 = 9</text>
  <text x="564" y="332" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8">• x at BOTTOM (48 ÷ x = 6) ➔ DIV: 48 ÷ 6 = 8</text>
  <text x="564" y="366" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">Cover x: Side-by-side = × | Top-over-Bottom = ÷!</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_pro_0812.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Quest #1: Add & Subtract Triangle', mode: 'addsub', top: '40', left: 'x', right: '15', eq: 'x + 15 = 40', hint: 'Cover x at the bottom ➔ 40 - 15!' },
  { id: 'q02', title: 'Quest #2: Add & Subtract Triangle', mode: 'addsub', top: '60', left: '24', right: 'x', eq: '24 + x = 60', hint: 'Cover x at the bottom ➔ 60 - 24!' },
  { id: 'q03', title: 'Quest #3: x is on TOP (BIG)!', mode: 'addsub', top: 'x', left: '12', right: '30', eq: 'x - 12 = 30', hint: 'Cover x on TOP ➔ Add: 30 + 12!' },
  { id: 'q04', title: 'Quest #4: 50 is on TOP (BIG)!', mode: 'addsub', top: '50', left: 'x', right: '18', eq: '50 - x = 18', hint: 'Cover x at the bottom ➔ 50 - 18!' },
  { id: 'q05', title: 'Quest #5: Multiply & Divide Triangle', mode: 'muldiv', top: '36', left: 'x', right: '4', eq: 'x × 4 = 36', hint: 'Cover x at the bottom ➔ 36 ÷ 4!' },
  { id: 'q06', title: 'Quest #6: Multiply & Divide Triangle', mode: 'muldiv', top: '45', left: '5', right: 'x', eq: '5 × x = 45', hint: 'Cover x at the bottom ➔ 45 ÷ 5!' },
  { id: 'q07', title: 'Quest #7: x is on TOP (BIG)!', mode: 'muldiv', top: 'x', left: '3', right: '12', eq: 'x ÷ 3 = 12', hint: 'Cover x on TOP ➔ Multiply: 12 × 3!' },
  { id: 'q08', title: 'Quest #8: 48 is on TOP (BIG)!', mode: 'muldiv', top: '48', left: 'x', right: '6', eq: '48 ÷ x = 6', hint: 'Cover x at the bottom ➔ 48 ÷ 6!' },
  { id: 'q09', title: 'Quest #9: Make 100 Triangle!', mode: 'addsub', top: '100', left: 'x', right: '35', eq: 'x + 35 = 100', hint: 'Cover x at the bottom ➔ 100 - 35!' },
  { id: 'q10', title: 'Quest #10: x is on TOP (BIG)!', mode: 'addsub', top: 'x', left: '28', right: '52', eq: 'x - 28 = 52', hint: 'Cover x on TOP ➔ Add: 52 + 28!' },
  { id: 'q11', title: 'Quest #11: 90 is on TOP (BIG)!', mode: 'addsub', top: '90', left: 'x', right: '35', eq: '90 - x = 35', hint: 'Cover x at the bottom ➔ 90 - 35!' },
  { id: 'q12', title: 'Quest #12: Multiply & Divide Triangle', mode: 'muldiv', top: '72', left: 'x', right: '6', eq: 'x × 6 = 72', hint: 'Cover x at the bottom ➔ 72 ÷ 6!' },
  { id: 'q13', title: 'Quest #13: x is on TOP (BIG)!', mode: 'muldiv', top: 'x', left: '4', right: '25', eq: 'x ÷ 4 = 25', hint: 'Cover x on TOP ➔ Multiply: 25 × 4!' },
  { id: 'q14', title: 'Quest #14: 84 is on TOP (BIG)!', mode: 'muldiv', top: '84', left: 'x', right: '4', eq: '84 ÷ x = 4', hint: 'Cover x at the bottom ➔ 84 ÷ 4!' },
  { id: 'q15', title: 'Quest #15: Multiply & Divide Triangle', mode: 'muldiv', top: '140', left: '7', right: 'x', eq: '7 × x = 140', hint: 'Cover x at the bottom ➔ 140 ÷ 7!' },
  { id: 'q16', title: 'Quest #16: x is on TOP (BIG)!', mode: 'muldiv', top: 'x', left: '5', right: '30', eq: 'x ÷ 5 = 30', hint: 'Cover x on TOP ➔ Multiply: 30 × 5!' },
  { id: 'q17', title: 'Quest #17: 120 is on TOP (BIG)!', mode: 'muldiv', top: '120', left: 'x', right: '6', eq: '120 ÷ x = 6', hint: 'Cover x at the bottom ➔ 120 ÷ 6!' },
  { id: 'q18', title: 'Quest #18: Add Right Side First!', mode: 'addsub', top: '60', left: 'x', right: '20', eq: 'x + 20 = 35 + 25', hint: 'Step 1: 35 + 25 = 60. Then 60 - 20!' },
  { id: 'q19', title: 'Quest #19: Add Right Side First!', mode: 'muldiv', top: '60', left: 'x', right: '3', eq: 'x × 3 = 40 + 20', hint: 'Step 1: 40 + 20 = 60. Then 60 ÷ 3!' },
  { id: 'q20', title: 'Final Quest #20: Subtract First!', mode: 'muldiv', top: 'x', left: '4', right: '30', eq: 'x ÷ 4 = 50 - 20', hint: 'Step 1: 50 - 20 = 30. Then 30 × 4!' },
];

for (const q of questions) {
  const accent = q.mode === 'addsub' ? '#EC4899' : '#3B82F6';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="ebg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#ebg_${q.id})" stroke="${accent}" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="${accent}"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  <!-- Magic Triangle on left -->
  <rect x="24" y="62" width="176" height="156" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  ${magicTriangle(112, 146, q.top, q.left, q.right, q.mode, 1.05)}

  <!-- Equation Card on right -->
  <rect x="214" y="62" width="302" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <rect x="234" y="96" width="262" height="72" rx="14" fill="#FDF2F8" stroke="${accent}" stroke-width="2.4"/>
  <text x="365" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="${q.eq.length > 15 ? 18 : 22}" font-weight="bold" fill="#9D174D">${q.eq}</text>
  <text x="365" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Cover x in the triangle to solve!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 Dual Magic Triangle SVGs in ${OUT_DIR}`);
