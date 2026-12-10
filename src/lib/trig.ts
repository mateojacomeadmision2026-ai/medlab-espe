// Trigonometría: valores exactos, resolución de triángulos, ecuaciones e inecuaciones.

export type TrigName = 'sin' | 'cos' | 'tan' | 'csc' | 'sec' | 'cot';

export const TRIG_ES: Record<TrigName, string> = {
  sin: 'seno',
  cos: 'coseno',
  tan: 'tangente',
  csc: 'cosecante',
  sec: 'secante',
  cot: 'cotangente'
};

export const TRIG_LATEX: Record<TrigName, string> = {
  sin: '\\operatorname{sen}',
  cos: '\\cos',
  tan: '\\tan',
  csc: '\\csc',
  sec: '\\sec',
  cot: '\\cot'
};

const EPS = 1e-12;

export function trig(name: TrigName, x: number): number {
  const s = Math.sin(x);
  const c = Math.cos(x);
  switch (name) {
    case 'sin':
      return Math.abs(s) < EPS ? 0 : s;
    case 'cos':
      return Math.abs(c) < EPS ? 0 : c;
    case 'tan':
      return Math.abs(c) < EPS ? NaN : Math.abs(s) < EPS ? 0 : s / c;
    case 'csc':
      return Math.abs(s) < EPS ? NaN : 1 / s;
    case 'sec':
      return Math.abs(c) < EPS ? NaN : 1 / c;
    case 'cot':
      return Math.abs(s) < EPS ? NaN : Math.abs(c) < EPS ? 0 : c / s;
  }
}

export const deg2rad = (d: number) => (d * Math.PI) / 180;
export const rad2deg = (r: number) => (r * 180) / Math.PI;

/** Valores exactos (LaTeX) de seno y coseno para ángulos múltiplos de 15° (en el primer cuadrante) y 30°/45°. */
const EXACT_SIN: Record<number, string> = {
  0: '0',
  15: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
  30: '\\frac{1}{2}',
  45: '\\frac{\\sqrt{2}}{2}',
  60: '\\frac{\\sqrt{3}}{2}',
  75: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
  90: '1'
};

const EXACT_TAN: Record<number, string> = {
  0: '0',
  15: '2-\\sqrt{3}',
  30: '\\frac{\\sqrt{3}}{3}',
  45: '1',
  60: '\\sqrt{3}',
  75: '2+\\sqrt{3}'
};

const EXACT_RECIP: Record<string, string> = {
  '\\frac{1}{2}': '2',
  '\\frac{\\sqrt{2}}{2}': '\\sqrt{2}',
  '\\frac{\\sqrt{3}}{2}': '\\frac{2\\sqrt{3}}{3}',
  '1': '1',
  '\\frac{\\sqrt{3}}{3}': '\\sqrt{3}',
  '\\sqrt{3}': '\\frac{\\sqrt{3}}{3}',
  '\\frac{\\sqrt{6}-\\sqrt{2}}{4}': '\\sqrt{6}+\\sqrt{2}',
  '\\frac{\\sqrt{6}+\\sqrt{2}}{4}': '\\sqrt{6}-\\sqrt{2}',
  '2-\\sqrt{3}': '2+\\sqrt{3}',
  '2+\\sqrt{3}': '2-\\sqrt{3}'
};

/** Valor exacto en LaTeX de una razón para un ángulo en grados múltiplo de 15°, o null. */
export function exactValue(name: TrigName, deg: number): string | null {
  const d = ((Math.round(deg) % 360) + 360) % 360;
  if (Math.abs(deg - Math.round(deg)) > 1e-9 || d % 15 !== 0) return null;
  // ángulo de referencia y signos por cuadrante
  let ref: number;
  let sinSign = 1;
  let cosSign = 1;
  if (d <= 90) ref = d;
  else if (d <= 180) {
    ref = 180 - d;
    cosSign = -1;
  } else if (d <= 270) {
    ref = d - 180;
    sinSign = -1;
    cosSign = -1;
  } else {
    ref = 360 - d;
    sinSign = -1;
  }
  const sinV = EXACT_SIN[ref];
  const cosV = EXACT_SIN[90 - ref];
  const sign = (s: number, v: string) => (v === '0' ? '0' : s < 0 ? `-${v}` : v);
  switch (name) {
    case 'sin':
      return sign(sinSign, sinV);
    case 'cos':
      return sign(cosSign, cosV);
    case 'tan':
      if (ref === 90) return null; // no definida
      return sign(sinSign * cosSign, EXACT_TAN[ref]);
    case 'cot':
      if (ref === 0) return null;
      if (ref === 90) return '0';
      return sign(sinSign * cosSign, EXACT_RECIP[EXACT_TAN[ref]] ?? '1');
    case 'csc':
      if (ref === 0) return null;
      return sign(sinSign, EXACT_RECIP[sinV] ?? '1');
    case 'sec':
      if (ref === 90) return null;
      return sign(cosSign, EXACT_RECIP[cosV] ?? '1');
  }
}

