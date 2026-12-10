// Nomenclatura inorgánica: combinación de iones con neutralidad eléctrica y nombres
// sistemático (prefijos), de Stock y tradicional. Nombres explícitos por ion para evitar errores morfológicos.

export interface Cation {
  id: string;
  formula: string; // sin carga
  charge: number;
  element: string; // nombre del elemento o del ion
  /** Adjetivo tradicional si el elemento tiene más de un estado de oxidación común (oso/ico). */
  trad?: string;
  multi: boolean;
  polyatomic?: boolean;
}

export interface Anion {
  id: string;
  formula: string;
  charge: number;
  name: string; // cloruro, sulfato…
  acid?: string; // nombre tradicional del ácido
  polyatomic?: boolean;
  kind: 'oxido' | 'hidroxido' | 'haluro' | 'oxoanion';
}

export const CATIONS: Cation[] = [
  { id: 'H', formula: 'H', charge: 1, element: 'hidrógeno', multi: false },
  { id: 'Li', formula: 'Li', charge: 1, element: 'litio', multi: false },
  { id: 'Na', formula: 'Na', charge: 1, element: 'sodio', multi: false },
  { id: 'K', formula: 'K', charge: 1, element: 'potasio', multi: false },
  { id: 'Ag', formula: 'Ag', charge: 1, element: 'plata', multi: false },
  { id: 'NH4', formula: 'NH4', charge: 1, element: 'amonio', multi: false, polyatomic: true },
  { id: 'Mg', formula: 'Mg', charge: 2, element: 'magnesio', multi: false },
  { id: 'Ca', formula: 'Ca', charge: 2, element: 'calcio', multi: false },
  { id: 'Ba', formula: 'Ba', charge: 2, element: 'bario', multi: false },
  { id: 'Zn', formula: 'Zn', charge: 2, element: 'zinc', multi: false },
  { id: 'Al', formula: 'Al', charge: 3, element: 'aluminio', multi: false },
  { id: 'Cu1', formula: 'Cu', charge: 1, element: 'cobre', trad: 'cuproso', multi: true },
  { id: 'Cu2', formula: 'Cu', charge: 2, element: 'cobre', trad: 'cúprico', multi: true },
  { id: 'Fe2', formula: 'Fe', charge: 2, element: 'hierro', trad: 'ferroso', multi: true },
  { id: 'Fe3', formula: 'Fe', charge: 3, element: 'hierro', trad: 'férrico', multi: true },
  { id: 'Co2', formula: 'Co', charge: 2, element: 'cobalto', trad: 'cobaltoso', multi: true },
  { id: 'Co3', formula: 'Co', charge: 3, element: 'cobalto', trad: 'cobáltico', multi: true },
  { id: 'Ni2', formula: 'Ni', charge: 2, element: 'níquel', trad: 'niqueloso', multi: true },
  { id: 'Ni3', formula: 'Ni', charge: 3, element: 'níquel', trad: 'niquélico', multi: true },
  { id: 'Sn2', formula: 'Sn', charge: 2, element: 'estaño', trad: 'estannoso', multi: true },
  { id: 'Sn4', formula: 'Sn', charge: 4, element: 'estaño', trad: 'estánnico', multi: true },
  { id: 'Pb2', formula: 'Pb', charge: 2, element: 'plomo', trad: 'plumboso', multi: true },
  { id: 'Pb4', formula: 'Pb', charge: 4, element: 'plomo', trad: 'plúmbico', multi: true },
  { id: 'Au1', formula: 'Au', charge: 1, element: 'oro', trad: 'auroso', multi: true },
  { id: 'Au3', formula: 'Au', charge: 3, element: 'oro', trad: 'áurico', multi: true },
  { id: 'Hg2', formula: 'Hg', charge: 2, element: 'mercurio', trad: 'mercúrico', multi: true }
];

