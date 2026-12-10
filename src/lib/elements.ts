// Datos de los 118 elementos. Masas atómicas: valores estándar abreviados IUPAC;
// para elementos sin isótopos estables se da el número másico del isótopo más estable (marcado con estimated).
// Electronegatividad: escala de Pauling (null si no hay valor establecido).

export type Category =
  | 'alcalino'
  | 'alcalinoterreo'
  | 'transicion'
  | 'lantanido'
  | 'actinido'
  | 'postransicion'
  | 'metaloide'
  | 'nometal'
  | 'halogeno'
  | 'gasnoble'
  | 'desconocido';

export const CATEGORY_ES: Record<Category, string> = {
  alcalino: 'Metal alcalino',
  alcalinoterreo: 'Metal alcalinotérreo',
  transicion: 'Metal de transición',
  lantanido: 'Lantánido',
  actinido: 'Actínido',
  postransicion: 'Metal del bloque p',
  metaloide: 'Metaloide (semimetal)',
  nometal: 'No metal',
  halogeno: 'Halógeno',
  gasnoble: 'Gas noble',
  desconocido: 'Propiedades no confirmadas'
};

export interface Element {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  estimated: boolean;
  group: number | null;
  period: number;
  category: Category;
  en: number | null;
  /** Posición en la cuadrícula de 18 columnas (fila 9 y 10 = lantánidos y actínidos). */
  row: number;
  col: number;
}

// z|símbolo|nombre|masa|categoría|EN
const RAW = `1|H|Hidrógeno|1.008|nometal|2.20
2|He|Helio|4.0026|gasnoble|
3|Li|Litio|6.94|alcalino|0.98
4|Be|Berilio|9.0122|alcalinoterreo|1.57
5|B|Boro|10.81|metaloide|2.04
6|C|Carbono|12.011|nometal|2.55
7|N|Nitrógeno|14.007|nometal|3.04
8|O|Oxígeno|15.999|nometal|3.44
9|F|Flúor|18.998|halogeno|3.98
10|Ne|Neón|20.180|gasnoble|
11|Na|Sodio|22.990|alcalino|0.93
12|Mg|Magnesio|24.305|alcalinoterreo|1.31
13|Al|Aluminio|26.982|postransicion|1.61
14|Si|Silicio|28.085|metaloide|1.90
15|P|Fósforo|30.974|nometal|2.19
16|S|Azufre|32.06|nometal|2.58
17|Cl|Cloro|35.45|halogeno|3.16
18|Ar|Argón|39.95|gasnoble|
19|K|Potasio|39.098|alcalino|0.82
20|Ca|Calcio|40.078|alcalinoterreo|1.00
21|Sc|Escandio|44.956|transicion|1.36
22|Ti|Titanio|47.867|transicion|1.54
23|V|Vanadio|50.942|transicion|1.63
24|Cr|Cromo|51.996|transicion|1.66
25|Mn|Manganeso|54.938|transicion|1.55
26|Fe|Hierro|55.845|transicion|1.83
27|Co|Cobalto|58.933|transicion|1.88
28|Ni|Níquel|58.693|transicion|1.91
29|Cu|Cobre|63.546|transicion|1.90
30|Zn|Zinc|65.38|transicion|1.65
31|Ga|Galio|69.723|postransicion|1.81
32|Ge|Germanio|72.630|metaloide|2.01
33|As|Arsénico|74.922|metaloide|2.18
34|Se|Selenio|78.971|nometal|2.55
35|Br|Bromo|79.904|halogeno|2.96
36|Kr|Kriptón|83.798|gasnoble|3.00
37|Rb|Rubidio|85.468|alcalino|0.82
38|Sr|Estroncio|87.62|alcalinoterreo|0.95
39|Y|Itrio|88.906|transicion|1.22
40|Zr|Circonio|91.224|transicion|1.33
41|Nb|Niobio|92.906|transicion|1.6
42|Mo|Molibdeno|95.95|transicion|2.16
43|Tc|Tecnecio|98|transicion|1.9
44|Ru|Rutenio|101.07|transicion|2.2
45|Rh|Rodio|102.91|transicion|2.28
46|Pd|Paladio|106.42|transicion|2.20
47|Ag|Plata|107.87|transicion|1.93
48|Cd|Cadmio|112.41|transicion|1.69
49|In|Indio|114.82|postransicion|1.78
50|Sn|Estaño|118.71|postransicion|1.96
51|Sb|Antimonio|121.76|metaloide|2.05
52|Te|Telurio|127.60|metaloide|2.1
53|I|Yodo|126.90|halogeno|2.66
54|Xe|Xenón|131.29|gasnoble|2.6
55|Cs|Cesio|132.91|alcalino|0.79
56|Ba|Bario|137.33|alcalinoterreo|0.89
57|La|Lantano|138.91|lantanido|1.10
58|Ce|Cerio|140.12|lantanido|1.12
59|Pr|Praseodimio|140.91|lantanido|1.13
60|Nd|Neodimio|144.24|lantanido|1.14
61|Pm|Prometio|145|lantanido|1.13
62|Sm|Samario|150.36|lantanido|1.17
63|Eu|Europio|151.96|lantanido|1.2
64|Gd|Gadolinio|157.25|lantanido|1.20
65|Tb|Terbio|158.93|lantanido|1.1
66|Dy|Disprosio|162.50|lantanido|1.22
67|Ho|Holmio|164.93|lantanido|1.23
68|Er|Erbio|167.26|lantanido|1.24
69|Tm|Tulio|168.93|lantanido|1.25
70|Yb|Iterbio|173.05|lantanido|1.1
71|Lu|Lutecio|174.97|lantanido|1.27
72|Hf|Hafnio|178.49|transicion|1.3
73|Ta|Tántalo|180.95|transicion|1.5
74|W|Wolframio|183.84|transicion|2.36
75|Re|Renio|186.21|transicion|1.9
76|Os|Osmio|190.23|transicion|2.2
77|Ir|Iridio|192.22|transicion|2.20
78|Pt|Platino|195.08|transicion|2.28
79|Au|Oro|196.97|transicion|2.54
80|Hg|Mercurio|200.59|transicion|2.00
81|Tl|Talio|204.38|postransicion|1.62
82|Pb|Plomo|207.2|postransicion|1.87
83|Bi|Bismuto|208.98|postransicion|2.02
84|Po|Polonio|209|postransicion|2.0
85|At|Astato|210|halogeno|2.2
86|Rn|Radón|222|gasnoble|2.2
87|Fr|Francio|223|alcalino|0.7
88|Ra|Radio|226|alcalinoterreo|0.9
89|Ac|Actinio|227|actinido|1.1
90|Th|Torio|232.04|actinido|1.3
91|Pa|Protactinio|231.04|actinido|1.5
92|U|Uranio|238.03|actinido|1.38
93|Np|Neptunio|237|actinido|1.36
94|Pu|Plutonio|244|actinido|1.28
95|Am|Americio|243|actinido|1.3
96|Cm|Curio|247|actinido|1.3
97|Bk|Berkelio|247|actinido|1.3
98|Cf|Californio|251|actinido|1.3
99|Es|Einstenio|252|actinido|1.3
100|Fm|Fermio|257|actinido|1.3
101|Md|Mendelevio|258|actinido|1.3
102|No|Nobelio|259|actinido|1.3
103|Lr|Laurencio|266|actinido|
104|Rf|Rutherfordio|267|transicion|
105|Db|Dubnio|268|transicion|
106|Sg|Seaborgio|269|transicion|
107|Bh|Bohrio|270|transicion|
108|Hs|Hasio|269|transicion|
109|Mt|Meitnerio|278|desconocido|
110|Ds|Darmstatio|281|desconocido|
111|Rg|Roentgenio|282|desconocido|
112|Cn|Copernicio|285|desconocido|
113|Nh|Nihonio|286|desconocido|
114|Fl|Flerovio|289|desconocido|
115|Mc|Moscovio|290|desconocido|
116|Lv|Livermorio|293|desconocido|
117|Ts|Teneso|294|desconocido|
118|Og|Oganesón|294|desconocido|`;