export function quadrant(deg: number): string {
  const d = ((deg % 360) + 360) % 360;
  if (d === 0 || d === 90 || d === 180 || d === 270) return 'sobre un eje';
  if (d < 90) return 'I cuadrante';
  if (d < 180) return 'II cuadrante';
  if (d < 270) return 'III cuadrante';
  return 'IV cuadrante';
}

/** Expresa un ángulo en radianes como múltiplo de π en LaTeX cuando es posible. */
export function radLatex(rad: number): string {
  if (Math.abs(rad) < 1e-12) return '0';
  for (let den = 1; den <= 12; den++) {
    const num = (rad * den) / Math.PI;
    if (Math.abs(num - Math.round(num)) < 1e-9) {
      const n = Math.round(num);
      const g = gcd(Math.abs(n), den);
      const nn = n / g;
      const dd = den / g;
      const numStr = nn === 1 ? '\\pi' : nn === -1 ? '-\\pi' : `${nn}\\pi`;
      return dd === 1 ? numStr : nn < 0 ? `-\\frac{${-nn === 1 ? '' : -nn}\\pi}{${dd}}` : `\\frac{${nn === 1 ? '' : nn}\\pi}{${dd}}`;
    }
  }
  return rad.toFixed(4);
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

// ---------------------------------------------------------------------------
// Resolución de triángulos (lados a, b, c opuestos a los ángulos A, B, C; ángulos en grados)

export interface Triangle {
  a: number;
  b: number;
  c: number;
  A: number;
  B: number;
  C: number;
}

export interface SolveResult {
  solutions: Triangle[];
  method: string;
  steps: string[];
  error?: string;
}

const sinD = (d: number) => Math.sin(deg2rad(d));
const cosD = (d: number) => Math.cos(deg2rad(d));
const r = (v: number, k = 4) => Number(v.toFixed(k));

export function area(t: Triangle): number {
  return 0.5 * t.b * t.c * sinD(t.A);
}

/** Triángulo rectángulo con C = 90°. Datos: dos de {a, b, c, A, B} (al menos un lado). */
export function solveRight(input: Partial<Pick<Triangle, 'a' | 'b' | 'c' | 'A' | 'B'>>): SolveResult {
  const { a, b, c, A, B } = input;
  const steps: string[] = [];
  let t: Triangle | null = null;
  const valid = (v?: number) => v !== undefined && Number.isFinite(v) && v > 0;
  if (valid(A) && A! >= 90) return { solutions: [], method: '', steps, error: 'En un triángulo rectángulo los ángulos agudos miden menos de 90°.' };
  if (valid(B) && B! >= 90) return { solutions: [], method: '', steps, error: 'En un triángulo rectángulo los ángulos agudos miden menos de 90°.' };
  if (valid(a) && valid(b)) {
    const cc = Math.hypot(a!, b!);
    const AA = rad2deg(Math.atan(a! / b!));
    steps.push(`c = \\sqrt{a^2+b^2} = \\sqrt{${a}^2+${b}^2} = ${r(cc)}`);
    steps.push(`\\tan A = \\frac{a}{b} = \\frac{${a}}{${b}} \\Rightarrow A = ${r(AA, 2)}^\\circ`);
    steps.push(`B = 90^\\circ - A = ${r(90 - AA, 2)}^\\circ`);
    t = { a: a!, b: b!, c: cc, A: AA, B: 90 - AA, C: 90 };
  } else if (valid(c) && (valid(a) || valid(b))) {
    const leg = valid(a) ? a! : b!;
    if (leg >= c!) return { solutions: [], method: '', steps, error: 'La hipotenusa debe ser mayor que cada cateto.' };
    const other = Math.sqrt(c! * c! - leg * leg);
    if (valid(a)) {
      const AA = rad2deg(Math.asin(a! / c!));
      steps.push(`b = \\sqrt{c^2-a^2} = \\sqrt{${c}^2-${a}^2} = ${r(other)}`);
      steps.push(`\\operatorname{sen} A = \\frac{a}{c} = \\frac{${a}}{${c}} \\Rightarrow A = ${r(AA, 2)}^\\circ`);
      steps.push(`B = 90^\\circ - A = ${r(90 - AA, 2)}^\\circ`);
      t = { a: a!, b: other, c: c!, A: AA, B: 90 - AA, C: 90 };
    } else {
      const BB = rad2deg(Math.asin(b! / c!));
      steps.push(`a = \\sqrt{c^2-b^2} = \\sqrt{${c}^2-${b}^2} = ${r(other)}`);
      steps.push(`\\operatorname{sen} B = \\frac{b}{c} = \\frac{${b}}{${c}} \\Rightarrow B = ${r(BB, 2)}^\\circ`);
      steps.push(`A = 90^\\circ - B = ${r(90 - BB, 2)}^\\circ`);
      t = { a: other, b: b!, c: c!, A: 90 - BB, B: BB, C: 90 };
    }
  } else if (valid(A) || valid(B)) {
    const AA = valid(A) ? A! : 90 - B!;
    const BB = 90 - AA;
    steps.push(`A + B = 90^\\circ \\Rightarrow A = ${r(AA, 2)}^\\circ,\\; B = ${r(BB, 2)}^\\circ`);
    if (valid(c)) {
      steps.push(`a = c\\,\\operatorname{sen} A = ${c}\\cdot\\operatorname{sen}${r(AA, 2)}^\\circ = ${r(c! * sinD(AA))}`);
      steps.push(`b = c\\cos A = ${c}\\cdot\\cos ${r(AA, 2)}^\\circ = ${r(c! * cosD(AA))}`);
      t = { a: c! * sinD(AA), b: c! * cosD(AA), c: c!, A: AA, B: BB, C: 90 };
    } else if (valid(a)) {
      steps.push(`c = \\frac{a}{\\operatorname{sen} A} = \\frac{${a}}{\\operatorname{sen}${r(AA, 2)}^\\circ} = ${r(a! / sinD(AA))}`);
      steps.push(`b = \\frac{a}{\\tan A} = ${r(a! / Math.tan(deg2rad(AA)))}`);
      t = { a: a!, b: a! / Math.tan(deg2rad(AA)), c: a! / sinD(AA), A: AA, B: BB, C: 90 };
    } else if (valid(b)) {
      steps.push(`a = b\\tan A = ${b}\\cdot\\tan ${r(AA, 2)}^\\circ = ${r(b! * Math.tan(deg2rad(AA)))}`);
      steps.push(`c = \\frac{b}{\\cos A} = ${r(b! / cosD(AA))}`);
      t = { a: b! * Math.tan(deg2rad(AA)), b: b!, c: b! / cosD(AA), A: AA, B: BB, C: 90 };
    } else return { solutions: [], method: '', steps, error: 'Necesitas al menos un lado.' };
  } else return { solutions: [], method: '', steps, error: 'Introduce dos datos (al menos un lado).' };
  return { solutions: [t], method: 'Teorema de Pitágoras y razones trigonométricas', steps };
}

/** Triángulo oblicuángulo. Casos: LLL, LAL, ALA/LAA, LLA (caso ambiguo). */
export function solveOblique(input: Partial<Triangle>): SolveResult {
  const has = (k: keyof Triangle) => input[k] !== undefined && Number.isFinite(input[k]!) && input[k]! > 0;
  const sides = (['a', 'b', 'c'] as const).filter(has);
  const angs = (['A', 'B', 'C'] as const).filter(has);
  const steps: string[] = [];
  const opp: Record<'a' | 'b' | 'c', 'A' | 'B' | 'C'> = { a: 'A', b: 'B', c: 'C' };
  if (angs.reduce((s, k) => s + input[k]!, 0) >= 180) return { solutions: [], method: '', steps, error: 'La suma de los ángulos dados debe ser menor que 180°.' };
  if (sides.length === 0) return { solutions: [], method: '', steps, error: 'Con solo ángulos hay infinitos triángulos semejantes: falta un lado.' };
  if (sides.length + angs.length < 3) return { solutions: [], method: '', steps, error: 'Necesitas tres datos, al menos uno de ellos un lado.' };

  const finish = (t: Triangle) => t;

  if (sides.length === 3) {
    const { a, b, c } = input as Triangle;
    if (a + b <= c || a + c <= b || b + c <= a) return { solutions: [], method: 'LLL', steps, error: 'No cumple la desigualdad triangular: cada lado debe ser menor que la suma de los otros dos.' };
    const A = rad2deg(Math.acos((b * b + c * c - a * a) / (2 * b * c)));
    const B = rad2deg(Math.acos((a * a + c * c - b * b) / (2 * a * c)));
    steps.push(`\\cos A = \\frac{b^2+c^2-a^2}{2bc} = \\frac{${b}^2+${c}^2-${a}^2}{2\\cdot${b}\\cdot${c}} \\Rightarrow A = ${r(A, 2)}^\\circ`);
    steps.push(`\\cos B = \\frac{a^2+c^2-b^2}{2ac} \\Rightarrow B = ${r(B, 2)}^\\circ`);
    steps.push(`C = 180^\\circ - A - B = ${r(180 - A - B, 2)}^\\circ`);
    return { solutions: [finish({ a, b, c, A, B, C: 180 - A - B })], method: 'LLL: teorema del coseno', steps };
  }

  if (sides.length === 2 && angs.length >= 1) {
    const [s1, s2] = sides;
    const missing = (['a', 'b', 'c'] as const).find((k) => !has(k))!;
    const included = opp[missing];
    if (has(included)) {
      // LAL: ángulo comprendido entre los dos lados
      const x = input[s1]!;
      const y = input[s2]!;
      const ang = input[included]!;
      const m = Math.sqrt(x * x + y * y - 2 * x * y * cosD(ang));
      steps.push(`${missing}^2 = ${s1}^2+${s2}^2-2\\,${s1}${s2}\\cos ${included} = ${x}^2+${y}^2-2\\cdot${x}\\cdot${y}\\cos${ang}^\\circ \\Rightarrow ${missing} = ${r(m)}`);
      const t = { ...(input as Triangle), [missing]: m } as Triangle;
      return { ...solveOblique({ a: t.a, b: t.b, c: t.c }), method: 'LAL: teorema del coseno', steps: [...steps, '\\text{Con los tres lados se calculan los ángulos con el teorema del coseno:}', ...solveOblique({ a: t.a, b: t.b, c: t.c }).steps] };
    }
    // LLA: un ángulo opuesto a uno de los lados conocidos (caso ambiguo)
    const knownAng = angs.find((k) => k !== included)!;
    const sideOpp = (Object.keys(opp) as ('a' | 'b' | 'c')[]).find((k) => opp[k] === knownAng)!;
    const otherSide = sides.find((k) => k !== sideOpp)!;
    const α = input[knownAng]!;
    const sa = input[sideOpp]!;
    const so = input[otherSide]!;
    const sinX = (so * sinD(α)) / sa;
    steps.push(`\\text{Teorema del seno: } \\frac{\\operatorname{sen} ${opp[otherSide]}}{${otherSide}} = \\frac{\\operatorname{sen} ${knownAng}}{${sideOpp}} \\Rightarrow \\operatorname{sen} ${opp[otherSide]} = \\frac{${so}\\,\\operatorname{sen}${α}^\\circ}{${sa}} = ${r(sinX)}`);
    if (sinX > 1 + 1e-12) return { solutions: [], method: 'LLA (caso ambiguo)', steps, error: `sen ${opp[otherSide]} sería mayor que 1: no existe ningún triángulo con esos datos.` };
    const x1 = rad2deg(Math.asin(Math.min(1, sinX)));
    const cands = [x1];
    if (Math.abs(x1 - 90) > 1e-9) cands.push(180 - x1);
    const sols: Triangle[] = [];
    for (const X of cands) {
      const third = 180 - α - X;
      if (third <= 1e-9) continue;
      const t: Partial<Triangle> = { [knownAng]: α, [opp[otherSide]]: X, [sideOpp]: sa, [otherSide]: so };
      const thirdAng = (['A', 'B', 'C'] as const).find((k) => k !== knownAng && k !== opp[otherSide])!;
      const thirdSide = (['a', 'b', 'c'] as const).find((k) => opp[k] === thirdAng)!;
      t[thirdAng] = third;
      t[thirdSide] = (sa * sinD(third)) / sinD(α);
      sols.push(t as Triangle);
    }
    steps.push(sols.length === 2 ? `\\text{Dos soluciones: } ${opp[otherSide]} = ${r(cands[0], 2)}^\\circ \\text{ o } ${opp[otherSide]} = ${r(cands[1], 2)}^\\circ` : `\\text{Una solución: } ${opp[otherSide]} = ${r(sols[0]?.[opp[otherSide]] ?? x1, 2)}^\\circ`);
    if (!sols.length) return { solutions: [], method: 'LLA (caso ambiguo)', steps, error: 'Los ángulos resultantes suman 180° o más: no hay triángulo.' };
    return { solutions: sols, method: 'LLA (caso ambiguo): teorema del seno', steps };
  }

  // ALA o LAA: un lado y dos ángulos
  const t: Partial<Triangle> = { ...input };
  const missingAng = (['A', 'B', 'C'] as const).find((k) => !has(k));
  if (missingAng) {
    t[missingAng] = 180 - angs.reduce((s, k) => s + input[k]!, 0);
    steps.push(`${missingAng} = 180^\\circ - ${angs.map((k) => `${input[k]}^\\circ`).join(' - ')} = ${r(t[missingAng]!, 2)}^\\circ`);
  }
  const known = sides[0];
  const ratio = input[known]! / sinD(t[opp[known]]!);
  steps.push(`\\text{Teorema del seno: } \\frac{${known}}{\\operatorname{sen} ${opp[known]}} = ${r(ratio)}`);
  for (const k of ['a', 'b', 'c'] as const) {
    if (k === known) continue;
    t[k] = ratio * sinD(t[opp[k]]!);
    steps.push(`${k} = ${r(ratio)}\\cdot\\operatorname{sen} ${r(t[opp[k]]!, 2)}^\\circ = ${r(t[k]!)}`);
  }
  return { solutions: [t as Triangle], method: 'ALA / LAA: teorema del seno', steps };
}

// ---------------------------------------------------------------------------
// Ecuaciones e inecuaciones trigonométricas en [0, 2π)

export const TWO_PI = 2 * Math.PI;

const norm = (x: number) => {
  const v = ((x % TWO_PI) + TWO_PI) % TWO_PI;
  return Math.abs(v - TWO_PI) < 1e-10 ? 0 : v;
};

/** Soluciones de f(x) = k en [0, 2π) para las seis funciones (exactas vía funciones inversas). */
export function solveEquation(name: TrigName, k: number): number[] {
  let base: number[] = [];
  switch (name) {
    case 'sin':
      if (Math.abs(k) > 1) return [];
      base = [Math.asin(k), Math.PI - Math.asin(k)];
      break;
    case 'cos':
      if (Math.abs(k) > 1) return [];
      base = [Math.acos(k), -Math.acos(k)];
      break;
    case 'tan':
      base = [Math.atan(k), Math.atan(k) + Math.PI];
      break;
    case 'cot':
      base = k === 0 ? [Math.PI / 2, (3 * Math.PI) / 2] : [Math.atan(1 / k), Math.atan(1 / k) + Math.PI];
      break;
    case 'csc':
      if (Math.abs(k) < 1) return [];
      return solveEquation('sin', 1 / k);
    case 'sec':
      if (Math.abs(k) < 1) return [];
      return solveEquation('cos', 1 / k);
  }
  const out: number[] = [];
  for (const b of base) {
    const v = norm(b);
    if (!out.some((o) => Math.abs(o - v) < 1e-9)) out.push(v);
  }
  return out.sort((p, q) => p - q);
}

/** Solución general en LaTeX (k ∈ ℤ). */
export function generalSolutionLatex(name: TrigName, k: number): string {
  const sol = solveEquation(name, k);
  if (!sol.length) return '\\text{Sin solución real}';
  if (name === 'tan' || name === 'cot') return `x = ${radLatex(sol[0])} + n\\pi,\\; n \\in \\mathbb{Z}`;
  if (sol.length === 1) return `x = ${radLatex(sol[0])} + 2n\\pi,\\; n \\in \\mathbb{Z}`;
  return `x = ${radLatex(sol[0])} + 2n\\pi \\;\\lor\\; x = ${radLatex(sol[1])} + 2n\\pi,\\; n \\in \\mathbb{Z}`;
}

export type Ineq = '>' | '≥' | '<' | '≤';

/** Conjunto solución de f(x) ⋚ k en [0, 2π) como intervalos (bordes: soluciones de la ecuación y asíntotas). */
export function solveInequality(name: TrigName, op: Ineq, k: number) {
  const pts = new Set<number>([0, TWO_PI, ...solveEquation(name, k)]);
  if (name === 'tan' || name === 'sec') [Math.PI / 2, (3 * Math.PI) / 2].forEach((p) => pts.add(p));
  if (name === 'cot' || name === 'csc') [0, Math.PI, TWO_PI].forEach((p) => pts.add(p));
  const sorted = [...pts].sort((a, b) => a - b);
  const test = (x: number) => {
    const v = trig(name, x);
    if (!Number.isFinite(v)) return false;
    switch (op) {
      case '>':
        return v > k + 1e-12;
      case '≥':
        return v >= k - 1e-12;
      case '<':
        return v < k - 1e-12;
      case '≤':
        return v <= k + 1e-12;
    }
  };
  type Iv = { a: number; b: number; closedA: boolean; closedB: boolean };
  const ivs: Iv[] = [];
  let cur: Iv | null = null;
  const close = () => {
    if (cur) ivs.push(cur);
    cur = null;
  };
  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    if (p < TWO_PI - 1e-12) {
      // el punto p
      if (test(p)) {
        if (cur && Math.abs(cur.b - p) < 1e-12) cur.closedB = true;
        else {
          close();
          cur = { a: p, b: p, closedA: true, closedB: true };
        }
      } else close();
    }
    const q = sorted[i + 1];
    if (q === undefined || q - p < 1e-12) continue;
    // el intervalo abierto (p, q)
    if (test((p + q) / 2)) {
      if (cur && Math.abs(cur.b - p) < 1e-12) {
        cur.b = q;
        cur.closedB = false;
      } else {
        close();
        cur = { a: p, b: q, closedA: false, closedB: false };
      }
    } else close();
  }
  close();
  return ivs;
}

