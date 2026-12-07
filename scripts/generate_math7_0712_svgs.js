#!/usr/bin/env node
/**
 * Academic Light SVG Generator for Keithley Lake - Grade 7 Math (07 Dec 2026)
 * Topic: Spotting Hidden (Unmarked) Facts in Congruent Triangles (SSS/SAS/ASA) & Chapter 4 Review (L12-L16)
 * All diagrams intentionally leave the hidden fact UNMARKED to train visual & logical deduction.
 */
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/geometry');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const BG = '#FFFFFF';
const BORDER = '#E2E8F0';
const INK = '#0F172A';
const MUTED = '#475569';
const BLUE = '#2563EB';
const BLUE_SOFT = 'rgba(37, 99, 235, 0.12)';
const ORANGE = '#EA580C';
const ORANGE_SOFT = 'rgba(234, 88, 12, 0.12)';
const EMERALD = '#059669';
const ROSE = '#E11D48';

function escapeXml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function wrapSvg(body, subtitle = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 320" width="100%" height="auto">
  <rect x="2" y="2" width="536" height="316" rx="14" fill="${BG}" stroke="${BORDER}" stroke-width="2"/>
  ${subtitle ? `<text x="270" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="${MUTED}">${escapeXml(subtitle)}</text>` : ''}
  ${body}
</svg>\n`;
}

function dot(x, y, fill = INK) {
  return `<circle cx="${x}" cy="${y}" r="4" fill="${fill}"/>`;
}

function label(x, y, text, { anchor = 'middle', fill = INK, size = 16, weight = 700 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${escapeXml(text)}</text>`;
}

function line(x1, y1, x2, y2, { stroke = INK, width = 2.5, dash = '' } = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}

function tickMarks(x1, y1, x2, y2, count = 1, stroke = BLUE) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const tickLen = 7;
  const spacing = 5;
  let out = '';
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * spacing;
    const cx = mx + ux * offset;
    const cy = my + uy * offset;
    out += `<line x1="${(cx - nx * tickLen).toFixed(1)}" y1="${(cy - ny * tickLen).toFixed(1)}" x2="${(cx + nx * tickLen).toFixed(1)}" y2="${(cy + ny * tickLen).toFixed(1)}" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  return out;
}

function rightAngle(vx, vy, ax, ay, bx, by, size = 13, stroke = BLUE) {
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const uax = ((ax - vx) / la) * size;
  const uay = ((ay - vy) / la) * size;
  const ubx = ((bx - vx) / lb) * size;
  const uby = ((by - vy) / lb) * size;
  const p1x = vx + uax, p1y = vy + uay;
  const p2x = vx + uax + ubx, p2y = vy + uay + uby;
  const p3x = vx + ubx, p3y = vy + uby;
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)} L ${p3x.toFixed(1)} ${p3y.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
}

function angleArc(vx, vy, ax, ay, bx, by, r = 26, { stroke = BLUE, fill = BLUE_SOFT, double = false } = {}) {
  const a1 = Math.atan2(ay - vy, ax - vx);
  const a2 = Math.atan2(by - vy, bx - vx);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweep = diff >= 0 ? 1 : 0;
  const x1 = vx + r * Math.cos(a1), y1 = vy + r * Math.sin(a1);
  const x2 = vx + r * Math.cos(a2), y2 = vy + r * Math.sin(a2);
  let s = `<path d="M ${vx} ${vy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="none"/>`;
  s += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
  if (double) {
    const r2 = r + 5;
    const x1b = vx + r2 * Math.cos(a1), y1b = vy + r2 * Math.sin(a1);
    const x2b = vx + r2 * Math.cos(a2), y2b = vy + r2 * Math.sin(a2);
    s += `<path d="M ${x1b.toFixed(1)} ${y1b.toFixed(1)} A ${r2} ${r2} 0 0 ${sweep} ${x2b.toFixed(1)} ${y2b.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="1.8"/>`;
  }
  return s;
}

