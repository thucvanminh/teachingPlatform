#!/usr/bin/env node
/**
 * Generate 21 LV1 "Simplify Right Side First!" Find-x SVGs (100% English, strict XML escaped)
 * for An Lake's 10/12/2026 lesson.
 * Output: frontend/public/images/lop1/find_x_lv1_1012/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'find_x_lv1_1012');
fs.mkdirSync(OUT_DIR, { recursive: true });

const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const magicTriangle = (cx, cy, topText, leftText, rightText, scale = 1) => `
  <g transform="translate(${cx}, ${cy}) scale(${scale})">
    <polygon points="0,-54 -64,46 64,46" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-32" y1="-4" x2="32" y2="-4" stroke="#60A5FA" stroke-width="2.4"/>
    <line x1="0" y1="-4" x2="0" y2="46" stroke="#60A5FA" stroke-width="2.4"/>
    <circle cx="-18" cy="-4" r="9" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4"/>
    <text x="-18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#B45309">÷</text>
    <circle cx="18" cy="-4" r="9" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4"/>
    <text x="18" y="0" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#B45309">÷</text>
    <circle cx="0" cy="24" r="9" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.4"/>
    <text x="0" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1D4ED8">×</text>
    <text x="0" y="-20" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="${topText === 'x' ? '#DC2626' : '#1E40AF'}">${esc(topText)}</text>
    <text x="-30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="${leftText === 'x' ? '#DC2626' : '#1E293B'}">${esc(leftText)}</text>
    <text x="30" y="32" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="${rightText === 'x' ? '#DC2626' : '#1E293B'}">${esc(rightText)}</text>
  </g>
`;

// 1. Main Lecture SVG: Simplify the Right Side First! (760 x 400)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 400" width="100%" height="auto">
  <defs>
    <linearGradient id="bg10" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="50%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FFF1F2"/>
    </linearGradient>
  </defs>
  <rect width="760" height="400" rx="28" fill="url(#bg10)" stroke="#3B82F6" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="85" y="14" width="590" height="40" rx="20" fill="#2563EB"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">LV 1 MASTER RULE: SIMPLIFY THE RIGHT SIDE FIRST!</text>

  <!-- Step 1 Card -->
  <rect x="24" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="38" y="86" width="198" height="30" rx="14" fill="#DBEAFE"/>
  <text x="137" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">STEP 1: RIGHT SIDE</text>
  <text x="137" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Do NOT touch x yet!</text>
  <rect x="38" y="158" width="198" height="82" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="137" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#1E40AF">x × 4 = 128 + 152</text>
  <text x="137" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">128 + 152 = 280</text>
  <rect x="38" y="258" width="198" height="98" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="137" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">Rewrite cleanly:</text>
  <text x="137" y="318" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#BE185D">x × 4 = 280</text>

  <!-- Step 2 Card -->
  <rect x="267" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="281" y="86" width="198" height="30" rx="14" fill="#FCE7F3"/>
  <text x="380" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">STEP 2: TRIANGLE</text>
  ${magicTriangle(380, 196, '280', 'x', '4', 1.05)}
  <rect x="281" y="264" width="198" height="92" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="380" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#9D174D">Cover x at bottom:</text>
  <text x="380" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#059669">x = 280 ÷ 4 = 70</text>

  <!-- Step 3 Card -->
  <rect x="510" y="72" width="226" height="304" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
  <rect x="524" y="86" width="198" height="30" rx="14" fill="#D1FAE5"/>
  <text x="623" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857">STEP 3: CHECK!</text>
  <rect x="524" y="136" width="198" height="106" rx="14" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.8"/>
  <text x="623" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46">Left: 70 × 4 = 280</text>
  <text x="623" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46">Right: 128 + 152 = 280</text>
  <text x="623" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">280 = 280 ✓ MATCH!</text>
  <rect x="524" y="264" width="198" height="92" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>
  <text x="623" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">100% Exact Division!</text>
  <text x="623" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#92400E">No remainders today!</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_lv1_1012.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Quest #1: Add Right Side First', eq: 'x × 4 = 128 + 152', top: '?', left: 'x', right: '4', hint: 'Step 1: Add 128 + 152, then ÷ 4!' },
  { id: 'q02', title: 'Quest #2: Add Right Side First', eq: 'x ÷ 3 = 64 + 56', top: 'x', left: '3', right: '?', hint: 'Step 1: Add 64 + 56, then × 3!' },
  { id: 'q03', title: 'Quest #3: Subtract + Divisor Trap', eq: '840 ÷ x = 25 - 18', top: '840', left: 'x', right: '?', hint: 'Step 1: Subtract 25 - 18, then 840 ÷ ?' },
  { id: 'q04', title: 'Quest #4: Multiply Right Side First', eq: '5 × x = 135 × 2', top: '?', left: '5', right: 'x', hint: 'Step 1: Multiply 135 × 2, then ÷ 5!' },
  { id: 'q05', title: 'Quest #5: Subtract Right Side First', eq: 'x × 6 = 500 - 140', top: '?', left: 'x', right: '6', hint: 'Step 1: Subtract 500 - 140, then ÷ 6!' },
  { id: 'q06', title: 'Quest #6: Divide Right Side First', eq: 'x ÷ 4 = 360 ÷ 3', top: 'x', left: '4', right: '?', hint: 'Step 1: Divide 360 ÷ 3, then × 4!' },
  { id: 'q07', title: 'Quest #7: Divide + Divisor Trap', eq: '630 ÷ x = 27 ÷ 3', top: '630', left: 'x', right: '?', hint: 'Step 1: Divide 27 ÷ 3, then 630 ÷ ?' },
  { id: 'q08', title: 'Quest #8: Add + Zero in Quotient', eq: '3 × x = 185 + 142', top: '?', left: '3', right: 'x', hint: 'Step 1: Add 185 + 142, then ÷ 3!' },
  { id: 'q09', title: 'Quest #9: Subtract + Zero in Quotient', eq: 'x × 7 = 850 - 122', top: '?', left: 'x', right: '7', hint: 'Step 1: Subtract 850 - 122, then ÷ 7!' },
  { id: 'q10', title: 'Quest #10: Subtract + Big Total', eq: 'x ÷ 6 = 210 - 95', top: 'x', left: '6', right: '?', hint: 'Step 1: Subtract 210 - 95, then × 6!' },
  { id: 'q11', title: 'Quest #11: Subtract + Divisor Trap', eq: '920 ÷ x = 40 - 32', top: '920', left: 'x', right: '?', hint: 'Step 1: Subtract 40 - 32, then 920 ÷ ?' },
  { id: 'q12', title: 'Quest #12: Multiply Right Side First', eq: '4 × x = 208 × 2', top: '?', left: '4', right: 'x', hint: 'Step 1: Multiply 208 × 2, then ÷ 4!' },
  { id: 'q13', title: 'Quest #13: Add Right Side First', eq: 'x × 5 = 265 + 270', top: '?', left: 'x', right: '5', hint: 'Step 1: Add 265 + 270, then ÷ 5!' },
  { id: 'q14', title: 'Quest #14: Divide Right Side First', eq: 'x ÷ 5 = 540 ÷ 4', top: 'x', left: '5', right: '?', hint: 'Step 1: Divide 540 ÷ 4, then × 5!' },
  { id: 'q15', title: 'Quest #15: Divide + Divisor Trap', eq: '756 ÷ x = 42 ÷ 6', top: '756', left: 'x', right: '?', hint: 'Step 1: Divide 42 ÷ 6, then 756 ÷ ?' },
  { id: 'q16', title: 'Quest #16: Subtract Right Side First', eq: '8 × x = 950 - 110', top: '?', left: '8', right: 'x', hint: 'Step 1: Subtract 950 - 110, then ÷ 8!' },
  { id: 'q17', title: 'Quest #17: Add + Big Total', eq: 'x ÷ 7 = 48 + 64', top: 'x', left: '7', right: '?', hint: 'Step 1: Add 48 + 64, then × 7!' },
  { id: 'q18', title: 'Quest #18: Subtract + Divisor Trap', eq: '648 ÷ x = 15 - 9', top: '648', left: 'x', right: '?', hint: 'Step 1: Subtract 15 - 9, then 648 ÷ ?' },
  { id: 'q19', title: 'Quest #19: Multiply Right Side First', eq: 'x × 9 = 315 × 3', top: '?', left: 'x', right: '9', hint: 'Step 1: Multiply 315 × 3, then ÷ 9!' },
  { id: 'q20', title: 'Final Quest #20: Grand Master!', eq: '960 ÷ x = 48 ÷ 6', top: '960', left: 'x', right: '?', hint: 'Step 1: Divide 48 ÷ 6, then 960 ÷ ?' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="lv1_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#FFF1F2"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#lv1_${q.id})" stroke="#3B82F6" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#2563EB"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${esc(q.title)}</text>

  <rect x="24" y="62" width="176" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  ${magicTriangle(112, 146, q.top, q.left, q.right, 1.05)}

  <rect x="214" y="62" width="302" height="156" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  <rect x="234" y="96" width="262" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.4"/>
  <text x="365" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#9D174D">${esc(q.eq)}</text>
  <text x="365" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Simplify the right side to find ? first!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${esc(q.hint)}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 LV1 SVGs in ${OUT_DIR}`);
