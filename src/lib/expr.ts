// Analizador seguro de expresiones matemáticas (sin eval). Devuelve una función f(x).
// Admite: + − * / ^, paréntesis, multiplicación implícita (2x, 3(x+1), x sin x), constantes pi, e,
// funciones sin cos tan sec csc cot asin acos atan (y arcsen/arccos/arctan), sqrt, cbrt, raiz(x,n),
// abs, ent/floor (parte entera), ln, log (base 10), logb(base, x), exp, sen (alias de sin), |x|.

export type Fn = (x: number) => number;

type Tok =
  | { t: 'num'; v: number }
  | { t: 'id'; v: string }
  | { t: 'op'; v: string }
  | { t: '(' }
  | { t: ')' }
  | { t: ',' }
  | { t: '|' };

export class ExprError extends Error {}

/** cos(π/2) en coma flotante vale 6e-17, no 0: se trata como cero para respetar el dominio. */
const nearZero = (v: number) => Math.abs(v) < 1e-12;

const FUNCS: Record<string, (...a: number[]) => number> = {
  sin: Math.sin,
  sen: Math.sin,
  cos: Math.cos,
  tan: (x) => (nearZero(Math.cos(x)) ? NaN : Math.tan(x)),
  tg: (x) => (nearZero(Math.cos(x)) ? NaN : Math.tan(x)),
  sec: (x) => (nearZero(Math.cos(x)) ? NaN : 1 / Math.cos(x)),
  csc: (x) => (nearZero(Math.sin(x)) ? NaN : 1 / Math.sin(x)),
  cosec: (x) => (nearZero(Math.sin(x)) ? NaN : 1 / Math.sin(x)),
  cot: (x) => (nearZero(Math.sin(x)) ? NaN : Math.cos(x) / Math.sin(x)),
  ctg: (x) => (nearZero(Math.sin(x)) ? NaN : Math.cos(x) / Math.sin(x)),
  asin: Math.asin,
  arcsin: Math.asin,
  arcsen: Math.asin,
  acos: Math.acos,
  arccos: Math.acos,
  atan: Math.atan,
  arctan: Math.atan,
  arctg: Math.atan,
  sqrt: Math.sqrt,
  raiz: (x, n = 2) => nthRoot(x, n),
  cbrt: Math.cbrt,
  abs: Math.abs,
  floor: Math.floor,
  ent: Math.floor,
  ln: Math.log,
  log: (x) => Math.log10(x),
  logb: (b, x) => (b > 0 && b !== 1 ? Math.log(x) / Math.log(b) : NaN),
  exp: Math.exp
};

/** Raíz n-ésima real: para n impar admite radicandos negativos. */
export function nthRoot(x: number, n: number): number {
  if (!Number.isInteger(n) || n < 1) return NaN;
  if (x < 0) return n % 2 === 1 ? -Math.pow(-x, 1 / n) : NaN;
  return Math.pow(x, 1 / n);
}

function tokenize(src: string): Tok[] {
  const s = src
    .replace(/π/g, 'pi')
    .replace(/·|×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/√/g, 'sqrt')
    .replace(/\s+/g, '');
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) throw new ExprError(`Número mal escrito: ${s.slice(i, j)}`);
      out.push({ t: 'num', v });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      let word = s.slice(i, j).toLowerCase();
      // separar palabras pegadas como "2xsinx" → x, sin, x
      while (word.length) {
        const fn = Object.keys(FUNCS)
          .sort((a, b) => b.length - a.length)
          .find((f) => word.startsWith(f));
        if (fn) {
          out.push({ t: 'id', v: fn });
          word = word.slice(fn.length);
        } else if (word.startsWith('pi')) {
          out.push({ t: 'id', v: 'pi' });
          word = word.slice(2);
        } else if (word[0] === 'x' || word[0] === 'e') {
          out.push({ t: 'id', v: word[0] });
          word = word.slice(1);
        } else throw new ExprError(`No reconozco «${word}». Usa x, pi, e y funciones como sin, sqrt, ln.`);
      }
      i = j;
      continue;
    }
    if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
      continue;
    }
    if (c === '(' || c === '[') {
      out.push({ t: '(' });
      i++;
      continue;
    }
    if (c === ')' || c === ']') {
      out.push({ t: ')' });
      i++;
      continue;
    }
    if (c === ',' || c === ';') {
      out.push({ t: ',' });
      i++;
      continue;
    }
    if (c === '|') {
      out.push({ t: '|' });
      i++;
      continue;
    }
    throw new ExprError(`Símbolo no permitido: «${c}»`);
  }
  return out;
}

