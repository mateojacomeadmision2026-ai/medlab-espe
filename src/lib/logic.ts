// Motor de lógica proposicional: analizador, evaluador, tablas de verdad y clasificación.
// Convención de tablas (habitual en textos de Ecuador): la primera fila es toda V.

export type LogicOp = 'not' | 'and' | 'or' | 'imp' | 'iff' | 'nor' | 'xor';

export type LNode =
  | { k: 'var'; name: string }
  | { k: 'const'; value: boolean }
  | { k: 'not'; a: LNode }
  | { k: 'bin'; op: Exclude<LogicOp, 'not'>; a: LNode; b: LNode };

export const OP_SYMBOL: Record<LogicOp, string> = {
  not: '¬',
  and: '∧',
  or: '∨',
  imp: '→',
  iff: '↔',
  nor: '↓',
  xor: '⊻'
};

export const OP_LATEX: Record<LogicOp, string> = {
  not: '\\neg',
  and: '\\land',
  or: '\\lor',
  imp: '\\rightarrow',
  iff: '\\leftrightarrow',
  nor: '\\downarrow',
  xor: '\\veebar'
};

export const OP_NAME: Record<LogicOp, string> = {
  not: 'Negación',
  and: 'Conjunción',
  or: 'Disyunción (inclusiva)',
  imp: 'Condicional',
  iff: 'Bicondicional',
  nor: 'Conjunción negativa (ni… ni…)',
  xor: 'Disyunción exclusiva'
};

export function applyOp(op: Exclude<LogicOp, 'not'>, a: boolean, b: boolean): boolean {
  switch (op) {
    case 'and':
      return a && b;
    case 'or':
      return a || b;
    case 'imp':
      return !a || b;
    case 'iff':
      return a === b;
    case 'nor':
      return !a && !b;
    case 'xor':
      return a !== b;
  }
}

type Tok =
  | { t: 'var'; v: string }
  | { t: 'const'; v: boolean }
  | { t: 'op'; v: LogicOp }
  | { t: '(' }
  | { t: ')' };

export class LogicSyntaxError extends Error {}

const MULTI: [string, LogicOp][] = [
  ['<->', 'iff'],
  ['<=>', 'iff'],
  ['->', 'imp'],
  ['=>', 'imp'],
  ['xor', 'xor'],
  ['nor', 'nor']
];

const SINGLE: Record<string, LogicOp> = {
  '¬': 'not',
  '~': 'not',
  '!': 'not',
  '∧': 'and',
  '&': 'and',
  '^': 'and',
  '∨': 'or',
  '|': 'or',
  v: 'or',
  '→': 'imp',
  '⇒': 'imp',
  '↔': 'iff',
  '⇔': 'iff',
  '↓': 'nor',
  '⊻': 'xor',
  '⊕': 'xor',
  '△': 'xor',
  '∆': 'xor'
};

export function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  const s = src.trim();
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === '(' || c === '[' || c === '{') {
      out.push({ t: '(' });
      i++;
      continue;
    }
    if (c === ')' || c === ']' || c === '}') {
      out.push({ t: ')' });
      i++;
      continue;
    }
    const multi = MULTI.find(([m]) => s.slice(i, i + m.length).toLowerCase() === m);
    if (multi) {
      out.push({ t: 'op', v: multi[1] });
      i += multi[0].length;
      continue;
    }
    if (SINGLE[c]) {
      out.push({ t: 'op', v: SINGLE[c] });
      i++;
      continue;
    }
    if (c === 'V' || c === 'F') {
      out.push({ t: 'const', v: c === 'V' });
      i++;
      continue;
    }
    if (/[a-uw-z]/.test(c)) {
      out.push({ t: 'var', v: c });
      i++;
      continue;
    }
    throw new LogicSyntaxError(`Símbolo no reconocido: «${c}»`);
  }
  return out;
}

