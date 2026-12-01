#!/usr/bin/env node
/**
 * Generate 13 cute Princess & Winter Festival SVG illustrations
 * for An Lake's 01/12/2026 lesson: Word Problems with Remainder.
 * Output: frontend/public/images/lop1/princess_carriage_0112/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'princess_carriage_0112');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.9"/>`;
};

const snowflake = (x, y, r = 10, color = '#BAE6FD') => `
  <g transform="translate(${x},${y})" stroke="${color}" stroke-width="2" stroke-linecap="round">
    <line x1="0" y1="${-r}" x2="0" y2="${r}"/>
    <line x1="${-r * 0.86}" y1="${-r * 0.5}" x2="${r * 0.86}" y2="${r * 0.5}"/>
    <line x1="${-r * 0.86}" y1="${r * 0.5}" x2="${r * 0.86}" y2="${-r * 0.5}"/>
    <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
  </g>
`;

const princessChar = (tx, ty, scale = 1) => `
  <g transform="translate(${tx}, ${ty}) scale(${scale})">
    <circle cx="0" cy="4" r="56" fill="#FDF2F8" opacity="0.92" />
    <path d="M-22 22 Q-34 55 -38 68 Q0 78 38 68 Q34 55 22 22 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2.2"/>
    <path d="M-12 24 Q-16 56 -18 69 M0 24 L0 72 M12 24 Q16 56 18 69" stroke="#FBCFE8" stroke-width="1.8" fill="none" opacity="0.85"/>
    <circle cx="-18" cy="14" r="8" fill="#F9A8D4" stroke="#BE185D" stroke-width="2"/>
    <circle cx="18" cy="14" r="8" fill="#F9A8D4" stroke="#BE185D" stroke-width="2"/>
    <path d="M-14 10 L14 10 L11 25 L-11 25 Z" fill="#EC4899" stroke="#BE185D" stroke-width="2"/>
    <circle cx="0" cy="17" r="3.5" fill="#FDE047" stroke="#B45309" stroke-width="1"/>
    <path d="M-18 18 Q-30 28 -34 17" stroke="#FDE2C8" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M18 18 Q28 26 37 12" stroke="#FDE2C8" stroke-width="6" stroke-linecap="round" fill="none"/>
    <line x1="37" y1="12" x2="49" y2="-12" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
    <polygon points="49,-24 52,-15 61,-15 54,-10 57,-1 49,-6 41,-1 44,-10 37,-15 46,-15" fill="#FACC15" stroke="#D97706" stroke-width="1.5"/>
    <ellipse cx="0" cy="-12" rx="25" ry="25" fill="#5C3328"/>
    <circle cx="-22" cy="-2" r="11" fill="#5C3328"/>
    <circle cx="22" cy="-2" r="11" fill="#5C3328"/>
    <circle cx="0" cy="-9" r="19" fill="#FDE2C8" stroke="#E5B89B" stroke-width="1.5"/>
    <path d="M-19 -13 C-19 -28 19 -28 19 -13 C13 -16 5 -18 0 -22 C-5 -18 -13 -16 -19 -13 Z" fill="#5C3328"/>
    <circle cx="-7" cy="-9" r="2.7" fill="#1E293B"/>
    <circle cx="7" cy="-9" r="2.7" fill="#1E293B"/>
    <circle cx="-6" cy="-10" r="1" fill="#FFFFFF"/>
    <circle cx="8" cy="-10" r="1" fill="#FFFFFF"/>
    <ellipse cx="-11.5" cy="-4.5" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.75"/>
    <ellipse cx="11.5" cy="-4.5" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.75"/>
    <path d="M-4 -3.5 Q0 1.5 4 -3.5" stroke="#BE185D" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M-13 -26 L-10 -39 L-3 -31 L0 -43 L3 -31 L10 -39 L13 -26 Z" fill="#FACC15" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="0" cy="-34" r="2.6" fill="#EC4899"/>
  </g>
`;

const carriageMini = (x, y, scale = 1, fill = '#F472B6', label = '') => `
  <g transform="translate(${x}, ${y}) scale(${scale})">
    <path d="M-28 6 C-28 -16 -12 -24 0 -24 C12 -24 28 -16 28 6 L24 14 L-24 14 Z" fill="${fill}" stroke="#BE185D" stroke-width="2.2"/>
    <rect x="-15" y="-13" width="30" height="15" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
    <path d="M-8 -24 L-5 -30 L0 -25 L5 -30 L8 -24 Z" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
    <circle cx="-16" cy="18" r="8" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
    <circle cx="-16" cy="18" r="3" fill="#FFF"/>
    <circle cx="16" cy="18" r="8" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
    <circle cx="16" cy="18" r="3" fill="#FFF"/>
    ${label ? `<text x="0" y="-1" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#9D174D">${label}</text>` : ''}
  </g>
`;

// 1. Main Lecture SVG: 2 Golden Rules Comparison (760 x 380)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 380" width="100%" height="auto">
  <defs>
    <linearGradient id="bgL" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="50%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="760" height="380" rx="28" fill="url(#bgL)" stroke="#F9A8D4" stroke-width="4"/>
  ${snowflake(44, 44, 11, '#93C5FD')}
  ${snowflake(716, 48, 12, '#93C5FD')}
  ${sparkle(380, 26, 9, '#FACC15')}

  <rect x="130" y="16" width="500" height="40" rx="20" fill="#EC4899"/>
  <text x="380" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">BÍ KÍP XỬ LÝ SỐ DƯ TRONG TOÁN ĐỐ HOÀNG GIA</text>

  <!-- Left Card: Rule 1 (Round UP: +1) -->
  <rect x="24" y="72" width="344" height="284" rx="22" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="44" y="84" width="304" height="32" rx="14" fill="#FCE7F3"/>
  <text x="196" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">DẠNG 1: CẦN THÊM 1 (Thương + 1)</text>
  <text x="196" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">19 khách, mỗi xe 4 người: 19 : 4 = 4 (dư 3)</text>

  <!-- 4 full carriages + 1 extra carriage -->
  ${carriageMini(64, 182, 0.72, '#F472B6', '4')}
  ${carriageMini(124, 182, 0.72, '#F472B6', '4')}
  ${carriageMini(184, 182, 0.72, '#F472B6', '4')}
  ${carriageMini(244, 182, 0.72, '#F472B6', '4')}
  ${carriageMini(318, 182, 0.76, '#FBBF24', '+3')}
  <text x="318" y="149" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#D97706">Xe thêm!</text>

  <rect x="44" y="224" width="304" height="58" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
  <text x="196" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#9D174D">3 vị khách lẻ vẫn phải có xe đi!</text>
  <text x="196" y="269" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">4 + 1 = 5 xe ngựa</text>

  <rect x="44" y="296" width="304" height="42" rx="14" fill="#10B981"/>
  <text x="196" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">Từ khóa: "ít nhất", "chở hết", "đựng hết"</text>

  <!-- Right Card: Rule 2 (Floor: Quotient only) -->
  <rect x="392" y="72" width="344" height="284" rx="22" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3"/>
  <rect x="412" y="84" width="304" height="32" rx="14" fill="#F3E8FF"/>
  <text x="564" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#6B21A8">DẠNG 2: CHỈ LẤY THƯƠNG (Bỏ số dư)</text>
  <text x="564" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">19 xu, 1 vương miện 4 xu: 19 : 4 = 4 (dư 3)</text>

  <!-- 4 crowns + 3 leftover coins -->
  ${[434, 488, 542, 596].map(cx => `
    <g transform="translate(${cx}, 180)">
      <path d="M-16 8 L-14 -10 L-5 -2 L0 -14 L5 -2 L14 -10 L16 8 Z" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
      <circle cx="0" cy="1" r="2.5" fill="#EC4899"/>
    </g>
  `).join('')}
  <g transform="translate(674, 180)">
    <circle cx="-14" cy="0" r="8" fill="#FDE047" stroke="#B45309" stroke-width="1.6"/>
    <circle cx="4" cy="-6" r="8" fill="#FDE047" stroke="#B45309" stroke-width="1.6"/>
    <circle cx="14" cy="7" r="8" fill="#FDE047" stroke="#B45309" stroke-width="1.6"/>
    <text x="2" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#64748B">Dư 3 xu</text>
  </g>

  <rect x="412" y="224" width="304" height="58" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
  <text x="564" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#5B21B6">3 xu lẻ KHÔNG ĐỦ mua thêm chiếc nào!</text>
  <text x="564" y="269" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#7C3AED">Mua tối đa = 4 chiếc vương miện</text>

  <rect x="432" y="296" width="264" height="42" rx="14" fill="#7C3AED"/>
  <text x="564" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">Từ khóa: "nhiều nhất", "tối đa", "đủ"</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_princess_carriage_0112.svg'), lectureSvg);

// Helper to draw custom item illustrations per question
function drawScene(type, totalText, perGroupText) {
  switch (type) {
    case 'carriage':
      return `
        ${carriageMini(280, 132, 1.05, '#F472B6', '6')}
        ${carriageMini(380, 132, 1.05, '#A855F7', '6')}
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Tổng: ${totalText} • Mỗi xe: ${perGroupText}</text>
      `;
    case 'crown':
      return `
        <g transform="translate(275, 128)">
          <path d="M-36 16 L-30 -18 L-12 -3 L0 -26 L12 -3 L30 -18 L36 16 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="0" cy="-2" r="5" fill="#EC4899"/>
          <circle cx="-18" cy="4" r="3.5" fill="#38BDF8"/>
          <circle cx="18" cy="4" r="3.5" fill="#38BDF8"/>
        </g>
        <g transform="translate(365, 134)">
          <circle cx="0" cy="0" r="20" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5"/>
          <text x="0" y="6" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E">${perGroupText}</text>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E">Có: ${totalText} • 1 chiếc: ${perGroupText}</text>
      `;
    case 'flower':
      return `
        <g transform="translate(260, 130)">
          <path d="M-26 2 L26 2 L18 26 L-18 26 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>
          <path d="M-24 2 Q0 -24 24 2" fill="none" stroke="#B45309" stroke-width="2.5"/>
          <circle cx="-10" cy="-6" r="8" fill="#FB7185"/><circle cx="10" cy="-6" r="8" fill="#F472B6"/><circle cx="0" cy="-14" r="8" fill="#E11D48"/>
          <circle cx="0" cy="-6" r="4" fill="#FDE047"/>
        </g>
        <g transform="translate(355, 130)">
          <path d="M-26 2 L26 2 L18 26 L-18 26 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>
          <path d="M-24 2 Q0 -24 24 2" fill="none" stroke="#B45309" stroke-width="2.5"/>
          <circle cx="-10" cy="-6" r="8" fill="#38BDF8"/><circle cx="10" cy="-6" r="8" fill="#A855F7"/><circle cx="0" cy="-14" r="8" fill="#EC4899"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Tổng: ${totalText} • Mỗi giỏ: ${perGroupText}</text>
      `;
    case 'ribbon':
      return `
        <g transform="translate(305, 128)">
          <rect x="-70" y="-12" width="140" height="22" rx="10" fill="#F472B6" stroke="#BE185D" stroke-width="2.2"/>
          <line x1="-55" y1="-12" x2="-55" y2="-4" stroke="#FFF" stroke-width="2"/>
          <line x1="-25" y1="-12" x2="-25" y2="-4" stroke="#FFF" stroke-width="2"/>
          <line x1="5" y1="-12" x2="5" y2="-4" stroke="#FFF" stroke-width="2"/>
          <line x1="35" y1="-12" x2="35" y2="-4" stroke="#FFF" stroke-width="2"/>
          <path d="M-18 24 C-32 14 -32 34 -18 24 M18 24 C32 14 32 34 18 24" fill="#EC4899" stroke="#9D174D" stroke-width="2"/>
          <circle cx="0" cy="24" r="7" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#9D174D">Cuộn dài: ${totalText} • 1 nơ: ${perGroupText}</text>
      `;
    case 'cookie':
      return `
        <g transform="translate(265, 128)">
          <rect x="-26" y="-20" width="52" height="44" rx="10" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.4"/>
          <rect x="-26" y="-6" width="52" height="8" fill="#F472B6"/>
          <rect x="-4" y="-20" width="8" height="44" fill="#F472B6"/>
        </g>
        <g transform="translate(355, 128)">
          <circle cx="0" cy="0" r="22" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>
          ${snowflake(0, 0, 12, '#FFFFFF')}
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309">Tổng: ${totalText} • 1 hộp: ${perGroupText}</text>
      `;
    case 'table':
      return `
        <g transform="translate(305, 130)">
          <ellipse cx="0" cy="-4" rx="44" ry="18" fill="#FBCFE8" stroke="#BE185D" stroke-width="2.4"/>
          <rect x="-6" y="14" width="12" height="22" fill="#DB2777"/>
          <ellipse cx="0" cy="36" rx="22" ry="6" fill="#BE185D"/>
          <circle cx="-48" cy="-8" r="10" fill="#A855F7"/><circle cx="48" cy="-8" r="10" fill="#38BDF8"/>
          <circle cx="-26" cy="-26" r="10" fill="#FACC15"/><circle cx="26" cy="-26" r="10" fill="#10B981"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">Tổng: ${totalText} • 1 bàn: ${perGroupText}</text>
      `;
    case 'dress':
      return `
        <g transform="translate(305, 128)">
          <path d="M-14 -24 L14 -24 L10 -4 L34 32 Q0 42 -34 32 L-10 -4 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2.4"/>
          <path d="M-12 -4 L12 -4" stroke="#FACC15" stroke-width="4"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Có: ${totalText} • 1 bộ váy: ${perGroupText}</text>
      `;
    case 'boat':
      return `
        <g transform="translate(305, 130)">
          <path d="M-64 14 Q0 24 64 14" stroke="#38BDF8" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M-46 -6 L46 -6 L32 14 L-32 14 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="2.4"/>
          <polygon points="0,-34 0,-8 28,-14" fill="#FEF08A" stroke="#D97706" stroke-width="2"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">Đoàn: ${totalText} • 1 thuyền: ${perGroupText}</text>
      `;
    case 'unicorn':
      return `
        <g transform="translate(268, 128)">
          <polygon points="0,-24 6,-7 24,-7 10,4 15,21 0,11 -15,21 -10,4 -24,-7 -6,-7" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        </g>
        <g transform="translate(348, 128)">
          <circle cx="0" cy="4" r="20" fill="#FDE68A" stroke="#EC4899" stroke-width="2.2"/>
          <polygon points="0,-28 -6,-12 6,-12" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/>
          <circle cx="-6" cy="2" r="2.5" fill="#1E293B"/><circle cx="6" cy="2" r="2.5" fill="#1E293B"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309">Có: ${totalText} • 1 lượt: ${perGroupText}</text>
      `;
    case 'pearl':
      return `
        <g transform="translate(305, 128)">
          <rect x="-46" y="-20" width="92" height="44" rx="12" fill="#F3E8FF" stroke="#9333EA" stroke-width="2.4"/>
          ${[-26, 0, 26].map(px => `<circle cx="${px}" cy="2" r="10" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2"/>`).join('')}
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">Có: ${totalText} • 1 hộp: ${perGroupText}</text>
      `;
    case 'lantern':
      return `
        <g transform="translate(265, 126)">
          <polygon points="0,-28 -22,12 22,12" fill="#10B981" stroke="#047857" stroke-width="2"/>
          <polygon points="0,-10 -28,28 28,28" fill="#059669" stroke="#047857" stroke-width="2"/>
          <rect x="-6" y="28" width="12" height="10" fill="#78350F"/>
        </g>
        <g transform="translate(350, 126)">
          <rect x="-15" y="-18" width="30" height="36" rx="12" fill="#FBBF24" stroke="#B45309" stroke-width="2.2"/>
          <line x1="0" y1="-26" x2="0" y2="-18" stroke="#B45309" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="6" fill="#FEF08A"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857">Tổng: ${totalText} • 1 cây: ${perGroupText}</text>
      `;
    case 'bell':
      return `
        <g transform="translate(275, 130)">
          <path d="M-22 14 C-22 -12 -10 -24 0 -24 C10 -24 22 -12 22 14 L28 20 L-28 20 Z" fill="#E2E8F0" stroke="#64748B" stroke-width="2.4"/>
          <circle cx="0" cy="24" r="5" fill="#94A3B8"/>
          <circle cx="0" cy="-28" r="4" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
        </g>
        <g transform="translate(365, 130)">
          <rect x="-26" y="-18" width="52" height="40" rx="10" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.4"/>
          <path d="M-26 0 L26 0 M0 -18 L0 22" stroke="#F472B6" stroke-width="4"/>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Có: ${totalText} • 1 hộp: ${perGroupText}</text>
      `;
    case 'wreath':
      return `
        <g transform="translate(332, 128)">
          <circle cx="0" cy="0" r="28" fill="none" stroke="#38BDF8" stroke-width="8"/>
          <circle cx="0" cy="0" r="28" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-dasharray="6,6"/>
          <circle cx="-26" cy="-10" r="7" fill="#F472B6"/><circle cx="26" cy="-10" r="7" fill="#A855F7"/>
          <circle cx="0" cy="-28" r="7" fill="#FACC15"/><circle cx="0" cy="28" r="7" fill="#EC4899"/>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0284C7">Có: ${totalText} • 1 vòng: ${perGroupText}</text>
      `;
    case 'sled':
      return `
        <g transform="translate(332, 132)">
          <path d="M-46 14 L42 14 Q56 14 58 2" fill="none" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>
          <path d="M-38 -8 L32 -8 L24 10 L-32 10 Z" fill="#EC4899" stroke="#9D174D" stroke-width="2.2"/>
          <circle cx="-18" cy="-16" r="8" fill="#FACC15"/><circle cx="0" cy="-16" r="8" fill="#38BDF8"/><circle cx="18" cy="-16" r="8" fill="#10B981"/>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Tổng: ${totalText} • 1 xe: ${perGroupText}</text>
      `;
    case 'candycane':
      return `
        <g transform="translate(290, 130)">
          <path d="M0 24 L0 -8 C0 -24 22 -24 22 -8" fill="none" stroke="#DC2626" stroke-width="12" stroke-linecap="round"/>
          <path d="M0 24 L0 -8 C0 -24 22 -24 22 -8" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-dasharray="5,7" stroke-linecap="round"/>
        </g>
        <g transform="translate(370, 130)">
          <rect x="-24" y="-18" width="48" height="42" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.4"/>
          <text x="0" y="9" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#B45309">6</text>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#DC2626">Có: ${totalText} • 1 túi: ${perGroupText}</text>
      `;
    case 'book':
      return `
        <g transform="translate(332, 128)">
          <rect x="-34" y="-24" width="68" height="50" rx="8" fill="#8B5CF6" stroke="#5B21B6" stroke-width="2.4"/>
          <line x1="-22" y1="-24" x2="-22" y2="26" stroke="#DDD6FE" stroke-width="3"/>
          ${sparkle(6, 0, 12, '#FACC15')}
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">Có: ${totalText} • 1 cuốn: ${perGroupText}</text>
      `;
    case 'candle':
      return `
        <g transform="translate(332, 132)">
          <rect x="-42" y="14" width="84" height="10" rx="5" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
          <rect x="-26" y="-14" width="12" height="28" rx="3" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.8"/>
          <rect x="-6" y="-20" width="12" height="34" rx="3" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.8"/>
          <rect x="14" y="-14" width="12" height="28" rx="3" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.8"/>
          <ellipse cx="-20" cy="-22" rx="4" ry="7" fill="#F97316"/>
          <ellipse cx="0" cy="-28" rx="4" ry="7" fill="#F97316"/>
          <ellipse cx="20" cy="-22" rx="4" ry="7" fill="#F97316"/>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Có: ${totalText} • 1 giá: ${perGroupText}</text>
      `;
    case 'crystal':
      return `
        <g transform="translate(332, 128)">
          <rect x="-36" y="-22" width="72" height="48" rx="16" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.4"/>
          <polygon points="-14,-4 -6,-14 2,-4 -6,6" fill="#38BDF8" stroke="#0369A1" stroke-width="1.5"/>
          <polygon points="8,4 16,-6 24,4 16,14" fill="#60A5FA" stroke="#0369A1" stroke-width="1.5"/>
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0369A1">Có: ${totalText} • 1 lọ: ${perGroupText}</text>
      `;
    case 'medal':
      return `
        <g transform="translate(332, 128)">
          <path d="M-16 -28 L0 -6 L16 -28" fill="none" stroke="#EC4899" stroke-width="10"/>
          <circle cx="0" cy="8" r="22" fill="#FACC15" stroke="#B45309" stroke-width="2.6"/>
          ${sparkle(0, 8, 10, '#FFFBEB')}
        </g>
        <text x="332" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309">Có: ${totalText} • 1 huy chương: ${perGroupText}</text>
      `;
    case 'card':
    default:
      return `
        <g transform="translate(305, 128)">
          <rect x="-46" y="-22" width="92" height="52" rx="10" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.4"/>
          <path d="M-46 -22 L0 10 L46 -22" fill="none" stroke="#BE185D" stroke-width="2.4"/>
          <circle cx="0" cy="10" r="8" fill="#FACC15" stroke="#B45309" stroke-width="1.6"/>
        </g>
        <text x="305" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">Có: ${totalText} • 1 phong bì: ${perGroupText}</text>
      `;
  }
}

const questions = [
  { id: 'q01', title: 'Thử thách 1: Chuyến Xe Ngựa Hoàng Gia', type: 'carriage', total: '75 khách', per: '6 khách', eq: '75 : 6 = ?', rule: 'Cần chở HẾT khách!' },
  { id: 'q02', title: 'Thử thách 2: Mua Vương Miện Pha Lê', type: 'crown', total: '85 xu', per: '7 xu', eq: '85 : 7 = ?', rule: 'Mua NHIỀU NHẤT mấy chiếc?' },
  { id: 'q03', title: 'Thử thách 3: Giỏ Hoa Hồng Tuyết', type: 'flower', total: '148 bông', per: '5 bông', eq: '148 : 5 = ?', rule: 'Cần đựng HẾT số hoa!' },
  { id: 'q04', title: 'Thử thách 4: Cắt Ruy-Băng Thắt Nơ', type: 'ribbon', total: '137 cm', per: '6 cm', eq: '137 : 6 = ?', rule: 'Làm NHIỀU NHẤT mấy nơ?' },
  { id: 'q05', title: 'Thử thách 5: Bánh Quy Tuyết Còn Thừa', type: 'cookie', total: '245 chiếc', per: '4 chiếc', eq: '245 : 4 = ?', rule: 'Hỏi số bánh DƯ LẠI?' },
  { id: 'q06', title: 'Thử thách 6: Bàn Tròn Tiệc Trà Mùa Đông', type: 'table', total: '129 bạn', per: '8 bạn', eq: '129 : 8 = ?', rule: 'Kê ÍT NHẤT mấy bàn?' },
  { id: 'q07', title: 'Thử thách 7: May Váy Lễ Hội Nhung Hồng', type: 'dress', total: '165 m', per: '4 m', eq: '165 : 4 = ?', rule: 'May TỐI ĐA mấy bộ?' },
  { id: 'q08', title: 'Thử thách 8: Thuyền Pha Lê Qua Hồ Băng', type: 'boat', total: '214 người', per: '5 người', eq: '214 : 5 = ?', rule: 'Chở HẾT cả đoàn!' },
  { id: 'q09', title: 'Thử thách 9: Đổi Ngôi Sao Cưỡi Kỳ Lân', type: 'unicorn', total: '239 sao', per: '9 sao', eq: '239 : 9 = ?', rule: 'Cưỡi NHIỀU NHẤT mấy lượt?' },
  { id: 'q10', title: 'Thử thách 10: Hộp Ngọc Trai Lấp Lánh', type: 'pearl', total: '195 viên', per: '6 viên', eq: '195 : 6 = ?', rule: 'Cần THÊM mấy viên cho đủ?' },
  { id: 'q11', title: 'Thử thách 11: Đèn Lồng Cây Thông Tuyết', type: 'lantern', total: '317 đèn', per: '3 đèn', eq: '317 : 3 = ?', rule: 'Treo HẾT số đèn lồng!' },
  { id: 'q12', title: 'Thử thách 12: Thiệp Mời Lễ Hội Mùa Đông', type: 'card', total: '358 thiệp', per: '4 thiệp', eq: '358 : 4 = ?', rule: 'Đựng ĐỦ 4 thiệp/phong bì!' },
  { id: 'q13', title: 'Thử thách 13: Hộp Chuông Bạc Hoàng Gia', type: 'bell', total: '617 chuông', per: '3 chuông', eq: '617 : 3 = ?', rule: 'Đựng HẾT số chuông bạc!' },
  { id: 'q14', title: 'Thử thách 14: Kết Vòng Hoa Tuyết Pha Lê', type: 'wreath', total: '425 bông', per: '4 bông', eq: '425 : 4 = ?', rule: 'Kết NHIỀU NHẤT mấy vòng?' },
  { id: 'q15', title: 'Thử thách 15: Xe Trượt Tuyết Tuần Lộc', type: 'sled', total: '538 bạn', per: '5 bạn', eq: '538 : 5 = ?', rule: 'Chở HẾT các bạn nhỏ!' },
  { id: 'q16', title: 'Thử thách 16: Túi Kẹo Gậy Bạc Hà', type: 'candycane', total: '743 cây', per: '6 cây', eq: '743 : 6 = ?', rule: 'Hỏi số kẹo THỪA LẠI?' },
  { id: 'q17', title: 'Thử thách 17: Mua Sách Phép Thuật Mới', type: 'book', total: '819 xu', per: '8 xu', eq: '819 : 8 = ?', rule: 'Mua NHIỀU NHẤT mấy cuốn?' },
  { id: 'q18', title: 'Thử thách 18: Giá Nến Pha Lê Cung Điện', type: 'candle', total: '649 nến', per: '7 nến', eq: '649 : 7 = ?', rule: 'Cắm HẾT số nến thơm!' },
  { id: 'q19', title: 'Thử thách 19: Lọ Hạt Pha Lê Xanh Biếc', type: 'crystal', total: '923 hạt', per: '9 hạt', eq: '923 : 9 = ?', rule: 'Cần THÊM mấy hạt cho đủ?' },
  { id: 'q20', title: 'Thử thách 20: Đúc Huy Chương Vàng Ròng', type: 'medal', total: '875 gam', per: '6 gam', eq: '875 : 6 = ?', rule: 'Đúc NHIỀU NHẤT mấy chiếc?' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="qbg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#qbg_${q.id})" stroke="#F9A8D4" stroke-width="3.5"/>
  ${snowflake(36, 36, 9, '#93C5FD')}
  ${snowflake(504, 40, 9, '#93C5FD')}
  ${sparkle(492, 236, 8, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#EC4899"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  ${princessChar(78, 150, 0.9)}
  <rect x="155" y="64" width="355" height="154" rx="18" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="2.5"/>
  ${drawScene(q.type, q.total, q.per)}

  <rect x="155" y="228" width="145" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="227" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#B45309">${q.eq}</text>

  <rect x="310" y="228" width="200" height="36" rx="14" fill="#F3E8FF" stroke="#9333EA" stroke-width="2"/>
  <text x="410" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6B21A8">${q.rule}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 13 SVGs in ${OUT_DIR}`);