type Node =
  | { k: 'num'; v: number }
  | { k: 'x' }
  | { k: 'neg'; a: Node }
  | { k: 'bin'; op: string; a: Node; b: Node }
  | { k: 'call'; f: string; args: Node[] };

export function parseExpr(src: string): Node {
  const toks = tokenize(src);
  if (!toks.length) throw new ExprError('Escribe una expresión, por ejemplo x^2 - 1');
  let p = 0;
  let absDepth = 0;
  const peek = () => toks[p];

  const startsFactor = (t: Tok | undefined) =>
    !!t && (t.t === 'num' || t.t === 'id' || t.t === '(' || (t.t === '|' && absDepth === 0));

  function expr(): Node {
    let left = term();
    while (peek() && peek().t === 'op' && ((peek() as { v: string }).v === '+' || (peek() as { v: string }).v === '-')) {
      const op = (toks[p++] as { v: string }).v;
      left = { k: 'bin', op, a: left, b: term() };
    }
    return left;
  }
  function term(): Node {
    let left = unary();
    for (;;) {
      const t = peek();
      if (t && t.t === 'op' && (t.v === '*' || t.v === '/')) {
        p++;
        left = { k: 'bin', op: t.v, a: left, b: unary() };
      } else if (startsFactor(t)) {
        left = { k: 'bin', op: '*', a: left, b: power() }; // multiplicación implícita
      } else break;
    }
    return left;
  }
  function unary(): Node {
    const t = peek();
    if (t && t.t === 'op' && (t.v === '-' || t.v === '+')) {
      p++;
      const a = unary();
      return t.v === '-' ? { k: 'neg', a } : a;
    }
    return power();
  }
  function power(): Node {
    const base = atom();
    const t = peek();
    if (t && t.t === 'op' && t.v === '^') {
      p++;
      return { k: 'bin', op: '^', a: base, b: unary() }; // asociativa a la derecha, admite exponente negativo
    }
    return base;
  }
  function atom(): Node {
    const t = toks[p];
    if (!t) throw new ExprError('La expresión está incompleta');
    if (t.t === 'num') {
      p++;
      return { k: 'num', v: t.v };
    }
    if (t.t === '|') {
      p++;
      absDepth++;
      const inner = expr();
      absDepth--;
      if (!toks[p] || toks[p].t !== '|') throw new ExprError('Falta cerrar el valor absoluto |…|');
      p++;
      return { k: 'call', f: 'abs', args: [inner] };
    }
    if (t.t === '(') {
      p++;
      const inner = expr();
      if (!toks[p] || toks[p].t !== ')') throw new ExprError('Falta cerrar un paréntesis');
      p++;
      return inner;
    }
    if (t.t === 'id') {
      p++;
      if (t.v === 'x') return { k: 'x' };
      if (t.v === 'pi') return { k: 'num', v: Math.PI };
      if (t.v === 'e') return { k: 'num', v: Math.E };
      // función
      const nt = toks[p];
      if (nt && nt.t === '(') {
        p++;
        const args = [expr()];
        while (toks[p] && toks[p].t === ',') {
          p++;
          args.push(expr());
        }
        if (!toks[p] || toks[p].t !== ')') throw new ExprError(`Falta cerrar el paréntesis de ${t.v}(…)`);
        p++;
        return { k: 'call', f: t.v, args };
      }
      // sin x, sqrt x: argumento sin paréntesis (un factor con potencia)
      return { k: 'call', f: t.v, args: [power()] };
    }
    throw new ExprError('Falta un número o x');
  }
  const tree = expr();
  if (p < toks.length) throw new ExprError('Sobran símbolos en la expresión');
  return tree;
}

function powReal(a: number, b: number): number {
  // Potencias de base negativa con exponente racional de denominador impar (ej. (-8)^(1/3) = -2)
  if (a < 0 && !Number.isInteger(b)) {
    for (let q = 3; q <= 15; q += 2) {
      const pnum = b * q;
      if (Math.abs(pnum - Math.round(pnum)) < 1e-9) {
        const r = Math.pow(-a, b);
        return Math.round(pnum) % 2 === 0 ? r : -r;
      }
    }
    return NaN;
  }
  return Math.pow(a, b);
}

