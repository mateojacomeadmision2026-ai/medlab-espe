// Familias de funciones con análisis exacto (dominio, rango, raíces, asíntotas, paridad, monotonía).
import { fracTex, fmtTex } from './format';
import { nthRoot, findRoots, type Fn } from './expr';

export type FamilyId = 'afin' | 'abs' | 'cuadratica' | 'potpos' | 'potneg' | 'raiz' | 'polinomial' | 'racional' | 'entera';

export interface Param {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  def: number;
}

export interface Analysis {
  latex: string;
  f: Fn;
  domain: string;
  range: string;
  xInts: number[];
  yInt: number | null;
  vAsym: number[];
  hAsym: number[];
  parity: 'par' | 'impar' | 'ninguna' | 'par e impar';
  monotony: string;
  special?: string;
  /** Puntos que se dibujan (vértice, extremos). */
  points: { x: number; y: number; label: string }[];
  steps?: boolean;
}

export const FAMILIES: Record<FamilyId, { name: string; params: Param[] }> = {
  afin: { name: 'Afín y lineal', params: [{ key: 'm', label: 'm', min: -5, max: 5, step: 0.5, def: 2 }, { key: 'b', label: 'b', min: -6, max: 6, step: 0.5, def: 1 }] },
  abs: { name: 'Valor absoluto', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'h', label: 'h', min: -5, max: 5, step: 0.5, def: 1 }, { key: 'k', label: 'k', min: -5, max: 5, step: 0.5, def: -2 }] },
  cuadratica: { name: 'Cuadrática', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.25, def: 1 }, { key: 'b', label: 'b', min: -6, max: 6, step: 0.5, def: -2 }, { key: 'c', label: 'c', min: -6, max: 6, step: 0.5, def: -3 }] },
  potpos: { name: 'Potencia positiva', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'n', label: 'n', min: 1, max: 6, step: 1, def: 3 }] },
  potneg: { name: 'Potencia negativa', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'n', label: 'n', min: 1, max: 4, step: 1, def: 1 }] },
  raiz: { name: 'Raíz n-ésima', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'n', label: 'n', min: 2, max: 5, step: 1, def: 2 }, { key: 'h', label: 'h', min: -5, max: 5, step: 0.5, def: 0 }, { key: 'k', label: 'k', min: -5, max: 5, step: 0.5, def: 0 }] },
  polinomial: { name: 'Polinomial (cúbica)', params: [{ key: 'a', label: 'a₃', min: -2, max: 2, step: 0.25, def: 1 }, { key: 'b', label: 'a₂', min: -4, max: 4, step: 0.5, def: 0 }, { key: 'c', label: 'a₁', min: -6, max: 6, step: 0.5, def: -3 }, { key: 'd', label: 'a₀', min: -6, max: 6, step: 0.5, def: 0 }] },
  racional: { name: 'Racional (homográfica)', params: [{ key: 'a', label: 'a', min: -4, max: 4, step: 0.5, def: 2 }, { key: 'b', label: 'b', min: -6, max: 6, step: 0.5, def: -4 }, { key: 'c', label: 'c', min: -3, max: 3, step: 0.5, def: 1 }, { key: 'd', label: 'd', min: -6, max: 6, step: 0.5, def: 1 }] },
  entera: { name: 'Parte entera', params: [{ key: 'a', label: 'a', min: -3, max: 3, step: 1, def: 1 }, { key: 'h', label: 'h', min: -4, max: 4, step: 0.5, def: 0 }, { key: 'k', label: 'k', min: -4, max: 4, step: 1, def: 0 }] }
};

/** Polinomio en LaTeX a partir de coeficientes [c_n, ..., c_0]. */
export function polyTex(coefs: number[]): string {
  const deg = coefs.length - 1;
  let s = '';
  coefs.forEach((c, i) => {
    const p = deg - i;
    if (Math.abs(c) < 1e-12) return;
    const sign = c < 0 ? '-' : s ? '+' : '';
    const abs = Math.abs(c);
    const num = abs === 1 && p > 0 ? '' : fracTex(abs);
    const xs = p === 0 ? '' : p === 1 ? 'x' : `x^{${p}}`;
    s += `${s ? ` ${sign} ` : sign}${num}${xs}`;
  });
  return s || '0';
}

