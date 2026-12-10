// Fórmulas químicas, masa molar, balanceo algebraico, gases ideales y estequiometría.
import { BY_SYMBOL } from './elements';

export class FormulaError extends Error {}

export type Counts = Record<string, number>;

/** Analiza fórmulas con paréntesis, corchetes e hidratos: Ca(OH)2, Fe2(SO4)3, CuSO4·5H2O. */
export function parseFormula(src: string): Counts {
  const s = src.replace(/\s+/g, '').replace(/[₀-₉]/g, (d) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d)));
  if (!s) throw new FormulaError('Escribe una fórmula');
  const parts = s.split(/[·*.]/);
  const total: Counts = {};
  for (const part of parts) {
    const m = part.match(/^(\d+)(.*)$/);
    const mult = m ? Number(m[1]) : 1;
    const body = m ? m[2] : part;
    const c = parseGroup(body);
    for (const [k, v] of Object.entries(c)) total[k] = (total[k] ?? 0) + v * mult;
  }
  return total;
}

function parseGroup(s: string): Counts {
  let i = 0;
  const readNum = () => {
    let j = i;
    while (j < s.length && /\d/.test(s[j])) j++;
    const n = j > i ? Number(s.slice(i, j)) : 1;
    i = j;
    return n;
  };
  function group(close?: string): Counts {
    const acc: Counts = {};
    const add = (c: Counts, k: number) => {
      for (const [e, v] of Object.entries(c)) acc[e] = (acc[e] ?? 0) + v * k;
    };
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(' || ch === '[') {
        i++;
        const inner = group(ch === '(' ? ')' : ']');
        add(inner, readNum());
      } else if (ch === ')' || ch === ']') {
        if (ch !== close) throw new FormulaError('Paréntesis mal cerrados');
        i++;
        return acc;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        while (i < s.length && /[a-z]/.test(s[i])) sym += s[i++];
        if (!BY_SYMBOL[sym]) throw new FormulaError(`«${sym}» no es un símbolo químico (revisa mayúsculas y minúsculas)`);
        add({ [sym]: 1 }, readNum());
      } else if (/[a-z]/.test(ch)) {
        throw new FormulaError(`Los símbolos empiezan con mayúscula: revisa «${ch}»`);
      } else if (/[+\-^]/.test(ch)) {
        // cargas: se ignoran (e.g. SO4^2-)
        i++;
        while (i < s.length && /[\d+-]/.test(s[i])) i++;
      } else throw new FormulaError(`Símbolo no permitido: «${ch}»`);
    }
    if (close) throw new FormulaError('Falta cerrar un paréntesis');
    return acc;
  }
  return group();
}

export interface MolarMassResult {
  total: number;
  rows: { symbol: string; count: number; mass: number; subtotal: number; percent: number }[];
}

export function molarMass(formula: string): MolarMassResult {
  const c = parseFormula(formula);
  const rows = Object.entries(c).map(([symbol, count]) => {
    const mass = BY_SYMBOL[symbol].mass;
    return { symbol, count, mass, subtotal: mass * count, percent: 0 };
  });
  const total = rows.reduce((a, r) => a + r.subtotal, 0);
  rows.forEach((r) => (r.percent = (100 * r.subtotal) / total));
  return { total, rows };
}

/** Fórmula con subíndices en LaTeX: Fe2(SO4)3 → \mathrm{Fe_{2}(SO_{4})_{3}} */
export function formulaLatex(f: string): string {
  const body = f.replace(/(\d+)/g, (_m, d, off) => {
    const prev = f[off - 1];
    return off === 0 || prev === '·' || prev === '*' ? d : `_{${d}}`;
  });
  return `\\mathrm{${body.replace(/·|\*/g, '\\cdot ')}}`;
}

// ---------------------------------------------------------------------------
// Aritmética racional exacta para el balanceo

type Frac = [bigint, bigint];
const gcdB = (a: bigint, b: bigint): bigint => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};
const fr = (n: bigint, d: bigint = 1n): Frac => {
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  const g = gcdB(n, d) || 1n;
  return [n / g, d / g];
};
const sub = (a: Frac, b: Frac) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const mul = (a: Frac, b: Frac) => fr(a[0] * b[0], a[1] * b[1]);
const div = (a: Frac, b: Frac) => fr(a[0] * b[1], a[1] * b[0]);

export interface BalanceResult {
  reactants: string[];
  products: string[];
  coefficients: number[];
  elements: string[];
  /** Ecuaciones del método algebraico, una por elemento (LaTeX). */
  systemLatex: string[];
  /** Conteo de átomos de cada elemento a cada lado tras balancear. */
  check: { element: string; left: number; right: number }[];
}