export function compileNode(n: Node): Fn {
  switch (n.k) {
    case 'num':
      return () => n.v;
    case 'x':
      return (x) => x;
    case 'neg': {
      const a = compileNode(n.a);
      return (x) => -a(x);
    }
    case 'bin': {
      const a = compileNode(n.a);
      const b = compileNode(n.b);
      switch (n.op) {
        case '+':
          return (x) => a(x) + b(x);
        case '-':
          return (x) => a(x) - b(x);
        case '*':
          return (x) => a(x) * b(x);
        case '/':
          return (x) => {
            const d = b(x);
            return d === 0 ? NaN : a(x) / d;
          };
        default:
          return (x) => powReal(a(x), b(x));
      }
    }
    case 'call': {
      const f = FUNCS[n.f];
      if (!f) throw new ExprError(`Función desconocida: ${n.f}`);
      const args = n.args.map(compileNode);
      if (n.f === 'logb' && args.length !== 2) throw new ExprError('logb necesita dos datos: logb(base, x)');
      return (x) => {
        const v = f(...args.map((g) => g(x)));
        return Number.isFinite(v) ? v : NaN;
      };
    }
  }
}

export function compile(src: string): Fn {
  return compileNode(parseExpr(src));
}

export function tryCompile(src: string): { fn?: Fn; error?: string } {
  try {
    return { fn: compile(src) };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

// ---------------------------------------------------------------------------
// Muestreo para gráficas con detección de discontinuidades por bisección.

export interface Segment {
  pts: [number, number][];
}

export function sampleFunction(f: Fn, x0: number, x1: number, n = 600, yClip = 1e6): Segment[] {
  const segs: Segment[] = [];
  let cur: [number, number][] = [];
  const dx = (x1 - x0) / n;
  let px = x0;
  let py = f(x0);
  const flush = () => {
    if (cur.length > 1) segs.push({ pts: cur });
    cur = [];
  };
  if (Number.isFinite(py) && Math.abs(py) < yClip) cur.push([px, py]);
  for (let i = 1; i <= n; i++) {
    const x = x0 + i * dx;
    const y = f(x);
    const okPrev = Number.isFinite(py) && Math.abs(py) < yClip;
    const ok = Number.isFinite(y) && Math.abs(y) < yClip;
    if (ok && okPrev && isJump(f, px, x, py, y)) {
      flush();
    } else if (!ok) {
      if (okPrev) {
        // acercarse al borde del dominio
        const edge = edgeTowards(f, px, x, true);
        if (edge) cur.push(edge);
      }
      flush();
    } else if (!okPrev) {
      const edge = edgeTowards(f, x, px, false);
      if (edge) cur.push(edge);
    }
    if (ok) cur.push([x, y]);
    px = x;
    py = y;
  }
  flush();
  return segs;
}

function edgeTowards(f: Fn, good: number, bad: number, _forward: boolean): [number, number] | null {
  let g = good;
  let b = bad;
  for (let k = 0; k < 30; k++) {
    const m = (g + b) / 2;
    const v = f(m);
    if (Number.isFinite(v)) g = m;
    else b = m;
  }
  const v = f(g);
  return Number.isFinite(v) ? [g, v] : null;
}

/** ¿Hay un salto (discontinuidad) entre a y b? Se biseca: en una función continua la brecha se reduce. */
export function isJump(f: Fn, a: number, b: number, fa: number, fb: number): boolean {
  let gap = Math.abs(fb - fa);
  if (gap < 1e-3) return false;
  let lo = a;
  let hi = b;
  let flo = fa;
  let fhi = fb;
  for (let k = 0; k < 40; k++) {
    const m = (lo + hi) / 2;
    const fm = f(m);
    if (!Number.isFinite(fm)) return true;
    // conservar la mitad con mayor variación
    if (Math.abs(fm - flo) > Math.abs(fhi - fm)) {
      hi = m;
      fhi = fm;
    } else {
      lo = m;
      flo = fm;
    }
    gap = Math.abs(fhi - flo);
    if (gap < 1e-6) return false;
    if (hi - lo < 1e-12) break;
  }
  return gap > 1e-3;
}

/** Raíces reales en [a,b] por cambios de signo + bisección (incluye ceros exactos). */
export function findRoots(f: Fn, a: number, b: number, n = 2000): number[] {
  const roots: number[] = [];
  const dx = (b - a) / n;
  let x0 = a;
  let y0 = f(a);
  const push = (r: number) => {
    if (!roots.some((q) => Math.abs(q - r) < 1e-6)) roots.push(r);
  };
  if (y0 === 0) push(a);
  for (let i = 1; i <= n; i++) {
    const x1 = a + i * dx;
    const y1 = f(x1);
    if (y1 === 0) push(x1);
    else if (Number.isFinite(y0) && Number.isFinite(y1) && y0 * y1 < 0 && !isJump(f, x0, x1, y0, y1)) {
      let lo = x0;
      let hi = x1;
      let flo = y0;
      for (let k = 0; k < 80; k++) {
        const m = (lo + hi) / 2;
        const fm = f(m);
        if (fm === 0) {
          lo = hi = m;
          break;
        }
        if (fm * flo < 0) hi = m;
        else {
          lo = m;
          flo = fm;
        }
      }
      push((lo + hi) / 2);
    } else if (Number.isFinite(y0) && Number.isFinite(y1) && Math.abs(y1) < 1e-9 && Math.abs(y0) > 1e-9) {
      push(x1);
    }
    x0 = x1;
    y0 = y1;
  }
  // tangencias (raíces dobles): mínimos locales de |f| muy próximos a 0
  for (let i = 1; i < n; i++) {
    const xm = a + i * dx;
    const ym = Math.abs(f(xm));
    if (ym < 1e-4 && ym <= Math.abs(f(xm - dx)) && ym <= Math.abs(f(xm + dx))) {
      // refinar por sección dorada sobre |f|
      let lo = xm - dx;
      let hi = xm + dx;
      for (let k = 0; k < 60; k++) {
        const m1 = lo + (hi - lo) / 3;
        const m2 = hi - (hi - lo) / 3;
        if (Math.abs(f(m1)) < Math.abs(f(m2))) hi = m2;
        else lo = m1;
      }
      const r = (lo + hi) / 2;
      if (Math.abs(f(r)) < 1e-9) push(r);
    }
  }
  return roots.sort((p, q) => p - q);
}

export interface Interval {
  a: number;
  b: number;
  closedA: boolean;
  closedB: boolean;
}

/** Aproxima el conjunto {x en [L,R] : pred(x)} como unión de intervalos, refinando bordes por bisección. */
export function intervalsWhere(pred: (x: number) => boolean, L: number, R: number, n = 4000): Interval[] {
  const out: Interval[] = [];
  const dx = (R - L) / n;
  let inside = pred(L);
  let start = L;
  const refine = (a: number, b: number) => {
    // pred(a) != pred(b); devolver punto frontera
    const pa = pred(a);
    let lo = a;
    let hi = b;
    for (let k = 0; k < 60; k++) {
      const m = (lo + hi) / 2;
      if (pred(m) === pa) lo = m;
      else hi = m;
    }
    return (lo + hi) / 2;
  };
  for (let i = 1; i <= n; i++) {
    const x = L + i * dx;
    const p = pred(x);
    if (p !== inside) {
      const edge = snap(refine(x - dx, x));
      if (inside) out.push({ a: start, b: edge, closedA: pred(start), closedB: pred(edge) });
      else start = edge;
      inside = p;
    }
  }
  if (inside) out.push({ a: start, b: R, closedA: pred(start), closedB: pred(R) });
  // Puntos aislados excluidos (p. ej. x = 0 en 1/x) que el muestreo no ve: se prueban candidatos notables.
  const cands: number[] = [];
  for (let k = Math.ceil(L * 4); k <= Math.floor(R * 4); k++) cands.push(k / 4);
  for (let k = Math.ceil((L * 2) / Math.PI); k <= Math.floor((R * 2) / Math.PI); k++) cands.push((k * Math.PI) / 2);
  for (const c of cands) {
    if (pred(c)) continue;
    const idx = out.findIndex((iv) => iv.a < c && c < iv.b);
    if (idx < 0) continue;
    const iv = out[idx];
    if (!pred(c - 1e-7) || !pred(c + 1e-7)) continue;
    out.splice(idx, 1, { a: iv.a, b: c, closedA: iv.closedA, closedB: false }, { a: c, b: iv.b, closedA: false, closedB: iv.closedB });
  }
  return out;
}

/** Redondea a valores "bonitos" cuando están muy cerca (enteros, mitades, π/k). */
export function snap(v: number): number {
  const cands = [Math.round(v), Math.round(v * 2) / 2, Math.round(v * 4) / 4, Math.round(v * 3) / 3];
  for (let k = 1; k <= 12; k++) cands.push((Math.round((v * k) / Math.PI) * Math.PI) / k);
  for (const c of cands) if (Math.abs(c - v) < 1e-7) return c + 0; // +0 evita -0
  return v;
}
