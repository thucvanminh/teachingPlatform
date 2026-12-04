#!/usr/bin/env node
/**
 * Generate 22 gorgeous Princess Detective & Crystal Treasure Chest SVGs
 * for An Lake's 04/12/2026 lesson: Finding the Unknown (?)
 * Output: frontend/public/images/lop1/princess_detective_0412/
 */

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'frontend', 'public', 'images', 'lop1', 'princess_detective_0412');
fs.mkdirSync(OUT_DIR, { recursive: true });

const sparkle = (x, y, s, fill = '#FACC15') => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.92"/>`;
};

const snowflake = (x, y, r = 10, color = '#93C5FD') => `
  <g transform="translate(${x},${y})" stroke="${color}" stroke-width="2" stroke-linecap="round">
    <line x1="0" y1="${-r}" x2="0" y2="${r}"/>
    <line x1="${-r * 0.86}" y1="${-r * 0.5}" x2="${r * 0.86}" y2="${r * 0.5}"/>
    <line x1="${-r * 0.86}" y1="${r * 0.5}" x2="${r * 0.86}" y2="${-r * 0.5}"/>
    <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
  </g>
`;

const princessDetective = (tx, ty, scale = 1) => `
  <g transform="translate(${tx}, ${ty}) scale(${scale})">
    <circle cx="0" cy="4" r="56" fill="#FDF2F8" opacity="0.95" />
    <path d="M-22 22 Q-34 55 -38 68 Q0 78 38 68 Q34 55 22 22 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="2.2"/>
    <path d="M-12 24 Q-16 56 -18 69 M0 24 L0 72 M12 24 Q16 56 18 69" stroke="#E9D5FF" stroke-width="1.8" fill="none" opacity="0.85"/>
    <circle cx="-18" cy="14" r="8" fill="#C084FC" stroke="#6B21A8" stroke-width="2"/>
    <circle cx="18" cy="14" r="8" fill="#C084FC" stroke="#6B21A8" stroke-width="2"/>
    <path d="M-14 10 L14 10 L11 25 L-11 25 Z" fill="#9333EA" stroke="#6B21A8" stroke-width="2"/>
    <circle cx="0" cy="17" r="3.5" fill="#FDE047" stroke="#B45309" stroke-width="1"/>
    <path d="M-18 18 Q-30 28 -34 17" stroke="#FDE2C8" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M18 18 Q28 26 37 12" stroke="#FDE2C8" stroke-width="6" stroke-linecap="round" fill="none"/>
    <!-- Magnifying Glass in right hand -->
    <line x1="37" y1="12" x2="45" y2="-4" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="49" cy="-14" r="12" fill="#E0F2FE" stroke="#F59E0B" stroke-width="3"/>
    <path d="M44 -18 Q48 -21 52 -17" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/>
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

const treasureChest = (x, y, scale = 1) => `
  <g transform="translate(${x}, ${y}) scale(${scale})">
    <!-- Glow -->
    <ellipse cx="0" cy="4" rx="46" ry="30" fill="#FEF08A" opacity="0.45"/>
    <!-- Lid -->
    <path d="M-34 -6 C-34 -28 34 -28 34 -6 Z" fill="#EC4899" stroke="#9D174D" stroke-width="2.4"/>
    <path d="M-20 -20 L-20 -6 M20 -20 L20 -6" stroke="#FACC15" stroke-width="4"/>
    <!-- Body -->
    <rect x="-34" y="-6" width="68" height="32" rx="6" fill="#DB2777" stroke="#9D174D" stroke-width="2.4"/>
    <rect x="-34" y="-6" width="68" height="7" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
    <rect x="-22" y="1" width="4" height="25" fill="#FACC15"/>
    <rect x="18" y="1" width="4" height="25" fill="#FACC15"/>
    <!-- Golden Lock with ? -->
    <rect x="-11" y="-2" width="22" height="20" rx="5" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
    <text x="0" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#92400E">?</text>
  </g>
