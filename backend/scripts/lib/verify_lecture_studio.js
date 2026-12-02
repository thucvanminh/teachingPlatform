#!/usr/bin/env node
/**
 * Fast, deterministic verifier for interactive lecture studios (chem9 / math7).
 * Checks:
 *  1. JS syntax (node --check)
 *  2. ChemLabCore API calls in lesson.js exist in _shared/chem9-lab/lab-core.js
 *  3. HTML/JS contract:
 *     - Required shared CSS & lab-core.js links present in index.html
 *     - Required DOM IDs referenced in lesson.js exist in index.html
 *     - QUIZ_QUESTIONS uses { q, options: [{ id, text }], correct, exp }
 *     - Shared style.css keeps .callout-box { display: block } by default
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const studioDir = path.resolve(process.argv[2] || '');
const htmlPath = path.join(studioDir, 'index.html');
if (!studioDir || !fs.existsSync(htmlPath)) {
  console.error('Usage: node verify_lecture_studio.js <frontend/public/lectures/<slug>>');
  process.exit(1);
}

const publicRoot = path.resolve(studioDir, '../..');
const slug = path.basename(studioDir);
const isChem9 = slug.startsWith('chem9-');
const isMath7 = slug.startsWith('math7-');
const jsFile = path.join(studioDir, isChem9 ? 'lesson.js' : 'app.js');

if (!fs.existsSync(jsFile)) {
  console.error(`❌ Missing ${path.basename(jsFile)} in ${studioDir}`);
  process.exit(1);
}

// 1. Static JS syntax check
execSync(`node --check "${jsFile}"`, { stdio: 'inherit' });

const htmlSrc = fs.readFileSync(htmlPath, 'utf8');
const jsSrc = fs.readFileSync(jsFile, 'utf8');
const errors = [];

// 2. Shared assets & CSS guardrail check
if (isChem9) {
  if (!htmlSrc.includes('/lectures/_shared/chem9-lab/style.css')) {
    errors.push('index.html must link /lectures/_shared/chem9-lab/style.css');
  }
  if (!htmlSrc.includes('/lectures/_shared/chem9-lab/lab-core.js')) {
    errors.push('index.html must include /lectures/_shared/chem9-lab/lab-core.js');
  }
  const sharedCss = fs.readFileSync(path.join(publicRoot, 'lectures/_shared/chem9-lab/style.css'), 'utf8');
  if (!/\.callout-box\s*\{[^}]*display:\s*block/s.test(sharedCss)) {
    errors.push('_shared/chem9-lab/style.css .callout-box must default to display: block');
  }

  // 3. ChemLabCore API contract check
  const coreSrc = fs.readFileSync(path.join(publicRoot, 'lectures/_shared/chem9-lab/lab-core.js'), 'utf8');
  const exportMatch = coreSrc.match(/const ChemLabCore\s*=\s*\{([\s\S]*?)\};/);
  const validExports = new Set(
    (exportMatch ? exportMatch[1] : '').split(/[\s,]+/).map((s) => s.trim()).filter(Boolean)
  );
  const calls = [...jsSrc.matchAll(/(?:ChemLabCore|Core)\.([A-Za-z0-9_]+)/g)].map((m) => m[1]);
  const bad = [...new Set(calls.filter((fn) => !validExports.has(fn)))];
  if (bad.length > 0) {
    errors.push(`Invalid ChemLabCore API calls in ${path.basename(jsFile)}: ${bad.join(', ')} (valid: ${[...validExports].join(', ')})`);
  }

  // 4. Required DOM IDs & Quiz schema check
  for (const reqId of ['starfieldCanvas', 'quizContainer', 'quizScoreBadge']) {
    if (!htmlSrc.includes(`id="${reqId}"`)) errors.push(`index.html missing id="${reqId}"`);
  }
  if (jsSrc.includes('QUIZ_QUESTIONS')) {
    if (jsSrc.includes('correctIndex') || /\bquestion:\s*['"]/.test(jsSrc)) {
      errors.push('QUIZ_QUESTIONS must use { q, options: [{ id, text }], correct, exp }, not { question, correctIndex }');
    }
  }
} else if (isMath7) {
  if (!htmlSrc.includes('/lectures/_shared/math7-lab/style.css')) {
    errors.push('index.html must link /lectures/_shared/math7-lab/style.css');
  }
  if (!htmlSrc.includes('/lectures/_shared/math7-lab/lab-core.js')) {
    errors.push('index.html must include /lectures/_shared/math7-lab/lab-core.js');
  }
  if (!jsSrc.includes('window.MATH7_LESSON')) {
    errors.push('app.js must define window.MATH7_LESSON');
  }
}

if (errors.length > 0) {
  console.error('❌ Studio Verification FAILED:\n  - ' + errors.join('\n  - '));
  process.exit(1);
}

console.log(`✅ Studio Verification PASSED: ${slug}`);
