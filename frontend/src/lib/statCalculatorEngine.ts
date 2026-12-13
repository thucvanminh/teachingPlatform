export interface StatRow {
  x: number;
  freq: number;
}

export interface OneVarStatsResult {
  n: number;
  sumX: number;
  sumX2: number;
  mean: number;
  popVariance: number; // sigma^2 (chia n)
  popStdDev: number; // sigma_x
  sampleVariance: number | null; // s^2 (chia n - 1)
  sampleStdDev: number | null; // s_x
  min: number;
  q1: number | null;
  median: number | null;
  q3: number | null;
  max: number;
}

export type CalculatorMode = 'STAT' | 'COMP';

function percentileSorted(sorted: number[], p: number): number {
  if (sorted.length === 0) return NaN;
  if (sorted.length === 1) return sorted[0];
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

/**
 * Tính các tham số thống kê 1 biến (1-Var) theo chuẩn máy tính Casio fx-580VN X.
 */
export function computeOneVarStats(rows: StatRow[]): OneVarStatsResult | null {
  const valid = rows.filter(
    (r) => Number.isFinite(r.x) && Number.isFinite(r.freq) && r.freq > 0,
  );
  if (valid.length === 0) return null;

  let n = 0;
  let sumX = 0;
  let sumX2 = 0;
  let min = Infinity;
  let max = -Infinity;

  for (const r of valid) {
    n += r.freq;
    sumX += r.x * r.freq;
    sumX2 += r.x * r.x * r.freq;
    if (r.x < min) min = r.x;
    if (r.x > max) max = r.x;
  }

  if (n <= 0) return null;
  const mean = sumX / n;

  let sumSqDiff = 0;
  for (const r of valid) {
    const diff = r.x - mean;
    sumSqDiff += r.freq * diff * diff;
  }

  const popVariance = sumSqDiff / n;
  const popStdDev = Math.sqrt(Math.max(0, popVariance));
  const sampleVariance = n > 1 ? sumSqDiff / (n - 1) : null;
  const sampleStdDev =
    sampleVariance !== null ? Math.sqrt(Math.max(0, sampleVariance)) : null;

  // Tính Min, Q1, Med, Q3, Max nếu tần số là số nguyên dương và tổng n <= 10000
  let q1: number | null = null;
  let median: number | null = null;
  let q3: number | null = null;
  const allIntFreq = valid.every((r) => Number.isInteger(r.freq));
  if (allIntFreq && n <= 10000) {
    const expanded: number[] = [];
    for (const r of valid) {
      for (let i = 0; i < r.freq; i++) expanded.push(r.x);
    }
    expanded.sort((a, b) => a - b);
    const mid = Math.floor(expanded.length / 2);
    median =
      expanded.length % 2 === 1
        ? expanded[mid]
        : (expanded[mid - 1] + expanded[mid]) / 2;
    const lowerHalf = expanded.slice(0, mid);
    const upperHalf =
      expanded.length % 2 === 1 ? expanded.slice(mid + 1) : expanded.slice(mid);
    if (lowerHalf.length > 0) {
      q1 = percentileSorted(lowerHalf, 0.5);
    }
    if (upperHalf.length > 0) {
      q3 = percentileSorted(upperHalf, 0.5);
    }
  }

  return {
    n,
    sumX,
    sumX2,
    mean,
    popVariance,
    popStdDev,
    sampleVariance,
    sampleStdDev,
    min,
    q1,
    median,
    q3,
    max,
  };
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('Math ERROR');
  if (n > 170) throw new Error('Math ERROR');
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function nPr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('Math ERROR');
  }
  let res = 1;
  for (let i = 0; i < r; i++) res *= n - i;
  return res;
}

function nCr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('Math ERROR');
  }
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

/**
 * Parser biểu thức khoa học an toàn (recursive descent, không dùng eval).
 * Hỗ trợ: +, -, ×, *, ÷, /, (, ), ^, √, !, P (nPr), C (nCr), Ans, số thập phân.
 */
