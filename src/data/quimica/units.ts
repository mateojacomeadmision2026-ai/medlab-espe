import type { Unit } from '../types';
import { SOURCE_DOC } from '../types';

const r = String.raw;
const src = (label: string | null, note?: string) => ({ doc: SOURCE_DOC, originalLabel: label, note });

export const QUI_U1: Unit = {
  id: 'qui-1',
  subject: 'quimica',
  number: 1,
  title: 'Estructura de la materia',
  source: src('1'),
  topics: [
    {
      id: 'qui-1-1',
      title: 'Propiedades físicas y químicas de la materia',
      source: src('1.1'),
      summary: r`La **materia** es todo lo que tiene masa y ocupa un lugar en el espacio. Sus **propiedades físicas** se observan sin cambiar su composición; las **químicas** describen cómo se transforma en otras sustancias.`,
      levels: {
        basico: [
          r`**Propiedades físicas**: color, olor, densidad, punto de fusión, punto de ebullición, solubilidad, dureza, conductividad. Al medirlas, la sustancia sigue siendo la misma.`,
          r`**Propiedades químicas**: capacidad de arder (combustibilidad), oxidarse, reaccionar con ácidos, descomponerse con el calor. Para observarlas, la sustancia se transforma.`,
          r`**Cambio físico**: no cambia la identidad (fundir hielo, disolver azúcar, romper un vidrio). **Cambio químico**: se forman sustancias nuevas (combustión de la madera, oxidación del hierro, digestión de los alimentos).`
        ],
        intermedio: [
          r`**Propiedades extensivas** dependen de la cantidad de materia: masa, volumen, energía. **Intensivas** no dependen de la cantidad: densidad, temperatura de ebullición, color. Las intensivas sirven para **identificar** sustancias.`,
          r`**Densidad**: $\rho = \dfrac{m}{V}$. El agua líquida tiene $\rho \approx 1.00\ \text{g/mL}$ a 4 °C. Es intensiva aunque se calcule con dos extensivas.`,
          r`Clasificación de la materia: **sustancias puras** (elementos como $\mathrm{O_2}$ y compuestos como $\mathrm{H_2O}$) y **mezclas** (homogéneas como el suero fisiológico, o heterogéneas como la sangre vista al microscopio, el agua con arena).`
        ],
        ampliado: [
          r`Señales de un cambio químico: liberación de gas, cambio de color inesperado, formación de precipitado, emisión de luz o calor. Ninguna por sí sola es prueba definitiva (hervir agua también libera gas, pero es físico).`,
          r`Métodos de separación de mezclas (basados en propiedades físicas): filtración, decantación, destilación (puntos de ebullición), cromatografía, centrifugación (usada para separar plasma y células sanguíneas).`,
          r`Ley de conservación de la masa: en todo cambio químico la masa total se conserva; por eso las ecuaciones químicas deben balancearse (Unidad 4).`
        ]
      },
      easy: [
        r`Propiedad física: describes a una persona por su altura o color de pelo, sin cambiarla. Propiedad química: cómo reacciona esa persona ante algo, que solo descubres al ponerla a prueba. Al romper un papel sigue siendo papel (físico); al quemarlo se vuelve ceniza y humo (químico).`
      ],
      examples: [
        {
          title: r`Identificar un líquido por su densidad`,
          data: [r`Masa: $25.2$ g`, r`Volumen: $20.0$ mL`],
          theory: r`$\rho = \dfrac{m}{V}$; la densidad es intensiva y ayuda a identificar sustancias.`,
          steps: [r`$\rho = \dfrac{25.2\ \text{g}}{20.0\ \text{mL}}$`, r`$\rho = 1.26\ \text{g/mL}$`],
          result: r`$\rho = 1.26\ \text{g/mL}$`,
          interpretation: r`Coincide con la densidad de la glicerina ($\approx 1.26\ \text{g/mL}$), no con la del agua (1.00).`,
          check: r`Unidades: g ÷ mL = g/mL ✓; $1.26 \times 20.0 = 25.2$ g ✓`
        }
      ],
      glossary: [
        { term: 'Materia', def: r`Todo lo que tiene masa y ocupa espacio.` },
        { term: 'Propiedad intensiva', def: r`No depende de la cantidad de materia (densidad, punto de ebullición).` },
        { term: 'Propiedad extensiva', def: r`Depende de la cantidad de materia (masa, volumen).` },
        { term: 'Cambio químico', def: r`Transformación en la que se forman sustancias nuevas.` }
      ],
      labs: [{ labId: 'estados', label: 'Estados y cambios de la materia' }]
    },
    {
      id: 'qui-1-2',
      title: 'Estados de la materia',
      source: src('1.2'),
      summary: r`Los estados **sólido**, **líquido** y **gaseoso** se diferencian por la fuerza de atracción entre partículas y su energía de movimiento. Los **cambios de estado** son cambios físicos.`,
      levels: {
        basico: [
          r`**Sólido**: forma y volumen propios; partículas muy juntas que solo vibran. **Líquido**: volumen propio pero toma la forma del recipiente; partículas juntas que se deslizan. **Gas**: no tiene forma ni volumen propios; partículas separadas que se mueven rápido y en todas direcciones.`,
          r`Cambios de estado: **fusión** (sólido → líquido), **solidificación** (líquido → sólido), **vaporización** (líquido → gas; por evaporación o ebullición), **condensación** (gas → líquido), **sublimación** (sólido → gas) y **deposición o sublimación inversa** (gas → sólido).`
        ],
        intermedio: [
          r`Según la **teoría cinético-molecular**, la temperatura mide la energía cinética media de las partículas. Al calentar, las partículas se mueven más y vencen las fuerzas de atracción.`,
          r`Durante un cambio de estado de una sustancia pura, la **temperatura permanece constante** aunque se siga aportando calor: la energía se usa para separar partículas (calor latente). Por eso la curva de calentamiento tiene tramos horizontales.`,
          r`El agua a 1 atm: funde a 0 °C y hierve a 100 °C. En Quito (≈ 0.72 atm) el agua hierve alrededor de 90 °C porque la presión externa es menor.`
        ],
        ampliado: [
          r`**Plasma**: gas ionizado a temperaturas muy altas (estrellas, rayos); a veces se considera el cuarto estado.`,
          r`**Diagrama de fases**: muestra el estado según presión y temperatura. El **punto triple** es donde coexisten los tres estados; por encima del **punto crítico** no se distingue líquido de gas.`,
          r`Procesos endotérmicos (absorben calor): fusión, vaporización, sublimación. Exotérmicos (liberan calor): solidificación, condensación, deposición. El sudor enfría la piel porque su evaporación absorbe calor.`
        ]
      },
      easy: [
        r`Imagina a las partículas como personas: en un sólido están en fila y solo se balancean; en un líquido caminan entre la multitud rozándose; en un gas corren libres por un estadio vacío.`
      ],
      examples: [
        {
          title: r`Interpretar una curva de calentamiento del agua`,
          data: [r`Se calienta hielo a −10 °C hasta vapor a 110 °C a 1 atm`],
          theory: r`En los tramos de cambio de estado la temperatura no cambia; en los demás, sube.`,
          steps: [r`−10 → 0 °C: sube la temperatura del hielo`, r`0 °C (tramo horizontal): fusión, coexisten hielo y agua`, r`0 → 100 °C: sube la temperatura del agua líquida`, r`100 °C (tramo horizontal): ebullición`, r`100 → 110 °C: sube la temperatura del vapor`],
          result: r`Dos mesetas: a 0 °C (fusión) y a 100 °C (ebullición).`,
          interpretation: r`La meseta de ebullición es más larga porque vaporizar el agua requiere más energía que fundir el hielo.`,
          check: r`El laboratorio de estados muestra las mismas mesetas para el agua ✓`
        }
      ],
      glossary: [
        { term: 'Fusión', def: r`Paso de sólido a líquido.` },
        { term: 'Sublimación', def: r`Paso directo de sólido a gas (hielo seco, $\mathrm{CO_2}$).` },
        { term: 'Calor latente', def: r`Energía absorbida o liberada en un cambio de estado sin cambio de temperatura.` },
        { term: 'Punto de ebullición', def: r`Temperatura a la que la presión de vapor iguala a la presión externa.` }
      ],
      labs: [{ labId: 'estados', label: 'Simulador de partículas y curva de calentamiento' }]
    },
    {
      id: 'qui-1-3',
      title: 'Teorías atómicas y distribución electrónica',
      source: src('1.3'),
      summary: r`Las ideas sobre el átomo evolucionaron de Dalton a la mecánica cuántica. Hoy se describe con niveles y subniveles de energía donde se **distribuyen** los electrones siguiendo reglas precisas.`,
      levels: {
        basico: [
          r`**Dalton** (1808): átomos indivisibles, iguales para un mismo elemento. **Thomson** (1897): descubre el electrón; modelo de «budín con pasas». **Rutherford** (1911): núcleo pequeño, denso y positivo; los electrones giran alrededor. **Bohr** (1913): electrones en órbitas de energía fija (niveles $n = 1, 2, 3, \dots$). **Modelo actual** (Schrödinger, Heisenberg): orbitales, regiones de probabilidad.`,
          r`Partículas: **protón** (+, en el núcleo), **neutrón** (sin carga, en el núcleo), **electrón** (−, en la corteza). **Número atómico** $Z$ = protones. **Número másico** $A$ = protones + neutrones. En un átomo neutro, electrones = $Z$.`,
          r`Subniveles: s (2 electrones), p (6), d (10), f (14). Capacidad máxima de un nivel: $2n^2$.`
        ],
        intermedio: [
          r`**Principio de Aufbau y regla de Madelung**: los electrones ocupan primero los subniveles de menor energía, en el orden 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p (diagrama de las diagonales o de Möller).`,
          r`**Principio de exclusión de Pauli**: un orbital admite como máximo 2 electrones, con espines opuestos. **Regla de Hund**: en orbitales de igual energía, los electrones se colocan primero desapareados (uno en cada orbital) antes de aparearse.`,
          r`Ejemplo: Fe ($Z = 26$): $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$, abreviada $[\mathrm{Ar}]\,4s^2\,3d^6$.`
        ],
        ampliado: [
          r`**Números cuánticos**: $n$ (nivel, $1, 2, \dots$), $l$ (subnivel, $0$ a $n - 1$: s = 0, p = 1, d = 2, f = 3), $m_l$ (orbital, $-l$ a $+l$) y $m_s$ (espín, $\pm\tfrac{1}{2}$). Ningún par de electrones de un átomo tiene los cuatro iguales.`,
          r`**Excepciones**: algunos elementos se apartan de Madelung porque los subniveles d semillenos o llenos son más estables: Cr $[\mathrm{Ar}]\,3d^5\,4s^1$ y Cu $[\mathrm{Ar}]\,3d^{10}\,4s^1$ (también Mo, Ag, Au, Pd, entre otros).`,
          r`**Isótopos**: mismo $Z$, distinto $A$ (C-12 y C-14; el C-14 se usa para datación). **Iones**: un catión perdió electrones ($\mathrm{Na^+}$: 10 e⁻) y un anión los ganó ($\mathrm{Cl^-}$: 18 e⁻).`
        ]
      },
      easy: [
        r`El átomo es como un edificio: los pisos son los niveles ($n$), los departamentos de cada piso son los subniveles (s, p, d, f) y cada habitación (orbital) admite dos inquilinos con «giros» opuestos. Se llenan primero los departamentos más baratos (de menor energía).`
      ],
      examples: [
        {
          title: r`Distribución electrónica del azufre ($Z = 16$)`,
          data: [r`$Z = 16$: 16 electrones en el átomo neutro`],
          theory: r`Orden de Madelung con capacidades s = 2, p = 6.`,
          steps: [r`$1s^2$ (quedan 14)`, r`$2s^2$ (12)`, r`$2p^6$ (6)`, r`$3s^2$ (4)`, r`$3p^4$ (0)`],
          result: r`$1s^2\,2s^2\,2p^6\,3s^2\,3p^4 = [\mathrm{Ne}]\,3s^2\,3p^4$`,
          interpretation: r`Período 3 (nivel más alto), 6 electrones de valencia: grupo 16 (anfígenos). En $3p^4$ hay 2 electrones desapareados (Hund).`,
          check: r`$2 + 2 + 6 + 2 + 4 = 16$ ✓`
        },
        {
          title: r`Partículas de $^{40}_{20}\mathrm{Ca}^{2+}$`,
          data: [r`$Z = 20$, $A = 40$, carga $+2$`],
          theory: r`Protones = $Z$; neutrones = $A - Z$; electrones = $Z$ − carga.`,
          steps: [r`Protones: 20`, r`Neutrones: $40 - 20 = 20$`, r`Electrones: $20 - 2 = 18$`],
          result: r`20 p⁺, 20 n⁰, 18 e⁻`,
          interpretation: r`El ion calcio tiene la configuración del argón: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6$ (isoelectrónico con Ar).`,
          check: r`Carga neta: $20 - 18 = +2$ ✓`
        }
      ],
      glossary: [
        { term: 'Número atómico (Z)', def: r`Número de protones del núcleo; identifica al elemento.` },
        { term: 'Número másico (A)', def: r`Protones + neutrones.` },
        { term: 'Orbital', def: r`Región del espacio con alta probabilidad de encontrar un electrón; admite máximo 2.` },
        { term: 'Regla de Hund', def: r`En orbitales degenerados, los electrones se reparten desapareados antes de aparearse.` },
        { term: 'Isótopo', def: r`Átomos del mismo elemento con distinto número de neutrones.` }
      ],
      labs: [{ labId: 'atomo', label: 'Modelo atómico y distribución electrónica' }],
      generator: 'electron-config'
    },
    {
      id: 'qui-1-4',
      title: 'Pesos atómicos y moleculares',
      source: src('1.4'),
      summary: r`El **peso (masa) atómico** es el promedio ponderado de las masas de los isótopos de un elemento, en unidades de masa atómica (u). El **peso molecular** es la suma de los pesos atómicos de una fórmula y, expresado en g/mol, es la **masa molar**.`,
      levels: {
        basico: [
          r`La **unidad de masa atómica** (u) es $\tfrac{1}{12}$ de la masa de un átomo de C-12. Masas atómicas de referencia: H = 1.008, C = 12.011, N = 14.007, O = 15.999, Na = 22.990, Cl = 35.45.`,
          r`**Peso molecular** (masa molecular): $M(\mathrm{H_2O}) = 2(1.008) + 15.999 = 18.015$ u. Para compuestos iónicos se habla de **masa fórmula**.`,
          r`**Mol**: cantidad de sustancia que contiene $6.022 \times 10^{23}$ entidades (número de Avogadro, $N_A$). La masa de 1 mol en gramos coincide numéricamente con la masa molecular: 1 mol de agua = 18.015 g.`
        ],
        intermedio: [
          r`**Masa atómica promedio**: $\bar{A} = \sum (\text{masa del isótopo} \times \text{abundancia})$. Cloro: 75.78% de Cl-35 (34.969 u) y 24.22% de Cl-37 (36.966 u): $\bar{A} = 0.7578(34.969) + 0.2422(36.966) \approx 35.45$ u.`,
          r`**Conversiones**: $n = \dfrac{m}{M}$ (moles = gramos ÷ masa molar); número de partículas $N = n \cdot N_A$.`,
          r`**Composición porcentual**: $\%X = \dfrac{(\text{número de átomos de } X)(A_X)}{M} \times 100$. Glucosa $\mathrm{C_6H_{12}O_6}$: C 40.00%, H 6.71%, O 53.29%.`
        ],
        ampliado: [
          r`**Fórmula empírica**: relación mínima de átomos. A partir de porcentajes: (1) suponer 100 g; (2) pasar a moles; (3) dividir entre el menor; (4) multiplicar para obtener enteros. La **fórmula molecular** es un múltiplo entero de la empírica: $n = \tfrac{M_{\text{molecular}}}{M_{\text{empírica}}}$.`,
          r`En los hidratos se suma el agua: $M(\mathrm{CuSO_4 \cdot 5H_2O}) = 159.6 + 5(18.015) \approx 249.7$ g/mol.`,
          r`Volumen molar: a CNPT (0 °C, 1 atm), 1 mol de gas ideal ocupa $\approx 22.4$ L (Unidad 3).`
        ]
      },
      easy: [
        r`El mol es como la «docena» de los químicos, pero gigantesca: una docena son 12 cosas; un mol son $6.022 \times 10^{23}$ cosas. Así como una docena de huevos pesa distinto que una docena de sandías, un mol de agua (18 g) pesa distinto que un mol de glucosa (180 g).`
      ],
      examples: [
        {
          title: r`Moles y moléculas en 45 g de glucosa`,
          data: [r`$m = 45$ g de $\mathrm{C_6H_{12}O_6}$`, r`Masas atómicas: C 12.011, H 1.008, O 15.999`],
          theory: r`$M = \sum$ masas atómicas; $n = \tfrac{m}{M}$; $N = n \cdot N_A$.`,
          steps: [r`$M = 6(12.011) + 12(1.008) + 6(15.999) = 72.066 + 12.096 + 95.994 = 180.156$ g/mol`, r`$n = \dfrac{45\ \text{g}}{180.156\ \text{g/mol}} = 0.2498$ mol`, r`$N = 0.2498\ \text{mol} \times 6.022\times10^{23}\ \tfrac{\text{moléculas}}{\text{mol}} = 1.504 \times 10^{23}$ moléculas`],
          result: r`$\approx 0.250$ mol y $1.50 \times 10^{23}$ moléculas`,
          interpretation: r`Un cuarto de mol de glucosa: aproximadamente lo que contienen 9 cucharaditas de azúcar de mesa.`,
          check: r`$0.2498 \times 180.156 \approx 45.0$ g ✓`
        }
      ],
      glossary: [
        { term: 'Unidad de masa atómica', def: r`$\tfrac{1}{12}$ de la masa del C-12 ($\approx 1.661 \times 10^{-24}$ g).` },
        { term: 'Mol', def: r`$6.022 \times 10^{23}$ entidades elementales.` },
        { term: 'Masa molar', def: r`Masa de un mol de sustancia, en g/mol.` },
        { term: 'Fórmula empírica', def: r`Proporción entera más simple de átomos en un compuesto.` }
      ],
      labs: [{ labId: 'estequiometria', preset: 'masa-molar', label: 'Calculadora de masa molar' }],
      generator: 'molar-mass'
    }
  ]
};