// Precedencia (de menor a mayor): ↔ < → < (∨, ⊻, ↓) < ∧ < ¬
export function parseLogic(src: string): LNode {
  const toks = tokenize(src);
  if (toks.length === 0) throw new LogicSyntaxError('Escribe una proposición, por ejemplo p → q');
  let pos = 0;
  const peek = () => toks[pos];
  const isOp = (ops: LogicOp[]) => {
    const t = peek();
    return t && t.t === 'op' && ops.includes(t.v);
  };

  function parseIff(): LNode {
    let left = parseImp();
    while (isOp(['iff'])) {
      pos++;
      left = { k: 'bin', op: 'iff', a: left, b: parseImp() };
    }
    return left;
  }
  function parseImp(): LNode {
    const left = parseOr();
    if (isOp(['imp'])) {
      pos++;
      return { k: 'bin', op: 'imp', a: left, b: parseImp() }; // asociativa a la derecha
    }
    return left;
  }
  function parseOr(): LNode {
    let left = parseAnd();
    while (isOp(['or', 'xor', 'nor'])) {
      const op = (toks[pos++] as { v: LogicOp }).v as 'or' | 'xor' | 'nor';
      left = { k: 'bin', op, a: left, b: parseAnd() };
    }
    return left;
  }
  function parseAnd(): LNode {
    let left = parseNot();
    while (isOp(['and'])) {
      pos++;
      left = { k: 'bin', op: 'and', a: left, b: parseNot() };
    }
    return left;
  }
  function parseNot(): LNode {
    if (isOp(['not'])) {
      pos++;
      return { k: 'not', a: parseNot() };
    }
    return parseAtom();
  }
  function parseAtom(): LNode {
    const t = toks[pos];
    if (!t) throw new LogicSyntaxError('La expresión termina de forma incompleta');
    if (t.t === 'var') {
      pos++;
      return { k: 'var', name: t.v };
    }
    if (t.t === 'const') {
      pos++;
      return { k: 'const', value: t.v };
    }
    if (t.t === '(') {
      pos++;
      const inner = parseIff();
      if (!toks[pos] || toks[pos].t !== ')') throw new LogicSyntaxError('Falta cerrar un paréntesis');
      pos++;
      return inner;
    }
    throw new LogicSyntaxError('Falta una proposición antes o después de un conectivo');
  }
  const tree = parseIff();
  if (pos < toks.length) throw new LogicSyntaxError('Hay símbolos sobrantes; revisa paréntesis y conectivos');
  return tree;
}

export function variablesOf(n: LNode, acc = new Set<string>()): string[] {
  if (n.k === 'var') acc.add(n.name);
  else if (n.k === 'not') variablesOf(n.a, acc);
  else if (n.k === 'bin') {
    variablesOf(n.a, acc);
    variablesOf(n.b, acc);
  }
  return [...acc].sort();
}

export function evaluate(n: LNode, env: Record<string, boolean>): boolean {
  switch (n.k) {
    case 'var':
      return env[n.name];
    case 'const':
      return n.value;
    case 'not':
      return !evaluate(n.a, env);
    case 'bin':
      return applyOp(n.op, evaluate(n.a, env), evaluate(n.b, env));
  }
}

export function toText(n: LNode, latex = false): string {
  const sym = (op: LogicOp) => (latex ? OP_LATEX[op] : OP_SYMBOL[op]);
  const paren = (m: LNode) => (latex ? `\\left(${toText(m, latex)}\\right)` : `(${toText(m, latex)})`);
  switch (n.k) {
    case 'var':
      return n.name;
    case 'const':
      return n.value ? 'V' : 'F';
    case 'not':
      return latex ? `${sym('not')} ${n.a.k === 'bin' ? paren(n.a) : toText(n.a, latex)}` : `¬${n.a.k === 'bin' ? paren(n.a) : toText(n.a)}`;
    case 'bin': {
      // Se agrupan con paréntesis todas las subfórmulas binarias salvo cadenas asociativas del mismo conectivo.
      const side = (m: LNode) => (m.k === 'bin' && !(m.op === n.op && (n.op === 'and' || n.op === 'or')) ? paren(m) : toText(m, latex));
      return `${side(n.a)} ${sym(n.op)} ${side(n.b)}`;
    }
  }
}

/** Subfórmulas en orden de cálculo (de las más simples a la completa), sin repetir y sin variables. */
export function subformulas(n: LNode): LNode[] {
  const out: LNode[] = [];
  const seen = new Set<string>();
  const visit = (m: LNode) => {
    if (m.k === 'not') visit(m.a);
    if (m.k === 'bin') {
      visit(m.a);
      visit(m.b);
    }
    if (m.k === 'var' || m.k === 'const') return;
    const key = toText(m);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(m);
    }
  };
  visit(n);
  return out;
}

export interface TruthTable {
  vars: string[];
  columns: { label: string; latex: string; values: boolean[] }[];
  /** Valores de la proposición completa (última columna). */
  result: boolean[];
  rows: number;
}

export function rowEnv(vars: string[], row: number): Record<string, boolean> {
  const env: Record<string, boolean> = {};
  vars.forEach((v, j) => {
    env[v] = ((row >> (vars.length - 1 - j)) & 1) === 0; // fila 0: todo V
  });
  return env;
}