export function evaluateScientificExpression(
  rawExpr: string,
  lastAns = 0,
): number {
  const expr = rawExpr
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .replace(/Ans/gi, `(${lastAns})`);

  if (!expr) throw new Error('Syntax ERROR');

  let pos = 0;

  function peek(): string {
    return expr[pos] || '';
  }

  function consume(ch?: string): string {
    const cur = expr[pos];
    if (ch && cur !== ch) throw new Error('Syntax ERROR');
    pos++;
    return cur;
  }

  function parseExpression(): number {
    let left = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseCombinatorics();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parseCombinatorics();
      if (op === '/') {
        if (right === 0) throw new Error('Math ERROR');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseCombinatorics(): number {
    let left = parsePower();
    while (peek() === 'P' || peek() === 'C') {
      const op = consume();
      const right = parsePower();
      left = op === 'P' ? nPr(left, right) : nCr(left, right);
    }
    return left;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (peek() === '^') {
      consume('^');
      const exp = parsePower();
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === '+') {
      consume('+');
      return parseUnary();
    }
    if (peek() === '-') {
      consume('-');
      return -parseUnary();
    }
    if (peek() === '√') {
      consume('√');
      const val = parseUnary();
      if (val < 0) throw new Error('Math ERROR');
      return Math.sqrt(val);
    }
    return parsePostfix();
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek() === '!') {
      consume('!');
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary(): number {
    if (peek() === '(') {
      consume('(');
      const val = parseExpression();
      consume(')');
      return val;
    }
    const start = pos;
    let hasDot = false;
    while (
      (peek() >= '0' && peek() <= '9') ||
      (peek() === '.' && !hasDot)
    ) {
      if (peek() === '.') hasDot = true;
      pos++;
    }
    if (pos === start) throw new Error('Syntax ERROR');
    const num = Number(expr.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('Math ERROR');
    return num;
  }

  const result = parseExpression();
  if (pos !== expr.length || !Number.isFinite(result)) {
    throw new Error('Syntax ERROR');
  }
  return result;
}

export function formatCalcNumber(val: number | null, maxDecimals = 6): string {
  if (val === null || !Number.isFinite(val)) return '—';
  const rounded = Number(val.toFixed(maxDecimals));
  return Object.is(rounded, -0) ? '0' : rounded.toString();
}

/**
 * Phân loại câu hỏi môn STAT_MED để gợi ý mở máy tính đúng chế độ:
 * - 'STAT': Câu tính trung bình, phương sai, độ lệch chuẩn, trung vị, tứ phân vị, bảng tần số.
 * - 'COMP': Câu tính toán khác (xác suất, tổ hợp, chỉnh hợp, hoán vị, khoảng tin cậy, OR/RR/PR, số cách, tính toán số học).
 * - null: Câu lý thuyết thuần túy (vẫn có nút mở máy tính trên thanh header).
 */
export function detectCalculatorMode(contentMarkdown: string): CalculatorMode | null {
  if (!contentMarkdown) return null;
  const text = contentMarkdown.toLowerCase();

  const statKeywords = [
    'phương sai',
    'độ lệch chuẩn',
    'trung bình mẫu',
    'giá trị trung bình',
    'trung bình cộng',
    'số trung bình',
    'trung vị',
    'tứ phân vị',
    'độ trải giữa',
    'bảng phân bố tần số',
    'tần số',
    's^2',
    '\\bar{x}',
  ];
  if (statKeywords.some((kw) => text.includes(kw))) {
    return 'STAT';
  }

  const compKeywords = [
    'xác suất',
    'số cách',
    'tổ hợp',
    'chỉnh hợp',
    'hoán vị',
    'giai thừa',
    'khoảng tin cậy',
    'sai số chuẩn',
    'ước lượng',
    'tỷ số chênh',
    'tỉ số chênh',
    'nguy cơ tương đối',
    'tỷ số hiện mắc',
    'tỉ số hiện mắc',
    'tính or',
    'tính rr',
    'tính pr',
    'giá trị or',
    'giá trị rr',
    'giá trị pr',
    'chi bình phương',
    'tỷ lệ',
    'tỉ lệ',
    'bao nhiêu cách',
    'cỡ mẫu',
  ];
  const hasNumbers = /\d+/.test(text);
  if (hasNumbers && compKeywords.some((kw) => text.includes(kw))) {
    return 'COMP';
  }

  // Nếu có bảng Markdown chứa số liệu (ví dụ bảng 2x2)
  if (/\|.*\|/.test(contentMarkdown) && hasNumbers) {
    return 'COMP';
  }

  return null;
}