export const QUI_U2: Unit = {
  id: 'qui-2',
  subject: 'quimica',
  number: 2,
  title: 'Tabla periódica y enlaces químicos',
  source: src('2', 'La fuente lista solo 2.1 y 2.4; los apartados 2.2 y 2.3 no aparecen y no se han inventado.'),
  topics: [
    {
      id: 'qui-2-1',
      title: 'Estructura de la tabla periódica',
      source: src('2.1'),
      summary: r`La tabla periódica ordena los 118 elementos por **número atómico** creciente en **7 períodos** (filas) y **18 grupos** (columnas). Los elementos de un mismo grupo tienen configuraciones de valencia similares y, por eso, propiedades parecidas.`,
      levels: {
        basico: [
          r`**Períodos**: el número de período coincide con el nivel de energía más alto ocupado. **Grupos**: elementos con el mismo número de electrones de valencia (en los representativos).`,
          r`Grupos con nombre: 1 metales alcalinos (excepto H), 2 alcalinotérreos, 16 anfígenos (calcógenos), 17 halógenos, 18 gases nobles. Grupos 3–12: metales de transición. Lantánidos y actínidos: transición interna (bloque f).`,
          r`**Metales** (izquierda y centro): brillantes, conductores, tienden a perder electrones. **No metales** (derecha arriba): tienden a ganar electrones. **Metaloides** (B, Si, Ge, As, Sb, Te) en la frontera escalonada.`
        ],
        intermedio: [
          r`**Bloques** según el último subnivel ocupado: s (grupos 1–2 y He), p (13–18), d (3–12), f (lantánidos y actínidos). La forma de la tabla refleja el orden de llenado.`,
          r`**Propiedades periódicas**: el **radio atómico** aumenta hacia abajo en un grupo y disminuye hacia la derecha en un período. La **energía de ionización** y la **electronegatividad** varían al revés: aumentan hacia la derecha y hacia arriba (el F es el más electronegativo, 3.98).`,
          r`Ubicar un elemento por su configuración: $[\mathrm{Ne}]\,3s^2\,3p^5$ → período 3, bloque p, 7 electrones de valencia → grupo 17 (cloro).`
        ],
        ampliado: [
          r`Explicación de las tendencias: al avanzar en un período aumenta la **carga nuclear efectiva** con el mismo nivel, y los electrones son atraídos con más fuerza (radio menor, más energía para arrancarlos). Al bajar en un grupo se agregan niveles y el apantallamiento aleja a los electrones externos.`,
          r`**Afinidad electrónica**: energía asociada a ganar un electrón; los halógenos tienen las más favorables. **Carácter metálico**: aumenta hacia abajo y hacia la izquierda (Cs y Fr son los más metálicos).`,
          r`Historia: Mendeléiev (1869) ordenó por masa atómica y dejó huecos para elementos por descubrir; Moseley (1913) mostró que el orden correcto es por número atómico.`
        ]
      },
      easy: [
        r`La tabla periódica es como un calendario: las filas son semanas (períodos) y las columnas, días de la semana (grupos). Todos los lunes se parecen entre sí, como todos los elementos del grupo 1 reaccionan de forma parecida.`
      ],
      examples: [
        {
          title: r`Ubicar el elemento con $Z = 35$`,
          data: [r`$Z = 35$`],
          theory: r`La configuración electrónica indica el período (nivel máximo) y el grupo (electrones de valencia).`,
          steps: [r`Configuración: $[\mathrm{Ar}]\,4s^2\,3d^{10}\,4p^5$`, r`Nivel más alto: $n = 4$ → período 4`, r`Último subnivel p con $4s^2\,4p^5$: 7 electrones de valencia → grupo 17`],
          result: r`Período 4, grupo 17: es el **bromo** (Br), un halógeno.`,
          interpretation: r`Es un no metal muy electronegativo (2.96) que tiende a ganar 1 electrón (Br⁻).`,
          check: r`En la tabla interactiva, Br aparece en la fila 4 y columna 17 ✓`
        }
      ],
      glossary: [
        { term: 'Período', def: r`Fila horizontal; indica el número de niveles ocupados.` },
        { term: 'Grupo', def: r`Columna vertical; elementos con valencia y propiedades semejantes.` },
        { term: 'Electronegatividad', def: r`Tendencia de un átomo a atraer los electrones de un enlace (escala de Pauling).` },
        { term: 'Energía de ionización', def: r`Energía necesaria para arrancar un electrón de un átomo gaseoso.` }
      ],
      labs: [{ labId: 'tabla-periodica', label: 'Tabla periódica interactiva' }],
      generator: 'electron-config'
    },
    {
      id: 'qui-2-4',
      title: 'Enlaces químicos',
      source: src('2.4', 'Apartado numerado 2.4 en la fuente (no figuran 2.2 ni 2.3).'),
      summary: r`Los átomos se unen para alcanzar mayor estabilidad, a menudo completando 8 electrones de valencia (**regla del octeto**). Según la diferencia de electronegatividad, el enlace es **iónico**, **covalente** (polar o apolar) o **metálico**.`,
      levels: {
        basico: [
          r`**Enlace iónico**: transferencia de electrones de un metal a un no metal; se forman iones que se atraen. Ejemplo: $\mathrm{Na^+Cl^-}$. Sólidos cristalinos, altos puntos de fusión, conducen la electricidad fundidos o disueltos.`,
          r`**Enlace covalente**: compartición de pares de electrones entre no metales. Puede ser simple ($\mathrm{H{-}H}$), doble ($\mathrm{O{=}O}$) o triple ($\mathrm{N{\equiv}N}$).`,
          r`**Enlace metálico**: los electrones de valencia forman un «mar» que se mueve libremente entre cationes metálicos; explica la conductividad y el brillo de los metales.`
        ],
        intermedio: [
          r`Criterio práctico por **diferencia de electronegatividad** ($\Delta EN$, escala de Pauling): $\Delta EN \ge 1.7$ → predominantemente iónico; $0.4 \le \Delta EN < 1.7$ → covalente polar; $\Delta EN < 0.4$ → covalente apolar. Es una guía aproximada: el carácter iónico cambia gradualmente.`,
          r`**Estructuras de Lewis**: se representan los electrones de valencia con puntos. Pasos: contar electrones de valencia, unir átomos con enlaces simples, completar octetos y, si faltan electrones, formar enlaces múltiples.`,
          r`**Enlace covalente coordinado (dativo)**: ambos electrones del par los aporta un solo átomo, como en el ion amonio $\mathrm{NH_4^+}$.`
        ],
        ampliado: [
          r`**Fuerzas intermoleculares** (entre moléculas, más débiles): puentes de hidrógeno (H unido a N, O o F; explican el alto punto de ebullición del agua y la estructura del ADN), dipolo–dipolo y fuerzas de dispersión de London.`,
          r`**Polaridad molecular**: una molécula con enlaces polares puede ser apolar si su geometría cancela los dipolos ($\mathrm{CO_2}$ lineal). El agua es polar por su forma angular.`,
          r`Excepciones al octeto: H (2 electrones), Be y B (menos de 8, como $\mathrm{BF_3}$), y elementos del período 3 en adelante con octeto expandido ($\mathrm{PCl_5}$, $\mathrm{SF_6}$).`
        ]
      },
      easy: [
        r`El enlace iónico es como un «regalo»: el sodio regala su electrón al cloro y ambos quedan contentos (y con cargas opuestas que se atraen). El covalente es como «compartir un paraguas»: dos átomos comparten electrones. El metálico es como una piscina de electrones donde nadan todos.`
      ],
      examples: [
        {
          title: r`Tipo de enlace en NaCl, HCl y Cl₂`,
          data: [r`EN: Na 0.93, H 2.20, Cl 3.16`],
          theory: r`$\Delta EN \ge 1.7$ iónico; $0.4$–$1.7$ covalente polar; $< 0.4$ covalente apolar.`,
          steps: [r`NaCl: $\Delta EN = 3.16 - 0.93 = 2.23$ → iónico`, r`HCl: $\Delta EN = 3.16 - 2.20 = 0.96$ → covalente polar`, r`Cl₂: $\Delta EN = 0$ → covalente apolar`],
          result: r`NaCl iónico; HCl covalente polar; Cl₂ covalente apolar.`,
          interpretation: r`En el HCl el par compartido está desplazado hacia el cloro, que adquiere carga parcial negativa ($\delta^-$).`,
          check: r`El laboratorio de enlaces calcula los mismos $\Delta EN$ ✓`
        }
      ],
      glossary: [
        { term: 'Regla del octeto', def: r`Tendencia a completar 8 electrones de valencia (2 para H).` },
        { term: 'Enlace iónico', def: r`Atracción electrostática entre iones formados por transferencia de electrones.` },
        { term: 'Enlace covalente', def: r`Compartición de pares de electrones entre átomos.` },
        { term: 'Electrones de valencia', def: r`Electrones del nivel más externo, responsables de los enlaces.` }
      ],
      labs: [{ labId: 'enlaces', label: 'Laboratorio de enlaces' }]
    }
  ]
};

