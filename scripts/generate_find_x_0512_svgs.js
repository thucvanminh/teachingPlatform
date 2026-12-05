#!/usr/bin/env node
/**
 * Generate 21 Magic Triangle "Find x" SVGs (100% English)
 * for An Lake's 05/12/2026 lesson: Finding x in Multiplication & Division.
 * Output: frontend/public/images/lop1/find_x_0512/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'find_x_0512');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const magicTriangle = (cx, cy, topText, leftText, rightText, scale = 1) => `
  <g transform="translate(${cx}, ${cy}) scale(${scale})">
    <polygon points="0,-54 -64,46 64,46" fill="#FFFFFF" stroke="#EC4899" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-32" y1="-4" x2="32" y2="-4" stroke="#F472B6" stroke-width="2.4"/>
    <line x1="0" y1="-4" x2="0" y2="46" stroke="#F472B6" stroke-width="2.4"/>
    <!-- Division & Multiply symbols on lines -->
    <circle cx="-18" cy="-4" r="9" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4"/>
    <text x="-18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#B45309">÷</text>
    <circle cx="18" cy="-4" r="9" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4"/>
    <text x="18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#B45309">÷</text>
    <circle cx="0" cy="24" r="9" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.4"/>
    <text x="0" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1D4ED8">×</text>
    <!-- Values -->
    <text x="0" y="-20" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="${topText === 'x' ? '#DC2626' : '#9D174D'}">${topText}</text>
    <text x="-30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="${leftText === 'x' ? '#DC2626' : '#1E293B'}">${leftText}</text>
    <text x="30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="${rightText === 'x' ? '#DC2626' : '#1E293B'}">${rightText}</text>
  </g>
`;

// 1. Main Lecture SVG: The Magic Triangle Trick for Finding x (760 x 400)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 400" width="100%" height="auto">
  <defs>
    <linearGradient id="bgX" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="50%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="760" height="400" rx="28" fill="url(#bgX)" stroke="#F472B6" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="95" y="14" width="570" height="40" rx="20" fill="#EC4899"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">THE MAGIC TRIANGLE: COVER x TO SEE THE RULE!</text>

  <!-- Card 1: Unknown Factor -->
  <rect x="22" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="34" y="84" width="202" height="28" rx="12" fill="#FCE7F3"/>
  <text x="135" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">TYPE 1: x × a = BIG</text>
  ${magicTriangle(135, 186, 'BIG', 'x', 'a', 1.0)}
  <rect x="36" y="250" width="198" height="110" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="135" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#9D174D">x is at the BOTTOM!</text>
  <text x="135" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = BIG ÷ a</text>
  <text x="135" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">Ex: x × 4 = 84</text>
  <text x="135" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#BE185D">➔ x = 84 ÷ 4 = 21</text>

  <!-- Card 2: Unknown Dividend -->
  <rect x="267" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="279" y="84" width="202" height="28" rx="12" fill="#DBEAFE"/>
  <text x="380" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">TYPE 2: x ÷ a = b</text>
  ${magicTriangle(380, 186, 'x', 'a', 'b', 1.0)}
  <rect x="281" y="250" width="198" height="110" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="380" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1E40AF">x is on TOP (BIG)!</text>
  <text x="380" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = b × a</text>
  <text x="380" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">Ex: x ÷ 4 = 125</text>
  <text x="380" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1D4ED8">➔ x = 125 × 4 = 500</text>

  <!-- Card 3: Unknown Divisor -->
  <rect x="512" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3"/>
  <rect x="524" y="84" width="202" height="28" rx="12" fill="#F3E8FF"/>
  <text x="625" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8">TYPE 3: BIG ÷ x = b</text>
  ${magicTriangle(625, 186, 'BIG', 'x', 'b', 1.0)}
  <rect x="526" y="250" width="198" height="110" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.8"/>
  <text x="625" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#DC2626">TRAP! x is at BOTTOM!</text>
  <text x="625" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = BIG ÷ b</text>
  <text x="625" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">Ex: 824 ÷ x = 4</text>
  <text x="625" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6B21A8">➔ x = 824 ÷ 4 = 206</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_0512.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Quest #1: Find x (Multiplication)', eq: 'x × 4 = 84', top: '84', left: 'x', right: '4', hint: 'x is at the bottom ➔ Divide!' },
  { id: 'q02', title: 'Quest #2: Find x (Dividend)', eq: 'x ÷ 5 = 18', top: 'x', left: '5', right: '18', hint: 'x is on top (BIG) ➔ Multiply!' },
  { id: 'q03', title: 'Quest #3: Find x (Divisor Trap!)', eq: '96 ÷ x = 3', top: '96', left: 'x', right: '3', hint: 'x is at the bottom ➔ Divide!' },
  { id: 'q04', title: 'Quest #4: Find x (Factor on Right)', eq: '6 × x = 138', top: '138', left: '6', right: 'x', hint: 'x is at the bottom ➔ Divide!' },
  { id: 'q05', title: 'Quest #5: 3-Digit Dividend', eq: 'x ÷ 4 = 125', top: 'x', left: '4', right: '125', hint: 'x is on top ➔ 125 × 4!' },
  { id: 'q06', title: 'Quest #6: 3-Digit Divisor Trap!', eq: '648 ÷ x = 6', top: '648', left: 'x', right: '6', hint: 'x is at the bottom ➔ 648 ÷ 6!' },
  { id: 'q07', title: 'Quest #7: Zero in the Quotient', eq: 'x × 3 = 618', top: '618', left: 'x', right: '3', hint: 'Divide 618 by 3 (watch the 0!)' },
  { id: 'q08', title: 'Quest #8: 3-Digit Dividend', eq: 'x ÷ 7 = 109', top: 'x', left: '7', right: '109', hint: 'x is on top ➔ 109 × 7!' },
  { id: 'q09', title: 'Quest #9: Unknown Divisor', eq: '824 ÷ x = 4', top: '824', left: 'x', right: '4', hint: 'x is at the bottom ➔ 824 ÷ 4!' },
  { id: 'q10', title: 'Quest #10: Unknown Factor', eq: '5 × x = 545', top: '545', left: '5', right: 'x', hint: 'x is at the bottom ➔ 545 ÷ 5!' },
  { id: 'q11', title: 'Quest #11: With Remainder!', eq: 'x ÷ 4 = 115 (R 3)', top: 'x', left: '4', right: '115', hint: 'Multiply (115 × 4), then + 3!' },
  { id: 'q12', title: 'Quest #12: Divisor Challenge', eq: '735 ÷ x = 7', top: '735', left: 'x', right: '7', hint: 'x is at the bottom ➔ 735 ÷ 7!' },
  { id: 'q13', title: 'Quest #13: Factor Challenge', eq: 'x × 8 = 864', top: '864', left: 'x', right: '8', hint: 'x is at the bottom ➔ 864 ÷ 8!' },
  { id: 'q14', title: 'Quest #14: With Remainder!', eq: 'x ÷ 6 = 132 (R 5)', top: 'x', left: '6', right: '132', hint: 'Multiply (132 × 6), then + 5!' },
  { id: 'q15', title: 'Quest #15: Divisor Challenge', eq: '954 ÷ x = 9', top: '954', left: 'x', right: '9', hint: 'x is at the bottom ➔ 954 ÷ 9!' },
  { id: 'q16', title: 'Quest #16: Simplify Right First!', eq: 'x × 5 = 240 + 110', top: '350', left: 'x', right: '5', hint: 'Step 1: 240 + 110 = 350!' },
  { id: 'q17', title: 'Quest #17: Simplify Right First!', eq: 'x ÷ 4 = 200 - 85', top: 'x', left: '4', right: '115', hint: 'Step 1: 200 - 85 = 115!' },
  { id: 'q18', title: 'Quest #18: Simplify + Divisor!', eq: '840 ÷ x = 12 - 4', top: '840', left: 'x', right: '8', hint: 'Step 1: 12 - 4 = 8!' },
  { id: 'q19', title: 'Quest #19: Two-Step Equation', eq: 'x × 6 + 24 = 648', top: '624', left: 'x', right: '6', hint: 'Step 1: 648 - 24 = 624!' },
  { id: 'q20', title: 'Final Quest #20: Max Remainder', eq: 'x ÷ 8 = 112 (Max R)', top: 'x', left: '8', right: '112', hint: 'Max remainder for ÷ 8 is 7!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="xbg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#xbg_${q.id})" stroke="#F472B6" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#EC4899"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  <!-- Magic Triangle on the left -->
  <rect x="24" y="62" width="176" height="156" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  ${magicTriangle(112, 146, q.top, q.left, q.right, 1.05)}

  <!-- Equation Card on the right -->
  <rect x="214" y="62" width="302" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <rect x="234" y="96" width="262" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.4"/>
  <text x="365" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="${q.eq.length > 17 ? 17 : 21}" font-weight="bold" fill="#9D174D">${q.eq}</text>
  <text x="365" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Cover x in the triangle to solve!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 Find-x SVGs in ${OUT_DIR}`);
