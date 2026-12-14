const fs = require('fs');
const path = require('path');

const VIETNAMESE_REGEX = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const CHEM9_FORBIDDEN_TERMS = [
  'ethylic alcohol', 'resol', 'resite', 'copolymer', 'stereoregular', 'phenol-formaldehyde', 'novolac'
];

function normalizeQuestion(q, idx) {
  const p = q.question_payload || {};
  const g = q.grading_key_payload || {};
  return {
    index: q.order_index || q.orderIndex || idx + 1,
    type: q.type || 'MULTIPLE_CHOICE',
    content: p.content_markdown || q.content_markdown || q.content || q.prompt || '',
    correctOptionId: p.correct_option_id || g.correct_option_id || q.correct_option_id || q.correctAnswer || null,
    explanation: g.explanation_markdown || q.explanation_markdown || q.explanation || '',
    options: p.options || q.options || [],
    points: q.points !== undefined ? Number(q.points) : undefined,
    sectionName: p.sectionName || p.section_name || q.sectionName || q.section_name || '',
    isWordFormation: q.is_word_formation || q.isWordFormation || false,
    raw: q
  };
}

function checkWordFormation(q) {
  if (q.isWordFormation) return true;
  const sec = (q.sectionName || '').toLowerCase();
  const exp = (q.explanation || '').toLowerCase();
  if (sec.includes('word form') || exp.includes('word formation') || exp.includes('từ loại')) return true;
  if (Array.isArray(q.options) && q.options.length === 4) {
    const words = q.options.map(o => (o.text || '').trim().toLowerCase());
    if (words.every(w => w.length >= 3 && !w.includes(' '))) {
      const stem = words[0].slice(0, 3);
      if (words.every(w => w.startsWith(stem))) return true;
    }
  }
  return false;
}

function validateQuestions(questions, options = {}) {
  const { profile = 'eng', expectedCount = null, expectedWf = 10, rootDir = path.resolve(__dirname, '../../..') } = options;
  const errors = [];
  const warnings = [];

  if (!Array.isArray(questions) || questions.length === 0) {
    errors.push('Questions list is empty or not an array.');
    return { valid: false, errors, warnings };
  }

  if (expectedCount !== null && questions.length !== Number(expectedCount)) {
    errors.push(`Expected ${expectedCount} questions, but got ${questions.length}.`);
  }

  const normalized = questions.map((q, idx) => normalizeQuestion(q, idx));
  const mcqs = normalized.filter(q => q.type === 'MULTIPLE_CHOICE');

  // 1. Required fields
  normalized.forEach(q => {
    if (!q.content || !q.content.trim()) {
      errors.push(`Q${q.index}: Missing question content (content_markdown/prompt).`);
    }
    if (q.type === 'MULTIPLE_CHOICE') {
      if (!q.correctOptionId) errors.push(`Q${q.index}: Missing correct_option_id.`);
      if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`Q${q.index}: MULTIPLE_CHOICE requires >= 2 options.`);
    }
    if (!q.explanation || !q.explanation.trim()) {
      errors.push(`Q${q.index}: Missing explanation (explanation_markdown).`);
    }
  });

  // 2. Consecutive correct options
  for (let i = 1; i < mcqs.length; i++) {
    const prev = mcqs[i - 1];
    const curr = mcqs[i];
    if (curr.correctOptionId && prev.correctOptionId && curr.correctOptionId === prev.correctOptionId) {
      errors.push(`Consecutive matching answer: Q${prev.index} & Q${curr.index} both have correct option '${curr.correctOptionId}'.`);
    }
  }

  // 3. Anti-longest-option bias
  const longestOffenders = [];
  mcqs.forEach(q => {
    const correctOpt = q.options.find(o => o.id === q.correctOptionId);
    if (!correctOpt) return;
    const correctLen = (correctOpt.text || '').trim().length;
    const isStrictlyLongest = q.options.every(o => o.id === correctOpt.id || (o.text || '').trim().length < correctLen);
    if (isStrictlyLongest) longestOffenders.push(q.index);
  });

  const longestRatio = mcqs.length > 0 ? (longestOffenders.length / mcqs.length) : 0;
  if (longestRatio > 0.30) {
    errors.push(`Anti-longest-option violation: ${(longestRatio * 100).toFixed(1)}% of MCQs have strictly longest correct answers (> 30%). Offending questions: [${longestOffenders.join(', ')}].`);
  }

  // 4. Points check
  const hasPoints = normalized.every(q => q.points !== undefined && !isNaN(q.points));
  if (hasPoints) {
    const sumPoints = normalized.reduce((acc, q) => acc + q.points, 0);
    if (profile === 'math1') {
      const invalidPerQ = normalized.filter(q => Math.abs(q.points - 1.0) > 0.01).map(q => q.index);
      if (invalidPerQ.length > 0) errors.push(`Math1 profile expects 1.0 point per question. Offending questions: [${invalidPerQ.join(', ')}].`);
    } else {
      if (Math.abs(sumPoints - 10.0) > 0.05) {
        errors.push(`Total points sum is ${sumPoints.toFixed(2)}, expected 10.00 (tolerance 0.05).`);
      }
    }
  }

  // 5. Profile specifics: ENG
  if (profile === 'eng') {
    const missingSection = normalized.filter(q => !q.sectionName || !q.sectionName.trim()).map(q => q.index);
    if (missingSection.length > 0) warnings.push(`ENG: Missing section_name on Q: [${missingSection.join(', ')}].`);

    let wfCount = normalized.filter(checkWordFormation).length;
    if (wfCount !== Number(expectedWf)) {
      errors.push(`ENG profile requires exactly ${expectedWf} Word Formation questions, but detected ${wfCount}.`);
    }
  }

  // 6. Profile specifics: CHEM9, MATH7 & PHYS6
  if (profile === 'chem9' || profile === 'math7' || profile === 'phys6') {
    normalized.forEach(q => {
      const texts = [q.content, q.explanation, ...q.options.map(o => o.text || '')];
      for (const t of texts) {
        if (VIETNAMESE_REGEX.test(t)) {
          errors.push(`${profile.toUpperCase()} Pure English violation at Q${q.index}: Vietnamese text detected.`);
          break;
        }
      }
      // ADHD Conciseness Warning: avoid wall-of-text stems (> 350 plain chars excluding image markdown & LaTeX)
      const plainStem = (q.content || '').replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\$\$?[^$]+\$\$?/g, '').trim();
      if (plainStem.length > 350) {
        warnings.push(`${profile.toUpperCase()} ADHD Conciseness warning at Q${q.index}: stem has ${plainStem.length} plain chars (> 350). Keep questions short and scannable.`);
      }
    });
  }

  if (profile === 'chem9') {
    normalized.forEach(q => {
      const fullText = (q.content + ' ' + q.explanation + ' ' + q.options.map(o => o.text || '').join(' ')).toLowerCase();
      CHEM9_FORBIDDEN_TERMS.forEach(term => {
        if (fullText.includes(term)) {
          errors.push(`CHEM9 Term Scope Guard violation at Q${q.index}: Forbidden term "${term}" found.`);
        }
      });
    });
  }

  // 7. Profile specifics: Images check for MATH7, PHYS6 & MATH1
  if (profile === 'math7' || profile === 'phys6' || profile === 'math1') {
    const publicDir = path.resolve(rootDir, 'frontend/public');
    const imgRegex = /\/images\/[a-zA-Z0-9_\-\.\/]+/g;
    normalized.forEach(q => {
      const textToSearch = q.content + ' ' + q.explanation;
      const matches = textToSearch.match(imgRegex) || [];
      matches.forEach(imgRelPath => {
        const fullImgPath = path.join(publicDir, imgRelPath);
        if (!fs.existsSync(fullImgPath)) {
          errors.push(`Q${q.index}: Image not found on disk: "${imgRelPath}" (checked at ${fullImgPath}).`);
        }
      });
    });
  }

  return { valid: errors.length === 0, errors, warnings };
}

