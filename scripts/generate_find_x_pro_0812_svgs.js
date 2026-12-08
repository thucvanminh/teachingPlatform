#!/usr/bin/env node
/**
 * Generate 21 Crystal Tower "Find x — Level Up!" SVGs (100% English, NO remainders)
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

const crystalTower = (x, y, levelText, scale = 1) => `
  <g transform="translate(${x}, ${y}) scale(${scale})">
    <ellipse cx="0" cy="48" rx="44" ry="12" fill="#E9D5FF" opacity="0.65"/>
    <!-- Tower Base -->
    <rect x="-32" y="-4" width="64" height="50" rx="8" fill="#F3E8FF" stroke="#9333EA" stroke-width="2.4"/>
    <!-- Tower Roof -->
    <polygon points="0,-54 -38,-4 38,-4" fill="#EC4899" stroke="#BE185D" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="-58" r="6" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/>
    <!-- Glowing Window -->
    <path d="M-16 42 L-16 14 A16 16 0 0 1 16 14 L16 42 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
    <text x="0" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">${levelText}</text>
  </g>
`;

// 1. Main Lecture SVG: 4 Pro Strategies for Finding x (760 x 420)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="auto">
  <defs>
    <linearGradient id="bgP" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="50%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="760" height="420" rx="28" fill="url(#bgP)" stroke="#A855F7" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="95" y="14" width="570" height="40" rx="20" fill="#7C3AED"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">4 PRO STRATEGIES TO SOLVE HARDER FIND-x EQUATIONS</text>

  <!-- Strategy 1 -->
  <rect x="24" y="70" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="40" y="82" width="314" height="28" rx="12" fill="#DBEAFE"/>
  <text x="197" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">1. SIMPLIFY THE RIGHT SIDE FIRST!</text>
  <text x="197" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E293B">x × 6 = 145 + 215</text>
  <rect x="44" y="146" width="306" height="64" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="197" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1E40AF">Step 1: 145 + 215 = 360 ➔ x × 6 = 360</text>
  <text x="197" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 360 ÷ 6 = 60 ✓</text>

  <!-- Strategy 2 -->
  <rect x="390" y="70" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="406" y="82" width="314" height="28" rx="12" fill="#FCE7F3"/>
  <text x="563" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">2. PEEL THE OUTER LAYER (2-STEP)</text>
  <text x="563" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E293B">800 - x × 5 = 275</text>
  <rect x="410" y="146" width="306" height="64" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="563" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#9D174D">Step 1: x × 5 = 800 - 275 = 525</text>
  <text x="563" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 525 ÷ 5 = 105 ✓</text>

  <!-- Strategy 3 -->
  <rect x="24" y="244" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
  <rect x="40" y="256" width="314" height="28" rx="12" fill="#FEF3C7"/>
  <text x="197" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">3. UNLOCK PARENTHESES ( ) AS A BOX</text>
  <text x="197" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E293B">840 ÷ (x - 14) = 7</text>
  <rect x="44" y="320" width="306" height="64" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>
  <text x="197" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#92400E">Step 1: x - 14 = 840 ÷ 7 = 120</text>
  <text x="197" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 120 + 14 = 134 ✓</text>

  <!-- Strategy 4 -->
  <rect x="390" y="244" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3"/>
  <rect x="406" y="256" width="314" height="28" rx="12" fill="#F3E8FF"/>
  <text x="563" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8">4. GROUP MATCHING x BOXES!</text>
  <text x="563" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E293B">x × 3 + x × 2 = 625</text>
  <rect x="410" y="320" width="306" height="64" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.8"/>
  <text x="563" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#5B21B6">Step 1: x × (3 + 2) = x × 5 = 625</text>
  <text x="563" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 625 ÷ 5 = 125 ✓</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_pro_0812.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Floor 1: Simplify Right Side', lv: 'LV 1', eq: 'x × 6 = 145 + 215', hint: 'Step 1: Add 145 + 215 first!' },
  { id: 'q02', title: 'Floor 2: Simplify Right Division', lv: 'LV 1', eq: 'x ÷ 5 = 420 ÷ 3', hint: 'Step 1: Divide 420 ÷ 3 first!' },
  { id: 'q03', title: 'Floor 3: Simplify + Divisor Trap', lv: 'LV 1', eq: '960 ÷ x = 32 - 24', hint: 'Step 1: Subtract 32 - 24 first!' },
  { id: 'q04', title: 'Floor 4: Simplify Right Product', lv: 'LV 1', eq: '4 × x = 156 × 2', hint: 'Step 1: Multiply 156 × 2 first!' },
  { id: 'q05', title: 'Floor 5: Peel the + 135 Layer', lv: 'LV 2', eq: 'x × 4 + 135 = 555', hint: 'Step 1: Find (x × 4) = 555 - 135!' },
  { id: 'q06', title: 'Floor 6: Peel the - 45 Layer', lv: 'LV 2', eq: 'x ÷ 3 - 45 = 115', hint: 'Step 1: Find (x ÷ 3) = 115 + 45!' },
  { id: 'q07', title: 'Floor 7: Subtraction Trap!', lv: 'LV 2', eq: '800 - x × 5 = 275', hint: 'Step 1: Find (x × 5) = 800 - 275!' },
  { id: 'q08', title: 'Floor 8: Subtraction + Division', lv: 'LV 2', eq: '640 - x ÷ 4 = 515', hint: 'Step 1: Find (x ÷ 4) = 640 - 515!' },
  { id: 'q09', title: 'Floor 9: Hidden Divisor Box', lv: 'LV 2', eq: '325 + 630 ÷ x = 430', hint: 'Step 1: Find (630 ÷ x) = 430 - 325!' },
  { id: 'q10', title: 'Floor 10: Hidden Divisor Trap', lv: 'LV 2', eq: '900 - 720 ÷ x = 810', hint: 'Step 1: Find (720 ÷ x) = 900 - 810!' },
  { id: 'q11', title: 'Floor 11: Parentheses × 3', lv: 'LV 3', eq: '(x + 145) × 3 = 975', hint: 'Step 1: Find (x + 145) = 975 ÷ 3!' },
  { id: 'q12', title: 'Floor 12: Parentheses ÷ 4', lv: 'LV 3', eq: '(x - 86) ÷ 4 = 125', hint: 'Step 1: Find (x - 86) = 125 × 4!' },
  { id: 'q13', title: 'Floor 13: Reverse Inside ( )', lv: 'LV 3', eq: '(750 - x) × 2 = 640', hint: 'Step 1: Find (750 - x) = 640 ÷ 2!' },
  { id: 'q14', title: 'Floor 14: Brackets as Divisor!', lv: 'LV 3', eq: '840 ÷ (x - 14) = 7', hint: 'Step 1: Find (x - 14) = 840 ÷ 7!' },
  { id: 'q15', title: 'Floor 15: Brackets as Divisor!', lv: 'LV 3', eq: '960 ÷ (x + 28) = 8', hint: 'Step 1: Find (x + 28) = 960 ÷ 8!' },
  { id: 'q16', title: 'Floor 16: Group Matching x!', lv: 'PRO', eq: 'x × 3 + x × 2 = 625', hint: '3 boxes + 2 boxes = 5 boxes of x!' },
  { id: 'q17', title: 'Floor 17: Subtract Matching x!', lv: 'PRO', eq: 'x × 7 - x × 3 = 432', hint: '7 boxes - 3 boxes = 4 boxes of x!' },
  { id: 'q18', title: 'Floor 18: 3-Step Crystal Lock', lv: 'BOSS', eq: '5 × (x + 35) - 120 = 630', hint: 'Peel - 120 ➔ ÷ 5 ➔ - 35!' },
  { id: 'q19', title: 'Floor 19: Secret Number Riddle', lv: 'BOSS', eq: '(x - 45) × 6 = 750', hint: 'Step 1: 750 ÷ 6, then + 45!' },
  { id: 'q20', title: 'Grand Crown Floor #20!', lv: 'KING', eq: '(x × 4 + 80) ÷ 5 = 120', hint: 'Peel ÷ 5 ➔ - 80 ➔ ÷ 4!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="pbg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#pbg_${q.id})" stroke="#A855F7" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#7C3AED"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  <!-- Crystal Tower on left -->
  <rect x="24" y="62" width="142" height="156" rx="18" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2.5"/>
  ${crystalTower(95, 148, q.lv, 1.0)}

  <!-- Equation Card on right -->
  <rect x="180" y="62" width="336" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <rect x="198" y="96" width="300" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.4"/>
  <text x="348" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="${q.eq.length > 21 ? 16 : 19}" font-weight="bold" fill="#9D174D">${q.eq}</text>
  <text x="348" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Exact division only — no remainders!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 Find-x Pro SVGs in ${OUT_DIR}`);