`;

// 1. Lecture SVG 1: The 4 Golden Detective Keys (760 x 420)
const lectureRulesSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="auto">
  <defs>
    <linearGradient id="bgD1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="50%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FEFCE8"/>
    </linearGradient>
  </defs>
  <rect width="760" height="420" rx="28" fill="url(#bgD1)" stroke="#F472B6" stroke-width="4"/>
  ${snowflake(42, 40, 11, '#93C5FD')}
  ${snowflake(718, 40, 11, '#93C5FD')}
  ${sparkle(380, 22, 8, '#FACC15')}

  <rect x="105" y="14" width="550" height="40" rx="20" fill="#9333EA"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFFFFF">4 GOLDEN DETECTIVE KEYS TO UNLOCK (?)</text>

  <!-- Key 1: Unknown Factor -->
  <rect x="24" y="70" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="40" y="82" width="314" height="28" rx="12" fill="#FCE7F3"/>
  <text x="197" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#BE185D">KEY 1: UNKNOWN FACTOR (? × b = c)</text>
  <text x="197" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">? = Product ÷ Known Factor</text>
  <rect x="44" y="146" width="306" height="64" rx="14" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="1.8"/>
  <text x="197" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#9D174D">Example: ? × 5 = 625</text>
  <text x="197" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">➔ ? = 625 ÷ 5 = 125</text>

  <!-- Key 2: Unknown Dividend (Exact) -->
  <rect x="390" y="70" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#3B82F6" stroke-width="3"/>
  <rect x="406" y="82" width="314" height="28" rx="12" fill="#DBEAFE"/>
  <text x="563" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">KEY 2: UNKNOWN DIVIDEND (? ÷ b = q)</text>
  <text x="563" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">? = Quotient × Divisor</text>
  <rect x="410" y="146" width="306" height="64" rx="14" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.8"/>
  <text x="563" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#1E40AF">Example: ? ÷ 6 = 105</text>
  <text x="563" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">➔ ? = 105 × 6 = 630</text>

  <!-- Key 3: Unknown Dividend (Remainder) -->
  <rect x="24" y="244" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>
  <rect x="40" y="256" width="314" height="28" rx="12" fill="#FEF3C7"/>
  <text x="197" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">KEY 3: WITH REMAINDER (? ÷ b = q, R r)</text>
  <text x="197" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#1E293B">? = (Quotient × Divisor) + Remainder</text>
  <rect x="44" y="320" width="306" height="64" rx="14" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.8"/>
  <text x="197" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#92400E">Example: ? ÷ 5 = 124 (R 3)</text>
  <text x="197" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#059669">➔ ? = 124 × 5 + 3 = 623 (Rule: r &lt; b)</text>

  <!-- Key 4: Unknown Divisor -->
  <rect x="390" y="244" width="346" height="156" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3"/>
  <rect x="406" y="256" width="314" height="28" rx="12" fill="#F3E8FF"/>
  <text x="563" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#6B21A8">KEY 4: UNKNOWN DIVISOR (a ÷ ? = q)</text>
  <text x="563" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1E293B">? = Dividend ÷ Quotient</text>
  <rect x="410" y="320" width="306" height="64" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.8"/>
  <text x="563" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#5B21B6">Example: 840 ÷ ? = 4</text>
  <text x="563" y="370" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#DC2626">➔ ? = 840 ÷ 4 = 210 (Never multiply!)</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_detective_rules_0412.svg'), lectureRulesSvg);

// 2. Lecture SVG 2: 2-Step "Peel the Onion" Strategy (760 x 340)
const lecture2StepSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" width="100%" height="auto">
  <defs>
    <linearGradient id="bgD2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#FDF2F8"/>
    </linearGradient>
  </defs>
  <rect width="760" height="340" rx="28" fill="url(#bgD2)" stroke="#60A5FA" stroke-width="4"/>
  ${sparkle(48, 40, 9, '#FACC15')}
  ${sparkle(712, 40, 9, '#FACC15')}

  <rect x="115" y="16" width="530" height="38" rx="19" fill="#EC4899"/>
  <text x="380" y="40" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">2-STEP SECRET LOCK: PEEL THE OUTER LAYER FIRST!</text>

  <!-- Left example: (? + 25) x 3 = 300 -->
  <rect x="24" y="72" width="346" height="244" rx="20" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="3"/>
  <rect x="44" y="84" width="306" height="32" rx="14" fill="#F3E8FF"/>
  <text x="197" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#6B21A8">(? + 25) × 3 = 300</text>
  <text x="197" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Treat (? + 25) as ONE big box!</text>
  <rect x="44" y="152" width="306" height="34" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="197" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">? + 25 = 300 ÷ 3 = 100</text>
  <text x="197" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 2: Now unlock ? inside the box!</text>
  <rect x="44" y="222" width="306" height="34" rx="10" fill="#D1FAE5" stroke="#10B981" stroke-width="1.8"/>
  <text x="197" y="244" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#047857">? = 100 - 25 = 75</text>
  <text x="197" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0284C7">Check: (75 + 25) × 3 = 100 × 3 = 300 ✓</text>

  <!-- Right example: ? x 4 + 12 = 132 -->
  <rect x="390" y="72" width="346" height="244" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <rect x="410" y="84" width="306" height="32" rx="14" fill="#FCE7F3"/>
  <text x="563" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#BE185D">? × 4 + 12 = 132</text>
  <text x="563" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 1: Treat (? × 4) as ONE big box!</text>
  <rect x="410" y="152" width="306" height="34" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="563" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">? × 4 = 132 - 12 = 120</text>
  <text x="563" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#475569">Step 2: Divide to unlock ?!</text>
  <rect x="410" y="222" width="306" height="34" rx="10" fill="#D1FAE5" stroke="#10B981" stroke-width="1.8"/>
  <text x="563" y="244" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#047857">? = 120 ÷ 4 = 30</text>
  <text x="563" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0284C7">Check: 30 × 4 + 12 = 120 + 12 = 132 ✓</text>
</svg>`;

fs.writeFileSync(path.join(OUT_DIR, 'lecture_detective_2step_0412.svg'), lecture2StepSvg);

