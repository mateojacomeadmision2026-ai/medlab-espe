// Distribución electrónica: regla de Madelung (diagrama de Möller / "regla de las diagonales"),
// configuración real para las excepciones conocidas, notación de gas noble y números cuánticos.

export interface Subshell {
  n: number;
  l: number; // 0=s 1=p 2=d 3=f
  e: number;
}

export const L_LETTER = ['s', 'p', 'd', 'f'];
export const L_CAP = [2, 6, 10, 14];

/** Orden de llenado de Madelung: n + l creciente; a igual n + l, menor n primero. */
export const MADELUNG_ORDER: { n: number; l: number }[] = (() => {
  const out: { n: number; l: number }[] = [];
  for (let n = 1; n <= 8; n++) for (let l = 0; l < Math.min(n, 4); l++) out.push({ n, l });
  return out.sort((a, b) => a.n + a.l - (b.n + b.l) || a.n - b.n);
})();

export function madelung(z: number): Subshell[] {
  const out: Subshell[] = [];
  let left = z;
  for (const { n, l } of MADELUNG_ORDER) {
    if (left <= 0) break;
    const e = Math.min(L_CAP[l], left);
    out.push({ n, l, e });
    left -= e;
  }
  return out;
}

// Excepciones de estado fundamental (datos espectroscópicos, NIST). Se expresan como ajustes sobre Madelung.
const EXCEPTIONS: Record<number, string> = {
  24: '[Ar] 3d5 4s1',
  29: '[Ar] 3d10 4s1',
  41: '[Kr] 4d4 5s1',
  42: '[Kr] 4d5 5s1',
  44: '[Kr] 4d7 5s1',
  45: '[Kr] 4d8 5s1',
  46: '[Kr] 4d10',
  47: '[Kr] 4d10 5s1',
  57: '[Xe] 5d1 6s2',
  58: '[Xe] 4f1 5d1 6s2',
  64: '[Xe] 4f7 5d1 6s2',
  78: '[Xe] 4f14 5d9 6s1',
  79: '[Xe] 4f14 5d10 6s1',
  89: '[Rn] 6d1 7s2',
  90: '[Rn] 6d2 7s2',
  91: '[Rn] 5f2 6d1 7s2',
  92: '[Rn] 5f3 6d1 7s2',
  93: '[Rn] 5f4 6d1 7s2',
  96: '[Rn] 5f7 6d1 7s2',
  103: '[Rn] 5f14 7s2 7p1'
};

const NOBLE: [number, string][] = [
  [86, 'Rn'],
  [54, 'Xe'],
  [36, 'Kr'],
  [18, 'Ar'],
  [10, 'Ne'],
  [2, 'He']
];

function parseConfig(s: string): Subshell[] {
  const out: Subshell[] = [];
  for (const part of s.split(/\s+/)) {
    const m = part.match(/^\[(\w+)\]$/);
    if (m) {
      const z = NOBLE.find(([, sym]) => sym === m[1])![0];
      out.push(...madelung(z));
      continue;
    }
    const mm = part.match(/^(\d)([spdf])(\d+)$/)!;
    out.push({ n: Number(mm[1]), l: L_LETTER.indexOf(mm[2]), e: Number(mm[3]) });
  }
  return out;
}

export function isException(z: number): boolean {
  return z in EXCEPTIONS;
}

/** Configuración real (estado fundamental) en orden de llenado. */
export function groundState(z: number): Subshell[] {
  return EXCEPTIONS[z] ? parseConfig(EXCEPTIONS[z]) : madelung(z);
}

export function configString(sub: Subshell[], latex = false): string {
  return sub.map((s) => (latex ? `${s.n}${L_LETTER[s.l]}^{${s.e}}` : `${s.n}${L_LETTER[s.l]}${sup(s.e)}`)).join(latex ? '\\,' : ' ');
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function sup(n: number): string {
  return String(n)
    .split('')
    .map((d) => SUP[Number(d)])
    .join('');
}

/** Notación abreviada con el gas noble anterior. */
export function nobleGasNotation(z: number, latex = false): string {
  const full = groundState(z);
  const prev = NOBLE.find(([nz]) => nz < z);
  if (!prev) return configString(full, latex);
  const core = madelung(prev[0]);
  const coreKeys = new Map(core.map((s) => [`${s.n}${s.l}`, s.e]));
  const rest = full.filter((s) => coreKeys.get(`${s.n}${s.l}`) !== s.e);
  return `[${prev[1]}]${latex ? '\\,' : ' '}${configString(rest, latex)}`;
}

/** Electrones por nivel n (para el modelo de capas de Bohr, conceptual). */
export function shells(z: number): number[] {
  const out: number[] = [];
  for (const s of groundState(z)) out[s.n - 1] = (out[s.n - 1] ?? 0) + s.e;
  return Array.from(out, (v) => v ?? 0);
}

/** Electrones de valencia para elementos representativos (último nivel); para transición se informa ns + (n−1)d. */
export function valenceElectrons(z: number): number {
  const gs = groundState(z);
  const maxN = Math.max(...gs.map((s) => s.n));
  return gs.filter((s) => s.n === maxN).reduce((a, s) => a + s.e, 0);
}

/** Números cuánticos (n, l, mₗ, mₛ) del electrón diferencial según Madelung, Hund y Pauli (convención mₛ = +½ primero). */
export function lastElectronQuantumNumbers(z: number): { n: number; l: number; ml: number; ms: string; sub: string } {
  const m = madelung(z);
  const last = m[m.length - 1];
  const orbitals = 2 * last.l + 1;
  const e = last.e;
  let idx: number;
  let ms: string;
  if (e <= orbitals) {
    idx = e - 1;
    ms = '+1/2';
  } else {
    idx = e - orbitals - 1;
    ms = '−1/2';
  }
  const ml = -last.l + idx;
  return { n: last.n, l: last.l, ml, ms, sub: `${last.n}${L_LETTER[last.l]}${sup(e)}` };
}

/** Diagrama de orbitales (flechas) para una subcapa: devuelve por orbital ['↑', '↓'] según Hund. */
export function orbitalBoxes(sub: Subshell): string[][] {
  const k = 2 * sub.l + 1;
  const boxes: string[][] = Array.from({ length: k }, () => []);
  for (let i = 0; i < sub.e; i++) boxes[i % k].push(i < k ? '↑' : '↓');
  return boxes;
}
