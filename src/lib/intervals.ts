// Operaciones exactas entre intervalos de la recta real (unión, intersección, diferencia).
export type Piece = { a: number; b: number; ca: boolean; cb: boolean };

export const contains = (p: Piece, x: number) => (x > p.a || (x === p.a && p.ca)) && (x < p.b || (x === p.b && p.cb));

/**
 * Se divide la recta en "átomos": tramos abiertos entre extremos y los propios extremos.
 * Se evalúa la pertenencia en cada átomo y se fusionan los consecutivos que pertenecen.
 */
export function combineIntervals(I: Piece, J: Piece, op: 'u' | 'n' | 'd'): Piece[] {
  const test = (x: number) => {
    const a = contains(I, x);
    const b = contains(J, x);
    return op === 'u' ? a || b : op === 'n' ? a && b : a && !b;
  };
  const pts = [...new Set([I.a, I.b, J.a, J.b].filter(Number.isFinite))].sort((x, y) => x - y);
  type Atom = { a: number; b: number; point: boolean; inside: boolean };
  const atoms: Atom[] = [];
  const openMid = (lo: number, hi: number) => (!Number.isFinite(lo) ? (Number.isFinite(hi) ? hi - 1 : 0) : !Number.isFinite(hi) ? lo + 1 : (lo + hi) / 2);
  let prev = -Infinity;
  for (const p of pts) {
    atoms.push({ a: prev, b: p, point: false, inside: test(openMid(prev, p)) });
    atoms.push({ a: p, b: p, point: true, inside: test(p) });
    prev = p;
  }
  atoms.push({ a: prev, b: Infinity, point: false, inside: test(openMid(prev, Infinity)) });
  const out: Piece[] = [];
  let cur: Piece | null = null;
  for (const at of atoms) {
    if (!at.inside) {
      if (cur) out.push(cur);
      cur = null;
      continue;
    }
    if (!cur) cur = { a: at.a, b: at.b, ca: at.point, cb: at.point };
    else {
      cur.b = at.b;
      cur.cb = at.point;
    }
  }
  if (cur) out.push(cur);
  return out.map((p) => ({ ...p, ca: Number.isFinite(p.a) && p.ca, cb: Number.isFinite(p.b) && p.cb }));
}
