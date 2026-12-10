// Formato numérico consistente (punto decimal, sin ceros sobrantes) y fracciones.

export function fmt(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return v > 0 ? '∞' : v < 0 ? '−∞' : '—';
  if (Math.abs(v) < 1e-12) return '0';
  if (Math.abs(v) >= 1e6 || Math.abs(v) < 1e-4) {
    const [m, e] = v.toExponential(Math.max(1, digits - 1)).split('e');
    return `${Number(m)}×10^${Number(e)}`;
  }
  const s = Number(v.toFixed(digits)).toString();
  return s.replace('-', '−');
}

/** Igual que fmt pero para LaTeX (notación científica con \times 10^{n}). */
export function fmtTex(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return v > 0 ? '\\infty' : v < 0 ? '-\\infty' : '\\text{—}';
  if (Math.abs(v) < 1e-12) return '0';
  if (Math.abs(v) >= 1e6 || Math.abs(v) < 1e-4) {
    const [m, e] = v.toExponential(Math.max(1, digits - 1)).split('e');
    return `${Number(m)}\\times 10^{${Number(e)}}`;
  }
  return Number(v.toFixed(digits)).toString();
}

/** Aproxima v por una fracción p/q con q ≤ maxDen; null si no hay una suficientemente exacta. */
export function toFraction(v: number, maxDen = 1000, tol = 1e-9): [number, number] | null {
  if (!Number.isFinite(v)) return null;
  const sign = v < 0 ? -1 : 1;
  let x = Math.abs(v);
  let h1 = 1,
    h0 = 0,
    k1 = 0,
    k0 = 1;
  for (let i = 0; i < 40; i++) {
    const a = Math.floor(x);
    [h1, h0] = [a * h1 + h0, h1];
    [k1, k0] = [a * k1 + k0, k1];
    if (k1 > maxDen) return null;
    if (Math.abs(Math.abs(v) - h1 / k1) < tol) return [sign * h1, k1];
    const frac = x - a;
    if (frac < 1e-15) break;
    x = 1 / frac;
  }
  return Math.abs(Math.abs(v) - h1 / k1) < tol ? [sign * h1, k1] : null;
}

export function fracTex(v: number): string {
  const f = toFraction(v, 200);
  if (!f) return fmtTex(v);
  const [p, q] = f;
  if (q === 1) return String(p);
  return p < 0 ? `-\\frac{${-p}}{${q}}` : `\\frac{${p}}{${q}}`;
}

export function intervalTex(a: number, b: number, closedA: boolean, closedB: boolean, show: (v: number) => string = fracTex): string {
  if (a === b) return `\\{${show(a)}\\}`;
  const L = !Number.isFinite(a) ? '(-\\infty' : `${closedA ? '[' : '('}${show(a)}`;
  const R = !Number.isFinite(b) ? '+\\infty)' : `${show(b)}${closedB ? ']' : ')'}`;
  return `${L},\\, ${R}`;
}
