#!/usr/bin/env node

/**
 * scripts/generate_kids_svg.js
 * Config-driven generator for Kids / Princess themed math SVGs.
 * Usage: node scripts/generate_kids_svg.js <spec.json>
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const princessChar = (tx, ty, scale = 1) => `
  <g transform="translate(${tx}, ${ty}) scale(${scale})">
    <circle cx="0" cy="4" r="56" fill="#FDF2F8" opacity="0.9" />
    <path d="M-22 22 Q-34 55 -38 68 Q0 78 38 68 Q34 55 22 22 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2.2"/>
    <path d="M-12 24 Q-16 56 -18 69 M0 24 L0 72 M12 24 Q16 56 18 69" stroke="#FBCFE8" stroke-width="1.8" fill="none" opacity="0.8"/>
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

const sparkle = (x, y, s, fill) => {
  const r = s, ir = s * 0.28;
  return `<path d="M${x} ${y - r} L${x + ir} ${y - ir} L${x + r} ${y} L${x + ir} ${y + ir} L${x} ${y + r} L${x - ir} ${y + ir} L${x - r} ${y} L${x - ir} ${y - ir} Z" fill="${fill}" opacity="0.9"/>`;
};

function renderItemIcon(iconType) {
  switch (iconType) {
    case 'candy':
      return `<circle cx="-10" cy="0" r="9" fill="#FB7185"/><circle cx="0" cy="-5" r="9" fill="#FACC15"/><circle cx="10" cy="2" r="9" fill="#38BDF8"/>`;
    case 'macaron':
      return `<rect x="-16" y="-9" width="32" height="8" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/><rect x="-16" y="-1" width="32" height="4" rx="2" fill="#FEF3C7"/><rect x="-16" y="3" width="32" height="8" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>`;
    case 'berry':
      return `<circle cx="0" cy="0" r="13" fill="#6366F1" stroke="#3730A3" stroke-width="1.8"/><circle cx="-4" cy="-4" r="3.5" fill="#A5B4FC"/>`;
    case 'cupcake':
      return `<path d="M-11 0 L11 0 L8 12 L-8 12 Z" fill="#F9A8D4" stroke="#BE185D" stroke-width="1.5"/><circle cx="0" cy="-6" r="10" fill="#FB7185"/><circle cx="0" cy="-14" r="3.5" fill="#E11D48"/>`;
    case 'bunny':
      return `<ellipse cx="-5" cy="-12" rx="3.5" ry="9" fill="#FFF" stroke="#F472B6" stroke-width="1.5"/><ellipse cx="5" cy="-12" rx="3.5" ry="9" fill="#FFF" stroke="#F472B6" stroke-width="1.5"/><circle cx="0" cy="2" r="12" fill="#FFF" stroke="#F472B6" stroke-width="1.8"/><circle cx="-4" cy="1" r="1.8" fill="#1E293B"/><circle cx="4" cy="1" r="1.8" fill="#1E293B"/>`;
    case 'diamond':
    case 'crown':
      return `<polygon points="0,-15 12,0 0,15 -12,0" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>`;
    case 'star':
    default:
      return `<polygon points="0,-15 4,-5 15,-4 7,4 9,15 0,9 -9,15 -7,4 -15,-4 -4,-5" fill="#FBBF24" stroke="#D97706" stroke-width="1.8"/>`;
  }
}

function generateCenterDraw(q) {
  if (q.centerDraw) return q.centerDraw;
  const div = q.dividend || q.dividendText || '100';
  const divisorNum = parseInt(q.divisor || q.divisorText || '4', 10) || 4;
  const count = Math.min(Math.max(divisorNum, 2), 9);
  const startX = 185, endX = 405;
  const step = (endX - startX) / (count + 1);

  const containerBoxes = Array.from({ length: count }, (_, i) => {
    const x = Math.round(startX + step * (i + 1));
    return `
      <g transform="translate(${x}, 198)">
        <rect x="-14" y="-12" width="28" height="24" rx="6" fill="#FCE7F3" stroke="#EC4899" stroke-width="1.8"/>
        <text x="0" y="5" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#9D174D">?</text>
      </g>`;
  }).join('');

  return `
    <g transform="translate(256, 126)">
      ${renderItemIcon(q.iconType || 'star')}
      <text x="30" y="6" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#B45309">× ${div}</text>
    </g>
    ${containerBoxes}
  `;
}

function buildQuestionSvg(q) {
  const idx = q.idx || 1;
  const title = q.title || `Thử Thách ${idx}`;
  const topLabel = q.topLabel || '';
  const bottomLabel = q.bottomLabel || '';
  const divText = String(q.dividendText || q.dividend || '');
  const disText = String(q.divisorText || (q.divisor ? `÷ ${q.divisor}` : ''));
  const cardTag = q.cardTag || 'PHÉP CHIA CÓ DƯ';
  const rightHint = q.rightHint || '= ? (dư ?)';
  const centerDraw = generateCenterDraw(q);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 290" width="100%" height="auto">
  <defs>
    <linearGradient id="qbg${idx}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FCE7F3"/>
    </linearGradient>
  </defs>
  <rect width="600" height="290" rx="26" fill="url(#qbg${idx})" stroke="#EC4899" stroke-width="4"/>
  ${sparkle(36, 36, 7.5, '#FBBF24')}
  ${sparkle(560, 40, 8, '#EC4899')}
  ${sparkle(555, 250, 7, '#A855F7')}
  ${sparkle(170, 260, 6.5, '#FBBF24')}

  <rect x="24" y="16" width="154" height="32" rx="16" fill="#EC4899"/>
  <text x="101" y="37" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">THỬ THÁCH ${idx}</text>
  <text x="192" y="37" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" fill="#831843">${title}</text>

  ${princessChar(88, 165, 1)}

  <!-- Center Story Scene -->
  <rect x="168" y="62" width="250" height="200" rx="20" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>
  <text x="293" y="86" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#BE185D">${topLabel}</text>
  ${centerDraw}
  <text x="293" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#64748B">${bottomLabel}</text>

  <!-- Right Formula Crystal Card -->
  <rect x="432" y="72" width="146" height="180" rx="20" fill="#FFFFFF" stroke="#EC4899" stroke-width="3"/>
  <text x="505" y="96" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="bold" fill="#9D174D">${cardTag}</text>
  <text x="505" y="136" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="31" font-weight="bold" fill="#DB2777">${divText}</text>
  <text x="505" y="166" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="bold" fill="#7C3AED">${disText}</text>
  <line x1="452" y1="180" x2="558" y2="180" stroke="#F472B6" stroke-width="2.5" stroke-dasharray="5 4"/>
  <rect x="448" y="192" width="114" height="42" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
  <text x="505" y="218" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="bold" fill="#B45309">${rightHint}</text>
</svg>`;
}

function main() {
  const specFile = process.argv[2];
  if (!specFile) {
    console.error('Usage: node scripts/generate_kids_svg.js <spec.json>');
    process.exit(1);
  }

  const resolvedSpec = path.resolve(process.cwd(), specFile);
  if (!fs.existsSync(resolvedSpec)) {
    console.error(`Spec file not found: ${resolvedSpec}`);
    process.exit(1);
  }

  const specData = JSON.parse(fs.readFileSync(resolvedSpec, 'utf8'));
  const questions = Array.isArray(specData) ? specData : (specData.questions || []);
  const outDir = path.resolve(process.cwd(), specData.outDir || 'frontend/public/images/lop1/generated');

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const generatedFiles = [];
  questions.forEach(q => {
    const filename = q.filename || `q${String(q.idx || 1).padStart(2, '0')}.svg`;
    const targetPath = path.join(outDir, filename);
    fs.writeFileSync(targetPath, buildQuestionSvg(q), 'utf8');
    generatedFiles.push(targetPath);
  });

  console.log(`✅ Generated ${generatedFiles.length} kids SVGs in ${outDir}`);

  // Run verify-svg on generated files
  const verifyScript = path.resolve(__dirname, 'verify-svg.js');
  if (fs.existsSync(verifyScript) && generatedFiles.length > 0) {
    console.log('🔍 Running verify-svg on generated SVGs...');
    const sample = generatedFiles[0];
    const previewPng = '/tmp/opencode/kids_svg_preview.png';
    try {
      execSync(`node "${verifyScript}" "${sample}" "${previewPng}"`, { stdio: 'inherit' });
      console.log(`✅ Visual verification preview generated at ${previewPng}`);
    } catch (err) {
      console.warn(`⚠️ Warning: verify-svg failed on sample: ${err.message}`);
    }
  }
}

if (require.main === module) {
  main();
}

module.exports = { buildQuestionSvg, princessChar, sparkle };