export function splitEquation(eq: string): { reactants: string[]; products: string[] } {
  const norm = eq.replace(/⟶|→|=>|->|=/g, '>');
  const sides = norm.split('>');
  if (sides.length !== 2) throw new FormulaError('Separa reactivos y productos con una flecha: →, -> o =');
  const clean = (side: string) =>
    side
      .split('+')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => t.replace(/^\d+(?=[A-Z(\[])/, '')); // quitar coeficientes escritos por el usuario
  const reactants = clean(sides[0]);
  const products = clean(sides[1]);
  if (!reactants.length || !products.length) throw new FormulaError('Faltan reactivos o productos');
  return { reactants, products };
}

/** Balanceo por el método algebraico: núcleo (espacio nulo) de la matriz de composición. */
export function balance(eq: string): BalanceResult {
  const { reactants, products } = splitEquation(eq);
  const species = [...reactants, ...products];
  const counts = species.map(parseFormula);
  const elements = [...new Set(counts.flatMap((c) => Object.keys(c)))];
  const nR = reactants.length;
  // matriz: filas = elementos, columnas = especies (productos con signo negativo)
  const M: Frac[][] = elements.map((el) => species.map((_, j) => fr(BigInt((counts[j][el] ?? 0) * (j < nR ? 1 : -1)))));
  const rows = M.length;
  const cols = species.length;
  // reducción a forma escalonada reducida
  const pivots: number[] = [];
  let r = 0;
  for (let c = 0; c < cols && r < rows; c++) {
    let p = r;
    while (p < rows && M[p][c][0] === 0n) p++;
    if (p === rows) continue;
    [M[r], M[p]] = [M[p], M[r]];
    const pv = M[r][c];
    M[r] = M[r].map((x) => div(x, pv));
    for (let i = 0; i < rows; i++) {
      if (i !== r && M[i][c][0] !== 0n) {
        const f = M[i][c];
        M[i] = M[i].map((x, j) => sub(x, mul(f, M[r][j])));
      }
    }
    pivots.push(c);
    r++;
  }
  const free = [...Array(cols).keys()].filter((c) => !pivots.includes(c));
  if (free.length === 0) throw new FormulaError('La ecuación no puede balancearse: revisa las fórmulas (¿falta o sobra alguna especie?)');
  if (free.length > 1) throw new FormulaError('La ecuación admite varias combinaciones independientes; separa la reacción en ecuaciones más simples');
  const fcol = free[0];
  const sol: Frac[] = Array(cols).fill(fr(0n));
  sol[fcol] = fr(1n);
  pivots.forEach((pc, i) => {
    sol[pc] = fr(-M[i][fcol][0], M[i][fcol][1]);
  });
  // a enteros mínimos
  const lcm = sol.reduce((acc, [, d]) => (acc * d) / gcdB(acc, d), 1n);
  let ints = sol.map(([n, d]) => (n * lcm) / d);
  const g = ints.reduce((a, b) => gcdB(a, b), 0n);
  ints = ints.map((v) => v / g);
  if (ints.some((v) => v < 0n)) ints = ints.map((v) => -v);
  if (ints.some((v) => v <= 0n)) throw new FormulaError('No existe un balanceo con coeficientes positivos: revisa que reactivos y productos sean correctos');
  const coefficients = ints.map(Number);
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const systemLatex = elements.map((el) => {
    const term = (j: number) => {
      const n = counts[j][el] ?? 0;
      return n ? `${n === 1 ? '' : n}${letters[j]}` : null;
    };
    const left = reactants.map((_, j) => term(j)).filter(Boolean).join(' + ') || '0';
    const right = products.map((_, j) => term(j + nR)).filter(Boolean).join(' + ') || '0';
    return `\\text{${el}}:\; ${left} = ${right}`;
  });
  const check = elements.map((el) => ({
    element: el,
    left: reactants.reduce((a, _, j) => a + (counts[j][el] ?? 0) * coefficients[j], 0),
    right: products.reduce((a, _, j) => a + (counts[j + nR][el] ?? 0) * coefficients[j + nR], 0)
  }));
  return { reactants, products, coefficients, elements, systemLatex, check };
}

export function balancedLatex(b: BalanceResult): string {
  const side = (list: string[], off: number) => list.map((f, j) => `${b.coefficients[j + off] === 1 ? '' : b.coefficients[j + off]}${formulaLatex(f)}`).join(' + ');
  return `${side(b.reactants, 0)} \\longrightarrow ${side(b.products, b.reactants.length)}`;
}

/** Clasificación heurística de la reacción por su forma (para orientar; no sustituye el análisis químico). */
export function classifyReaction(reactants: string[], products: string[]): string[] {
  const out: string[] = [];
  const isElement = (f: string) => Object.keys(parseFormula(f)).length === 1;
  const has = (list: string[], f: string) => list.some((x) => x.replace(/\s/g, '') === f);
  if (reactants.some((r) => /^C\d*H\d+(O\d*)?$/.test(r)) && has(reactants, 'O2') && has(products, 'CO2') && has(products, 'H2O')) out.push('Combustión');
  if (reactants.length >= 2 && products.length === 1) out.push('Síntesis (combinación)');
  if (reactants.length === 1 && products.length >= 2) out.push('Descomposición');
  if (reactants.length === 2 && products.length === 2) {
    const elR = reactants.filter(isElement).length;
    const elP = products.filter(isElement).length;
    if (elR === 1 && elP === 1) out.push('Simple desplazamiento (sustitución)');
    else if (elR === 0 && elP === 0) out.push('Doble desplazamiento (metátesis)');
  }
  return out.length ? out : ['Sin clasificación automática: analiza el tipo de cambio'];
}

// ---------------------------------------------------------------------------
// Gases

export const R_ATM = 0.082057; // atm·L/(mol·K)
export const R_KPA = 8.314; // kPa·L/(mol·K)

export type PUnit = 'atm' | 'kPa' | 'mmHg';
export type VUnit = 'L' | 'mL' | 'm3';
export type TUnit = 'K' | '°C';

export const toAtm = (p: number, u: PUnit) => (u === 'atm' ? p : u === 'kPa' ? p / 101.325 : p / 760);
export const fromAtm = (p: number, u: PUnit) => (u === 'atm' ? p : u === 'kPa' ? p * 101.325 : p * 760);
export const toL = (v: number, u: VUnit) => (u === 'L' ? v : u === 'mL' ? v / 1000 : v * 1000);
export const fromL = (v: number, u: VUnit) => (u === 'L' ? v : u === 'mL' ? v * 1000 : v / 1000);
export const toK = (t: number, u: TUnit) => (u === 'K' ? t : t + 273.15);
export const fromK = (t: number, u: TUnit) => (u === 'K' ? t : t - 273.15);

/** PV = nRT. Pasa exactamente un valor como null para despejarlo (unidades: atm, L, mol, K). */
export function idealGas(v: { P: number | null; V: number | null; n: number | null; T: number | null }) {
  const missing = (Object.keys(v) as (keyof typeof v)[]).filter((k) => v[k] === null);
  if (missing.length !== 1) throw new Error('Deja exactamente una incógnita');
  const { P, V, n, T } = v;
  switch (missing[0]) {
    case 'P':
      return { key: 'P', value: (n! * R_ATM * T!) / V! };
    case 'V':
      return { key: 'V', value: (n! * R_ATM * T!) / P! };
    case 'n':
      return { key: 'n', value: (P! * V!) / (R_ATM * T!) };
    default:
      return { key: 'T', value: (P! * V!) / (n! * R_ATM) };
  }
}

/** Ley combinada P1V1/T1 = P2V2/T2 (n constante). Despeja la incógnita null del estado 2. */
export function combinedGas(s1: { P: number; V: number; T: number }, s2: { P: number | null; V: number | null; T: number | null }) {
  const k = (s1.P * s1.V) / s1.T;
  if (s2.P === null) return { key: 'P', value: (k * s2.T!) / s2.V! };
  if (s2.V === null) return { key: 'V', value: (k * s2.T!) / s2.P! };
  return { key: 'T', value: (s2.P! * s2.V!) / k };
}

// ---------------------------------------------------------------------------
// Estequiometría

export interface StoichResult {
  molesGiven: number;
  ratio: [number, number];
  molesTarget: number;
  massTarget: number;
  mmGiven: number;
  mmTarget: number;
}

export function gramsToGrams(b: BalanceResult, givenIdx: number, givenMass: number, targetIdx: number): StoichResult {
  const species = [...b.reactants, ...b.products];
  const mmGiven = molarMass(species[givenIdx]).total;
  const mmTarget = molarMass(species[targetIdx]).total;
  const molesGiven = givenMass / mmGiven;
  const ratio: [number, number] = [b.coefficients[targetIdx], b.coefficients[givenIdx]];
  const molesTarget = (molesGiven * ratio[0]) / ratio[1];
  return { molesGiven, ratio, molesTarget, massTarget: molesTarget * mmTarget, mmGiven, mmTarget };
}

/** Reactivo limitante: masas (g) de cada reactivo; devuelve índice del limitante y el avance de reacción (mol). */
export function limitingReagent(b: BalanceResult, masses: number[]) {
  const xi = b.reactants.map((f, j) => masses[j] / molarMass(f).total / b.coefficients[j]);
  let lim = 0;
  xi.forEach((v, j) => {
    if (v < xi[lim]) lim = j;
  });
  return { limiting: lim, extent: xi[lim], perReactant: xi };
}

export const AVOGADRO = 6.02214076e23;