export const QUI_U3: Unit = {
  id: 'qui-3',
  subject: 'quimica',
  number: 3,
  title: 'Nomenclatura inorgánica y gases ideales',
  source: src('3'),
  topics: [
    {
      id: 'qui-3-1',
      title: 'Nomenclatura inorgánica',
      source: src('3.1'),
      summary: r`Nombrar compuestos inorgánicos exige conocer **estados de oxidación** y **funciones químicas**: óxidos, hidróxidos, ácidos y sales. Se usan tres sistemas: **sistemático** (prefijos), **Stock** (números romanos) y **tradicional** (sufijos -oso/-ico).`,
      levels: {
        basico: [
          r`**Estado de oxidación**: carga aparente de un átomo en un compuesto. Reglas: elementos libres = 0; O = −2 (salvo peróxidos, −1); H = +1 con no metales (−1 en hidruros metálicos); la suma en un compuesto neutro es 0; en un ion, igual a su carga.`,
          r`**Escribir la fórmula** (método del aspa): se cruzan las cargas como subíndices y se simplifica. $\mathrm{Fe^{3+}}$ + $\mathrm{O^{2-}} \to \mathrm{Fe_2O_3}$; $\mathrm{Ca^{2+}}$ + $\mathrm{Cl^-} \to \mathrm{CaCl_2}$.`,
          r`Funciones: **óxido básico** (metal + O): $\mathrm{Na_2O}$. **Óxido ácido o anhídrido** (no metal + O): $\mathrm{CO_2}$. **Hidróxido** (metal + $\mathrm{OH^-}$): $\mathrm{NaOH}$. **Hidrácido** (H + no metal de grupos 16–17): $\mathrm{HCl}$. **Oxácido** (H + no metal + O): $\mathrm{H_2SO_4}$. **Sal**: $\mathrm{NaCl}$, $\mathrm{CaCO_3}$.`
        ],
        intermedio: [
          r`**Sistemática**: prefijos mono-, di-, tri-, tetra-, penta-… indican el número de átomos: $\mathrm{Fe_2O_3}$ trióxido de dihierro; $\mathrm{N_2O_5}$ pentóxido de dinitrógeno; $\mathrm{FeCl_3}$ tricloruro de hierro.`,
          r`**Stock**: número romano con el estado de oxidación del metal (solo si tiene más de uno): $\mathrm{Fe_2O_3}$ óxido de hierro(III); $\mathrm{FeCl_2}$ cloruro de hierro(II); $\mathrm{NaCl}$ cloruro de sodio.`,
          r`**Tradicional**: con dos estados, «-oso» para el menor e «-ico» para el mayor: $\mathrm{FeO}$ óxido ferroso, $\mathrm{Fe_2O_3}$ óxido férrico; $\mathrm{CuCl}$ cloruro cuproso, $\mathrm{CuCl_2}$ cloruro cúprico. Para no metales con cuatro estados: hipo-…-oso, …-oso, …-ico, per-…-ico.`
        ],
        ampliado: [
          r`**Ácidos**: hidrácidos en disolución acuosa: «ácido …hídrico» ($\mathrm{HCl}$ ácido clorhídrico; gaseoso: cloruro de hidrógeno). Oxácidos: anhídrido + agua: $\mathrm{SO_3 + H_2O \to H_2SO_4}$ (ácido sulfúrico).`,
          r`**Sales**: el anión toma el nombre del ácido cambiando el sufijo: **-hídrico → -uro**, **-oso → -ito**, **-ico → -ato**. $\mathrm{H_2SO_4}$ (sulfúrico) → sulfato; $\mathrm{HNO_2}$ (nitroso) → nitrito. Ejemplos: $\mathrm{CuSO_4}$ sulfato de cobre(II) o sulfato cúprico; $\mathrm{KNO_3}$ nitrato de potasio; $\mathrm{NaClO}$ hipoclorito de sodio (lejía).`,
          r`**Iones poliatómicos** frecuentes: $\mathrm{NH_4^+}$ amonio, $\mathrm{OH^-}$ hidróxido, $\mathrm{NO_3^-}$ nitrato, $\mathrm{SO_4^{2-}}$ sulfato, $\mathrm{CO_3^{2-}}$ carbonato, $\mathrm{HCO_3^-}$ hidrogenocarbonato (bicarbonato), $\mathrm{PO_4^{3-}}$ fosfato, $\mathrm{MnO_4^-}$ permanganato.`,
          r`Relevancia biomédica: $\mathrm{NaHCO_3}$ (antiácido), $\mathrm{NaCl}$ al 0.9% (suero fisiológico), $\mathrm{CaCO_3}$ (suplemento de calcio), $\mathrm{BaSO_4}$ (medio de contraste radiológico, insoluble).`
        ]
      },
      easy: [
        r`Nombrar compuestos es como presentar a dos personas: primero el «apellido» del anión (cloruro, sulfato, óxido) y luego «de» quién es (de sodio, de hierro). Si el metal tiene dos «personalidades» (estados de oxidación), se aclara cuál con un número romano.`
      ],
      examples: [
        {
          title: r`Fórmula y nombres del compuesto entre $\mathrm{Al^{3+}}$ y $\mathrm{SO_4^{2-}}$`,
          data: [r`Catión: aluminio (+3, único estado)`, r`Anión: sulfato (−2)`],
          theory: r`Neutralidad eléctrica: se cruzan las cargas; el ion poliatómico va entre paréntesis si hay más de uno.`,
          steps: [r`Subíndices: Al 2, $\mathrm{SO_4}$ 3`, r`$2(+3) + 3(-2) = 6 - 6 = 0$ ✓`, r`Fórmula: $\mathrm{Al_2(SO_4)_3}$`],
          result: r`$\mathrm{Al_2(SO_4)_3}$: sulfato de aluminio (Stock y tradicional; el aluminio solo tiene +3).`,
          interpretation: r`Es una oxisal; se usa en el tratamiento de agua como coagulante.`,
          check: r`Átomos: 2 Al, 3 S, 12 O; masa molar $\approx 342.1$ g/mol (laboratorio de masa molar) ✓`
        },
        {
          title: r`Nombrar $\mathrm{Fe(OH)_3}$ en los tres sistemas`,
          data: [r`Hidróxido; $\mathrm{OH^-}$ tiene carga −1`],
          theory: r`Estado de oxidación del Fe: $x + 3(-1) = 0 \Rightarrow x = +3$ (el mayor de +2 y +3).`,
          steps: [r`Sistemática: tres grupos OH → trihidróxido de hierro`, r`Stock: hidróxido de hierro(III)`, r`Tradicional: estado mayor → «-ico»: hidróxido férrico`],
          result: r`Trihidróxido de hierro = hidróxido de hierro(III) = hidróxido férrico`,
          interpretation: r`Los tres nombres describen el mismo compuesto.`,
          check: r`Laboratorio de nomenclatura: $\mathrm{Fe^{3+}}$ + $\mathrm{OH^-}$ → $\mathrm{Fe(OH)_3}$ ✓`
        }
      ],
      glossary: [
        { term: 'Estado de oxidación', def: r`Carga aparente que tendría un átomo si todos sus enlaces fueran iónicos.` },
        { term: 'Anhídrido', def: r`Nombre tradicional de los óxidos de no metales (óxidos ácidos).` },
        { term: 'Oxácido', def: r`Ácido formado por H, un no metal y O, como $\mathrm{HNO_3}$.` },
        { term: 'Oxisal', def: r`Sal derivada de un oxácido, como $\mathrm{KNO_3}$.` },
        { term: 'Nomenclatura Stock', def: r`Indica el estado de oxidación con números romanos entre paréntesis.` }
      ],
      labs: [{ labId: 'nomenclatura', label: 'Formulador y nombrador de compuestos' }],
      generator: 'nomenclature'
    },
    {
      id: 'qui-3-2',
      title: 'Leyes de los gases',
      source: src('3.2'),
      summary: r`El comportamiento de los gases se describe con presión ($P$), volumen ($V$), temperatura absoluta ($T$) y cantidad ($n$). Las leyes de **Boyle**, **Charles**, **Gay-Lussac**, **Avogadro**, la **combinada** y la **ecuación del gas ideal** $PV = nRT$ los relacionan.`,
      levels: {
        basico: [
          r`**Boyle** ($T$ y $n$ constantes): $P_1V_1 = P_2V_2$. Si la presión se duplica, el volumen se reduce a la mitad (inversamente proporcionales).`,
          r`**Charles** ($P$ y $n$ constantes): $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$. **Gay-Lussac** ($V$ y $n$ constantes): $\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$. La temperatura **siempre** en kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273.15$.`,
          r`Unidades de presión: $1\ \text{atm} = 760\ \text{mmHg} = 760\ \text{torr} = 101.325\ \text{kPa}$. Volumen: $1\ \text{L} = 1000\ \text{mL} = 1\ \text{dm}^3$.`
        ],
        intermedio: [
          r`**Ley combinada** ($n$ constante): $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$. **Avogadro**: a igual $P$ y $T$, volúmenes iguales de gases contienen igual número de moles: $\dfrac{V_1}{n_1} = \dfrac{V_2}{n_2}$.`,
          r`**Gas ideal**: $PV = nRT$, con $R = 0.082\ \dfrac{\text{atm·L}}{\text{mol·K}}$ $= 8.314\ \dfrac{\text{J}}{\text{mol·K}}$ $= 62.4\ \dfrac{\text{mmHg·L}}{\text{mol·K}}$. Las unidades de $P$, $V$ y $T$ deben coincidir con las de $R$.`,
          r`**CNPT** (condiciones normales): 0 °C (273.15 K) y 1 atm: 1 mol de gas ideal ocupa $22.4$ L.`
        ],
        ampliado: [
          r`**Densidad y masa molar de un gas**: $\rho = \dfrac{PM}{RT}$ y $M = \dfrac{\rho RT}{P}$.`,
          r`**Ley de Dalton** de las presiones parciales: $P_{\text{total}} = P_1 + P_2 + \dots$, con $P_i = x_i P_{\text{total}}$ ($x_i$ = fracción molar). En el aire al nivel del mar, $P_{\mathrm{O_2}} \approx 0.21 \times 760 \approx 160$ mmHg; en Quito, menos, por eso se respira con más esfuerzo.`,
          r`Un gas real se aleja del comportamiento ideal a presiones altas y temperaturas bajas (las partículas ocupan volumen y se atraen).`
        ]
      },
      easy: [
        r`Boyle: si aprietas un globo (más presión), se hace más pequeño. Charles: si calientas un globo, se infla; si lo metes al congelador, se encoge. Gay-Lussac: una olla a presión cerrada, al calentarse, aumenta su presión.`
      ],
      examples: [
        {
          title: r`Ley combinada: globo que sube en la atmósfera`,
          data: [r`$V_1 = 2.0$ L, $P_1 = 1.0$ atm, $t_1 = 27$ °C`, r`$P_2 = 0.50$ atm, $t_2 = -23$ °C`],
          theory: r`$\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$ con $T$ en kelvin.`,
          setup: r`Despeje: $V_2 = V_1 \cdot \dfrac{P_1}{P_2} \cdot \dfrac{T_2}{T_1}$`,
          steps: [r`$T_1 = 27 + 273.15 = 300.15$ K; $T_2 = -23 + 273.15 = 250.15$ K`, r`$V_2 = 2.0\ \text{L} \times \dfrac{1.0\ \text{atm}}{0.50\ \text{atm}} \times \dfrac{250.15\ \text{K}}{300.15\ \text{K}}$`, r`$V_2 = 2.0 \times 2 \times 0.8334 = 3.33$ L`],
          result: r`$V_2 \approx 3.3$ L`,
          interpretation: r`La caída de presión expande el globo más de lo que el frío lo contrae.`,
          check: r`$\tfrac{1.0 \times 2.0}{300.15} = 0.00666$ y $\tfrac{0.50 \times 3.33}{250.15} = 0.00666$ ✓`
        },
        {
          title: r`Moles de oxígeno en un tanque`,
          data: [r`$V = 10.0$ L`, r`$P = 150$ atm`, r`$t = 25$ °C`],
          theory: r`$PV = nRT$`,
          setup: r`$n = \dfrac{PV}{RT}$`,
          steps: [r`$T = 298.15$ K`, r`$n = \dfrac{(150\ \text{atm})(10.0\ \text{L})}{(0.08206\ \tfrac{\text{atm·L}}{\text{mol·K}})(298.15\ \text{K})}$`, r`$n = \dfrac{1500}{24.466} = 61.3$ mol`],
          result: r`$n \approx 61.3$ mol de $\mathrm{O_2}$ ($\approx 1.96$ kg)`,
          interpretation: r`Masa: $61.3 \times 32.00 \approx 1962$ g. A esa presión el comportamiento real se aparta algo del ideal.`,
          check: r`Unidades: atm·L / (atm·L/(mol·K)·K) = mol ✓`
        }
      ],
      glossary: [
        { term: 'Presión', def: r`Fuerza por unidad de área que ejercen las partículas al chocar con las paredes.` },
        { term: 'Temperatura absoluta', def: r`Escala Kelvin: $T = t(^\circ\text{C}) + 273.15$; 0 K es el cero absoluto.` },
        { term: 'CNPT', def: r`0 °C y 1 atm; volumen molar 22.4 L/mol.` },
        { term: 'Constante R', def: r`$0.082\ \text{atm·L/(mol·K)}$.` }
      ],
      labs: [{ labId: 'gases', label: 'Leyes de los gases con pistón' }],
      generator: 'ideal-gas',
      pitfalls: [r`Usar grados Celsius en las fórmulas: siempre convierte a kelvin.`]
    }
  ]
};

