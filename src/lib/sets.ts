// Conjuntos: operaciones con elementos concretos y regiones de diagramas de Venn.
// Una región de Venn se identifica con una máscara de bits: bit i = 1 si está dentro del conjunto i.

export type SetName = 'A' | 'B' | 'C';

export type SNode =
  | { k: 'set'; name: SetName | 'U' | '∅' }
  | { k: 'comp'; a: SNode }
  | { k: 'bin'; op: '∪' | '∩' | '−' | 'Δ'; a: SNode; b: SNode };

export class SetSyntaxError extends Error {}

export function parseSetExpr(src: string): SNode {
  const s = src.replace(/\s+/g, '');
  let i = 0;
  const opAt = (): '∪' | '∩' | '−' | 'Δ' | null => {
    const c = s[i];
    if (c === '∪' || c === 'u' || c === '+') return '∪';
    if (c === '∩' || c === 'n' || c === '*') return '∩';
    if (c === '−' || c === '-' || c === '\\') return '−';
    if (c === 'Δ' || c === '∆' || c === 'd' || c === '△') return 'Δ';
    return null;
  };
  // Todas las operaciones binarias tienen la misma precedencia y asocian a la izquierda;
  // se recomienda usar paréntesis (así se hace en clase).
  function expr(): SNode {
    let left = postfix();
    for (;;) {
      const op = opAt();
      if (!op) break;
      i++;
      left = { k: 'bin', op, a: left, b: postfix() };
    }
    return left;
  }
  function postfix(): SNode {
    let base = atom();
    while (s[i] === "'" || s[i] === 'ᶜ' || s[i] === '’' || s[i] === 'c') {
      i++;
      base = { k: 'comp', a: base };
    }
    return base;
  }
  function atom(): SNode {
    const c = s[i];
    if (c === '(') {
      i++;
      const e = expr();
      if (s[i] !== ')') throw new SetSyntaxError('Falta cerrar un paréntesis');
      i++;
      return e;
    }
    if (c === 'A' || c === 'B' || c === 'C' || c === 'U') {
      i++;
      return { k: 'set', name: c };
    }
    if (c === '∅' || c === 'Ø' || c === '0') {
      i++;
      return { k: 'set', name: '∅' };
    }
    throw new SetSyntaxError(c ? `Símbolo no reconocido: «${c}»` : 'La expresión está incompleta');
  }
  if (!s) throw new SetSyntaxError('Escribe una operación, por ejemplo (A ∪ B) − C');
  const tree = expr();
  if (i < s.length) throw new SetSyntaxError(`Símbolo inesperado: «${s[i]}»`);
  return tree;
}

const IDX: Record<SetName, number> = { A: 0, B: 1, C: 2 };

/** Devuelve el conjunto de regiones (máscaras) que forman la expresión con n conjuntos (2 o 3). */
export function regionsOf(node: SNode, n: 2 | 3): Set<number> {
  const all = new Set<number>();
  for (let m = 0; m < 1 << n; m++) all.add(m);
  const ev = (x: SNode): Set<number> => {
    if (x.k === 'set') {
      if (x.name === 'U') return new Set(all);
      if (x.name === '∅') return new Set();
      const bit = IDX[x.name];
      if (bit >= n) throw new SetSyntaxError(`Con ${n} conjuntos no existe ${x.name}`);
      return new Set([...all].filter((m) => (m >> bit) & 1));
    }
    if (x.k === 'comp') {
      const a = ev(x.a);
      return new Set([...all].filter((m) => !a.has(m)));
    }
    const a = ev(x.a);
    const b = ev(x.b);
    switch (x.op) {
      case '∪':
        return new Set([...a, ...b]);
      case '∩':
        return new Set([...a].filter((m) => b.has(m)));
      case '−':
        return new Set([...a].filter((m) => !b.has(m)));
      case 'Δ':
        return new Set([...all].filter((m) => a.has(m) !== b.has(m)));
    }
  };
  return ev(node);
}

export function setExprToText(x: SNode): string {
  if (x.k === 'set') return x.name;
  if (x.k === 'comp') return x.a.k === 'set' ? `${x.a.name}ᶜ` : `(${setExprToText(x.a)})ᶜ`;
  const side = (m: SNode) => (m.k === 'bin' ? `(${setExprToText(m)})` : setExprToText(m));
  return `${side(x.a)} ${x.op} ${side(x.b)}`;
}

export function setExprToLatex(x: SNode): string {
  const map = { '∪': '\\cup', '∩': '\\cap', '−': '-', 'Δ': '\\triangle' } as const;
  if (x.k === 'set') return x.name === '∅' ? '\\varnothing' : x.name;
  if (x.k === 'comp') return x.a.k === 'set' ? `${setExprToLatex(x.a)}^{c}` : `\\left(${setExprToLatex(x.a)}\\right)^{c}`;
  const side = (m: SNode) => (m.k === 'bin' ? `\\left(${setExprToLatex(m)}\\right)` : setExprToLatex(m));
  return `${side(x.a)} ${map[x.op]} ${side(x.b)}`;
}

/** Evalúa la expresión con conjuntos concretos de elementos (todos dentro de U). */
export function evalWithElements<T>(node: SNode, sets: { U: T[]; A: T[]; B: T[]; C?: T[] }): T[] {
  const ev = (x: SNode): Set<T> => {
    if (x.k === 'set') {
      if (x.name === 'U') return new Set(sets.U);
      if (x.name === '∅') return new Set();
      const arr = sets[x.name];
      if (!arr) throw new SetSyntaxError(`No definiste el conjunto ${x.name}`);
      return new Set(arr);
    }
    if (x.k === 'comp') {
      const a = ev(x.a);
      return new Set(sets.U.filter((e) => !a.has(e)));
    }
    const a = ev(x.a);
    const b = ev(x.b);
    switch (x.op) {
      case '∪':
        return new Set([...a, ...b]);
      case '∩':
        return new Set([...a].filter((e) => b.has(e)));
      case '−':
        return new Set([...a].filter((e) => !b.has(e)));
      case 'Δ':
        return new Set([...[...a].filter((e) => !b.has(e)), ...[...b].filter((e) => !a.has(e))]);
    }
  };
  const res = ev(node);
  return sets.U.filter((e) => res.has(e));
}

export function regionLabel(mask: number, n: 2 | 3): string {
  const names: SetName[] = n === 2 ? ['A', 'B'] : ['A', 'B', 'C'];
  if (mask === 0) return `Fuera de ${names.join(', ')} (solo en U)`;
  const inside = names.filter((_, i) => (mask >> i) & 1);
  const outside = names.filter((_, i) => !((mask >> i) & 1));
  return `En ${inside.join(' y ')}${outside.length ? `, no en ${outside.join(' ni ')}` : ''}`;
}

/** Cardinal de la unión por inclusión–exclusión (dos conjuntos). */
export function unionCardinal(nA: number, nB: number, nAB: number): number {
  return nA + nB - nAB;
}

export function parseElements(src: string): string[] {
  return [
    ...new Set(
      src
        .split(/[,;\s]+/)
        .map((t) => t.trim())
        .filter(Boolean)
    )
  ];
}
