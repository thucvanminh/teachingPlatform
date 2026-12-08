#!/usr/bin/env node
/**
 * Generate 21 Super Easy & Visual "Find x" SVGs (100% English, friendly numbers)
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

const candyJar = (x, y, label) => `
  <g transform="translate(${x}, ${y})">
    <rect x="-28" y="-22" width="56" height="58" rx="14" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.6"/>
    <rect x="-22" y="-32" width="44" height="12" rx="5" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
    <circle cx="-10" cy="18" r="7" fill="#FB7185"/>
    <circle cx="8" cy="20" r="7" fill="#38BDF8"/>
    <circle cx="0" cy="6" r="7" fill="#A855F7"/>
    <text x="0" y="-4" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9D174D">${label}</text>
  </g>
`;

// 1. Main Lecture SVG: Super Easy Guide to Finding x (+, -, ×, ÷) (760 x 430)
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

  <rect x="95" y="14" width="570" height="40" rx="20" fill="#EC4899"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">EASY PICTURE GUIDE: HOW TO FIND x (+ , - , × , ÷)</text>

  <!-- Left: Candy Jar (+ and -) -->
  <rect x="22" y="70" width="348" height="336" rx="22" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="40" y="84" width="312" height="32" rx="14" fill="#FCE7F3"/>
  <text x="196" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">PART 1: ADD (+) &amp; SUBTRACT (-)</text>

  <rect x="38" y="128" width="316" height="80" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="196" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9D174D">1) x + 15 = 40  (Total is 40)</text>
  <text x="196" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Take away 15 from 40:</text>
  <text x="196" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 40 - 15 = 25 ✓</text>

  <rect x="38" y="218" width="316" height="80" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>
  <text x="196" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">2) x - 12 = 30  (x is the BIG start!)</text>
  <text x="196" y="266" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Put 12 back together with 30:</text>
  <text x="196" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 30 + 12 = 42 ✓</text>

  <rect x="38" y="308" width="316" height="80" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.8"/>
  <text x="196" y="332" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#6B21A8">3) 50 - x = 18  (50 is the BIG start!)</text>
  <text x="196" y="356" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">BIG minus what is left:</text>
  <text x="196" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 50 - 18 = 32 ✓</text>

  <!-- Right: Equal Bags (× and ÷) -->
  <rect x="390" y="70" width="348" height="336" rx="22" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="408" y="84" width="312" height="32" rx="14" fill="#DBEAFE"/>
  <text x="564" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">PART 2: MULTIPLY (×) &amp; DIVIDE (÷)</text>

  <rect x="406" y="128" width="316" height="80" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="564" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E40AF">4) x × 4 = 36  (Total is 36)</text>
  <text x="564" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Share 36 into 4 equal bags:</text>
  <text x="564" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 36 ÷ 4 = 9 ✓</text>

  <rect x="406" y="218" width="316" height="80" rx="14" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.8"/>
  <text x="564" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#047857">5) x ÷ 5 = 12  (x is the BIG total!)</text>
  <text x="564" y="266" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Put 5 bags of 12 together:</text>
  <text x="564" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 12 × 5 = 60 ✓</text>

  <rect x="406" y="308" width="316" height="80" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="564" y="332" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">6) 48 ÷ x = 6  (48 is the BIG total!)</text>
  <text x="564" y="356" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Divide BIG by 6:</text>
  <text x="564" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">x = 48 ÷ 6 = 8 ✓</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_pro_0812.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Quest #1: Candy Jar Addition', tag: '+', eq: 'x + 15 = 40', hint: 'Opposite of + 15 is - 15 ➔ 40 - 15!' },
  { id: 'q02', title: 'Quest #2: Candy Jar Addition', tag: '+', eq: '24 + x = 60', hint: 'Opposite of + 24 is - 24 ➔ 60 - 24!' },
  { id: 'q03', title: 'Quest #3: Find the Big Start!', tag: '-', eq: 'x - 12 = 30', hint: 'x is the BIG start ➔ Put 12 back: 30 + 12!' },
  { id: 'q04', title: 'Quest #4: How Many Taken Away?', tag: '-', eq: '50 - x = 18', hint: '50 is the BIG start ➔ 50 - 18!' },
  { id: 'q05', title: 'Quest #5: Share Into 4 Bags', tag: '×', eq: 'x × 4 = 36', hint: 'Opposite of × 4 is ÷ 4 ➔ 36 ÷ 4!' },
  { id: 'q06', title: 'Quest #6: Share Into 5 Bags', tag: '×', eq: '5 × x = 45', hint: 'Opposite of × 5 is ÷ 5 ➔ 45 ÷ 5!' },
  { id: 'q07', title: 'Quest #7: Find the Big Total!', tag: '÷', eq: 'x ÷ 3 = 12', hint: 'x is the BIG total ➔ Multiply: 12 × 3!' },
  { id: 'q08', title: 'Quest #8: How Many Equal Bags?', tag: '÷', eq: '48 ÷ x = 6', hint: '48 is the BIG total ➔ Divide: 48 ÷ 6!' },
  { id: 'q09', title: 'Quest #9: Make 100!', tag: '+', eq: 'x + 35 = 100', hint: 'Subtract 35 from 100 ➔ 100 - 35!' },
  { id: 'q10', title: 'Quest #10: Put Candies Back!', tag: '-', eq: 'x - 28 = 52', hint: 'x is the BIG start ➔ Add: 52 + 28!' },
  { id: 'q11', title: 'Quest #11: Find What Was Taken', tag: '-', eq: '90 - x = 35', hint: '90 is the BIG start ➔ Subtract: 90 - 35!' },
  { id: 'q12', title: 'Quest #12: 6 Equal Star Bags', tag: '×', eq: 'x × 6 = 72', hint: 'Share 72 into 6 bags ➔ 72 ÷ 6!' },
  { id: 'q13', title: 'Quest #13: 4 Bags of 25 Stars', tag: '÷', eq: 'x ÷ 4 = 25', hint: 'x is the BIG total ➔ 25 × 4!' },
  { id: 'q14', title: 'Quest #14: Share 84 Candies', tag: '÷', eq: '84 ÷ x = 4', hint: '84 is the BIG total ➔ 84 ÷ 4!' },
  { id: 'q15', title: 'Quest #15: 7 Magic Boxes', tag: '×', eq: '7 × x = 140', hint: 'Share 140 into 7 boxes ➔ 140 ÷ 7!' },
  { id: 'q16', title: 'Quest #16: 5 Bags of 30 Gems', tag: '÷', eq: 'x ÷ 5 = 30', hint: 'x is the BIG total ➔ 30 × 5!' },
  { id: 'q17', title: 'Quest #17: 120 Gems Shared', tag: '÷', eq: '120 ÷ x = 6', hint: '120 is the BIG total ➔ 120 ÷ 6!' },
  { id: 'q18', title: 'Quest #18: Add Right Side First!', tag: '★', eq: 'x + 20 = 35 + 25', hint: 'Step 1: 35 + 25 = 60. Then 60 - 20!' },
  { id: 'q19', title: 'Quest #19: Add Right Side First!', tag: '★', eq: 'x × 3 = 40 + 20', hint: 'Step 1: 40 + 20 = 60. Then 60 ÷ 3!' },
  { id: 'q20', title: 'Final Quest #20: Subtract First!', tag: '👑', eq: 'x ÷ 4 = 50 - 20', hint: 'Step 1: 50 - 20 = 30. Then 30 × 4!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="ebg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#ebg_${q.id})" stroke="#F472B6" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#EC4899"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  <!-- Candy Jar on left -->
  <rect x="24" y="62" width="136" height="156" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  ${candyJar(92, 146, q.tag)}

  <!-- Equation Card on right -->
  <rect x="174" y="62" width="342" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <rect x="194" y="94" width="302" height="74" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.4"/>
  <text x="345" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#9D174D">${q.eq}</text>
  <text x="345" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Plug your x back in to check!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 Easy Find-x SVGs in ${OUT_DIR}`);