const shiftTex = (h: number) => (h === 0 ? 'x' : h > 0 ? `x - ${fracTex(h)}` : `x + ${fracTex(-h)}`);
const plusK = (k: number) => (k === 0 ? '' : k > 0 ? ` + ${fracTex(k)}` : ` - ${fracTex(-k)}`);
const coefTex = (a: number) => (a === 1 ? '' : a === -1 ? '-' : fracTex(a));
const iv = (a: string, b: string, ca: boolean, cb: boolean) => `${ca ? '[' : '('}${a},\\, ${b}${cb ? ']' : ')'}`;

export function analyze(fam: FamilyId, p: Record<string, number>): Analysis {
  switch (fam) {
    case 'afin': {
      const { m, b } = p;
      const f: Fn = (x) => m * x + b;
      return {
        latex: `f(x) = ${polyTex([m, b])}`,
        f,
        domain: '\\mathbb{R}',
        range: m === 0 ? `\\{${fracTex(b)}\\}` : '\\mathbb{R}',
        xInts: m !== 0 ? [-b / m] : b === 0 ? [] : [],
        yInt: b,
        vAsym: [],
        hAsym: [],
        parity: m === 0 && b === 0 ? 'par e impar' : m === 0 ? 'par' : b === 0 ? 'impar' : 'ninguna',
        monotony: m > 0 ? 'Creciente en todo ℝ (m > 0)' : m < 0 ? 'Decreciente en todo ℝ (m < 0)' : 'Constante (m = 0)',
        special: b === 0 && m !== 0 ? `Función lineal: pasa por el origen. Pendiente m = ${fracTex(m)}.` : `Pendiente m = ${fracTex(m)}; ordenada en el origen b = ${fracTex(b)}.`,
        points: []
      };
    }
    case 'abs': {
      const { a, h, k } = p;
      const f: Fn = (x) => a * Math.abs(x - h) + k;
      const t = -k / a;
      const xInts = a === 0 ? [] : t > 0 ? [h - t, h + t] : t === 0 ? [h] : [];
      return {
        latex: `f(x) = ${coefTex(a)}\\left|${shiftTex(h)}\\right|${plusK(k)}`,
        f,
        domain: '\\mathbb{R}',
        range: a > 0 ? iv(fracTex(k), '+\\infty', true, false) : a < 0 ? iv('-\\infty', fracTex(k), false, true) : `\\{${fracTex(k)}\\}`,
        xInts,
        yInt: f(0),
        vAsym: [],
        hAsym: [],
        parity: a === 0 ? 'par' : h === 0 ? 'par' : 'ninguna',
        monotony: a > 0 ? `Decreciente en (−∞, ${h}] y creciente en [${h}, +∞)` : a < 0 ? `Creciente en (−∞, ${h}] y decreciente en [${h}, +∞)` : 'Constante',
        special: `Vértice en (${h}, ${k}).`,
        points: [{ x: h, y: k, label: 'Vértice' }]
      };
    }
    case 'cuadratica': {
      const { a, b, c } = p;
      if (a === 0) return analyze('afin', { m: b, b: c });
      const f: Fn = (x) => a * x * x + b * x + c;
      const hh = -b / (2 * a);
      const kk = f(hh);
      const D = b * b - 4 * a * c;
      const xInts = D > 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((u, v) => u - v) : D === 0 ? [hh] : [];
      return {
        latex: `f(x) = ${polyTex([a, b, c])}`,
        f,
        domain: '\\mathbb{R}',
        range: a > 0 ? iv(fracTex(kk), '+\\infty', true, false) : iv('-\\infty', fracTex(kk), false, true),
        xInts,
        yInt: c,
        vAsym: [],
        hAsym: [],
        parity: b === 0 ? 'par' : 'ninguna',
        monotony: a > 0 ? `Decreciente en (−∞, ${fmtTex(hh)}] y creciente en [${fmtTex(hh)}, +∞)` : `Creciente en (−∞, ${fmtTex(hh)}] y decreciente en [${fmtTex(hh)}, +∞)`,
        special: `Vértice (${fmtTex(hh)}, ${fmtTex(kk)}) · Δ = b² − 4ac = ${fmtTex(D)} → ${D > 0 ? 'dos raíces reales' : D === 0 ? 'una raíz doble' : 'sin raíces reales'}. Eje de simetría x = ${fmtTex(hh)}.`,
        points: [{ x: hh, y: kk, label: a > 0 ? 'Mínimo' : 'Máximo' }]
      };
    }
    case 'potpos': {
      const { a, n } = p;
      const f: Fn = (x) => a * Math.pow(x, n);
      const even = n % 2 === 0;
      return {
        latex: `f(x) = ${coefTex(a)}x${n === 1 ? '' : `^{${n}}`}`,
        f,
        domain: '\\mathbb{R}',
        range: a === 0 ? '\\{0\\}' : even ? (a > 0 ? '[0,\\, +\\infty)' : '(-\\infty,\\, 0]') : '\\mathbb{R}',
        xInts: a === 0 ? [] : [0],
        yInt: 0,
        vAsym: [],
        hAsym: [],
        parity: a === 0 ? 'par e impar' : even ? 'par' : 'impar',
        monotony: a === 0 ? 'Constante' : even ? (a > 0 ? 'Decreciente en (−∞, 0] y creciente en [0, +∞)' : 'Creciente en (−∞, 0] y decreciente en [0, +∞)') : a > 0 ? 'Creciente en todo ℝ' : 'Decreciente en todo ℝ',
        special: even ? 'Exponente par: gráfica en forma de U, simétrica respecto del eje y.' : 'Exponente impar: simétrica respecto del origen.',
        points: []
      };
    }
    case 'potneg': {
      const { a, n } = p;
      const f: Fn = (x) => (x === 0 ? NaN : a / Math.pow(x, n));
      const even = n % 2 === 0;
      return {
        latex: `f(x) = ${a === 1 ? '' : a === -1 ? '-' : fracTex(a)}x^{-${n}} = ${a < 0 ? '-' : ''}\\dfrac{${fracTex(Math.abs(a))}}{x${n === 1 ? '' : `^{${n}}`}}`,
        f,
        domain: '\\mathbb{R} - \\{0\\}',
        range: a === 0 ? '\\{0\\}' : even ? (a > 0 ? '(0,\\, +\\infty)' : '(-\\infty,\\, 0)') : '\\mathbb{R} - \\{0\\}',
        xInts: [],
        yInt: null,
        vAsym: [0],
        hAsym: [0],
        parity: even ? 'par' : 'impar',
        monotony: even ? (a > 0 ? 'Creciente en (−∞, 0) y decreciente en (0, +∞)' : 'Decreciente en (−∞, 0) y creciente en (0, +∞)') : a > 0 ? 'Decreciente en (−∞, 0) y en (0, +∞), por separado' : 'Creciente en (−∞, 0) y en (0, +∞), por separado',
        special: 'Discontinua en x = 0 (asíntota vertical). Nunca toca el eje x (asíntota horizontal y = 0).',
        points: []
      };
    }
    case 'raiz': {
      const { a, n, h, k } = p;
      const even = n % 2 === 0;
      const f: Fn = (x) => a * nthRoot(x - h, n) + k;
      const t = -k / a;
      const xInts = a === 0 ? [] : even ? (t >= 0 ? [h + Math.pow(t, n)] : []) : [h + Math.pow(t, n)];
      const y0 = f(0);
      return {
        latex: `f(x) = ${coefTex(a)}\\sqrt${n === 2 ? '' : `[${n}]`}{${shiftTex(h)}}${plusK(k)}`,
        f,
        domain: even ? iv(fracTex(h), '+\\infty', true, false) : '\\mathbb{R}',
        range: even ? (a > 0 ? iv(fracTex(k), '+\\infty', true, false) : a < 0 ? iv('-\\infty', fracTex(k), false, true) : `\\{${fracTex(k)}\\}`) : a === 0 ? `\\{${fracTex(k)}\\}` : '\\mathbb{R}',
        xInts,
        yInt: Number.isFinite(y0) ? y0 : null,
        vAsym: [],
        hAsym: [],
        parity: !even && h === 0 && k === 0 ? 'impar' : 'ninguna',
        monotony: a > 0 ? `Creciente en todo su dominio` : a < 0 ? 'Decreciente en todo su dominio' : 'Constante',
        special: even ? `Índice par: el radicando debe ser ≥ 0, por eso x ≥ ${fmtTex(h)}. Punto inicial (${fmtTex(h)}, ${fmtTex(k)}).` : 'Índice impar: admite radicandos negativos (∛−8 = −2).',
        points: even ? [{ x: h, y: k, label: 'Inicio' }] : []
      };
    }
    case 'polinomial': {
      const { a, b, c, d } = p;
      const f: Fn = (x) => ((a * x + b) * x + c) * x + d;
      const roots = findRoots(f, -50, 50, 6000);
      // Derivada 3a x² + 2b x + c → puntos críticos exactos
      const A = 3 * a;
      const B = 2 * b;
      const C = c;
      let crit: number[] = [];
      if (A !== 0) {
        const D = B * B - 4 * A * C;
        if (D > 0) crit = [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)].sort((u, v) => u - v);
      } else if (B !== 0) crit = [-C / B];
      const deg = a !== 0 ? 3 : b !== 0 ? 2 : c !== 0 ? 1 : 0;
      const dsign = (x: number) => A * x * x + B * x + C;
      const pts = [-Infinity, ...crit, Infinity];
      const mono: string[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const mid = !Number.isFinite(pts[i]) ? (Number.isFinite(pts[i + 1]) ? pts[i + 1] - 1 : 0) : !Number.isFinite(pts[i + 1]) ? pts[i] + 1 : (pts[i] + pts[i + 1]) / 2;
        const s = dsign(mid);
        const L = Number.isFinite(pts[i]) ? fmtTex(pts[i], 3) : '−∞';
        const R = Number.isFinite(pts[i + 1]) ? fmtTex(pts[i + 1], 3) : '+∞';
        mono.push(`${s > 0 ? 'creciente' : s < 0 ? 'decreciente' : 'constante'} en (${L}, ${R})`);
      }
      const odd = b === 0 && d === 0;
      const evenP = a === 0 && c === 0;
      return {
        latex: `P(x) = ${polyTex([a, b, c, d])}`,
        f,
        domain: '\\mathbb{R}',
        range: deg % 2 === 1 ? '\\mathbb{R}' : deg === 0 ? `\\{${fracTex(d)}\\}` : b > 0 ? iv(fmtTex(f(-c / (2 * b))), '+\\infty', true, false) : iv('-\\infty', fmtTex(f(-c / (2 * b))), false, true),
        xInts: roots,
        yInt: d,
        vAsym: [],
        hAsym: [],
        parity: odd && evenP ? 'par e impar' : odd ? 'impar' : evenP ? 'par' : 'ninguna',
        monotony: mono.join('; '),
        special: `Grado ${deg}: tiene a lo más ${deg} raíces reales. Puntos críticos (derivada = 0): ${crit.length ? crit.map((x) => fmtTex(x, 3)).join(', ') : 'ninguno'}.`,
        points: crit.map((x) => ({ x, y: f(x), label: 'Extremo' }))
      };
    }
    case 'racional': {
      const { a, b, c, d } = p;
      const f: Fn = (x) => {
        const den = c * x + d;
        return den === 0 ? NaN : (a * x + b) / den;
      };
      const det = a * d - b * c;
      const num = polyTex([a, b]);
      const den = polyTex([c, d]);
      if (c === 0) {
        return { ...analyze('afin', { m: d === 0 ? 0 : a / d, b: d === 0 ? 0 : b / d }), latex: `f(x) = \\dfrac{${num}}{${den}}`, special: d === 0 ? 'Denominador nulo: la función no está definida.' : 'Con c = 0 la función es afín.' };
      }
      const va = -d / c;
      const ha = a / c;
      if (det === 0) {
        return {
          latex: `f(x) = \\dfrac{${num}}{${den}}`,
          f,
          domain: `\\mathbb{R} - \\{${fracTex(va)}\\}`,
          range: `\\{${fracTex(ha)}\\}`,
          xInts: ha === 0 ? [] : [],
          yInt: d !== 0 ? b / d : null,
          vAsym: [],
          hAsym: [],
          parity: 'ninguna',
          monotony: 'Constante (salvo el hueco)',
          special: `ad − bc = 0: numerador y denominador son proporcionales. La gráfica es la recta y = ${fracTex(ha)} con un hueco en x = ${fracTex(va)}.`,
          points: [{ x: va, y: ha, label: 'Hueco' }]
        };
      }
      return {
        latex: `f(x) = \\dfrac{${num}}{${den}}`,
        f,
        domain: `\\mathbb{R} - \\{${fracTex(va)}\\}`,
        range: `\\mathbb{R} - \\{${fracTex(ha)}\\}`,
        xInts: a !== 0 ? [-b / a] : [],
        yInt: d !== 0 ? b / d : null,
        vAsym: [va],
        hAsym: [ha],
        parity: b === 0 && d === 0 ? 'par' : a === 0 && d === 0 ? 'impar' : 'ninguna',
        monotony: det > 0 ? `Creciente en (−∞, ${fmtTex(va)}) y en (${fmtTex(va)}, +∞), por separado` : `Decreciente en (−∞, ${fmtTex(va)}) y en (${fmtTex(va)}, +∞), por separado`,
        special: `Asíntota vertical x = −d/c = ${fmtTex(va)}; horizontal y = a/c = ${fmtTex(ha)}. ad − bc = ${fmtTex(det)}.`,
        points: []
      };
    }
    case 'entera': {
      const { a, h, k } = p;
      const f: Fn = (x) => a * Math.floor(x - h + 1e-12) + k;
      return {
        latex: `f(x) = ${coefTex(a)}\\lfloor ${shiftTex(h)} \\rfloor${plusK(k)}`,
        f,
        domain: '\\mathbb{R}',
        range: a === 0 ? `\\{${fracTex(k)}\\}` : a === 1 && Number.isInteger(k) ? '\\mathbb{Z}' : `\\{${fracTex(a)}n${plusK(k)} : n \\in \\mathbb{Z}\\}`,
        xInts: [],
        yInt: f(0),
        vAsym: [],
        hAsym: [],
        parity: 'ninguna',
        monotony: a > 0 ? 'Creciente en sentido amplio (no decreciente): escalones que suben' : a < 0 ? 'Decreciente en sentido amplio: escalones que bajan' : 'Constante',
        special: `Discontinua en x = ${h === 0 ? 'n' : `n ${h > 0 ? '+' : '−'} ${Math.abs(h)}`} (n ∈ ℤ). Cada escalón incluye su extremo izquierdo (●) y excluye el derecho (○).`,
        points: [],
        steps: true
      };
    }
  }
}

/** Comprobación numérica de la paridad (para verificar el análisis exacto). */
export function numericParity(f: Fn): 'par' | 'impar' | 'ninguna' | 'par e impar' {
  const xs = [0.37, 1.13, 2.71, 3.3, 0.9, 4.4];
  let even = true;
  let odd = true;
  let any = false;
  for (const x of xs) {
    const a = f(x);
    const b = f(-x);
    if (!Number.isFinite(a) && !Number.isFinite(b)) continue;
    if (Number.isFinite(a) !== Number.isFinite(b)) return 'ninguna';
    any = true;
    if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(a))) even = false;
    if (Math.abs(a + b) > 1e-9 * Math.max(1, Math.abs(a))) odd = false;
  }
  if (!any) return 'ninguna';
  return even && odd ? 'par e impar' : even ? 'par' : odd ? 'impar' : 'ninguna';
}