export const ANIONS: Anion[] = [
  { id: 'O', formula: 'O', charge: 2, name: 'óxido', kind: 'oxido' },
  { id: 'OH', formula: 'OH', charge: 1, name: 'hidróxido', kind: 'hidroxido', polyatomic: true },
  { id: 'F', formula: 'F', charge: 1, name: 'fluoruro', acid: 'fluorhídrico', kind: 'haluro' },
  { id: 'Cl', formula: 'Cl', charge: 1, name: 'cloruro', acid: 'clorhídrico', kind: 'haluro' },
  { id: 'Br', formula: 'Br', charge: 1, name: 'bromuro', acid: 'bromhídrico', kind: 'haluro' },
  { id: 'I', formula: 'I', charge: 1, name: 'yoduro', acid: 'yodhídrico', kind: 'haluro' },
  { id: 'S', formula: 'S', charge: 2, name: 'sulfuro', acid: 'sulfhídrico', kind: 'haluro' },
  { id: 'CN', formula: 'CN', charge: 1, name: 'cianuro', acid: 'cianhídrico', kind: 'haluro', polyatomic: true },
  { id: 'NO3', formula: 'NO3', charge: 1, name: 'nitrato', acid: 'nítrico', kind: 'oxoanion', polyatomic: true },
  { id: 'NO2', formula: 'NO2', charge: 1, name: 'nitrito', acid: 'nitroso', kind: 'oxoanion', polyatomic: true },
  { id: 'SO4', formula: 'SO4', charge: 2, name: 'sulfato', acid: 'sulfúrico', kind: 'oxoanion', polyatomic: true },
  { id: 'SO3', formula: 'SO3', charge: 2, name: 'sulfito', acid: 'sulfuroso', kind: 'oxoanion', polyatomic: true },
  { id: 'CO3', formula: 'CO3', charge: 2, name: 'carbonato', acid: 'carbónico', kind: 'oxoanion', polyatomic: true },
  { id: 'HCO3', formula: 'HCO3', charge: 1, name: 'hidrogenocarbonato (bicarbonato)', kind: 'oxoanion', polyatomic: true },
  { id: 'PO4', formula: 'PO4', charge: 3, name: 'fosfato', acid: 'fosfórico', kind: 'oxoanion', polyatomic: true },
  { id: 'ClO', formula: 'ClO', charge: 1, name: 'hipoclorito', acid: 'hipocloroso', kind: 'oxoanion', polyatomic: true },
  { id: 'ClO2', formula: 'ClO2', charge: 1, name: 'clorito', acid: 'cloroso', kind: 'oxoanion', polyatomic: true },
  { id: 'ClO3', formula: 'ClO3', charge: 1, name: 'clorato', acid: 'clórico', kind: 'oxoanion', polyatomic: true },
  { id: 'ClO4', formula: 'ClO4', charge: 1, name: 'perclorato', acid: 'perclórico', kind: 'oxoanion', polyatomic: true },
  { id: 'MnO4', formula: 'MnO4', charge: 1, name: 'permanganato', acid: 'permangánico', kind: 'oxoanion', polyatomic: true }
];

const PREFIX = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Prefijo + "óxido" con la elisión habitual (monóxido, pentóxido, heptóxido). */
function oxidePrefix(n: number): string {
  if (n === 1) return 'monóxido';
  const p = PREFIX[n];
  return /a$/.test(p) && n >= 4 ? `${p.slice(0, -1)}óxido` : `${p}óxido`;
}

export interface Compound {
  formula: string;
  family: string;
  names: { sistematica?: string; stock?: string; tradicional?: string };
  notes: string[];
  counts: [number, number];
  valid: boolean;
}

function group(formula: string, n: number, poly?: boolean): string {
  if (n === 1) return formula;
  return poly ? `(${formula})${n}` : `${formula}${n}`;
}