const questions = [
  { id: 'q01', title: 'Chest #1: Unknown Factor', eq: '? × 5 = 625', hint: 'Clue: Divide product by 5!' },
  { id: 'q02', title: 'Chest #2: Unknown Factor', eq: '4 × ? = 848', hint: 'Clue: Divide product by 4!' },
  { id: 'q03', title: 'Chest #3: Exact Division Lock', eq: '? ÷ 6 = 105', hint: 'Clue: Multiply quotient × divisor!' },
  { id: 'q04', title: 'Chest #4: Remainder Lock', eq: '? ÷ 5 = 124 (R 3)', hint: 'Clue: (Quotient × 5) + 3!' },
  { id: 'q05', title: 'Chest #5: Secret Divisor Trap', eq: '840 ÷ ? = 4', hint: 'Clue: Dividend ÷ Quotient!' },
  { id: 'q06', title: 'Chest #6: Zero in Quotient', eq: '? × 7 = 742', hint: 'Clue: 742 ÷ 7 (watch the 0!)' },
  { id: 'q07', title: 'Chest #7: Crystal Remainder', eq: '? ÷ 8 = 102 (R 5)', hint: 'Clue: (102 × 8) + 5!' },
  { id: 'q08', title: 'Chest #8: Secret Divisor', eq: '936 ÷ ? = 3', hint: 'Clue: Divide 936 by 3!' },
  { id: 'q09', title: 'Chest #9: Largest Remainder', eq: '? ÷ 7 = q (Max R?)', hint: 'Clue: Remainder < Divisor!' },
  { id: 'q10', title: 'Chest #10: Max Remainder Lock', eq: '? ÷ 6 = 115 (Max R)', hint: 'Clue: Largest R for ÷ 6 is 5!' },
  { id: 'q11', title: 'Chest #11: Two-Step Lock', eq: '? × 4 + 12 = 132', hint: 'Clue: Find (? × 4) first!' },
  { id: 'q12', title: 'Chest #12: Parentheses Lock', eq: '(? - 40) ÷ 5 = 120', hint: 'Clue: Find (? - 40) first!' },
  { id: 'q13', title: 'Chest #13: Parentheses Lock', eq: '(? + 25) × 3 = 300', hint: 'Clue: Find (? + 25) first!' },
  { id: 'q14', title: 'Chest #14: Subtract & Multiply', eq: '500 - ? × 3 = 140', hint: 'Clue: Find (? × 3) first!' },
  { id: 'q15', title: 'Chest #15: Bracket & Divide', eq: '(640 - ?) ÷ 4 = 110', hint: 'Clue: Find (640 - ?) first!' },
  { id: 'q16', title: 'Chest #16: Velvet Pearl Boxes', eq: '? ÷ 5 = 118 (R 4)', hint: 'Clue: (118 × 5) + 4!' },
  { id: 'q17', title: 'Chest #17: Royal Cookie Boxes', eq: '728 ÷ ? = 7', hint: 'Clue: Divide 728 by 7!' },
  { id: 'q18', title: 'Chest #18: Secret Number Riddle', eq: '? × 4 + 35 = 435', hint: 'Clue: Subtract 35, then ÷ 4!' },
  { id: 'q19', title: 'Chest #19: Golden Vault Lock', eq: '? ÷ 9 = 108 (R 7)', hint: 'Clue: (108 × 9) + 7!' },
  { id: 'q20', title: 'Final Chest #20: Grand Crown', eq: '8 × (? - 125) + 40 = 840', hint: 'Clue: Peel outer + 40 first!' },
];

for (const q of questions) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 280" width="100%" height="auto">
  <defs>
    <linearGradient id="qbg_${q.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDF4FF"/>
      <stop offset="100%" stop-color="#FFFBEB"/>
    </linearGradient>
  </defs>
  <rect width="540" height="280" rx="24" fill="url(#qbg_${q.id})" stroke="#C084FC" stroke-width="3.5"/>
  ${snowflake(36, 36, 9, '#93C5FD')}
  ${snowflake(504, 40, 9, '#93C5FD')}
  ${sparkle(492, 236, 8, '#FACC15')}

  <rect x="65" y="14" width="410" height="32" rx="16" fill="#9333EA"/>
  <text x="270" y="35" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${q.title}</text>

  ${princessDetective(76, 150, 0.9)}

  <rect x="150" y="62" width="364" height="156" rx="18" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="2.5"/>
  ${treasureChest(212, 140, 0.95)}

  <!-- Crystal Scroll for Equation -->
  <rect x="266" y="96" width="234" height="72" rx="14" fill="#FDF2F8" stroke="#EC4899" stroke-width="2.4"/>
  <text x="383" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="${q.eq.length > 20 ? 15 : 18}" font-weight="bold" fill="#9D174D">${q.eq}</text>

  <rect x="150" y="228" width="364" height="36" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
  <text x="332" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#B45309">${q.hint}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${q.id}.svg`), svg);
}

console.log(`✅ Generated 22 SVGs in ${OUT_DIR}`);