function parallelArrow(x1, y1, x2, y2, stroke = ORANGE) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  const tipX = mx + ux * 5, tipY = my + uy * 5;
  const b1x = mx - ux * 6 + nx * 6, b1y = my - uy * 6 + ny * 6;
  const b2x = mx - ux * 6 - nx * 6, b2y = my - uy * 6 - ny * 6;
  return `<path d="M ${b1x.toFixed(1)} ${b1y.toFixed(1)} L ${tipX.toFixed(1)} ${tipY.toFixed(1)} L ${b2x.toFixed(1)} ${b2y.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
}

const diagrams = {
  // 1. Shared Side (SSS) — AB = AD (1 tick), CB = CD (2 ticks), AC is UNMARKED!
  'math7_0712_shared_side_sss.svg': wrapSvg(`
    ${line(130, 165, 290, 65)}
    ${line(290, 65, 420, 165)}
    ${line(420, 165, 290, 265)}
    ${line(290, 265, 130, 165)}
    ${line(130, 165, 420, 165, { stroke: INK, width: 2.5 })}
    ${tickMarks(130, 165, 290, 65, 1)}
    ${tickMarks(130, 165, 290, 265, 1)}
    ${tickMarks(290, 65, 420, 165, 2)}
    ${tickMarks(290, 265, 420, 165, 2)}
    ${dot(130, 165)}${dot(290, 65)}${dot(420, 165)}${dot(290, 265)}
    ${label(112, 165, 'A', { anchor: 'end' })}
    ${label(290, 48, 'B')}
    ${label(438, 165, 'C', { anchor: 'start' })}
    ${label(290, 284, 'D')}
    ${label(270, 303, 'Given: AB = AD and CB = CD (Find the 3rd equal side!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #1: Unmarked Shared Side'),

  // 2. Vertical Angles (SAS) — OA = OD (1 tick), OB = OC (2 ticks), vertical angles at O UNMARKED!
  'math7_0712_vertical_sas.svg': wrapSvg(`
    ${line(120, 80, 420, 245)}
    ${line(120, 245, 420, 80)}
    ${line(120, 80, 120, 245)}
    ${line(420, 80, 420, 245)}
    ${tickMarks(120, 80, 270, 162.5, 1)}
    ${tickMarks(270, 162.5, 420, 245, 1)}
    ${tickMarks(120, 245, 270, 162.5, 2)}
    ${tickMarks(270, 162.5, 420, 80, 2)}
    ${dot(120, 80)}${dot(120, 245)}${dot(270, 162.5)}${dot(420, 80)}${dot(420, 245)}
    ${label(106, 76, 'A', { anchor: 'end' })}
    ${label(106, 250, 'B', { anchor: 'end' })}
    ${label(270, 134, 'O')}
    ${label(434, 76, 'C', { anchor: 'start' })}
    ${label(434, 250, 'D', { anchor: 'start' })}
    ${label(270, 294, 'Given: OA = OD and OB = OC (Angles at O are NOT marked)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #2: Unmarked Vertical Angles (X-Shape)'),

  // 3. Shared Angle (SAS) — Overlapping triangles ABE and ACD; AB = AC (1 tick), AE = AD (2 ticks), Angle A UNMARKED!
  'math7_0712_shared_angle_sas.svg': wrapSvg(`
    ${line(270, 58, 125, 265)}
    ${line(270, 58, 415, 265)}
    ${line(197, 161, 415, 265)}
    ${line(343, 161, 125, 265)}
    ${tickMarks(270, 58, 197, 161, 1)}
    ${tickMarks(270, 58, 343, 161, 1)}
    ${tickMarks(197, 161, 125, 265, 2)}
    ${tickMarks(343, 161, 415, 265, 2)}
    ${dot(270, 58)}${dot(197, 161)}${dot(343, 161)}${dot(125, 265)}${dot(415, 265)}
    ${label(270, 42, 'A')}
    ${label(178, 155, 'D', { anchor: 'end' })}
    ${label(362, 155, 'E', { anchor: 'start' })}
    ${label(110, 272, 'B', { anchor: 'end' })}
    ${label(430, 272, 'C', { anchor: 'start' })}
    ${label(270, 296, 'Given: AD = AE and AB = AC (Compare △ABE and △ACD)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #3: Unmarked Shared Angle at A'),

  // 4. Hidden by Words (Midpoint & Bisector) — No ticks on MB, MC!
  'math7_0712_midpoint_bisector.svg': wrapSvg(`
    ${line(270, 62, 130, 255)}
    ${line(270, 62, 410, 255)}
    ${line(130, 255, 410, 255)}
    ${line(270, 62, 270, 255)}
    ${tickMarks(270, 62, 130, 255, 1)}
    ${tickMarks(270, 62, 410, 255, 1)}
    ${dot(270, 62)}${dot(130, 255)}${dot(410, 255)}${dot(270, 255)}
    ${label(270, 44, 'A')}
    ${label(114, 260, 'B', { anchor: 'end' })}
    ${label(426, 260, 'C', { anchor: 'start' })}
    ${label(270, 274, 'M')}
    ${label(270, 298, 'Text says: "M is the midpoint of BC" (No ticks drawn on MB, MC!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #4: Equalities Hidden in Words'),

  // 5. Parallel Lines Z-Angles (ASA/SAS) — AB || CD and AD || BC with diagonal AC (NO angle arcs drawn!)
  'math7_0712_parallel_z_asa.svg': wrapSvg(`
    ${line(170, 82, 410, 82)}
    ${line(130, 238, 370, 238)}
    ${line(170, 82, 130, 238)}
    ${line(410, 82, 370, 238)}
    ${line(170, 82, 370, 238)}
    ${parallelArrow(170, 82, 410, 82, ORANGE)}
    ${parallelArrow(130, 238, 370, 238, ORANGE)}
    ${tickMarks(170, 82, 410, 82, 1)}
    ${tickMarks(130, 238, 370, 238, 1)}
    ${dot(170, 82)}${dot(410, 82)}${dot(370, 238)}${dot(130, 238)}
    ${label(158, 72, 'A', { anchor: 'end' })}
    ${label(424, 72, 'B', { anchor: 'start' })}
    ${label(384, 246, 'C', { anchor: 'start' })}
    ${label(116, 246, 'D', { anchor: 'end' })}
    ${label(270, 288, 'Given: AB ∥ CD and AB = CD (Look for Z-angles + shared AC!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #5: Parallel Lines (Alternate Interior Z-Angles)'),

  // 6. Hidden 3rd Angle via 180° Sum (L12 + ASA)
  'math7_0712_calc_third_angle.svg': wrapSvg(`
    <!-- Left triangle ABC: A=52°, B=68°, C=? (60°), BC = 6 cm -->
    ${line(55, 245, 225, 245)}
    ${line(55, 245, 150, 92)}
    ${line(150, 92, 225, 245)}
    ${angleArc(150, 92, 55, 245, 225, 245, 26)}
    ${angleArc(55, 245, 225, 245, 150, 92, 28, { double: true })}
    ${dot(150, 92)}${dot(55, 245)}${dot(225, 245)}
    ${label(150, 74, 'A')}${label(42, 250, 'B', { anchor: 'end' })}${label(238, 250, 'C', { anchor: 'start' })}
    ${label(148, 134, '52°', { size: 13, fill: BLUE })}
    ${label(98, 228, '68°', { size: 13, fill: BLUE })}
    ${label(198, 228, '?', { size: 14, fill: ORANGE })}
    ${label(140, 265, '6 cm', { size: 13, fill: INK })}

    <!-- Right triangle DEF: D=52°, F=60°, E=? (68°), EF = 6 cm -->
    ${line(315, 245, 485, 245)}
    ${line(315, 245, 410, 92)}
    ${line(410, 92, 485, 245)}
    ${angleArc(410, 92, 315, 245, 485, 245, 26)}
    ${angleArc(485, 245, 410, 92, 315, 245, 28, { stroke: EMERALD, fill: 'rgba(5,150,105,0.12)' })}
    ${dot(410, 92)}${dot(315, 245)}${dot(485, 245)}
    ${label(410, 74, 'D')}${label(302, 250, 'E', { anchor: 'end' })}${label(498, 250, 'F', { anchor: 'start' })}
    ${label(408, 134, '52°', { size: 13, fill: BLUE })}
    ${label(355, 228, '?', { size: 14, fill: ORANGE })}
    ${label(446, 228, '60°', { size: 13, fill: EMERALD })}
    ${label(400, 265, '6 cm', { size: 13, fill: INK })}
    ${label(270, 296, 'Use Angle Sum = 180° to uncover the hidden equal angles!', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact #6: Calculate the 3rd Angle (Lesson 12 + ASA)'),

  // 7. Right Triangle Hidden Hypotenuse (HL - L15)
  'math7_0712_right_hidden_hl.svg': wrapSvg(`
    ${line(130, 230, 410, 230)}
    ${line(130, 230, 200, 95)}
    ${line(200, 95, 410, 230)}
    ${line(130, 230, 340, 95)}
    ${line(340, 95, 410, 230)}
    ${rightAngle(200, 95, 130, 230, 410, 230, 14, BLUE)}
    ${rightAngle(340, 95, 130, 230, 410, 230, 14, BLUE)}
    ${tickMarks(130, 230, 200, 95, 1)}
    ${tickMarks(410, 230, 340, 95, 1)}
    ${dot(130, 230)}${dot(410, 230)}${dot(200, 95)}${dot(340, 95)}
    ${label(116, 236, 'B', { anchor: 'end' })}
    ${label(424, 236, 'C', { anchor: 'start' })}
    ${label(194, 78, 'E')}
    ${label(346, 78, 'F')}
    ${label(270, 272, 'Given: ∠BEC = ∠CFB = 90° and BE = CF (Look at base BC!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 15: Right Triangles with Unmarked Shared Hypotenuse (HL)'),

  // 8. Right Triangle Hidden Shared Leg (LA / LL - L15)
  'math7_0712_right_hidden_la.svg': wrapSvg(`
    ${line(270, 65, 135, 245)}
    ${line(270, 65, 405, 245)}
    ${line(135, 245, 405, 245)}
    ${line(270, 65, 270, 245)}
    ${rightAngle(270, 245, 270, 65, 405, 245, 13, BLUE)}
    ${angleArc(270, 65, 135, 245, 270, 245, 30)}
    ${angleArc(270, 65, 270, 245, 405, 245, 30)}
    ${dot(270, 65)}${dot(135, 245)}${dot(405, 245)}${dot(270, 245)}
    ${label(270, 47, 'A')}
    ${label(120, 250, 'B', { anchor: 'end' })}
    ${label(420, 250, 'C', { anchor: 'start' })}
    ${label(270, 266, 'H')}
    ${label(270, 294, 'Given: AH ⊥ BC and ∠BAH = ∠CAH (AH is the unmarked shared leg!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 15: Right Triangles with Shared Leg (LA)'),

  // 9. Isosceles Triangle Hidden Base Angles (L16)
  'math7_0712_isosceles_hidden_base.svg': wrapSvg(`
    ${line(270, 58, 125, 245)}
    ${line(270, 58, 415, 245)}
    ${line(125, 245, 415, 245)}
    ${line(270, 58, 210, 245)}
    ${line(270, 58, 330, 245)}
    ${tickMarks(270, 58, 125, 245, 1)}
    ${tickMarks(270, 58, 415, 245, 1)}
    ${tickMarks(125, 245, 210, 245, 2)}
    ${tickMarks(330, 245, 415, 245, 2)}
    ${dot(270, 58)}${dot(125, 245)}${dot(415, 245)}${dot(210, 245)}${dot(330, 245)}
    ${label(270, 41, 'A')}
    ${label(110, 250, 'B', { anchor: 'end' })}
    ${label(430, 250, 'C', { anchor: 'start' })}
    ${label(210, 266, 'D')}
    ${label(330, 266, 'E')}
    ${label(270, 294, 'Given: AB = AC and BD = CE (Base angles ∠B and ∠C are hidden!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Isosceles Triangle Hides Equal Base Angles'),

  // 10. Perpendicular Bisector Hidden Equidistant Sides (L16)
  'math7_0712_perp_bisector_hidden.svg': wrapSvg(`
    ${line(125, 190, 415, 190)}
    ${line(270, 55, 270, 285, { stroke: BLUE, width: 2, dash: '6,5' })}
    ${line(270, 88, 125, 190)}
    ${line(270, 88, 415, 190)}
    ${line(270, 262, 125, 190)}
    ${line(270, 262, 415, 190)}
    ${rightAngle(270, 190, 270, 88, 415, 190, 13, BLUE)}
    ${tickMarks(125, 190, 270, 190, 1)}
    ${tickMarks(270, 190, 415, 190, 1)}
    ${dot(125, 190)}${dot(415, 190)}${dot(270, 190)}${dot(270, 88)}${dot(270, 262)}
    ${label(110, 190, 'P', { anchor: 'end' })}
    ${label(430, 190, 'Q', { anchor: 'start' })}
    ${label(284, 206, 'O')}
    ${label(286, 84, 'M', { anchor: 'start' })}
    ${label(286, 266, 'N', { anchor: 'start' })}
    ${label(286, 56, 'd', { anchor: 'start', fill: BLUE })}
    ${label(270, 300, 'Line d is the perpendicular bisector of PQ (MP=MQ & NP=NQ hidden!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Perpendicular Bisector Hides Equal Distances'),

  // 11. SAS (Valid) vs SSA (Trap!) Side-by-Side
  'math7_0712_trap_ssa_vs_sas.svg': wrapSvg(`
    <!-- Left Panel: SAS (Valid) -->
    <rect x="22" y="42" width="238" height="232" rx="10" fill="#FAF9F6" stroke="#A7F3D0" stroke-width="1.5"/>
    ${label(141, 60, 'VALID: SAS (Included Angle)', { size: 13, fill: EMERALD, weight: 700 })}
    ${line(52, 232, 228, 232)}
    ${line(52, 232, 118, 108)}
    ${line(118, 108, 228, 232)}
    ${tickMarks(52, 232, 118, 108, 1)}
    ${tickMarks(52, 232, 228, 232, 2)}
    ${angleArc(52, 232, 228, 232, 118, 108, 28, { stroke: EMERALD, fill: 'rgba(5,150,105,0.16)' })}
    ${dot(52, 232)}${dot(118, 108)}${dot(228, 232)}
    ${label(44, 245, 'B')}${label(118, 92, 'A')}${label(236, 245, 'C')}
    ${label(141, 258, 'Angle B sits BETWEEN AB & BC', { size: 11, fill: EMERALD, weight: 600 })}

    <!-- Right Panel: SSA (Invalid Trap) -->
    <rect x="280" y="42" width="238" height="232" rx="10" fill="#FAF9F6" stroke="#FECDD3" stroke-width="1.5"/>
    ${label(399, 60, 'TRAP: SSA (Not Included!)', { size: 13, fill: ROSE, weight: 700 })}
    ${line(310, 232, 486, 232)}
    ${line(310, 232, 376, 108)}
    ${line(376, 108, 486, 232)}
    ${tickMarks(310, 232, 376, 108, 1)}
    ${tickMarks(376, 108, 486, 232, 2)}
    ${angleArc(310, 232, 486, 232, 376, 108, 28, { stroke: ROSE, fill: 'rgba(225,29,72,0.14)' })}
    ${dot(310, 232)}${dot(376, 108)}${dot(486, 232)}
    ${label(302, 245, 'E')}${label(376, 92, 'D')}${label(494, 245, 'F')}
    ${label(399, 258, 'Angle E is NOT between DE & DF', { size: 11, fill: ROSE, weight: 600 })}
    ${label(270, 296, 'Always check that the angle sits BETWEEN the two equal sides for SAS!', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Watch Out: SAS (Valid) vs. SSA (Invalid)'),

  // 12. Chapter 4 Mixed Guided Proof — Triangle ABC, M midpoint of BC, extend AM to D so MD = MA
  'math7_0712_ch4_mixed_proof.svg': wrapSvg(`
    ${line(130, 82, 130, 238)}
    ${line(130, 82, 390, 82, { stroke: MUTED, width: 1.8, dash: '5,5' })}
    ${line(130, 238, 390, 238)}
    ${line(390, 82, 390, 238)}
    ${line(130, 82, 390, 238)}
    ${line(130, 238, 390, 82)}
    ${tickMarks(130, 82, 260, 160, 1)}
    ${tickMarks(260, 160, 390, 238, 1)}
    ${tickMarks(130, 238, 260, 160, 2)}
    ${tickMarks(260, 160, 390, 82, 2)}
    ${dot(130, 82)}${dot(130, 238)}${dot(260, 160)}${dot(390, 82)}${dot(390, 238)}
    ${label(114, 78, 'A', { anchor: 'end' })}
    ${label(114, 244, 'B', { anchor: 'end' })}
    ${label(260, 132, 'M')}
    ${label(406, 78, 'C', { anchor: 'start' })}
    ${label(406, 244, 'D', { anchor: 'start' })}
    ${label(270, 286, 'M is the midpoint of both AD and BC. Prove △AMB = △DMC.', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Chapter 4 Guided Proof: Midpoint + Vertical Angles'),

  // 13. Q08 & Q09: Angle bisector AD of angle BAC (NO angle arcs drawn at A!)
  'math7_0712_q08_bisector.svg': wrapSvg(`
    ${line(270, 62, 130, 252)}
    ${line(270, 62, 410, 252)}
    ${line(130, 252, 410, 252)}
    ${line(270, 62, 270, 252)}
    ${tickMarks(270, 62, 130, 252, 1)}
    ${tickMarks(270, 62, 410, 252, 1)}
    ${dot(270, 62)}${dot(130, 252)}${dot(410, 252)}${dot(270, 252)}
    ${label(270, 44, 'A')}
    ${label(114, 256, 'B', { anchor: 'end' })}
    ${label(426, 256, 'C', { anchor: 'start' })}
    ${label(270, 272, 'D')}
    ${label(270, 297, 'Text says: "AD is the angle bisector of ∠BAC" (Angles at A unmarked!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden in Words: Angle Bisector AD'),

  // 14. Q10: AH perp BC at H and HB = HC (NO right-angle box drawn!)
  'math7_0712_q10_perp_leg.svg': wrapSvg(`
    ${line(270, 62, 130, 250)}
    ${line(270, 62, 410, 250)}
    ${line(130, 250, 410, 250)}
    ${line(270, 62, 270, 250)}
    ${tickMarks(130, 250, 270, 250, 1)}
    ${tickMarks(270, 250, 410, 250, 1)}
    ${dot(270, 62)}${dot(130, 250)}${dot(410, 250)}${dot(270, 250)}
    ${label(270, 44, 'A')}
    ${label(114, 255, 'B', { anchor: 'end' })}
    ${label(426, 255, 'C', { anchor: 'start' })}
    ${label(270, 270, 'H')}
    ${label(270, 296, 'Text says: "AH ⊥ BC at H" and HB = HC (90° box unmarked!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden in Words: Perpendicularity (AH ⊥ BC)'),

  // 15. Q15: Exterior angle of MNP at P
  'math7_0712_q15_exterior_mnp.svg': wrapSvg(`
    ${line(110, 240, 455, 240)}
    ${line(110, 240, 215, 82)}
    ${line(215, 82, 345, 240)}
    ${angleArc(215, 82, 110, 240, 345, 240, 28)}
    ${angleArc(110, 240, 345, 240, 215, 82, 30, { double: true })}
    ${angleArc(345, 240, 455, 240, 215, 82, 32, { stroke: ORANGE, fill: ORANGE_SOFT })}
    ${dot(215, 82)}${dot(110, 240)}${dot(345, 240)}
    ${label(215, 64, 'M')}
    ${label(94, 245, 'N', { anchor: 'end' })}
    ${label(345, 260, 'P')}
    ${label(468, 245, 'x', { anchor: 'start', fill: MUTED })}
    ${label(208, 128, '46°', { size: 13, fill: BLUE })}
    ${label(158, 224, '79°', { size: 13, fill: BLUE })}
    ${label(392, 220, '?', { size: 16, fill: ORANGE })}
    ${label(270, 294, 'Exterior Angle = Sum of the two non-adjacent interior angles', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12: Exterior Angle at Vertex P'),

  // 16. Q17: SSA Trap PQR vs XYZ
  'math7_0712_q17_ssa_pqr_xyz.svg': wrapSvg(`
    ${line(55, 240, 230, 240)}${line(55, 240, 125, 92)}${line(125, 92, 230, 240)}
    ${tickMarks(55, 240, 125, 92, 1)}${tickMarks(125, 92, 230, 240, 2)}
    ${angleArc(55, 240, 230, 240, 125, 92, 28, { stroke: ROSE, fill: 'rgba(225,29,72,0.14)' })}
    ${dot(125, 92)}${dot(55, 240)}${dot(230, 240)}
    ${label(125, 74, 'P')}${label(41, 246, 'Q', { anchor: 'end' })}${label(244, 246, 'R', { anchor: 'start' })}

    ${line(310, 240, 485, 240)}${line(310, 240, 380, 92)}${line(380, 92, 485, 240)}
    ${tickMarks(310, 240, 380, 92, 1)}${tickMarks(380, 92, 485, 240, 2)}
    ${angleArc(310, 240, 485, 240, 380, 92, 28, { stroke: ROSE, fill: 'rgba(225,29,72,0.14)' })}
    ${dot(380, 92)}${dot(310, 240)}${dot(485, 240)}
    ${label(380, 74, 'X')}${label(296, 246, 'Y', { anchor: 'end' })}${label(499, 246, 'Z', { anchor: 'start' })}
    ${label(270, 288, 'Given: PQ = XY, PR = XZ, and ∠Q = ∠Y (Check if angle is included!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Watch Out: Check Included Angle Position'),

  // 17. Q18: ASA pair ABC and DEF (angles A=D and B=E marked)
  'math7_0712_q18_asa_pair.svg': wrapSvg(`
    ${line(55, 240, 225, 240)}${line(55, 240, 130, 92)}${line(130, 92, 225, 240)}
    ${angleArc(130, 92, 55, 240, 225, 240, 26)}
    ${angleArc(55, 240, 225, 240, 130, 92, 28, { double: true })}
    ${dot(130, 92)}${dot(55, 240)}${dot(225, 240)}
    ${label(130, 74, 'A')}${label(41, 245, 'B', { anchor: 'end' })}${label(239, 245, 'C', { anchor: 'start' })}

    ${line(315, 240, 485, 240)}${line(315, 240, 390, 92)}${line(390, 92, 485, 240)}
    ${angleArc(390, 92, 315, 240, 485, 240, 26)}
    ${angleArc(315, 240, 485, 240, 390, 92, 28, { double: true })}
    ${dot(390, 92)}${dot(315, 240)}${dot(485, 240)}
    ${label(390, 74, 'D')}${label(301, 245, 'E', { anchor: 'end' })}${label(499, 245, 'F', { anchor: 'start' })}
    ${label(270, 288, 'Given ∠A = ∠D and ∠B = ∠E. Which side sits BETWEEN them for ASA?', { size: 12, fill: MUTED, weight: 600 })}
  `, 'ASA Condition: Find the Included Side'),

  // 18. Q19: Congruent ABC = MNP with measurements
  'math7_0712_q19_congruent_mnp.svg': wrapSvg(`
    ${line(55, 238, 225, 238)}${line(55, 238, 120, 94)}${line(120, 94, 225, 238)}
    ${angleArc(225, 238, 120, 94, 55, 238, 28)}
    ${dot(120, 94)}${dot(55, 238)}${dot(225, 238)}
    ${label(120, 76, 'A')}${label(41, 243, 'B', { anchor: 'end' })}${label(239, 243, 'C', { anchor: 'start' })}
    ${label(68, 158, '5 cm', { size: 13, fill: BLUE })}
    ${label(140, 258, '7 cm', { size: 13, fill: BLUE })}
    ${label(184, 222, '42°', { size: 13, fill: BLUE })}

    ${line(315, 238, 485, 238)}${line(315, 238, 380, 94)}${line(380, 94, 485, 238)}
    ${dot(380, 94)}${dot(315, 238)}${dot(485, 238)}
    ${label(380, 76, 'M')}${label(301, 243, 'N', { anchor: 'end' })}${label(499, 243, 'P', { anchor: 'start' })}
    ${label(400, 260, '△ABC = △MNP', { size: 13, fill: MUTED })}
    ${label(270, 294, 'Match vertices strictly: A ↔ M, B ↔ N, C ↔ P', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Vertex Order: Corresponding Parts of △ABC = △MNP'),

  // 19. Q25: Isosceles ABC with vertex A = 36°
  'math7_0712_q25_isosceles_36.svg': wrapSvg(`
    ${line(270, 62, 165, 255)}${line(270, 62, 375, 255)}${line(165, 255, 375, 255)}
    ${tickMarks(270, 62, 165, 255, 1)}${tickMarks(270, 62, 375, 255, 1)}
    ${angleArc(270, 62, 165, 255, 375, 255, 28)}
    ${angleArc(165, 255, 375, 255, 270, 62, 26, { stroke: ORANGE, fill: ORANGE_SOFT })}
    ${dot(270, 62)}${dot(165, 255)}${dot(375, 255)}
    ${label(270, 44, 'A')}${label(149, 258, 'B', { anchor: 'end' })}${label(391, 258, 'C', { anchor: 'start' })}
    ${label(270, 110, '36°', { size: 14, fill: BLUE })}
    ${label(205, 238, '?', { size: 15, fill: ORANGE })}
    ${label(270, 294, 'Isosceles △ABC (AB = AC): Base angles ∠B and ∠C are equal', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Calculate Base Angle from Vertex Angle'),

  // 20. Q26: Isosceles with 60° angle and side 7 cm
  'math7_0712_q26_equilateral_60.svg': wrapSvg(`
    ${line(270, 72, 165, 252)}${line(270, 72, 375, 252)}${line(165, 252, 375, 252)}
    ${tickMarks(270, 72, 165, 252, 1)}${tickMarks(270, 72, 375, 252, 1)}
    ${angleArc(165, 252, 375, 252, 270, 72, 28)}
    ${dot(270, 72)}${dot(165, 252)}${dot(375, 252)}
    ${label(270, 54, 'A')}${label(149, 256, 'B', { anchor: 'end' })}${label(391, 256, 'C', { anchor: 'start' })}
    ${label(206, 236, '60°', { size: 13, fill: BLUE })}
    ${label(270, 272, '7 cm', { size: 14, fill: INK })}
    ${label(270, 298, 'An isosceles triangle with a 60° angle is always equilateral!', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Special Equilateral Triangle'),

  // 21. Q27: Algebraic angles 2x, 3x, 4x
  'math7_0712_q27_alg_234x.svg': wrapSvg(`
    ${line(130, 245, 410, 245)}${line(130, 245, 295, 75)}${line(295, 75, 410, 245)}
    ${angleArc(295, 75, 130, 245, 410, 245, 28)}
    ${angleArc(130, 245, 410, 245, 295, 75, 32)}
    ${angleArc(410, 245, 295, 75, 130, 245, 28)}
    ${dot(295, 75)}${dot(130, 245)}${dot(410, 245)}
    ${label(295, 57, 'A')}${label(114, 250, 'B', { anchor: 'end' })}${label(426, 250, 'C', { anchor: 'start' })}
    ${label(292, 118, '2x', { size: 14, fill: BLUE })}
    ${label(182, 228, '3x', { size: 14, fill: BLUE })}
    ${label(372, 228, '4x', { size: 14, fill: BLUE })}
    ${label(270, 290, 'Set ∠A + ∠B + ∠C = 180° to solve for x', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12: Triangle Angle Sum Equation'),

  // 22. Q29: Shared side QS unmarked, PQ = RQ, angle PQS = RQS
  'math7_0712_q29_shared_qs.svg': wrapSvg(`
    ${line(130, 165, 290, 68)}${line(290, 68, 415, 165)}${line(415, 165, 290, 262)}${line(290, 262, 130, 165)}
    ${line(130, 165, 415, 165)}
    ${tickMarks(130, 165, 290, 68, 1)}${tickMarks(130, 165, 290, 262, 1)}
    ${angleArc(130, 165, 415, 165, 290, 68, 32)}
    ${angleArc(130, 165, 290, 262, 415, 165, 32)}
    ${dot(130, 165)}${dot(290, 68)}${dot(415, 165)}${dot(290, 262)}
    ${label(112, 165, 'Q', { anchor: 'end' })}${label(290, 50, 'P')}${label(433, 165, 'S', { anchor: 'start' })}${label(290, 280, 'R')}
    ${label(270, 302, 'Given: PQ = RQ and ∠PQS = ∠RQS (Look for the unmarked shared side!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Fact: Unmarked Shared Side QS'),

  // 23. Q30: Segments EF and GH cross at midpoint I (NO ticks or arcs!)
  'math7_0712_q30_intersect_i.svg': wrapSvg(`
    ${line(125, 82, 415, 245)}${line(125, 245, 415, 82)}
    ${line(125, 82, 125, 245)}${line(415, 82, 415, 245)}
    ${dot(125, 82)}${dot(125, 245)}${dot(270, 163.5)}${dot(415, 82)}${dot(415, 245)}
    ${label(110, 78, 'E', { anchor: 'end' })}${label(110, 250, 'G', { anchor: 'end' })}
    ${label(270, 134, 'I')}
    ${label(430, 78, 'H', { anchor: 'start' })}${label(430, 250, 'F', { anchor: 'start' })}
    ${label(270, 292, 'Text says: "I is the midpoint of both EF and GH" (No markers drawn!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Double Hidden Clue: Midpoint + Vertical Angles'),

  // 24. Q31 & Q32: Two sides AB=DE and BC=EF marked
  'math7_0712_q31_two_sides.svg': wrapSvg(`
    ${line(55, 238, 225, 238)}${line(55, 238, 125, 92)}${line(125, 92, 225, 238)}
    ${tickMarks(55, 238, 125, 92, 1)}${tickMarks(55, 238, 225, 238, 2)}
    ${dot(125, 92)}${dot(55, 238)}${dot(225, 238)}
    ${label(125, 74, 'A')}${label(41, 244, 'B', { anchor: 'end' })}${label(239, 244, 'C', { anchor: 'start' })}

    ${line(315, 238, 485, 238)}${line(315, 238, 385, 92)}${line(385, 92, 485, 238)}
    ${tickMarks(315, 238, 385, 92, 1)}${tickMarks(315, 238, 485, 238, 2)}
    ${dot(385, 92)}${dot(315, 238)}${dot(485, 238)}
    ${label(385, 74, 'D')}${label(301, 244, 'E', { anchor: 'end' })}${label(499, 244, 'F', { anchor: 'start' })}
    ${label(270, 288, 'Given: AB = DE and BC = EF. Which 3rd fact completes SAS or SSS?', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Missing Fact: Complete SAS or SSS'),

  // 25. Q33: Parallelogram ABCD with AB || CD and AD || BC, diagonal BD unmarked
  'math7_0712_q33_parallelogram_bd.svg': wrapSvg(`
    ${line(165, 82, 415, 82)}${line(125, 238, 375, 238)}
    ${line(165, 82, 125, 238)}${line(415, 82, 375, 238)}
    ${line(415, 82, 125, 238)}
    ${parallelArrow(165, 82, 415, 82, ORANGE)}${parallelArrow(125, 238, 375, 238, ORANGE)}
    ${parallelArrow(125, 238, 165, 82, BLUE)}${parallelArrow(375, 238, 415, 82, BLUE)}
    ${dot(165, 82)}${dot(415, 82)}${dot(375, 238)}${dot(125, 238)}
    ${label(152, 72, 'A', { anchor: 'end' })}${label(429, 72, 'B', { anchor: 'start' })}
    ${label(389, 246, 'C', { anchor: 'start' })}${label(111, 246, 'D', { anchor: 'end' })}
    ${label(270, 288, 'Given: AB ∥ CD and AD ∥ BC (Find Z-angles + shared diagonal BD!)', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Hidden Facts: Two Parallel Pairs & Shared Diagonal BD'),

  // 26. Q36: Right triangle ABC, A=90°, B=37°
  'math7_0712_q36_right_37.svg': wrapSvg(`
    ${line(150, 78, 150, 248)}${line(150, 248, 400, 248)}${line(150, 78, 400, 248)}
    ${rightAngle(150, 248, 150, 78, 400, 248, 15, BLUE)}
    ${angleArc(150, 78, 150, 248, 400, 248, 32)}
    ${angleArc(400, 248, 150, 78, 150, 248, 34, { stroke: ORANGE, fill: ORANGE_SOFT })}
    ${dot(150, 78)}${dot(150, 248)}${dot(400, 248)}
    ${label(136, 72, 'B', { anchor: 'end' })}${label(134, 254, 'A', { anchor: 'end' })}${label(416, 254, 'C', { anchor: 'start' })}
    ${label(176, 128, '37°', { size: 13, fill: BLUE })}
    ${label(346, 230, '?', { size: 15, fill: ORANGE })}
    ${label(270, 290, 'Right triangle (∠A = 90°): Acute angles sum to 90°', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12: Acute Angles in a Right Triangle'),

  // 27. Q37: Obtuse triangle DEF, D=40°, E=100°
  'math7_0712_q37_obtuse_100.svg': wrapSvg(`
    ${line(95, 242, 230, 242)}${line(230, 242, 445, 118)}${line(95, 242, 445, 118)}
    ${angleArc(95, 242, 230, 242, 445, 118, 34)}
    ${angleArc(230, 242, 445, 118, 95, 242, 26)}
    ${dot(95, 242)}${dot(230, 242)}${dot(445, 118)}
    ${label(80, 246, 'D', { anchor: 'end' })}${label(230, 262, 'E')}${label(459, 112, 'F', { anchor: 'start' })}
    ${label(148, 226, '40°', { size: 13, fill: BLUE })}
    ${label(238, 210, '100°', { size: 13, fill: BLUE })}
    ${label(392, 148, '?', { size: 15, fill: ORANGE })}
    ${label(270, 294, 'Find ∠F first, then classify by angles and equal sides', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12 & 16: Classify Triangle DEF'),

  // 28. Q38: Right triangle with 45° angle
  'math7_0712_q38_right_45.svg': wrapSvg(`
    ${line(180, 78, 180, 248)}${line(180, 248, 350, 248)}${line(180, 78, 350, 248)}
    ${rightAngle(180, 248, 180, 78, 350, 248, 15, BLUE)}
    ${angleArc(350, 248, 180, 78, 180, 248, 32)}
    ${dot(180, 78)}${dot(180, 248)}${dot(350, 248)}
    ${label(166, 72, 'C', { anchor: 'end' })}${label(164, 254, 'A', { anchor: 'end' })}${label(366, 254, 'B', { anchor: 'start' })}
    ${label(304, 228, '45°', { size: 13, fill: BLUE })}
    ${label(270, 290, 'Find the other acute angle — what hidden side equality follows?', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Right Triangle with a 45° Angle'),

  // 29. Q39: Isosceles PQR (PQ = PR), base angle Q = 67°
  'math7_0712_q39_isosceles_67.svg': wrapSvg(`
    ${line(270, 62, 165, 252)}${line(270, 62, 375, 252)}${line(165, 252, 375, 252)}
    ${tickMarks(270, 62, 165, 252, 1)}${tickMarks(270, 62, 375, 252, 1)}
    ${angleArc(165, 252, 375, 252, 270, 62, 26)}
    ${angleArc(270, 62, 165, 252, 375, 252, 28, { stroke: ORANGE, fill: ORANGE_SOFT })}
    ${dot(270, 62)}${dot(165, 252)}${dot(375, 252)}
    ${label(270, 44, 'P')}${label(149, 256, 'Q', { anchor: 'end' })}${label(391, 256, 'R', { anchor: 'start' })}
    ${label(208, 236, '67°', { size: 13, fill: BLUE })}
    ${label(270, 110, '?', { size: 15, fill: ORANGE })}
    ${label(270, 294, 'Isosceles △PQR (PQ = PR): Find vertex angle ∠P', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Calculate Vertex Angle from Base Angle'),

  // 30. Q40: Algebraic angles x, x+15°, x+15°
  'math7_0712_q40_alg_x15.svg': wrapSvg(`
    ${line(270, 65, 145, 248)}${line(270, 65, 395, 248)}${line(145, 248, 395, 248)}
    ${angleArc(270, 65, 145, 248, 395, 248, 28)}
    ${angleArc(145, 248, 395, 248, 270, 65, 26)}
    ${angleArc(395, 248, 270, 65, 145, 248, 26)}
    ${dot(270, 65)}${dot(145, 248)}${dot(395, 248)}
    ${label(270, 47, 'A')}${label(129, 252, 'B', { anchor: 'end' })}${label(411, 252, 'C', { anchor: 'start' })}
    ${label(270, 112, 'x', { size: 14, fill: BLUE })}
    ${label(198, 232, 'x+15°', { size: 12, fill: BLUE })}
    ${label(342, 232, 'x+15°', { size: 12, fill: BLUE })}
    ${label(270, 292, 'Sum of interior angles = 180°', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12: Solve for x Using Angle Sum'),

  // 31. Q41: Two right triangles ABC and DEF (HA)
  'math7_0712_q41_right_ha.svg': wrapSvg(`
    ${line(65, 92, 65, 242)}${line(65, 242, 225, 242)}${line(65, 92, 225, 242)}
    ${rightAngle(65, 242, 65, 92, 225, 242, 14, BLUE)}
    ${tickMarks(65, 92, 225, 242, 1)}
    ${angleArc(65, 92, 65, 242, 225, 242, 28)}
    ${dot(65, 92)}${dot(65, 242)}${dot(225, 242)}
    ${label(51, 86, 'B', { anchor: 'end' })}${label(51, 246, 'A', { anchor: 'end' })}${label(239, 246, 'C', { anchor: 'start' })}

    ${line(315, 92, 315, 242)}${line(315, 242, 475, 242)}${line(315, 92, 475, 242)}
    ${rightAngle(315, 242, 315, 92, 475, 242, 14, BLUE)}
    ${tickMarks(315, 92, 475, 242, 1)}
    ${angleArc(315, 92, 315, 242, 475, 242, 28)}
    ${dot(315, 92)}${dot(315, 242)}${dot(475, 242)}
    ${label(301, 86, 'E', { anchor: 'end' })}${label(301, 246, 'D', { anchor: 'end' })}${label(489, 246, 'F', { anchor: 'start' })}
    ${label(270, 288, 'Given: ∠A = ∠D = 90°, hypotenuse BC = EF, and acute ∠B = ∠E', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 15: Right Triangle Congruence'),

  // 32. Q44: Point K equidistant from A and B (KA = KB = 6 cm)
  'math7_0712_q44_equidistant_k.svg': wrapSvg(`
    ${line(130, 232, 410, 232)}
    ${line(270, 88, 130, 232)}${line(270, 88, 410, 232)}
    ${tickMarks(270, 88, 130, 232, 1)}${tickMarks(270, 88, 410, 232, 1)}
    ${dot(270, 88)}${dot(130, 232)}${dot(410, 232)}
    ${label(270, 70, 'K')}
    ${label(114, 238, 'A', { anchor: 'end' })}${label(426, 238, 'B', { anchor: 'start' })}
    ${label(182, 148, '6 cm', { size: 13, fill: BLUE })}
    ${label(358, 148, '6 cm', { size: 13, fill: BLUE })}
    ${label(270, 284, 'Given: KA = KB = 6 cm. What hidden line must pass through K?', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 16: Converse of Perpendicular Bisector'),

  // 33. Q46: Invalid AAA vs SSA reminder
  'math7_0712_q46_aaa_ssa.svg': wrapSvg(`
    <rect x="22" y="44" width="238" height="226" rx="10" fill="#FAF9F6" stroke="#FECDD3" stroke-width="1.5"/>
    ${label(141, 62, 'INVALID: AAA (Same Angles)', { size: 13, fill: ROSE, weight: 700 })}
    ${line(52, 222, 135, 222)}${line(52, 222, 85, 145)}${line(85, 145, 135, 222)}
    ${line(148, 222, 244, 222)}${line(148, 222, 186, 108)}${line(186, 108, 244, 222)}
    ${label(141, 250, 'Same shape, DIFFERENT sizes!', { size: 11, fill: ROSE, weight: 600 })}

    <rect x="280" y="44" width="238" height="226" rx="10" fill="#FAF9F6" stroke="#FECDD3" stroke-width="1.5"/>
    ${label(399, 62, 'INVALID: SSA (Not Included)', { size: 13, fill: ROSE, weight: 700 })}
    ${line(315, 222, 480, 222)}${line(315, 222, 375, 108)}${line(375, 108, 480, 222)}
    ${tickMarks(315, 222, 375, 108, 1)}${tickMarks(375, 108, 480, 222, 2)}
    ${angleArc(315, 222, 480, 222, 375, 108, 26, { stroke: ROSE, fill: 'rgba(225,29,72,0.14)' })}
    ${label(399, 250, 'Angle is NOT between the 2 sides!', { size: 11, fill: ROSE, weight: 600 })}
    ${label(270, 294, 'Only SSS, SAS, ASA (and LL, LA, HA, HL) prove congruence!', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Congruence Rules: Spot the Two Invalid Tests'),

  // 34. Q47: ABC and DEF with 40°, 75°, 65°, 5 cm
  'math7_0712_q47_asa_40_75.svg': wrapSvg(`
    ${line(55, 240, 225, 240)}${line(55, 240, 125, 94)}${line(125, 94, 225, 240)}
    ${angleArc(125, 94, 55, 240, 225, 240, 26)}
    ${angleArc(55, 240, 225, 240, 125, 94, 28, { double: true })}
    ${dot(125, 94)}${dot(55, 240)}${dot(225, 240)}
    ${label(125, 76, 'A')}${label(41, 245, 'B', { anchor: 'end' })}${label(239, 245, 'C', { anchor: 'start' })}
    ${label(125, 134, '40°', { size: 13, fill: BLUE })}
    ${label(98, 222, '75°', { size: 13, fill: BLUE })}
    ${label(72, 158, '5 cm', { size: 13, fill: INK })}

    ${line(315, 240, 485, 240)}${line(315, 240, 385, 94)}${line(385, 94, 485, 240)}
    ${angleArc(385, 94, 315, 240, 485, 240, 26)}
    ${angleArc(485, 240, 385, 94, 315, 240, 28, { stroke: EMERALD, fill: 'rgba(5,150,105,0.12)' })}
    ${dot(385, 94)}${dot(315, 240)}${dot(485, 240)}
    ${label(385, 76, 'D')}${label(301, 245, 'E', { anchor: 'end' })}${label(499, 245, 'F', { anchor: 'start' })}
    ${label(385, 134, '40°', { size: 13, fill: BLUE })}
    ${label(355, 222, '?', { size: 15, fill: ORANGE })}
    ${label(440, 222, '65°', { size: 13, fill: EMERALD })}
    ${label(332, 158, '5 cm', { size: 13, fill: INK })}
    ${label(270, 290, 'Uncover the hidden angle ∠E using 180° sum, then check ASA!', { size: 12, fill: MUTED, weight: 600 })}
  `, 'Lesson 12 + ASA: Find Hidden ∠E First')
};

let count = 0;
for (const [filename, content] of Object.entries(diagrams)) {
  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8');
  count++;
}
console.log(`✅ Generated ${count} Academic Light SVGs in ${OUT_DIR}`);
