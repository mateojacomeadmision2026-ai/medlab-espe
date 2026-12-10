// Generadores deterministas de ejemplos resueltos ("Otro ejemplo" del tutor).
// Cada ejemplo se calcula con los motores locales y se comprueba; nada depende de una IA.
import type { WorkedExample } from '../data/types';
import { rng } from './random';
import { parseLogic, truthTable, classify, CLASS_NAME, toText } from './logic';
import { parseSetExpr, evalWithElements, setExprToLatex } from './sets';
import { fmtTex, fracTex, intervalTex } from './format';
import { molarMass, formulaLatex, balance, balancedLatex, gramsToGrams, R_ATM } from './chem';
import { solveRight } from './trig';
import { BY_SYMBOL } from './elements';
import { nobleGasNotation, configString, groundState } from './electron';
import { CATIONS, ANIONS, combine } from './nomenclature';

type Gen = (seed: number) => WorkedExample;

const set = (arr: (number | string)[]) => (arr.length ? `\\{${arr.join(', ')}\\}` : '\\varnothing');

export const GENERATORS: Record<string, Gen> = {
  'truth-table': (seed) => {
    const R = rng(seed);
    const forms = ['(p → q) ∧ ¬q', '(p ∧ q) → p', 'p ∧ ¬(p ∨ q)', '¬(p → q) ↔ (p ∧ ¬q)', '(p ⊻ q) ∨ (p ↔ q)', '(p ↓ q) ∧ p', '(p → q) ∨ (q → p)', '(p ∨ q) ∧ ¬p'];
    const f = R.pick(forms);
    const tree = parseLogic(f);
    const t = truthTable(tree);
    const vf = (b: boolean) => (b ? 'V' : 'F');
    const cls = classify(t.result);
    return {
      title: `Tabla de verdad de ${f}`,
      data: [`Proposición: $${toText(tree, true)}$`, `Variables: ${t.vars.join(', ')} → $2^{${t.vars.length}} = ${t.rows}$ filas`],
      theory: 'Se evalúa cada subfórmula desde la más interna; la columna final decide si es tautología (todo V), contradicción (todo F) o contingencia (mezcla).',
      steps: t.columns.map((c) => `Columna $${c.latex}$: ${c.values.map(vf).join(' ')}`),
      result: `**${CLASS_NAME[cls]}**: columna final ${t.result.map(vf).join(' ')}`,
      interpretation:
        cls === 'tautologia'
          ? 'Es verdadera sin importar los valores de las variables.'
          : cls === 'contradiccion'
            ? 'Es falsa en todos los casos posibles.'
            : 'Su valor depende de los valores de las variables.',
      check: 'Comprueba una fila al azar sustituyendo los valores de las variables en la proposición original.'
    };
  },

  'set-ops': (seed) => {
    const R = rng(seed);
    const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const pickSet = () => U.filter(() => R.next() < 0.45);
    const A = pickSet();
    const B = pickSet();
    const exprs = ['A ∪ B', 'A ∩ B', 'A − B', 'B − A', 'A Δ B', "A'", "(A ∪ B)'", "A' ∩ B"];
    const e = R.pick(exprs);
    const node = parseSetExpr(e);
    const res = evalWithElements(node, { U, A, B });
    return {
      title: `Calcula $${setExprToLatex(node)}$`,
      data: [`$U = ${set(U)}$`, `$A = ${set(A)}$`, `$B = ${set(B)}$`],
      theory: 'Unión: está en A o en B. Intersección: en ambos. Diferencia A − B: en A pero no en B. Diferencia simétrica: en uno solo. Complemento: en U pero no en el conjunto.',
      steps: [`Revisa cada elemento de U y decide si cumple la condición de $${setExprToLatex(node)}$.`, `Elementos que la cumplen: $${set(res)}$`],
      result: `$${setExprToLatex(node)} = ${set(res)}$`,
      interpretation: `El resultado tiene ${res.length} elemento${res.length === 1 ? '' : 's'}: su cardinal es $n = ${res.length}$.`,
      check: 'Verifica que cada elemento del resultado cumple la condición y que ninguno de los excluidos la cumple.'
    };
  },

  'arith-seq': (seed) => {
    const R = rng(seed);
    const a1 = R.int(-5, 12);
    const d = R.nonZero(-4, 6);
    const n = R.int(8, 25);
    const an = a1 + (n - 1) * d;
    const Sn = (n * (a1 + an)) / 2;
    return {
      title: `Progresión aritmética: término ${n} y suma`,
      data: [`$a_1 = ${a1}$`, `$d = ${d}$`, `$n = ${n}$`],
      theory: '$a_n = a_1 + (n-1)d$ y $S_n = \\dfrac{n(a_1 + a_n)}{2}$',
      steps: [`$a_{${n}} = ${a1} + (${n}-1)(${d}) = ${a1} + ${(n - 1) * d} = ${an}$`, `$S_{${n}} = \\dfrac{${n}(${a1} + ${an})}{2} = \\dfrac{${n}\\cdot ${a1 + an}}{2} = ${fmtTex(Sn)}$`],
      result: `$a_{${n}} = ${an}$, $S_{${n}} = ${fmtTex(Sn)}$`,
      interpretation: `Cada término se obtiene sumando ${d} al anterior; la suma de los ${n} primeros términos es ${fmtTex(Sn)}.`,
      check: `Comprobación: $a_{${n}} - a_{${n - 1}} = ${an} - ${an - d} = ${d} = d$ ✓`
    };
  },

  'geom-seq': (seed) => {
    const R = rng(seed);
    const a1 = R.nonZero(-3, 5);
    const r = R.pick([2, 3, -2, 0.5, -3]);
    const n = R.int(4, 8);
    const an = a1 * Math.pow(r, n - 1);
    const Sn = (a1 * (Math.pow(r, n) - 1)) / (r - 1);
    return {
      title: `Progresión geométrica: término ${n} y suma`,
      data: [`$a_1 = ${a1}$`, `$r = ${fracTex(r)}$`, `$n = ${n}$`],
      theory: '$a_n = a_1\\, r^{\\,n-1}$ y, si $r \\neq 1$, $S_n = a_1\\dfrac{r^{n}-1}{r-1}$',
      steps: [`$a_{${n}} = ${a1}\\cdot(${fracTex(r)})^{${n - 1}} = ${a1}\\cdot ${fracTex(Math.pow(r, n - 1))} = ${fracTex(an)}$`, `$S_{${n}} = ${a1}\\cdot\\dfrac{(${fracTex(r)})^{${n}} - 1}{${fracTex(r)} - 1} = ${fracTex(Sn)}$`],
      result: `$a_{${n}} = ${fracTex(an)}$, $S_{${n}} = ${fracTex(Sn)}$`,
      interpretation: `Cada término se multiplica por ${fracTex(r)} para obtener el siguiente.`,
      check: `Suma directa de los términos: ${Array.from({ length: n }, (_, k) => fracTex(a1 * Math.pow(r, k))).join(' + ')} = $${fracTex(Sn)}$ ✓`
    };
  },

  intervals: (seed) => {
    const R = rng(seed);
    const a = R.int(-6, 2);
    const b = R.int(a + 2, 8);
    const c = R.int(-4, b);
    const d = R.int(Math.max(c + 1, a + 1), 10);
    const ca = R.next() < 0.5;
    const cb = R.next() < 0.5;
    const cc = R.next() < 0.5;
    const cd = R.next() < 0.5;
    const lo = Math.max(a, c);
    const hi = Math.min(b, d);
    const loClosed = lo === a && lo === c ? ca && cc : lo === a ? ca : cc;
    const hiClosed = hi === b && hi === d ? cb && cd : hi === b ? cb : cd;
    const empty = lo > hi || (lo === hi && !(loClosed && hiClosed));
    const I = intervalTex(a, b, ca, cb);
    const J = intervalTex(c, d, cc, cd);
    return {
      title: 'Intersección de intervalos',
      data: [`$I = ${I}$`, `$J = ${J}$`],
      theory: 'La intersección contiene los números que están en ambos intervalos: extremo izquierdo = el mayor de los izquierdos; extremo derecho = el menor de los derechos.',
      steps: [`Extremo izquierdo: $\\max(${a}, ${c}) = ${lo}$`, `Extremo derecho: $\\min(${b}, ${d}) = ${hi}$`, 'Un extremo es cerrado solo si es cerrado en el intervalo del que proviene (si coincide en ambos, debe ser cerrado en los dos).'],
      result: empty ? '$I \\cap J = \\varnothing$' : `$I \\cap J = ${intervalTex(lo, hi, loClosed, hiClosed)}$`,
      interpretation: empty ? 'Los intervalos no comparten ningún número.' : 'Ese es el tramo de la recta donde se superponen los dos intervalos.',
      check: empty ? 'Representa ambos en la recta: no se solapan.' : `Prueba un número interior, por ejemplo $${fmtTex((lo + hi) / 2)}$: pertenece a $I$ y a $J$ ✓`
    };
  },

  quadratic: (seed) => {
    const R = rng(seed);
    const r1 = R.int(-5, 5);
    const r2 = R.int(-5, 5);
    const a = R.pick([1, -1, 2]);
    const b = -a * (r1 + r2);
    const c = a * r1 * r2;
    const h = -b / (2 * a);
    const k = a * h * h + b * h + c;
    const D = b * b - 4 * a * c;
    const poly = `${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}`;
    return {
      title: `Analiza $f(x) = ${poly}$`,
      data: [`$a = ${a}$, $b = ${b}$, $c = ${c}$`],
      theory: 'Vértice $h = -\\dfrac{b}{2a}$, $k = f(h)$; raíces $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$ con $\\Delta = b^2 - 4ac$.',
      steps: [
        `$h = -\\dfrac{${b}}{2(${a})} = ${fracTex(h)}$`,
        `$k = f(${fracTex(h)}) = ${fracTex(k)}$`,
        `$\\Delta = (${b})^2 - 4(${a})(${c}) = ${D}$`,
        D > 0 ? `$x = \\dfrac{${-b} \\pm \\sqrt{${D}}}{${2 * a}}$ → $x_1 = ${Math.min(r1, r2)}$, $x_2 = ${Math.max(r1, r2)}$` : `$\\Delta = 0$: raíz doble $x = ${r1}$`
      ],
      result: `Vértice $(${fracTex(h)}, ${fracTex(k)})$; rango $${a > 0 ? `[${fracTex(k)}, +\\infty)` : `(-\\infty, ${fracTex(k)}]`}$`,
      interpretation: `La parábola abre hacia ${a > 0 ? 'arriba (mínimo)' : 'abajo (máximo)'} en $x = ${fracTex(h)}$.`,
      check: `$f(${r1}) = ${a * r1 * r1 + b * r1 + c}$ y $f(${r2}) = ${a * r2 * r2 + b * r2 + c}$ ✓`
    };
  },

  composition: (seed) => {
    const R = rng(seed);
    const m = R.nonZero(-3, 4);
    const q = R.int(-5, 5);
    const x0 = R.int(-3, 4);
    const gx = m * x0 + q;
    const fval = gx * gx + 1;
    return {
      title: 'Composición de funciones',
      data: [`$f(x) = x^2 + 1$`, `$g(x) = ${m}x ${q >= 0 ? '+' : '-'} ${Math.abs(q)}$`, `Calcula $(f \\circ g)(${x0})$ y $(f\\circ g)(x)$`],
      theory: '$(f\\circ g)(x) = f(g(x))$: primero se aplica $g$ y su resultado entra en $f$.',
      steps: [`$g(${x0}) = ${m}(${x0}) ${q >= 0 ? '+' : '-'} ${Math.abs(q)} = ${gx}$`, `$f(${gx}) = (${gx})^2 + 1 = ${fval}$`, `En general: $(f\\circ g)(x) = (${m}x ${q >= 0 ? '+' : '-'} ${Math.abs(q)})^2 + 1 = ${m * m}x^2 ${2 * m * q >= 0 ? '+' : '-'} ${Math.abs(2 * m * q)}x + ${q * q + 1}$`],
      result: `$(f\\circ g)(${x0}) = ${fval}$`,
      interpretation: 'El orden importa: en general $f\\circ g \\neq g\\circ f$.',
      check: `Sustituye en la fórmula general: $${m * m}(${x0})^2 ${2 * m * q >= 0 ? '+' : '-'} ${Math.abs(2 * m * q)}(${x0}) + ${q * q + 1} = ${m * m * x0 * x0 + 2 * m * q * x0 + q * q + 1}$ ✓`
    };
  },

  'trig-right': (seed) => {
    const R = rng(seed);
    const triples = [
      [3, 4],
      [5, 12],
      [8, 15],
      [6, 8],
      [7, 24],
      [9, 12]
    ];
    const [a, b] = R.pick(triples);
    const sol = solveRight({ a, b }).solutions[0];
    return {
      title: 'Resolver un triángulo rectángulo',
      data: [`Catetos $a = ${a}$, $b = ${b}$; ángulo recto $C = 90^\\circ$`],
      theory: 'Pitágoras $c^2 = a^2 + b^2$; $\\tan A = \\dfrac{\\text{opuesto}}{\\text{adyacente}} = \\dfrac{a}{b}$; $A + B = 90^\\circ$.',
      steps: solveRight({ a, b }).steps.map((s) => `$${s}$`),
      result: `$c = ${fmtTex(sol.c)}$, $A \\approx ${fmtTex(sol.A, 2)}^\\circ$, $B \\approx ${fmtTex(sol.B, 2)}^\\circ$`,
      interpretation: 'El ángulo mayor queda frente al cateto mayor.',
      check: `$\\operatorname{sen}^2 A + \\cos^2 A = (${a}/${fmtTex(sol.c)})^2 + (${b}/${fmtTex(sol.c)})^2 = 1$ ✓`
    };
  },

  'exp-eq': (seed) => {
    const R = rng(seed);
    const b = R.pick([2, 3, 5]);
    const k = R.int(1, 4);
    const m = R.int(-3, 3);
    const rhs = Math.pow(b, k);
    const x = k - m;
    return {
      title: 'Ecuación exponencial',
      data: [`$${b}^{x ${m >= 0 ? '+' : '-'} ${Math.abs(m)}} = ${rhs}$`],
      theory: 'Si $b^{u} = b^{v}$ con $b > 0$, $b \\neq 1$, entonces $u = v$ (la exponencial es inyectiva).',
      steps: [`Escribe ${rhs} como potencia de ${b}: $${rhs} = ${b}^{${k}}$`, `Iguala exponentes: $x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} = ${k}$`, `Despeja: $x = ${k} ${m >= 0 ? '-' : '+'} ${Math.abs(m)} = ${x}$`],
      result: `$x = ${x}$`,
      interpretation: 'Solo existe una solución porque la función exponencial es estrictamente monótona.',
      check: `$${b}^{${x} ${m >= 0 ? '+' : '-'} ${Math.abs(m)}} = ${b}^{${k}} = ${rhs}$ ✓`
    };
  },

  'log-eq': (seed) => {
    const R = rng(seed);
    const b = R.pick([2, 3, 10]);
    const k = R.int(1, 3);
    const m = R.int(-4, 6);
    const x = Math.pow(b, k) - m;
    return {
      title: 'Ecuación logarítmica con control de dominio',
      data: [`$\\log_{${b}}(x ${m >= 0 ? '+' : '-'} ${Math.abs(m)}) = ${k}$`],
      theory: '$\\log_b u = k \\iff u = b^{k}$, con la condición $u > 0$ (dominio del logaritmo).',
      setup: `Condición de existencia: $x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} > 0 \\Rightarrow x > ${-m}$`,
      steps: [`Pasa a forma exponencial: $x ${m >= 0 ? '+' : '-'} ${Math.abs(m)} = ${b}^{${k}} = ${Math.pow(b, k)}$`, `Despeja: $x = ${Math.pow(b, k)} ${m >= 0 ? '-' : '+'} ${Math.abs(m)} = ${x}$`, `¿Cumple el dominio? $${x} > ${-m}$ ✓`],
      result: `$x = ${x}$`,
      interpretation: 'La solución es válida porque el argumento del logaritmo resulta positivo.',
      check: `$\\log_{${b}}(${x + m}) = \\log_{${b}} ${b}^{${k}} = ${k}$ ✓`
    };
  },

  'molar-mass': (seed) => {
    const R = rng(seed);
    const f = R.pick(['H2SO4', 'CaCO3', 'NaOH', 'C6H12O6', 'Ca(OH)2', 'Al2(SO4)3', 'NH3', 'KMnO4', 'Fe2O3', 'CuSO4·5H2O']);
    const mm = molarMass(f);
    return {
      title: `Masa molar de $${formulaLatex(f)}$`,
      data: mm.rows.map((r) => `${BY_SYMBOL[r.symbol].name} (${r.symbol}): ${r.count} átomo${r.count > 1 ? 's' : ''}, $${r.mass}$ g/mol`),
      theory: 'La masa molar es la suma de las masas atómicas multiplicadas por el número de átomos de cada elemento (g/mol).',
      steps: mm.rows.map((r) => `${r.symbol}: $${r.count} \\times ${r.mass} = ${fmtTex(r.subtotal, 3)}$ g/mol`),
      result: `$M = ${fmtTex(mm.total, 3)}\\ \\text{g/mol}$`,
      interpretation: `Un mol de esta sustancia (${'6.022×10²³'} unidades fórmula) pesa ${fmtTex(mm.total, 2)} g.`,
      check: `Composición porcentual: ${mm.rows.map((r) => `${r.symbol} ${fmtTex(r.percent, 2)}%`).join(', ')} → suma 100% ✓`
    };
  },

  'ideal-gas': (seed) => {
    const R = rng(seed);
    const n = R.pick([0.5, 1, 1.5, 2, 2.5]);
    const tC = R.pick([0, 25, 27, 37, 100]);
    const V = R.pick([5, 10, 12.5, 20]);
    const T = tC + 273.15;
    const P = (n * R_ATM * T) / V;
    return {
      title: 'Presión de un gas ideal',
      data: [`$n = ${n}$ mol`, `$V = ${V}$ L`, `$t = ${tC}\\,^\\circ\\text{C}$`, '$R = 0.082\\ \\dfrac{\\text{atm·L}}{\\text{mol·K}}$'],
      theory: 'Ecuación de estado: $PV = nRT$ (la temperatura siempre en kelvin).',
      setup: 'Despeje: $P = \\dfrac{nRT}{V}$',
      steps: [`$T = ${tC} + 273.15 = ${fmtTex(T, 2)}$ K`, `$P = \\dfrac{(${n}\\ \\text{mol})(0.08206\\ \\tfrac{\\text{atm·L}}{\\text{mol·K}})(${fmtTex(T, 2)}\\ \\text{K})}{${V}\\ \\text{L}}$`, 'Unidades: mol·(atm·L/(mol·K))·K / L = atm'],
      result: `$P \\approx ${fmtTex(P, 3)}$ atm $= ${fmtTex(P * 760, 1)}$ mmHg`,
      interpretation: 'A mayor temperatura o más moles, mayor presión a volumen constante.',
      check: `$\\dfrac{PV}{nT} = \\dfrac{${fmtTex(P, 4)}\\cdot ${V}}{${n}\\cdot ${fmtTex(T, 2)}} \\approx 0.0821 = R$ ✓`
    };
  },

  stoich: (seed) => {
    const R = rng(seed);
    const eqs = [
      { eq: 'H2 + O2 -> H2O', g: 0, t: 2 },
      { eq: 'N2 + H2 -> NH3', g: 1, t: 2 },
      { eq: 'CH4 + O2 -> CO2 + H2O', g: 0, t: 2 },
      { eq: 'CaCO3 -> CaO + CO2', g: 0, t: 2 },
      { eq: 'Fe2O3 + CO -> Fe + CO2', g: 0, t: 2 }
    ];
    const e = R.pick(eqs);
    const b = balance(e.eq);
    const species = [...b.reactants, ...b.products];
    const mass = R.pick([10, 16, 25, 50, 100]);
    const s = gramsToGrams(b, e.g, mass, e.t);
    const G = formulaLatex(species[e.g]);
    const T = formulaLatex(species[e.t]);
    return {
      title: `¿Cuántos gramos de $${T}$ se obtienen?`,
      data: [`Ecuación balanceada: $${balancedLatex(b)}$`, `Masa de $${G}$: ${mass} g`],
      theory: 'Ruta: gramos → moles (÷ masa molar) → moles del otro compuesto (relación de coeficientes) → gramos (× masa molar).',
      steps: [
        `$M(${G}) = ${fmtTex(s.mmGiven, 3)}$ g/mol; $M(${T}) = ${fmtTex(s.mmTarget, 3)}$ g/mol`,
        `$${mass}\\ \\text{g}\\ ${G} \\times \\dfrac{1\\ \\text{mol}}{${fmtTex(s.mmGiven, 3)}\\ \\text{g}} = ${fmtTex(s.molesGiven, 4)}\\ \\text{mol}$`,
        `$${fmtTex(s.molesGiven, 4)}\\ \\text{mol}\\ ${G} \\times \\dfrac{${s.ratio[0]}\\ \\text{mol}\\ ${T}}{${s.ratio[1]}\\ \\text{mol}\\ ${G}} = ${fmtTex(s.molesTarget, 4)}\\ \\text{mol}\\ ${T}$`,
        `$${fmtTex(s.molesTarget, 4)}\\ \\text{mol} \\times \\dfrac{${fmtTex(s.mmTarget, 3)}\\ \\text{g}}{1\\ \\text{mol}} = ${fmtTex(s.massTarget, 3)}\\ \\text{g}$`
      ],
      result: `$${fmtTex(s.massTarget, 3)}$ g de $${T}$`,
      interpretation: 'Es la masa teórica máxima suponiendo reacción completa (rendimiento 100%).',
      check: 'Las unidades se cancelan en cadena (g → mol → mol → g) y la relación molar sale de los coeficientes balanceados ✓'
    };
  },

  'electron-config': (seed) => {
    const R = rng(seed);
    const z = R.pick([7, 8, 11, 12, 15, 16, 17, 19, 20, 26, 30, 35, 24, 29]);
    const e = Object.values(BY_SYMBOL).find((x) => x.z === z)!;
    const gs = groundState(z);
    return {
      title: `Distribución electrónica de ${e.name} (Z = ${z})`,
      data: [`Número atómico $Z = ${z}$ → átomo neutro con ${z} electrones`],
      theory: 'Se llenan los subniveles en orden de energía creciente (regla de Madelung, diagrama de las diagonales): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d…, con capacidades s = 2, p = 6, d = 10, f = 14.',
      steps: [
        `Configuración: $${configString(gs, true)}$`,
        `Notación abreviada: $${nobleGasNotation(z, true)}$`,
        z === 24 || z === 29 ? 'Excepción: un electrón 4s pasa a 3d porque las subcapas d semillena (d⁵) o llena (d¹⁰) son más estables.' : 'Sin excepción: sigue exactamente el orden de Madelung.'
      ],
      result: `$${nobleGasNotation(z, true)}$`,
      interpretation: `Período ${e.period}${e.group ? `, grupo ${e.group}` : ''}: el nivel más alto ocupado indica el período.`,
      check: `Suma de superíndices: ${gs.map((s) => s.e).join(' + ')} = ${z} ✓`
    };
  },

  nomenclature: (seed) => {
    const R = rng(seed);
    const cats = CATIONS.filter((c) => c.id !== 'H' && c.id !== 'NH4');
    const ans = ANIONS.filter((a) => a.id !== 'HCO3');
    const c = R.pick(cats);
    const a = R.pick(ans);
    const comp = combine(c, a);
    return {
      title: `Formula y nombra: ${c.formula}${c.charge > 1 ? c.charge : ''}⁺ con ${a.formula}${a.charge > 1 ? a.charge : ''}⁻`,
      data: [`Catión: $\\mathrm{${c.formula}}^{${c.charge > 1 ? c.charge : ''}+}$ (${c.element}${c.multi ? `, estado +${c.charge}` : ''})`, `Anión: $\\mathrm{${a.formula}}^{${a.charge > 1 ? a.charge : ''}-}$ (${a.name})`],
      theory: 'La suma de cargas debe ser cero: se cruzan las cargas como subíndices y se simplifica.',
      steps: [comp.notes[0], `Fórmula: $${formulaLatex(comp.formula)}$`, `Familia: ${comp.family}`],
      result: [comp.names.sistematica && `Sistemática: ${comp.names.sistematica}`, comp.names.stock && `Stock: ${comp.names.stock}`, comp.names.tradicional && `Tradicional: ${comp.names.tradicional}`].filter(Boolean).join(' · '),
      interpretation: 'El número romano de Stock indica el estado de oxidación del metal; «-oso» es el menor y «-ico» el mayor en la tradicional.',
      check: `Cargas: ${comp.counts[0]}(+${c.charge}) + ${comp.counts[1]}(−${a.charge}) = 0 ✓`
    };
  }
};

export function generate(id: string, seed: number): WorkedExample | null {
  const g = GENERATORS[id];
  return g ? g(seed) : null;
}