export function combine(cat: Cation, an: Anion): Compound {
  const g = gcd(cat.charge, an.charge);
  const nCat = an.charge / g;
  const nAn = cat.charge / g;
  const formula = `${group(cat.formula, nCat, cat.polyatomic)}${group(an.formula, nAn, an.polyatomic)}`;
  const notes: string[] = [
    `Neutralidad: ${nCat} × (${cat.charge > 0 ? '+' : ''}${cat.charge}) + ${nAn} × (−${an.charge}) = 0`
  ];
  const stockCat = cat.multi ? `${cat.element}(${ROMAN[cat.charge]})` : cat.element;
  const tradCat = cat.multi ? cat.trad! : `de ${cat.element}`;

  // Ácidos y casos especiales con H+
  if (cat.id === 'H') {
    if (an.kind === 'oxido') return { formula: 'H2O', family: 'Agua (óxido de hidrógeno)', names: { sistematica: 'monóxido de dihidrógeno', tradicional: 'agua' }, notes, counts: [2, 1], valid: true };
    if (an.kind === 'hidroxido') return { formula: 'H2O', family: 'Neutralización', names: {}, notes: ['H⁺ + OH⁻ → H₂O: no forman un compuesto «hidróxido de hidrógeno», forman agua.'], counts: [1, 1], valid: false };
    if (!an.acid) return { formula, family: 'Ácido', names: {}, notes: ['Este anión no tiene un ácido de nombre tradicional sencillo en esta guía.'], counts: [nCat, nAn], valid: false };
    if (an.kind === 'haluro')
      return {
        formula,
        family: 'Hidrácido (ácido hidrácido)',
        names: { sistematica: `${an.name} de hidrógeno`, tradicional: `ácido ${an.acid} (en disolución acuosa)` },
        notes: [...notes, 'En estado gaseoso se nombra «… de hidrógeno»; disuelto en agua es «ácido …hídrico».'],
        counts: [nCat, nAn],
        valid: true
      };
    return {
      formula,
      family: 'Oxácido (ácido oxácido)',
      names: { tradicional: `ácido ${an.acid}` },
      notes: [...notes, 'Regla: anión «-ato» → ácido «-ico»; anión «-ito» → ácido «-oso».'],
      counts: [nCat, nAn],
      valid: true
    };
  }

  if (cat.id === 'NH4' && an.kind === 'oxido')
    return { formula, family: '—', names: {}, notes: ['El «óxido de amonio» no existe como compuesto estable; el ion amonio forma sales e hidróxido (en disolución).'], counts: [nCat, nAn], valid: false };

  const pre = (n: number) => (n === 1 ? '' : PREFIX[n]);
  switch (an.kind) {
    case 'oxido':
      return {
        formula,
        family: 'Óxido básico (óxido metálico)',
        names: {
          sistematica: `${oxidePrefix(nAn)} de ${pre(nCat)}${cat.element}`,
          stock: `óxido de ${stockCat}`,
          tradicional: cat.multi ? `óxido ${cat.trad}` : `óxido de ${cat.element}`
        },
        notes,
        counts: [nCat, nAn],
        valid: true
      };
    case 'hidroxido':
      return {
        formula,
        family: 'Hidróxido (base)',
        names: {
          sistematica: `${pre(nAn)}hidróxido de ${cat.element}`,
          stock: `hidróxido de ${stockCat}`,
          tradicional: cat.multi ? `hidróxido ${cat.trad}` : `hidróxido de ${cat.element}`
        },
        notes: cat.id === 'NH4' ? [...notes, 'El NH₄OH representa en realidad amoníaco en disolución acuosa.'] : notes,
        counts: [nCat, nAn],
        valid: true
      };
    case 'haluro':
      return {
        formula,
        family: an.polyatomic ? 'Sal (cianuro)' : 'Sal binaria (sal haloidea)',
        names: {
          sistematica: `${pre(nAn)}${an.name} de ${pre(nCat)}${cat.element}`,
          stock: `${an.name} de ${stockCat}`,
          tradicional: `${an.name} ${tradCat}`
        },
        notes,
        counts: [nCat, nAn],
        valid: true
      };
    case 'oxoanion':
      return {
        formula,
        family: an.id === 'HCO3' ? 'Sal ácida (oxisal ácida)' : 'Oxisal (sal ternaria)',
        names: {
          stock: `${an.name} de ${stockCat}`,
          tradicional: `${an.name} ${tradCat}`
        },
        notes: [...notes, 'La nomenclatura sistemática de oxisales (p. ej. tetraoxidosulfato(VI) de hierro(III)) se omite: en el nivel de admisión se usan Stock y tradicional.'],
        counts: [nCat, nAn],
        valid: true
      };
  }
}

// Óxidos de no metales (óxidos ácidos / anhídridos)
export interface NonmetalOxState {
  symbol: string;
  element: string;
  state: number;
  anhidrido: string; // nombre tradicional del anhídrido
}

export const NONMETAL_OX: NonmetalOxState[] = [
  { symbol: 'C', element: 'carbono', state: 2, anhidrido: 'anhídrido carbonoso' },
  { symbol: 'C', element: 'carbono', state: 4, anhidrido: 'anhídrido carbónico' },
  { symbol: 'N', element: 'nitrógeno', state: 3, anhidrido: 'anhídrido nitroso' },
  { symbol: 'N', element: 'nitrógeno', state: 5, anhidrido: 'anhídrido nítrico' },
  { symbol: 'S', element: 'azufre', state: 4, anhidrido: 'anhídrido sulfuroso' },
  { symbol: 'S', element: 'azufre', state: 6, anhidrido: 'anhídrido sulfúrico' },
  { symbol: 'P', element: 'fósforo', state: 3, anhidrido: 'anhídrido fosforoso' },
  { symbol: 'P', element: 'fósforo', state: 5, anhidrido: 'anhídrido fosfórico' },
  { symbol: 'Cl', element: 'cloro', state: 1, anhidrido: 'anhídrido hipocloroso' },
  { symbol: 'Cl', element: 'cloro', state: 3, anhidrido: 'anhídrido cloroso' },
  { symbol: 'Cl', element: 'cloro', state: 5, anhidrido: 'anhídrido clórico' },
  { symbol: 'Cl', element: 'cloro', state: 7, anhidrido: 'anhídrido perclórico' }
];

export function nonmetalOxide(x: NonmetalOxState): Compound {
  // E2On simplificado
  let nE = 2;
  let nO = x.state;
  const g = gcd(nE, nO);
  nE /= g;
  nO /= g;
  const formula = `${x.symbol}${nE === 1 ? '' : nE}O${nO === 1 ? '' : nO}`;
  return {
    formula,
    family: 'Óxido ácido (óxido no metálico, anhídrido)',
    names: {
      sistematica: `${oxidePrefix(nO)} de ${nE === 1 ? '' : PREFIX[nE]}${x.element}`,
      stock: `óxido de ${x.element}(${ROMAN[x.state]})`,
      tradicional: x.anhidrido
    },
    notes: [`Estado de oxidación del ${x.element}: +${x.state}; oxígeno: −2. Neutralidad: ${nE}(+${x.state}) + ${nO}(−2) = 0`],
    counts: [nE, nO],
    valid: true
  };
}
