#!/usr/bin/env node
/**
 * Generate 21 LV2 "Peel Outer Layer & Traps" Find-x SVGs (100% English, strict XML escaped)
 * for An Lake's 12/12/2026 lesson.
 * Output: frontend/public/images/lop1/find_x_lv2_1212/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'find_x_lv2_1212');
fs.mkdirSync(OUT_DIR, { recursive: true });

const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmtX = (str) =>
  esc(str).replace(
    /\bx\b/g,
    `<tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="bold" fill="#DC2626" font-size="1.1em">x</tspan>`
  );

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const magicBoxBadge = (x, y, label, accent = '#EC4899') => `
  <g transform="translate(${x}, ${y})">
    <rect x="-48" y="-36" width="96" height="72" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6,4"/>
    <text x="0" y="-12" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#B45309">MAGIC BOX</text>
    <text x="0" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="${accent}">${fmtX(label)}</text>
  </g>
`;

// 1. Main Lecture SVG: The 3-Step Magic Box Method (760 x 360)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" width="100%" height="auto">
  <defs>
    <linearGradient id="bg12" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="50%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FEFCE8"/>
    </linearGradient>
  </defs>
  <rect width="760" height="360" rx="28" fill="url(#bg12)" stroke="#EC4899" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="85" y="14" width="590" height="40" rx="20" fill="#DB2777"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">LV 2 SECRET: DRAW A MAGIC BOX AROUND [× / ÷] FIRST!</text>

  <!-- Step 1 -->
  <rect x="24" y="72" width="226" height="264" rx="20" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
  <rect x="38" y="86" width="198" height="30" rx="14" fill="#FEF3C7"/>
  <text x="137" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">STEP 1: DRAW THE BOX</text>
  <text x="137" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">× and ÷ stick like glue!</text>
  <rect x="38" y="156" width="198" height="66" rx="14" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="137" y="195" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#9D174D">${fmtX('800 - [ x × 5 ] = 275')}</text>
  <text x="137" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">${fmtX('Treat [x × 5] as ONE')}</text>
  <text x="137" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">mystery box first!</text>

  <!-- Step 2 -->
  <rect x="267" y="72" width="226" height="264" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="281" y="86" width="198" height="30" rx="14" fill="#FCE7F3"/>
  <text x="380" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">STEP 2: FIND THE BOX</text>
  <text x="380" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Peel the outer + or -!</text>
  <rect x="281" y="156" width="198" height="66" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
  <text x="380" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9D174D">${fmtX('[x × 5] = 800 - 275')}</text>
  <text x="380" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">${fmtX('[x × 5] = 525')}</text>
  <text x="380" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#DC2626">Watch the trap:</text>
  <text x="380" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">800 is BIG ➔ Subtract!</text>

  <!-- Step 3 -->
  <rect x="510" y="72" width="226" height="264" rx="20" fill="#FFFFFF" stroke="#10B981" stroke-width="3"/>
  <rect x="524" y="86" width="198" height="30" rx="14" fill="#D1FAE5"/>
  <text x="623" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857">STEP 3: OPEN &amp; CHECK</text>
  <text x="623" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">${fmtX('Unlock x inside the box!')}</text>
  <rect x="524" y="156" width="198" height="66" rx="14" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="2"/>
  <text x="623" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#065F46">${fmtX('x = 525 ÷ 5')}</text>
  <text x="623" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#059669">${fmtX('x = 105 ✓')}</text>
  <text x="623" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#047857">Check: 800 - 105 × 5</text>
  <text x="623" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#059669">= 800 - 525 = 275 ✓</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_lv2_1212.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Quest #1: Peel + 135 Layer', box: 'x × 4', eq: 'x × 4 + 135 = 555', hint: 'Step 1: [x × 4] = 555 - 135!' },
  { id: 'q02', title: 'Quest #2: Peel - 120 Layer', box: 'x × 5', eq: 'x × 5 - 120 = 405', hint: 'Step 1: [x × 5] = 405 + 120!' },
  { id: 'q03', title: 'Quest #3: Peel + 215 Layer', box: 'x × 6', eq: '215 + x × 6 = 815', hint: 'Step 1: [x × 6] = 815 - 215!' },
  { id: 'q04', title: 'Quest #4: Peel + 85 Layer', box: 'x ÷ 4', eq: 'x ÷ 4 + 85 = 210', hint: 'Step 1: [x ÷ 4] = 210 - 85!' },
  { id: 'q05', title: 'Quest #5: Peel - 45 Layer', box: 'x ÷ 3', eq: 'x ÷ 3 - 45 = 115', hint: 'Step 1: [x ÷ 3] = 115 + 45!' },
  { id: 'q06', title: 'Quest #6: Subtraction Trap!', box: 'x × 5', eq: '800 - x × 5 = 275', hint: 'Trap! [x × 5] = 800 - 275!' },
  { id: 'q07', title: 'Quest #7: Subtraction Trap!', box: 'x × 3', eq: '750 - x × 3 = 426', hint: 'Trap! [x × 3] = 750 - 426!' },
  { id: 'q08', title: 'Quest #8: Subtraction & Divide', box: 'x ÷ 4', eq: '640 - x ÷ 4 = 515', hint: 'Trap! [x ÷ 4] = 640 - 515!' },
  { id: 'q09', title: 'Quest #9: Subtraction & Divide', box: 'x ÷ 6', eq: '500 - x ÷ 6 = 415', hint: 'Trap! [x ÷ 6] = 500 - 415!' },
  { id: 'q10', title: 'Quest #10: Hidden Divisor Box', box: '630 ÷ x', eq: '325 + 630 ÷ x = 430', hint: 'Step 1: [630 ÷ x] = 430 - 325!' },
  { id: 'q11', title: 'Quest #11: Hidden Divisor Box', box: '840 ÷ x', eq: '840 ÷ x - 50 = 70', hint: 'Step 1: [840 ÷ x] = 70 + 50!' },
  { id: 'q12', title: 'Quest #12: Double Trap!', box: '720 ÷ x', eq: '900 - 720 ÷ x = 810', hint: 'Double Trap! [720 ÷ x] = 900 - 810!' },
  { id: 'q13', title: 'Quest #13: Peel + 140 Layer', box: 'x × 7', eq: 'x × 7 + 140 = 868', hint: 'Step 1: [x × 7] = 868 - 140!' },
  { id: 'q14', title: 'Quest #14: Peel - 75 Layer', box: 'x ÷ 5', eq: 'x ÷ 5 - 75 = 65', hint: 'Step 1: [x ÷ 5] = 65 + 75!' },
  { id: 'q15', title: 'Quest #15: Subtraction Trap!', box: 'x × 6', eq: '950 - x × 6 = 302', hint: 'Trap! [x × 6] = 950 - 302!' },
  { id: 'q16', title: 'Quest #16: Subtraction & Divide', box: 'x ÷ 5', eq: '720 - x ÷ 5 = 605', hint: 'Trap! [x ÷ 5] = 720 - 605!' },
  { id: 'q17', title: 'Quest #17: Hidden Divisor Box', box: '960 ÷ x', eq: '180 + 960 ÷ x = 300', hint: 'Step 1: [960 ÷ x] = 300 - 180!' },
  { id: 'q18', title: 'Quest #18: Double Trap!', box: '735 ÷ x', eq: '850 - 735 ÷ x = 745', hint: 'Double Trap! [735 ÷ x] = 850 - 745!' },
  { id: 'q19', title: 'Quest #19: Subtraction Trap!', box: 'x × 8', eq: '990 - x × 8 = 150', hint: 'Trap! [x × 8] = 990 - 150!' },
  { id: 'q20', title: 'Final Quest #20: Grand Boss!', box: '864 ÷ x', eq: '980 - 864 ÷ x = 872', hint: 'Double Trap! [864 ÷ x] = 980 - 872!' },
];

for (const q of questions) {
  const accent = q.title.includes('Trap') || q.title.includes('Boss') ? '#9333EA' : '#EC4899';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="lv2d_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FFFBEB"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#lv2d_${q.id})" stroke="${accent}" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="${accent}"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${esc(q.title)}</text>

  <rect x="24" y="62" width="142" height="156" rx="18" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2.5"/>
  ${magicBoxBadge(95, 140, q.box, accent)}

  <rect x="180" y="62" width="336" height="156" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  <rect x="198" y="96" width="300" height="72" rx="14" fill="#FDF2F8" stroke="${accent}" stroke-width="2.4"/>
  <text x="348" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#9D174D">${fmtX(q.eq)}</text>
  <text x="348" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">${fmtX('Find the Magic Box first, then unlock x!')}</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${fmtX(q.hint)}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 LV2 SVGs in ${OUT_DIR}`);
