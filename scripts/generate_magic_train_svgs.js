#!/usr/bin/env node
/**
 * Generate 21 Winter Magic Express SVGs for An Lake's 02/12/2026 lesson:
 * Order of Operations (Thứ tự thực hiện phép tính).
 * Output: frontend/public/images/lop1/magic_train_0212/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'magic_train_0212');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.9"/>`;
};

const snowflake = (x, y, r = 10, color = '#93C5FD') => `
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

const trainEngine = (x, y, scale = 1) => `
  <g transform="translate(${x}, ${y}) scale(${scale})">
    <ellipse cx="-24" cy="-34" rx="8" ry="6" fill="#E0F2FE"/>
    <ellipse cx="-34" cy="-46" rx="11" ry="8" fill="#BAE6FD" opacity="0.8"/>
    <rect x="-30" y="-26" width="12" height="16" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
    <rect x="-36" y="-12" width="52" height="28" rx="8" fill="#EC4899" stroke="#BE185D" stroke-width="2.2"/>
    <rect x="4" y="-28" width="32" height="44" rx="6" fill="#A855F7" stroke="#6B21A8" stroke-width="2.2"/>
    <rect x="10" y="-20" width="20" height="14" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
    <polygon points="-36,16 -46,16 -36,4" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
    <circle cx="-22" cy="18" r="8" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
    <circle cx="-4" cy="18" r="8" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
    <circle cx="20" cy="18" r="10" fill="#FDE047" stroke="#B45309" stroke-width="2.2"/>
  </g>
`;

// 1. Main Lecture SVG: 3 Golden Rules of Order of Operations (760 x 380)
const lectureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 380" width="100%" height="auto">
  <defs>
    <linearGradient id="bgT" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="50%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FFF1F2"/>
    </linearGradient>
  </defs>
  <rect width="760" height="380" rx="28" fill="url(#bgT)" stroke="#93C5FD" stroke-width="4"/>
  ${snowflake(44, 42, 11, '#60A5FA')}
  ${snowflake(716, 42, 11, '#60A5FA')}
  ${sparkle(380, 24, 8, '#FACC15')}

  <rect x="120" y="16" width="520" height="40" rx="20" fill="#8B5CF6"/>
  <text x="380" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">3 QUY TẮC VÀNG ĐOÀN TÀU PHÉP THUẬT</text>

  <!-- Rule 1 -->
  <rect x="22" y="74" width="226" height="282" rx="20" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="36" y="88" width="198" height="32" rx="14" fill="#DBEAFE"/>
  <text x="135" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">1. CÙNG BẬC: TRÁI ➔ PHẢI</text>
  <text x="135" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#334155">Chỉ có + , - HOẶC chỉ có × , :</text>
  <rect x="38" y="162" width="194" height="72" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
  <text x="135" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#1E40AF">120 : 4 × 3</text>
  <text x="135" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#2563EB">= 30 × 3 = 90</text>
  <rect x="38" y="252" width="194" height="84" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="135" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">Tàu chạy thẳng từ toa đầu</text>
  <text x="135" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#475569">bên TRÁI sang bên PHẢI!</text>
  <text x="135" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#DC2626">Không nhảy cóc nhé!</text>

  <!-- Rule 2 -->
  <rect x="267" y="74" width="226" height="282" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="281" y="88" width="198" height="32" rx="14" fill="#FCE7F3"/>
  <text x="380" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">2. × , : TRƯỚC | + , - SAU</text>
  <text x="380" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#334155">Biểu thức có đủ phép tính</text>
  <rect x="283" y="162" width="194" height="72" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
  <text x="380" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#9D174D">125 + 24 × 3</text>
  <text x="380" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#BE185D">= 125 + 72 = 197</text>
  <rect x="283" y="252" width="194" height="84" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
  <text x="380" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#B45309">Toa NHÂN / CHIA được</text>
  <text x="380" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#B45309">ưu tiên chạy TRƯỚC,</text>
  <text x="380" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">Cộng / Trừ tính sau!</text>

  <!-- Rule 3 -->
  <rect x="512" y="74" width="226" height="282" rx="20" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
  <rect x="526" y="88" width="198" height="32" rx="14" fill="#FEF3C7"/>
  <text x="625" y="109" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">3. TRONG NGOẶC ( ) TRƯỚC</text>
  <text x="625" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#334155">Gặp ( ... ) ưu tiên số 1!</text>
  <rect x="528" y="162" width="194" height="72" rx="14" fill="#FFFBEB" stroke="#FCD34D" stroke-width="2"/>
  <text x="625" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#92400E">(148 + 32) : 5</text>
  <text x="625" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#D97706">= 180 : 5 = 36</text>
  <rect x="528" y="252" width="194" height="84" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>
  <text x="625" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6B21A8">Toa VIP có dấu ngoặc ( )</text>
  <text x="625" y="298" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6B21A8">luôn được tính ĐẦU TIÊN,</text>
  <text x="625" y="322" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#7C3AED">ngoài ngoặc tính sau!</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_magic_train_0212.svg'), lectureSvg);

const questions = [
  { id: 'q01', title: 'Ga số 1: Toa Tàu Cùng Bậc (+ , -)', expr: '245 - 80 + 35 = ?', hint: 'Bước 1: Trái sang phải!' },
  { id: 'q02', title: 'Ga số 2: Toa Tàu Cùng Bậc (× , :)', expr: '120 : 4 × 3 = ?', hint: 'Bước 1: Chia trước, nhân sau!' },
  { id: 'q03', title: 'Ga số 3: Ưu Tiên Phép Nhân', expr: '125 + 24 × 3 = ?', hint: 'Bước 1: Tính 24 × 3 trước!' },
  { id: 'q04', title: 'Ga số 4: Ưu Tiên Phép Chia', expr: '350 - 240 : 4 = ?', hint: 'Bước 1: Tính 240 : 4 trước!' },
  { id: 'q05', title: 'Ga số 5: Toa VIP Dấu Ngoặc ( )', expr: '(148 + 32) : 5 = ?', hint: 'Bước 1: Trong ngoặc trước!' },
  { id: 'q06', title: 'Ga số 6: Toa VIP Dấu Ngoặc ( )', expr: '4 × (215 - 125) = ?', hint: 'Bước 1: Tính 215 - 125 trước!' },
  { id: 'q07', title: 'Ga số 7: Chia Trước Cộng Sau', expr: '315 : 3 + 145 = ?', hint: 'Bước 1: Tính 315 : 3 trước!' },
  { id: 'q08', title: 'Ga số 8: Nhân Trước Trừ Sau', expr: '500 - 115 × 4 = ?', hint: 'Bước 1: Tính 115 × 4 trước!' },
  { id: 'q09', title: 'Ga số 9: Ngoặc Kép & Chia', expr: '(462 - 142) : 4 = ?', hint: 'Bước 1: Trong ngoặc trước!' },
  { id: 'q10', title: 'Ga số 10: Tàu Chạy Trái ➔ Phải', expr: '216 : 3 × 2 = ?', hint: 'Bước 1: Tính 216 : 3 trước!' },
  { id: 'q11', title: 'Ga số 11: Toa VIP & Phép Nhân', expr: '(108 + 112) × 3 = ?', hint: 'Bước 1: Trong ngoặc trước!' },
  { id: 'q12', title: 'Ga số 12: Chia Có Số 0 Ở Thương', expr: '185 + 615 : 3 = ?', hint: 'Bước 1: Tính 615 : 3 trước!' },
  { id: 'q13', title: 'Ga số 13: Ngoặc Tròn & Chia 6', expr: '(525 + 105) : 6 = ?', hint: 'Bước 1: Trong ngoặc trước!' },
  { id: 'q14', title: 'Ga số 14: Trừ & Chia 3 Chữ Số', expr: '750 - 824 : 4 = ?', hint: 'Bước 1: Tính 824 : 4 trước!' },
  { id: 'q15', title: 'Ga số 15: Hai Cụm Nhân & Chia', expr: '124 × 2 + 306 : 3 = ?', hint: 'Tính 2 cụm ×, : rồi cộng!' },
  { id: 'q16', title: 'Ga số 16: Dấu Ngoặc Ở Cuối', expr: '640 : (12 - 4) = ?', hint: 'Bước 1: Tính 12 - 4 trước!' },
  { id: 'q17', title: 'Ga số 17: Biểu Thức 3 Phép Tính', expr: '3 × (145 + 55) - 100 = ?', hint: 'Ngoặc ➔ Nhân ➔ Trừ!' },
  { id: 'q18', title: 'Ga số 18: Hành Khách Lên Xuống Tàu', expr: '115 × 4 - 60 = ?', hint: 'Toán đố: Tính 115 × 4 trước!' },
  { id: 'q19', title: 'Ga số 19: Chia Quà Trên Hai Toa Tàu', expr: '(136 + 184) : 4 = ?', hint: 'Toán đố: Gộp quà rồi chia 4!' },
  { id: 'q20', title: 'Ga Cuối: Vượt Trạm Tuyết Pha Lê', expr: '(936 - 306) : 3 + 190 = ?', hint: 'Ngoặc ➔ Chia ➔ Cộng!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="qbg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#FFF1F2"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#qbg_${q.id})" stroke="#93C5FD" stroke-width="3.5"/>
  ${snowflake(36, 36, 9, '#60A5FA')}
  ${snowflake(504, 40, 9, '#60A5FA')}
  ${sparkle(492, 236, 8, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#8B5CF6"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  ${princessChar(78, 150, 0.9)}

  <!-- Train track + Engine + Expression Car -->
  <rect x="152" y="62" width="362" height="156" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
  <line x1="170" y1="196" x2="496" y2="196" stroke="#94A3B8" stroke-width="4" stroke-dasharray="10,6"/>
  ${trainEngine(215, 166, 0.85)}

  <!-- Expression Carriage -->
  <rect x="268" y="92" width="228" height="74" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.5"/>
  <circle cx="305" cy="176" r="9" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
  <circle cx="458" cy="176" r="9" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
  <line x1="250" y1="162" x2="268" y2="162" stroke="#64748B" stroke-width="4"/>
  <text x="382" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#9D174D">${q.expr}</text>

  <rect x="152" y="228" width="362" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="333" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">🪄 Gợi ý: ${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 21 SVGs in ${OUT_DIR}`);
