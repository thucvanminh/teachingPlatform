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

function wrapSvg(body, subtitle = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 320" width="100%" height="auto">
  <rect x="2" y="2" width="536" height="316" rx="14" fill="${BG}" stroke="${BORDER}" stroke-width="2"/>
  ${subtitle ? `<text x="270" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="${MUTED}">${subtitle}</text>` : ''}
  ${body}
</svg>\n`;
}

function dot(x, y, fill = INK) {
  return `<circle cx="${x}" cy="${y}" r="4" fill="${fill}"/>`;
}

function escapeXml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
  `, 'Chapter 4 Guided Proof: Midpoint + Vertical Angles')
};

let count = 0;
for (const [filename, content] of Object.entries(diagrams)) {
  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8');
  count++;
}
console.log(`✅ Generated ${count} Academic Light SVGs in ${OUT_DIR}`);