export const QUI_U4: Unit = {
  id: 'qui-4',
  subject: 'quimica',
  number: 4,
  title: 'Reacciones químicas y estequiometría',
  source: src('4'),
  topics: [
    {
      id: 'qui-4-1',
      title: 'Clasificación de las reacciones y métodos de igualación de ecuaciones',
      source: src('4.1'),
      summary: r`Una **ecuación química** representa una reacción: reactivos → productos. Se **iguala (balancea)** para que haya el mismo número de átomos de cada elemento a ambos lados. Métodos: **tanteo**, **algebraico** y **redox**.`,
      levels: {
        basico: [
          r`Tipos de reacciones: **síntesis o combinación** ($A + B \to AB$): $\mathrm{2H_2 + O_2 \to 2H_2O}$. **Descomposición** ($AB \to A + B$): $\mathrm{CaCO_3 \to CaO + CO_2}$. **Simple desplazamiento** ($A + BC \to AC + B$): $\mathrm{Zn + 2HCl \to ZnCl_2 + H_2}$. **Doble desplazamiento** ($AB + CD \to AD + CB$): $\mathrm{AgNO_3 + NaCl \to AgCl + NaNO_3}$. **Combustión**: hidrocarburo + $\mathrm{O_2} \to \mathrm{CO_2 + H_2O}$.`,
          r`Otras clasificaciones: por la energía, **exotérmicas** (liberan calor) y **endotérmicas** (absorben calor); **reversibles** e **irreversibles**; de **neutralización** (ácido + base → sal + agua); **redox** (hay transferencia de electrones).`,
          r`**Tanteo**: se ajustan coeficientes probando, empezando por los metales, luego no metales, después H y por último O. Los subíndices **nunca** se cambian.`
        ],
        intermedio: [
          r`**Método algebraico**: (1) se asigna una letra a cada coeficiente; (2) se plantea una ecuación por elemento (átomos a la izquierda = átomos a la derecha); (3) se da el valor 1 a una letra y se resuelve el sistema; (4) se multiplican por el mínimo común denominador para obtener enteros.`,
          r`Ejemplo: $a\,\mathrm{Fe} + b\,\mathrm{O_2} \to c\,\mathrm{Fe_2O_3}$. Fe: $a = 2c$; O: $2b = 3c$. Con $c = 2$: $a = 4$, $b = 3$. Resultado: $\mathrm{4Fe + 3O_2 \to 2Fe_2O_3}$.`,
          r`**Oxidación**: pérdida de electrones (aumenta el estado de oxidación). **Reducción**: ganancia de electrones (disminuye). El **agente oxidante** se reduce y el **reductor** se oxida.`
        ],
        ampliado: [
          r`**Método redox (ion-electrón o cambio de estado de oxidación)**: (1) asignar estados de oxidación; (2) identificar quién se oxida y quién se reduce; (3) igualar los electrones transferidos multiplicando las semirreacciones; (4) completar el resto por tanteo.`,
          r`Ejemplo: $\mathrm{KMnO_4 + HCl \to KCl + MnCl_2 + Cl_2 + H_2O}$. Mn: $+7 \to +2$ (gana 5 e⁻, se reduce); Cl: $-1 \to 0$ (pierde 1 e⁻ por átomo, 2 por $\mathrm{Cl_2}$). Mínimo común múltiplo 10: $2\,\mathrm{Mn}$ y $5\,\mathrm{Cl_2}$. Resultado: $\mathrm{2KMnO_4 + 16HCl \to 2KCl + 2MnCl_2 + 5Cl_2 + 8H_2O}$.`,
          r`En biología, la respiración celular es una reacción redox: $\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O}$ (la glucosa se oxida y el oxígeno se reduce).`
        ]
      },
      easy: [
        r`Balancear es como una receta: si para 1 pastel necesitas 2 huevos, para 3 pasteles necesitas 6. Los coeficientes dicen «cuántas veces» se repite cada sustancia; los subíndices son la receta misma y no se tocan, porque cambiarías la sustancia.`
      ],
      examples: [
        {
          title: r`Balancear $\mathrm{C_3H_8 + O_2 \to CO_2 + H_2O}$ (algebraico)`,
          data: [r`Combustión del propano`],
          theory: r`Una ecuación por elemento; coeficientes $a, b, c, d$.`,
          setup: r`$a\,\mathrm{C_3H_8} + b\,\mathrm{O_2} \to c\,\mathrm{CO_2} + d\,\mathrm{H_2O}$`,
          steps: [r`C: $3a = c$`, r`H: $8a = 2d$`, r`O: $2b = 2c + d$`, r`Con $a = 1$: $c = 3$, $d = 4$, $2b = 6 + 4 \Rightarrow b = 5$`],
          result: r`$\mathrm{C_3H_8 + 5O_2 \to 3CO_2 + 4H_2O}$`,
          interpretation: r`Es una combustión: 1 molécula de propano necesita 5 de oxígeno.`,
          check: r`Izquierda: C 3, H 8, O 10. Derecha: C 3, H 8, O $6 + 4 = 10$ ✓`
        }
      ],
      glossary: [
        { term: 'Coeficiente estequiométrico', def: r`Número delante de una fórmula que indica la proporción de moles.` },
        { term: 'Reactivo', def: r`Sustancia que se transforma (izquierda de la flecha).` },
        { term: 'Oxidación', def: r`Pérdida de electrones; aumento del estado de oxidación.` },
        { term: 'Reducción', def: r`Ganancia de electrones; disminución del estado de oxidación.` }
      ],
      labs: [{ labId: 'balanceo', label: 'Balanceador algebraico paso a paso' }]
    },
    {
      id: 'qui-4-2',
      title: 'Leyes ponderales de la química',
      source: src('4.2'),
      summary: r`Las **leyes ponderales** describen las relaciones de **masa** en las reacciones: conservación de la masa (Lavoisier), proporciones definidas (Proust), proporciones múltiples (Dalton) y proporciones recíprocas (Richter).`,
      levels: {
        basico: [
          r`**Ley de conservación de la masa (Lavoisier)**: en una reacción química, la masa de los reactivos es igual a la masa de los productos. «Nada se crea ni se destruye, todo se transforma».`,
          r`**Ley de las proporciones definidas (Proust)**: un compuesto puro siempre contiene los mismos elementos en la misma proporción en masa. El agua siempre tiene 11.19% de H y 88.81% de O, venga de donde venga.`
        ],
        intermedio: [
          r`**Ley de las proporciones múltiples (Dalton)**: si dos elementos forman más de un compuesto, las masas de uno que se combinan con una masa fija del otro están en relación de números enteros sencillos. Con 12 g de C: en CO hay 16 g de O y en $\mathrm{CO_2}$ hay 32 g; relación $16 : 32 = 1 : 2$.`,
          r`**Ley de las proporciones recíprocas (Richter)**: las masas de dos elementos que reaccionan con una misma masa de un tercero son las mismas (o múltiplos sencillos) con las que reaccionan entre sí. Da origen al concepto de **peso equivalente**.`,
          r`Ejemplo de Proust: si 4 g de H reaccionan con 32 g de O para formar agua, con 10 g de H se necesitan $10 \times \tfrac{32}{4} = 80$ g de O.`
        ],
        ampliado: [
          r`**Peso equivalente**: masa de una sustancia que se combina con 1.008 g de H u 8.000 g de O. Para un elemento: $\text{Eq} = \tfrac{\text{masa atómica}}{\text{valencia}}$ (Ca: $\tfrac{40.08}{2} = 20.04$ g).`,
          r`Ley de los volúmenes de combinación (Gay-Lussac): a igual $P$ y $T$, los volúmenes de gases que reaccionan guardan relación de números enteros sencillos: 2 L de $\mathrm{H_2}$ + 1 L de $\mathrm{O_2}$ → 2 L de vapor de agua.`,
          r`Estas leyes fueron la evidencia experimental de la teoría atómica de Dalton: si la materia está formada por átomos indivisibles, las proporciones deben ser fijas y enteras.`
        ]
      },
      easy: [
        r`Proust es como la receta de la limonada perfecta: siempre la misma proporción de limón y agua. Lavoisier dice que si pesas todos los ingredientes antes y después de cocinar (incluidos los gases que escapan), el peso total no cambia.`
      ],
      examples: [
        {
          title: r`Conservación de la masa y proporciones definidas`,
          data: [r`56 g de hierro reaccionan exactamente con 32 g de azufre para formar FeS`, r`¿Cuánto FeS se forma con 20 g de Fe y suficiente S?`],
          theory: r`Lavoisier: masa de FeS = 56 + 32 = 88 g. Proust: la relación Fe : FeS es siempre 56 : 88.`,
          steps: [r`Relación fija: $\tfrac{88\ \text{g FeS}}{56\ \text{g Fe}}$`, r`$20\ \text{g Fe} \times \tfrac{88\ \text{g FeS}}{56\ \text{g Fe}} = 31.43$ g FeS`, r`Azufre consumido: $31.43 - 20 = 11.43$ g`],
          result: r`Se forman $31.4$ g de FeS (con $11.4$ g de S).`,
          interpretation: r`La proporción en masa Fe : S es siempre $56 : 32 = 7 : 4$.`,
          check: r`$\tfrac{20}{11.43} = 1.75 = \tfrac{7}{4}$ ✓`
        }
      ],
      glossary: [
        { term: 'Ley de Lavoisier', def: r`La masa total se conserva en una reacción química.` },
        { term: 'Ley de Proust', def: r`Un compuesto tiene composición en masa constante.` },
        { term: 'Ley de Dalton (proporciones múltiples)', def: r`Las masas combinadas guardan relación de enteros sencillos.` },
        { term: 'Peso equivalente', def: r`Masa que se combina con 8 g de oxígeno o 1.008 g de hidrógeno.` }
      ],
      labs: [{ labId: 'balanceo', preset: 'masas', label: 'Comprobar la conservación de la masa' }]
    },
    {
      id: 'qui-4-3',
      title: 'Cálculos estequiométricos a partir de ecuaciones químicas',
      source: src('4.3'),
      summary: r`La **estequiometría** usa los coeficientes de una ecuación **balanceada** como relaciones molares para calcular cantidades de reactivos y productos, el **reactivo limitante** y el **rendimiento**.`,
      levels: {
        basico: [
          r`La ecuación balanceada $\mathrm{2H_2 + O_2 \to 2H_2O}$ se lee: 2 mol de $\mathrm{H_2}$ reaccionan con 1 mol de $\mathrm{O_2}$ para dar 2 mol de $\mathrm{H_2O}$. Los coeficientes son **relaciones de moles**, no de gramos.`,
          r`**Ruta general**: gramos de A → (÷ $M_A$) → moles de A → (× coeficiente B / coeficiente A) → moles de B → (× $M_B$) → gramos de B.`,
          r`Siempre se trabaja con **factores de conversión** y se cancelan unidades: $\text{g A} \times \tfrac{1\ \text{mol A}}{M_A\ \text{g A}} \times \tfrac{b\ \text{mol B}}{a\ \text{mol A}} \times \tfrac{M_B\ \text{g B}}{1\ \text{mol B}}$.`
        ],
        intermedio: [
          r`**Reactivo limitante**: el que se agota primero y determina la cantidad máxima de producto. Se compara $\tfrac{n_i}{\text{coeficiente}_i}$ de cada reactivo: el menor es el limitante. El otro es el **reactivo en exceso**.`,
          r`**Rendimiento**: $\%\text{rend} = \dfrac{\text{masa real obtenida}}{\text{masa teórica}} \times 100$. El teórico se calcula con el limitante.`,
          r`**Pureza**: si un reactivo tiene 80% de pureza, solo el 80% de su masa reacciona: $m_{\text{pura}} = 0.80 \times m_{\text{muestra}}$.`
        ],
        ampliado: [
          r`Con gases se puede ir directo de moles a litros: a CNPT, 1 mol = 22.4 L; en otras condiciones, $V = \tfrac{nRT}{P}$.`,
          r`Ejemplo biomédico: la glucosa se oxida $\mathrm{C_6H_{12}O_6 + 6O_2 \to 6CO_2 + 6H_2O}$. 90 g de glucosa (0.4996 mol) producen $6 \times 0.4996 = 2.998$ mol de $\mathrm{CO_2}$ = 131.9 g, es decir, unos 67 L a CNPT.`,
          r`Problemas encadenados: cuando el producto de una reacción es reactivo de otra, se multiplican las relaciones molares de ambas ecuaciones.`
        ]
      },
      easy: [
        r`Para hacer sánduches necesitas 2 panes y 1 loncha de queso por sánduche. Si tienes 10 panes y 3 lonchas, solo puedes hacer 3 sánduches: el queso es el **reactivo limitante** y sobran 4 panes (**exceso**).`
      ],
      examples: [
        {
          title: r`Reactivo limitante en la síntesis de agua`,
          data: [r`$\mathrm{2H_2 + O_2 \to 2H_2O}$`, r`10.0 g de $\mathrm{H_2}$ y 64.0 g de $\mathrm{O_2}$`, r`$M(\mathrm{H_2}) = 2.016$, $M(\mathrm{O_2}) = 31.998$, $M(\mathrm{H_2O}) = 18.015$ g/mol`],
          theory: r`Se divide la cantidad de moles de cada reactivo entre su coeficiente; el menor cociente indica el limitante.`,
          steps: [
            r`$n(\mathrm{H_2}) = \tfrac{10.0}{2.016} = 4.960$ mol → $\tfrac{4.960}{2} = 2.480$`,
            r`$n(\mathrm{O_2}) = \tfrac{64.0}{31.998} = 2.000$ mol → $\tfrac{2.000}{1} = 2.000$`,
            r`Menor cociente: $\mathrm{O_2}$ es el limitante`,
            r`$n(\mathrm{H_2O}) = 2.000\ \text{mol O}_2 \times \tfrac{2\ \text{mol H}_2\text{O}}{1\ \text{mol O}_2} = 4.000$ mol`,
            r`$m(\mathrm{H_2O}) = 4.000 \times 18.015 = 72.06$ g`
          ],
          result: r`Limitante: $\mathrm{O_2}$; se forman 72.1 g de agua.`,
          interpretation: r`Sobran $4.960 - 4.000 = 0.960$ mol de $\mathrm{H_2}$ ($\approx 1.94$ g) sin reaccionar.`,
          check: r`Masa: reaccionan $8.06 + 64.0 = 72.06$ g y se forman 72.06 g ✓ (Lavoisier)`
        }
      ],
      glossary: [
        { term: 'Estequiometría', def: r`Cálculo de cantidades de sustancias en las reacciones químicas.` },
        { term: 'Reactivo limitante', def: r`Reactivo que se consume por completo y limita el producto.` },
        { term: 'Rendimiento teórico', def: r`Máxima cantidad de producto calculada con el limitante.` },
        { term: 'Factor de conversión', def: r`Fracción igual a 1 que cambia unidades (por ejemplo, $\tfrac{1\ \text{mol}}{18.015\ \text{g}}$).` }
      ],
      labs: [{ labId: 'estequiometria', label: 'Calculadora estequiométrica y limitante' }],
      generator: 'stoich'
    }
  ]
};