/** Identidades fundamentales verificables numéricamente (las pruebas las comprueban). */
export const IDENTITIES: { name: string; latex: string; lhs: string; rhs: string }[] = [
  { name: 'Pitagórica', latex: '\\operatorname{sen}^2 x + \\cos^2 x = 1', lhs: 'sin(x)^2 + cos(x)^2', rhs: '1' },
  { name: 'Pitagórica (tangente)', latex: '1 + \\tan^2 x = \\sec^2 x', lhs: '1 + tan(x)^2', rhs: 'sec(x)^2' },
  { name: 'Pitagórica (cotangente)', latex: '1 + \\cot^2 x = \\csc^2 x', lhs: '1 + cot(x)^2', rhs: 'csc(x)^2' },
  { name: 'Cociente', latex: '\\tan x = \\dfrac{\\operatorname{sen} x}{\\cos x}', lhs: 'tan(x)', rhs: 'sin(x)/cos(x)' },
  { name: 'Recíproca', latex: '\\operatorname{sen} x \\cdot \\csc x = 1', lhs: 'sin(x)*csc(x)', rhs: '1' },
  { name: 'Ángulo doble (seno)', latex: '\\operatorname{sen} 2x = 2\\operatorname{sen} x\\cos x', lhs: 'sin(2x)', rhs: '2 sin(x) cos(x)' },
  { name: 'Ángulo doble (coseno)', latex: '\\cos 2x = \\cos^2 x - \\operatorname{sen}^2 x', lhs: 'cos(2x)', rhs: 'cos(x)^2 - sin(x)^2' },
  { name: 'Coseno doble (forma 2)', latex: '\\cos 2x = 1 - 2\\operatorname{sen}^2 x', lhs: 'cos(2x)', rhs: '1 - 2 sin(x)^2' },
  { name: 'Paridad del coseno', latex: '\\cos(-x) = \\cos x', lhs: 'cos(-x)', rhs: 'cos(x)' },
  { name: 'Imparidad del seno', latex: '\\operatorname{sen}(-x) = -\\operatorname{sen} x', lhs: 'sin(-x)', rhs: '-sin(x)' },
  { name: 'Suma (seno)', latex: '\\operatorname{sen}(x + \\tfrac{\\pi}{2}) = \\cos x', lhs: 'sin(x + pi/2)', rhs: 'cos(x)' },
  { name: 'Mitad (coseno)', latex: '\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}', lhs: 'cos(x)^2', rhs: '(1 + cos(2x))/2' }
];
