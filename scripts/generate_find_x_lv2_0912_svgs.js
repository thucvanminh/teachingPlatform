#!/usr/bin/env node
/**
 * Generate 21 Crystal Tower LV1 & LV2 "Find x" SVGs (100% English, strict XML escaped)
 * for An Lake's 09/12/2026 lesson.
 * Output: frontend/public/images/lop1/find_x_lv2_0912/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'find_x_lv2_0912');
fs.mkdirSync(OUT_DIR, { recursive: true });

const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const crystalTower = (x, y, levelText, accent = '#EC4899') => `
  <g transform="translate(${x}, ${y})">
    <ellipse cx="0" cy="48" rx="44" ry="12" fill="#E9D5FF" opacity="0.65"/>
    <rect x="-32" y="-4" width="64" height="50" rx="8" fill="#F3E8FF" stroke="#9333EA" stroke-width="2.4"/>
    <polygon points="0,-54 -38,-4 38,-4" fill="${accent}" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="0" cy="-58" r="6" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/>
    <path d="M-18 42 L-18 14 A18 18 0 0 1 18 14 L18 42 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
    <text x="0" y="30" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">${esc(levelText)}</text>
  </g>
`;

// 1. Main Lecture SVG: LV 1 & LV 2 Master Guide (760 x 400)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 400" width="100%" height="auto">
  <defs>
    <linearGradient id="bg09" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="50%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FFF1F2"/>
    </linearGradient>
  </defs>
  <rect width="760" height="400" rx="28" fill="url(#bg09)" stroke="#A855F7" stroke-width="4"/>
  ${sparkle(42, 38, 10, '#FACC15')}
  ${sparkle(718, 38, 10, '#FACC15')}

  <rect x="85" y="14" width="590" height="40" rx="20" fill="#7C3AED"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">CRYSTAL TOWER GUIDE: LEVEL 1 &amp; LEVEL 2 FIND-x</text>

  <!-- Left Card: Level 1 -->
  <rect x="24" y="72" width="346" height="304" rx="22" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="42" y="86" width="310" height="32" rx="14" fill="#DBEAFE"/>
  <text x="197" y="107" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1D4ED8">LEVEL 1: SIMPLIFY RIGHT SIDE FIRST!</text>

  <rect x="42" y="132" width="310" height="106" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="197" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#1E40AF">x × 6 = 145 + 215</text>
  <text x="197" y="184" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Compute 145 + 215 = 360</text>
  <text x="197" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">➔ x × 6 = 360</text>
  <text x="197" y="229" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 360 ÷ 6 = 60 ✓</text>

  <rect x="42" y="252" width="310" height="106" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.8"/>
  <text x="197" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">960 ÷ x = 32 - 24</text>
  <text x="197" y="304" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Compute 32 - 24 = 8</text>
  <text x="197" y="328" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#7C3AED">➔ 960 ÷ x = 8</text>
  <text x="197" y="349" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 960 ÷ 8 = 120 ✓</text>

  <!-- Right Card: Level 2 -->
  <rect x="390" y="72" width="346" height="304" rx="22" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="408" y="86" width="310" height="32" rx="14" fill="#FCE7F3"/>
  <text x="563" y="107" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">LEVEL 2: PEEL OUTER LAYER &amp; TRAPS!</text>

  <rect x="408" y="132" width="310" height="106" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="563" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#9D174D">800 - [ x × 5 ] = 275</text>
  <text x="563" y="184" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Box [x × 5] = 800 - 275</text>
  <text x="563" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">➔ x × 5 = 525</text>
  <text x="563" y="229" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 525 ÷ 5 = 105 ✓</text>

  <rect x="408" y="252" width="310" height="106" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>
  <text x="563" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309">900 - [ 720 ÷ x ] = 810</text>
  <text x="563" y="304" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Box [720 ÷ x] = 900 - 810</text>
  <text x="563" y="328" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#D97706">➔ 720 ÷ x = 90</text>
  <text x="563" y="349" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">Step 2: x = 720 ÷ 90 = 8 ✓</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_find_x_lv2_0912.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Floor 1: Simplify Right Side', lv: 'LV 1', accent: '#3B82F6', eq: 'x × 6 = 145 + 215', hint: 'Step 1: Add 145 + 215 first!' },
  { id: 'q02', title: 'Floor 2: Simplify Right Division', lv: 'LV 1', accent: '#3B82F6', eq: 'x ÷ 5 = 420 ÷ 3', hint: 'Step 1: Divide 420 ÷ 3 first!' },
  { id: 'q03', title: 'Floor 3: Simplify + Divisor Trap', lv: 'LV 1', accent: '#3B82F6', eq: '960 ÷ x = 32 - 24', hint: 'Step 1: Subtract 32 - 24 first!' },
  { id: 'q04', title: 'Floor 4: Simplify Right Product', lv: 'LV 1', accent: '#3B82F6', eq: '4 × x = 156 × 2', hint: 'Step 1: Multiply 156 × 2 first!' },
  { id: 'q05', title: 'Floor 5: Simplify Right Minus', lv: 'LV 1', accent: '#3B82F6', eq: 'x × 5 = 650 - 125', hint: 'Step 1: Subtract 650 - 125 first!' },
  { id: 'q06', title: 'Floor 6: Simplify + Big Total', lv: 'LV 1', accent: '#3B82F6', eq: 'x ÷ 4 = 85 + 40', hint: 'Step 1: Add 85 + 40, then × 4!' },
  { id: 'q07', title: 'Floor 7: Simplify + Divisor', lv: 'LV 1', accent: '#3B82F6', eq: '720 ÷ x = 18 ÷ 3', hint: 'Step 1: Divide 18 ÷ 3 first!' },
  { id: 'q08', title: 'Floor 8: Simplify + Zero Check', lv: 'LV 1', accent: '#3B82F6', eq: '3 × x = 124 + 194', hint: 'Step 1: Add 124 + 194, then ÷ 3!' },
  { id: 'q09', title: 'Floor 9: Peel the + 135 Layer', lv: 'LV 2', accent: '#EC4899', eq: 'x × 4 + 135 = 555', hint: 'Step 1: [x × 4] = 555 - 135!' },
  { id: 'q10', title: 'Floor 10: Peel the - 45 Layer', lv: 'LV 2', accent: '#EC4899', eq: 'x ÷ 3 - 45 = 115', hint: 'Step 1: [x ÷ 3] = 115 + 45!' },
  { id: 'q11', title: 'Floor 11: Subtraction Trap!', lv: 'LV 2', accent: '#EC4899', eq: '800 - x × 5 = 275', hint: 'Step 1: [x × 5] = 800 - 275!' },
  { id: 'q12', title: 'Floor 12: Subtraction & Divide', lv: 'LV 2', accent: '#EC4899', eq: '640 - x ÷ 4 = 515', hint: 'Step 1: [x ÷ 4] = 640 - 515!' },
  { id: 'q13', title: 'Floor 13: Hidden Divisor Box', lv: 'LV 2', accent: '#EC4899', eq: '325 + 630 ÷ x = 430', hint: 'Step 1: [630 ÷ x] = 430 - 325!' },
  { id: 'q14', title: 'Floor 14: Hidden Divisor Trap!', lv: 'LV 2', accent: '#EC4899', eq: '900 - 720 ÷ x = 810', hint: 'Step 1: [720 ÷ x] = 900 - 810!' },
  { id: 'q15', title: 'Floor 15: Peel the - 120 Layer', lv: 'LV 2', accent: '#EC4899', eq: 'x × 6 - 120 = 540', hint: 'Step 1: [x × 6] = 540 + 120!' },
  { id: 'q16', title: 'Floor 16: Peel the + 240 Layer', lv: 'LV 2', accent: '#EC4899', eq: '240 + x ÷ 5 = 360', hint: 'Step 1: [x ÷ 5] = 360 - 240!' },
  { id: 'q17', title: 'Floor 17: Subtraction Trap!', lv: 'LV 2', accent: '#EC4899', eq: '750 - x × 3 = 426', hint: 'Step 1: [x × 3] = 750 - 426!' },
  { id: 'q18', title: 'Floor 18: Subtraction & Divide', lv: 'LV 2', accent: '#EC4899', eq: '500 - x ÷ 6 = 415', hint: 'Step 1: [x ÷ 6] = 500 - 415!' },
  { id: 'q19', title: 'Floor 19: Hidden Divisor Box', lv: 'LV 2', accent: '#EC4899', eq: '180 + 840 ÷ x = 300', hint: 'Step 1: [840 ÷ x] = 300 - 180!' },
  { id: 'q20', title: 'Final Floor #20: Grand Lock!', lv: 'BOSS', accent: '#9333EA', eq: '950 - 936 ÷ x = 638', hint: 'Step 1: [936 ÷ x] = 950 - 638!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="lv2_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#lv2_${q.id})" stroke="${q.accent}" stroke-width="3.5"/>
  ${sparkle(36, 36, 9, '#FACC15')}
  ${sparkle(504, 40, 9, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="${q.accent}"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${esc(q.title)}</text>

  <rect x="24" y="62" width="142" height="156" rx="18" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2.5"/>
  ${crystalTower(95, 148, q.lv, q.accent)}

  <rect x="180" y="62" width="336" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <rect x="198" y="96" width="300" height="72" rx="14" fill="#FDF2F8" stroke="${q.accent}" stroke-width="2.4"/>
  <text x="348" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#9D174D">${esc(q.eq)}</text>
  <text x="348" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748B">Exact division only — check your answer!</text>

  <rect x="24" y="228" width="492" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="270" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${esc(q.hint)}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 LV1-LV2 SVGs in ${OUT_DIR}`);