export function truthTable(n: LNode, extraVars: string[] = []): TruthTable {
  const vars = [...new Set([...variablesOf(n), ...extraVars])].sort();
  const rows = 1 << vars.length;
  const subs = subformulas(n);
  const columns = subs.map((s) => ({ label: toText(s), latex: toText(s, true), values: [] as boolean[] }));
  for (let r = 0; r < rows; r++) {
    const env = rowEnv(vars, r);
    subs.forEach((s, i) => columns[i].values.push(evaluate(s, env)));
  }
  const result = [] as boolean[];
  for (let r = 0; r < rows; r++) result.push(evaluate(n, rowEnv(vars, r)));
  return { vars, columns, result, rows };
}

export type Classification = 'tautologia' | 'contradiccion' | 'contingencia';

export function classify(values: boolean[]): Classification {
  if (values.every(Boolean)) return 'tautologia';
  if (values.every((v) => !v)) return 'contradiccion';
  return 'contingencia';
}

export const CLASS_NAME: Record<Classification, string> = {
  tautologia: 'Tautología',
  contradiccion: 'Contradicción',
  contingencia: 'Contingencia'
};

/** Dos proposiciones son lógicamente equivalentes si su bicondicional es tautología. */
export function equivalent(a: LNode, b: LNode): { equivalent: boolean; vars: string[]; counterexample?: Record<string, boolean> } {
  const vars = [...new Set([...variablesOf(a), ...variablesOf(b)])].sort();
  for (let r = 0; r < 1 << vars.length; r++) {
    const env = rowEnv(vars, r);
    if (evaluate(a, env) !== evaluate(b, env)) return { equivalent: false, vars, counterexample: env };
  }
  return { equivalent: true, vars };
}

/** Leyes del álgebra proposicional, verificables con el motor (las pruebas comprueban cada una). */
export const LAWS: { name: string; left: string; right: string }[] = [
  { name: 'Doble negación', left: '¬¬p', right: 'p' },
  { name: 'Idempotencia (∧)', left: 'p ∧ p', right: 'p' },
  { name: 'Idempotencia (∨)', left: 'p ∨ p', right: 'p' },
  { name: 'Conmutativa (∧)', left: 'p ∧ q', right: 'q ∧ p' },
  { name: 'Conmutativa (∨)', left: 'p ∨ q', right: 'q ∨ p' },
  { name: 'Asociativa (∧)', left: '(p ∧ q) ∧ r', right: 'p ∧ (q ∧ r)' },
  { name: 'Asociativa (∨)', left: '(p ∨ q) ∨ r', right: 'p ∨ (q ∨ r)' },
  { name: 'Distributiva (∧ sobre ∨)', left: 'p ∧ (q ∨ r)', right: '(p ∧ q) ∨ (p ∧ r)' },
  { name: 'Distributiva (∨ sobre ∧)', left: 'p ∨ (q ∧ r)', right: '(p ∨ q) ∧ (p ∨ r)' },
  { name: 'De Morgan (∧)', left: '¬(p ∧ q)', right: '¬p ∨ ¬q' },
  { name: 'De Morgan (∨)', left: '¬(p ∨ q)', right: '¬p ∧ ¬q' },
  { name: 'Absorción (∧)', left: 'p ∧ (p ∨ q)', right: 'p' },
  { name: 'Absorción (∨)', left: 'p ∨ (p ∧ q)', right: 'p' },
  { name: 'Identidad (∧ con V)', left: 'p ∧ V', right: 'p' },
  { name: 'Identidad (∨ con F)', left: 'p ∨ F', right: 'p' },
  { name: 'Dominación (∨ con V)', left: 'p ∨ V', right: 'V' },
  { name: 'Dominación (∧ con F)', left: 'p ∧ F', right: 'F' },
  { name: 'Complemento (tercero excluido)', left: 'p ∨ ¬p', right: 'V' },
  { name: 'Complemento (no contradicción)', left: 'p ∧ ¬p', right: 'F' },
  { name: 'Condicional', left: 'p → q', right: '¬p ∨ q' },
  { name: 'Contrarrecíproca', left: 'p → q', right: '¬q → ¬p' },
  { name: 'Bicondicional', left: 'p ↔ q', right: '(p → q) ∧ (q → p)' },
  { name: 'Disyunción exclusiva', left: 'p ⊻ q', right: '¬(p ↔ q)' },
  { name: 'Conjunción negativa', left: 'p ↓ q', right: '¬p ∧ ¬q' }
];