const ESTIMATED = new Set([43, 61, ...Array.from({ length: 118 - 83 }, (_, i) => 84 + i).filter((z) => ![90, 91, 92].includes(z))]);

function position(z: number): { period: number; group: number | null; row: number; col: number } {
  const periodStarts = [1, 3, 11, 19, 37, 55, 87, 119];
  let period = 1;
  while (z >= periodStarts[period]) period++;
  if (z >= 58 && z <= 71) return { period: 6, group: null, row: 9, col: z - 58 + 4 };
  if (z >= 90 && z <= 103) return { period: 7, group: null, row: 10, col: z - 90 + 4 };
  let group: number;
  if (z === 1) group = 1;
  else if (z === 2) group = 18;
  else if (period <= 3) {
    const off = z - periodStarts[period - 1];
    group = off < 2 ? off + 1 : off + 11;
  } else {
    let off = z - periodStarts[period - 1];
    if (period >= 6 && off > 2) off -= 14; // saltar el bloque f
    group = off + 1;
  }
  return { period, group, row: period, col: group };
}

export const ELEMENTS: Element[] = RAW.split('\n').map((line) => {
  const [z, symbol, name, mass, category, en] = line.split('|');
  const Z = Number(z);
  const pos = position(Z);
  return {
    z: Z,
    symbol,
    name,
    mass: Number(mass),
    estimated: ESTIMATED.has(Z),
    category: category as Category,
    en: en ? Number(en) : null,
    ...pos
  };
});

export const BY_SYMBOL: Record<string, Element> = Object.fromEntries(ELEMENTS.map((e) => [e.symbol, e]));
export const BY_Z: Record<number, Element> = Object.fromEntries(ELEMENTS.map((e) => [e.z, e]));

export function isMetal(e: Element): boolean {
  return ['alcalino', 'alcalinoterreo', 'transicion', 'lantanido', 'actinido', 'postransicion'].includes(e.category);
}