// CLI Execution
if (require.main === module) {
  const args = process.argv.slice(2);
  let profile = 'eng';
  let expectedCount = null;
  let expectedWf = 10;
  const files = [];

  for (const arg of args) {
    if (arg.startsWith('--profile=')) profile = arg.split('=')[1].toLowerCase();
    else if (arg.startsWith('--expected-count=')) expectedCount = parseInt(arg.split('=')[1], 10);
    else if (arg.startsWith('--expected-wf=')) expectedWf = parseInt(arg.split('=')[1], 10);
    else if (!arg.startsWith('--')) files.push(arg);
  }

  if (files.length === 0) {
    console.error('Usage: node quality_gate.js --profile=eng|chem9|math7|phys6|math1 [--expected-count=N] <file1.json> [file2.json ...]');
    process.exit(1);
  }

  let allQuestions = [];
  for (const f of files) {
    const fullPath = path.resolve(process.cwd(), f);
    if (!fs.existsSync(fullPath)) {
      console.error(`File not found: ${fullPath}`);
      process.exit(1);
    }
    const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    if (Array.isArray(data)) allQuestions = allQuestions.concat(data);
    else if (data.questions && Array.isArray(data.questions)) allQuestions = allQuestions.concat(data.questions);
    else {
      console.error(`Invalid format in ${f}: expected JSON array or object with questions property.`);
      process.exit(1);
    }
  }

  console.log(`[Quality Gate] Validating ${allQuestions.length} questions (Profile: ${profile.toUpperCase()})...`);
  const result = validateQuestions(allQuestions, { profile, expectedCount, expectedWf });

  if (result.warnings.length > 0) {
    console.warn('\n⚠️ Quality Gate Warnings:');
    result.warnings.forEach(w => console.warn(`  - ${w}`));
  }

  if (!result.valid) {
    console.error('\n❌ Quality Gate FAILED with errors:');
    result.errors.forEach(e => console.error(`  ✖ ${e}`));
    process.exit(1);
  }

  console.log(`✅ Quality Gate PASSED: ${allQuestions.length} questions meet all standards for profile ${profile.toUpperCase()}.`);
  process.exit(0);
}

module.exports = { validateQuestions, VIETNAMESE_REGEX, CHEM9_FORBIDDEN_TERMS };
