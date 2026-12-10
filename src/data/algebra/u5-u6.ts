import type { Unit } from '../types';
import { SOURCE_DOC } from '../types';

const r = String.raw;
const src = (label: string | null, note?: string) => ({ doc: SOURCE_DOC, originalLabel: label, note });
const IRREG = 'En la captura original la numeración de estos apartados es irregular (5.5 aparece repetido y 5.4 fuera de orden). Se conserva el contenido con un identificador interno único, sin inventar numeración.';

export const ALG_U5: Unit = {
  id: 'alg-5',
  subject: 'algebra',
  number: 5,
  title: 'Funciones trigonométricas',
  source: src('5', IRREG),
  topics: [
    {
      id: 'alg-5-1',
      title: 'Ángulo trigonométrico; razones trigonométricas en el triángulo rectángulo',
      source: src('5.1'),
      summary: r`Un **ángulo trigonométrico** se genera al girar un rayo desde un lado inicial: positivo en sentido antihorario y negativo en sentido horario. En un triángulo rectángulo, las **razones** comparan sus lados.`,
      levels: {
        basico: [
          r`Sistemas de medida: **sexagesimal** (grados, $360^\circ$ = una vuelta) y **radial** ($2\pi$ rad = una vuelta). Conversión: $180^\circ = \pi$ rad, así que $x\text{ rad} = x \cdot \tfrac{180^\circ}{\pi}$ y $\theta^\circ = \theta \cdot \tfrac{\pi}{180}$ rad.`,
          r`Para un ángulo agudo $\alpha$ de un triángulo rectángulo: $\operatorname{sen}\alpha = \dfrac{\text{opuesto}}{\text{hipotenusa}}$, $\cos\alpha = \dfrac{\text{adyacente}}{\text{hipotenusa}}$, $\tan\alpha = \dfrac{\text{opuesto}}{\text{adyacente}}$.`,
          r`Recíprocas: $\csc\alpha = \dfrac{1}{\operatorname{sen}\alpha}$, $\sec\alpha = \dfrac{1}{\cos\alpha}$, $\cot\alpha = \dfrac{1}{\tan\alpha}$. Regla mnemotécnica: «SOH-CAH-TOA».`
        ],
        intermedio: [
          r`Triángulos notables: $30^\circ$–$60^\circ$–$90^\circ$ con lados $1 : \sqrt{3} : 2$ y $45^\circ$–$45^\circ$–$90^\circ$ con lados $1 : 1 : \sqrt{2}$. De ahí: $\operatorname{sen}30^\circ = \tfrac{1}{2}$, $\cos 30^\circ = \tfrac{\sqrt{3}}{2}$, $\tan 45^\circ = 1$, $\operatorname{sen}45^\circ = \tfrac{\sqrt{2}}{2}$.`,
          r`**Co-razones**: si $\alpha + \beta = 90^\circ$, entonces $\operatorname{sen}\alpha = \cos\beta$, $\tan\alpha = \cot\beta$, $\sec\alpha = \csc\beta$.`,
          r`Las razones no dependen del tamaño del triángulo, solo del ángulo (los triángulos semejantes tienen lados proporcionales).`
        ],
        ampliado: [
          r`Ángulos coterminales: difieren en vueltas completas, $\theta$ y $\theta + 360^\circ k$; tienen las mismas razones. Ángulo en **posición normal**: vértice en el origen y lado inicial en el eje $x$ positivo.`,
          r`Ángulos de elevación y depresión: se miden desde la horizontal hacia arriba o hacia abajo; permiten calcular alturas y distancias con $\tan$.`,
          r`Longitud de arco: $s = r\theta$ ($\theta$ en radianes). Un radián es el ángulo cuyo arco mide lo mismo que el radio.`
        ]
      },
      easy: [
        r`Las razones trigonométricas son «fracciones de lados». Si una rampa sube 1 m por cada 2 m de recorrido horizontal, su tangente es $\tfrac{1}{2}$: es una medida de lo empinada que es.`
      ],
      examples: [
        {
          title: r`Altura de un árbol con el ángulo de elevación`,
          data: [r`Distancia al pie del árbol: 15 m`, r`Ángulo de elevación a la copa: $40^\circ$`],
          theory: r`$\tan\alpha = \dfrac{\text{opuesto}}{\text{adyacente}}$; la altura es el cateto opuesto.`,
          setup: r`Despeje: $h = 15 \cdot \tan 40^\circ$`,
          steps: [r`$\tan 40^\circ \approx 0.8391$`, r`$h = 15 \times 0.8391 \approx 12.59$ m`],
          result: r`$h \approx 12.6$ m`,
          interpretation: r`Desde 15 m de distancia, mirar la copa con $40^\circ$ indica un árbol de unos 12.6 m.`,
          check: r`$\arctan(12.59/15) \approx 40.0^\circ$ ✓`
        },
        {
          title: r`Convertir $150^\circ$ a radianes y $\tfrac{7\pi}{4}$ a grados`,
          data: [r`$180^\circ = \pi$ rad`],
          theory: r`Regla de tres con la equivalencia $180^\circ = \pi$.`,
          steps: [r`$150^\circ \cdot \tfrac{\pi}{180^\circ} = \tfrac{5\pi}{6}$ rad`, r`$\tfrac{7\pi}{4} \cdot \tfrac{180^\circ}{\pi} = 315^\circ$`],
          result: r`$150^\circ = \tfrac{5\pi}{6}$ rad; $\tfrac{7\pi}{4}$ rad $= 315^\circ$`,
          interpretation: r`$315^\circ$ está en el IV cuadrante.`,
          check: r`$\tfrac{5\pi}{6} \approx 2.618$ rad y $2.618 \times 57.296 \approx 150^\circ$ ✓`
        }
      ],
      glossary: [
        { term: 'Radián', def: r`Ángulo central cuyo arco mide un radio; $\pi$ rad $= 180^\circ$.` },
        { term: 'Hipotenusa', def: r`Lado opuesto al ángulo recto (el mayor).` },
        { term: 'Cateto opuesto', def: r`Cateto que está frente al ángulo considerado.` },
        { term: 'Cateto adyacente', def: r`Cateto que forma el ángulo junto con la hipotenusa.` }
      ],
      labs: [{ labId: 'triangulos', preset: 'rectangulo', label: 'Triángulo rectángulo interactivo' }],
      generator: 'trig-right'
    },
    {
      id: 'alg-5-2',
      title: 'Círculo trigonométrico',
      source: src('5.2'),
      summary: r`El **círculo trigonométrico** (unitario) tiene radio 1 y centro en el origen. Para un ángulo $\theta$, el punto del círculo es $(\cos\theta, \operatorname{sen}\theta)$: así se definen las razones para cualquier ángulo.`,
      levels: {
        basico: [
          r`Al girar un ángulo $\theta$ desde el eje $x$ positivo, el lado terminal corta el círculo en $P = (\cos\theta, \operatorname{sen}\theta)$. La coordenada $x$ es el coseno y la $y$ es el seno.`,
          r`Como el radio es 1: $\cos^2\theta + \operatorname{sen}^2\theta = 1$ (teorema de Pitágoras). Por eso $-1 \le \operatorname{sen}\theta \le 1$ y $-1 \le \cos\theta \le 1$.`,
          r`Signos por cuadrante: I (todas +), II (solo sen y csc +), III (solo tan y cot +), IV (solo cos y sec +).`
        ],
        intermedio: [
          r`**Ángulo de referencia**: ángulo agudo entre el lado terminal y el eje $x$. Las razones de $\theta$ son las de su ángulo de referencia con el signo del cuadrante. Ejemplo: $\operatorname{sen}210^\circ = -\operatorname{sen}30^\circ = -\tfrac{1}{2}$.`,
          r`Valores en los ejes: $\theta = 0$: $(1, 0)$; $\theta = \tfrac{\pi}{2}$: $(0, 1)$; $\theta = \pi$: $(-1, 0)$; $\theta = \tfrac{3\pi}{2}$: $(0, -1)$. Por eso $\tan\tfrac{\pi}{2}$ no existe (división entre $\cos = 0$).`,
          r`La tangente es la ordenada del punto donde el lado terminal (prolongado) corta la recta $x = 1$.`
        ],
        ampliado: [
          r`Reducción al primer cuadrante: $\operatorname{sen}(\pi - \theta) = \operatorname{sen}\theta$, $\cos(\pi - \theta) = -\cos\theta$; $\operatorname{sen}(\pi + \theta) = -\operatorname{sen}\theta$; $\operatorname{sen}(2\pi - \theta) = -\operatorname{sen}\theta$, $\cos(2\pi - \theta) = \cos\theta$.`,
          r`Ángulos negativos: $\cos(-\theta) = \cos\theta$ (par) y $\operatorname{sen}(-\theta) = -\operatorname{sen}\theta$ (impar).`,
          r`El círculo unitario conecta con las gráficas: al recorrer el círculo, la altura del punto dibuja la onda del seno y la abscisa la del coseno (ver laboratorio sincronizado).`
        ]
      },
      easy: [
        r`Imagina una noria de radio 1. Tu asiento empieza a la derecha. Cuando la noria gira un ángulo $\theta$, tu altura sobre el centro es $\operatorname{sen}\theta$ y tu distancia horizontal al centro es $\cos\theta$.`
      ],
      examples: [
        {
          title: r`Razones de $\theta = 240^\circ$`,
          data: [r`$240^\circ$ en el III cuadrante`],
          theory: r`Ángulo de referencia $240^\circ - 180^\circ = 60^\circ$; en el III cuadrante sen y cos son negativos y tan positiva.`,
          steps: [r`$\operatorname{sen}240^\circ = -\operatorname{sen}60^\circ = -\tfrac{\sqrt{3}}{2}$`, r`$\cos 240^\circ = -\cos 60^\circ = -\tfrac{1}{2}$`, r`$\tan 240^\circ = \tfrac{-\sqrt{3}/2}{-1/2} = \sqrt{3}$`],
          result: r`$P = \left(-\tfrac{1}{2}, -\tfrac{\sqrt{3}}{2}\right)$; $\tan 240^\circ = \sqrt{3}$`,
          interpretation: r`El punto está abajo a la izquierda del centro.`,
          check: r`$\left(-\tfrac{1}{2}\right)^2 + \left(-\tfrac{\sqrt{3}}{2}\right)^2 = \tfrac{1}{4} + \tfrac{3}{4} = 1$ ✓`
        }
      ],
      glossary: [
        { term: 'Círculo unitario', def: r`Circunferencia de radio 1 centrada en el origen.` },
        { term: 'Ángulo de referencia', def: r`Ángulo agudo entre el lado terminal y el eje $x$.` },
        { term: 'Lado terminal', def: r`Posición final del rayo que genera el ángulo.` }
      ],
      labs: [{ labId: 'circulo', label: 'Círculo unitario sincronizado con gráficas' }]
    },
    {
      id: 'alg-5-3',
      title: 'Definición, gráfico y propiedades de seno, coseno, tangente, secante, cosecante y cotangente',
      source: src('5.3'),
      summary: r`Las seis funciones trigonométricas son **periódicas**. Seno y coseno son ondas acotadas entre $-1$ y $1$ con período $2\pi$; tangente y cotangente tienen período $\pi$ y asíntotas; secante y cosecante nunca toman valores entre $-1$ y $1$.`,
      levels: {
        basico: [
          r`$y = \operatorname{sen}x$: Dom $= \mathbb{R}$, Rg $= [-1, 1]$, período $2\pi$, impar, ceros en $x = k\pi$.`,
          r`$y = \cos x$: Dom $= \mathbb{R}$, Rg $= [-1, 1]$, período $2\pi$, par, ceros en $x = \tfrac{\pi}{2} + k\pi$.`,
          r`$y = \tan x = \tfrac{\operatorname{sen}x}{\cos x}$: Dom $= \mathbb{R} - \{\tfrac{\pi}{2} + k\pi\}$, Rg $= \mathbb{R}$, período $\pi$, impar, asíntotas verticales donde $\cos x = 0$.`
        ],
        intermedio: [
          r`$y = \cot x = \tfrac{\cos x}{\operatorname{sen}x}$: Dom $= \mathbb{R} - \{k\pi\}$, Rg $= \mathbb{R}$, período $\pi$, impar, decreciente en cada rama.`,
          r`$y = \sec x = \tfrac{1}{\cos x}$: Dom $= \mathbb{R} - \{\tfrac{\pi}{2} + k\pi\}$, Rg $= (-\infty, -1] \cup [1, +\infty)$, período $2\pi$, par.`,
          r`$y = \csc x = \tfrac{1}{\operatorname{sen}x}$: Dom $= \mathbb{R} - \{k\pi\}$, Rg $= (-\infty, -1] \cup [1, +\infty)$, período $2\pi$, impar.`
        ],
        ampliado: [
          r`Forma general $y = A\operatorname{sen}(Bx - C) + D$: **amplitud** $|A|$, **período** $\tfrac{2\pi}{|B|}$, **desfase** $\tfrac{C}{B}$ (a la derecha si es positivo), **desplazamiento vertical** $D$. Rango: $[D - |A|, D + |A|]$.`,
          r`Ejemplo: $y = 3\operatorname{sen}(2x) - 1$ tiene amplitud 3, período $\pi$ y rango $[-4, 2]$.`,
          r`Aplicación en medicina: muchas señales biológicas se modelan con funciones sinusoidales (ritmo circadiano, ciclo respiratorio). El período corresponde a la duración de un ciclo.`
        ]
      },
      easy: [
        r`El seno es como una ola del mar que sube y baja siempre igual: su altura máxima es la amplitud y el tiempo que tarda en repetirse es el período. La tangente, en cambio, es como un tobogán que se dispara hacia arriba cerca de ciertos puntos y vuelve a empezar desde abajo.`
      ],
      examples: [
        {
          title: r`Características de $y = 2\cos\left(\tfrac{x}{2}\right) + 1$`,
          data: [r`$A = 2$, $B = \tfrac{1}{2}$, $C = 0$, $D = 1$`],
          theory: r`Amplitud $|A|$, período $\tfrac{2\pi}{|B|}$, rango $[D - |A|, D + |A|]$.`,
          steps: [r`Amplitud: $|2| = 2$`, r`Período: $\tfrac{2\pi}{1/2} = 4\pi$`, r`Rango: $[1 - 2, 1 + 2] = [-1, 3]$`],
          result: r`Amplitud 2, período $4\pi$, rango $[-1, 3]$`,
          interpretation: r`La onda se estira horizontalmente (tarda el doble en repetirse) y sube una unidad.`,
          check: r`$y(0) = 2\cos 0 + 1 = 3$ (máximo) y $y(2\pi) = 2\cos\pi + 1 = -1$ (mínimo) ✓`
        }
      ],
      glossary: [
        { term: 'Período', def: r`Menor $T > 0$ tal que $f(x + T) = f(x)$ para todo $x$.` },
        { term: 'Amplitud', def: r`Mitad de la distancia entre el máximo y el mínimo de una onda sinusoidal.` },
        { term: 'Desfase', def: r`Desplazamiento horizontal de la onda.` }
      ],
      labs: [{ labId: 'circulo', preset: 'graficas', label: 'Las seis funciones' }]
    },
    {
      id: 'alg-5-r',
      title: 'Resolución de triángulos rectángulos y oblicuángulos',
      source: src(null, IRREG),
      summary: r`**Resolver** un triángulo es hallar sus tres lados y tres ángulos a partir de algunos datos. Para rectángulos se usan Pitágoras y las razones; para oblicuángulos, los **teoremas del seno y del coseno**.`,
      levels: {
        basico: [
          r`**Triángulo rectángulo** ($C = 90^\circ$): $c^2 = a^2 + b^2$; $A + B = 90^\circ$; $\operatorname{sen}A = \tfrac{a}{c}$, $\cos A = \tfrac{b}{c}$, $\tan A = \tfrac{a}{b}$. Basta conocer dos datos, al menos uno de ellos un lado.`,
          r`**Notación**: el lado $a$ está frente al ángulo $A$, $b$ frente a $B$ y $c$ frente a $C$. Los ángulos suman $180^\circ$.`
        ],
        intermedio: [
          r`**Teorema del seno**: $\dfrac{a}{\operatorname{sen}A} = \dfrac{b}{\operatorname{sen}B} = \dfrac{c}{\operatorname{sen}C}$. Se usa cuando se conocen dos ángulos y un lado (ALA, LAA) o dos lados y el ángulo opuesto a uno de ellos (LLA).`,
          r`**Teorema del coseno**: $a^2 = b^2 + c^2 - 2bc\cos A$ (y sus análogas). Se usa con tres lados (LLL) o con dos lados y el ángulo comprendido (LAL). Si $A = 90^\circ$, se reduce a Pitágoras.`,
          r`**Área**: $\text{Área} = \tfrac{1}{2}bc\operatorname{sen}A$. También la fórmula de Herón con $s = \tfrac{a + b + c}{2}$: $\text{Área} = \sqrt{s(s-a)(s-b)(s-c)}$.`
        ],
        ampliado: [
          r`**Caso ambiguo (LLA)**: con $a$, $b$ y $A$ puede haber 0, 1 o 2 triángulos. Se calcula $\operatorname{sen}B = \tfrac{b\operatorname{sen}A}{a}$: si es mayor que 1, no hay triángulo; si es 1, hay uno rectángulo; si es menor que 1, hay dos candidatos $B$ y $180^\circ - B$, válidos si la suma con $A$ es menor que $180^\circ$.`,
          r`Desigualdad triangular: cada lado es menor que la suma de los otros dos; si no, no existe triángulo.`,
          r`El ángulo mayor está frente al lado mayor; el teorema del coseno determina si un ángulo es obtuso ($\cos < 0$).`
        ]
      },
      easy: [
        r`Resolver un triángulo es como completar un rompecabezas: con tres piezas bien elegidas (y al menos un lado) se deducen las otras tres. El teorema del coseno es un «Pitágoras con corrección» para triángulos que no tienen ángulo recto.`
      ],
      examples: [
        {
          title: r`Triángulo LAL: $b = 5$, $c = 7$, $A = 60^\circ$`,
          data: [r`Dos lados y el ángulo comprendido`],
          theory: r`Teorema del coseno para el lado $a$; luego seno o coseno para los ángulos.`,
          steps: [
            r`$a^2 = 5^2 + 7^2 - 2(5)(7)\cos 60^\circ = 25 + 49 - 35 = 39$`,
            r`$a = \sqrt{39} \approx 6.245$`,
            r`$\cos B = \tfrac{a^2 + c^2 - b^2}{2ac} = \tfrac{39 + 49 - 25}{2(6.245)(7)} \approx 0.7206 \Rightarrow B \approx 43.90^\circ$`,
            r`$C = 180^\circ - 60^\circ - 43.90^\circ = 76.10^\circ$`
          ],
          result: r`$a \approx 6.245$, $B \approx 43.90^\circ$, $C \approx 76.10^\circ$`,
          interpretation: r`El ángulo mayor ($C$) está frente al lado mayor ($c = 7$), como debe ser.`,
          check: r`Teorema del seno: $\tfrac{6.245}{\operatorname{sen}60^\circ} \approx 7.211$ y $\tfrac{7}{\operatorname{sen}76.10^\circ} \approx 7.211$ ✓`
        }
      ],
      glossary: [
        { term: 'Triángulo oblicuángulo', def: r`Triángulo sin ángulo recto.` },
        { term: 'Teorema del seno', def: r`$\tfrac{a}{\operatorname{sen}A} = \tfrac{b}{\operatorname{sen}B} = \tfrac{c}{\operatorname{sen}C}$.` },
        { term: 'Teorema del coseno', def: r`$a^2 = b^2 + c^2 - 2bc\cos A$.` },
        { term: 'Caso ambiguo', def: r`LLA: dos lados y un ángulo no comprendido; puede dar 0, 1 o 2 soluciones.` }
      ],
      labs: [{ labId: 'triangulos', preset: 'oblicuangulo', label: 'Resolver triángulos (todos los casos)' }],
      generator: 'trig-right'
    },
    {
      id: 'alg-5-i',
      title: 'Identidades trigonométricas',
      source: src(null, IRREG),
      summary: r`Una **identidad** es una igualdad que se cumple para **todo** ángulo donde ambos lados están definidos. Se usan para simplificar expresiones y resolver ecuaciones.`,
      levels: {
        basico: [
          r`**Recíprocas**: $\operatorname{sen}x\csc x = 1$, $\cos x \sec x = 1$, $\tan x \cot x = 1$. **Cociente**: $\tan x = \tfrac{\operatorname{sen}x}{\cos x}$, $\cot x = \tfrac{\cos x}{\operatorname{sen}x}$.`,
          r`**Pitagóricas**: $\operatorname{sen}^2 x + \cos^2 x = 1$; $1 + \tan^2 x = \sec^2 x$; $1 + \cot^2 x = \csc^2 x$.`
        ],
        intermedio: [
          r`**Suma y diferencia**: $\operatorname{sen}(a \pm b) = \operatorname{sen}a\cos b \pm \cos a \operatorname{sen}b$; $\cos(a \pm b) = \cos a\cos b \mp \operatorname{sen}a\operatorname{sen}b$; $\tan(a \pm b) = \dfrac{\tan a \pm \tan b}{1 \mp \tan a\tan b}$.`,
          r`**Ángulo doble**: $\operatorname{sen}2x = 2\operatorname{sen}x\cos x$; $\cos 2x = \cos^2 x - \operatorname{sen}^2 x = 1 - 2\operatorname{sen}^2 x = 2\cos^2 x - 1$; $\tan 2x = \dfrac{2\tan x}{1 - \tan^2 x}$.`,
          r`**Ángulo mitad**: $\operatorname{sen}^2 x = \tfrac{1 - \cos 2x}{2}$, $\cos^2 x = \tfrac{1 + \cos 2x}{2}$.`
        ],
        ampliado: [
          r`**Estrategia para demostrar**: trabaja un solo lado (el más complicado); pasa todo a senos y cosenos; busca factorizar o usar Pitágoras; nunca «pases términos» de un lado al otro como si fuera una ecuación.`,
          r`Ejemplo: $\dfrac{1 - \cos^2 x}{\operatorname{sen}x\cos x} = \dfrac{\operatorname{sen}^2 x}{\operatorname{sen}x\cos x} = \dfrac{\operatorname{sen}x}{\cos x} = \tan x$.`,
          r`Una igualdad que falla para un solo ángulo **no** es identidad: para refutarla basta un contraejemplo (por ejemplo, $\operatorname{sen}2x = 2\operatorname{sen}x$ falla en $x = \tfrac{\pi}{2}$).`
        ]
      },
      easy: [
        r`Una identidad es como decir «media docena = 6»: siempre es cierto, no importa de qué estés hablando. Se usan para reemplazar una expresión por otra más sencilla.`
      ],
      examples: [
        {
          title: r`Demostrar $\sec x - \cos x = \operatorname{sen}x\tan x$`,
          data: [r`Lado izquierdo: $\sec x - \cos x$`],
          theory: r`Recíproca $\sec x = \tfrac{1}{\cos x}$, pitagórica y cociente.`,
          steps: [r`$\sec x - \cos x = \tfrac{1}{\cos x} - \cos x = \tfrac{1 - \cos^2 x}{\cos x}$`, r`Pitagórica: $= \tfrac{\operatorname{sen}^2 x}{\cos x}$`, r`$= \operatorname{sen}x \cdot \tfrac{\operatorname{sen}x}{\cos x} = \operatorname{sen}x\tan x$`],
          result: r`La igualdad es una identidad (válida donde $\cos x \neq 0$).`,
          interpretation: r`Ambos lados son la misma función escrita de dos formas.`,
          check: r`Con $x = 60^\circ$: $2 - \tfrac{1}{2} = 1.5$ y $\tfrac{\sqrt{3}}{2}\cdot\sqrt{3} = 1.5$ ✓`
        }
      ],
      glossary: [
        { term: 'Identidad', def: r`Igualdad válida para todos los valores donde está definida.` },
        { term: 'Identidad pitagórica', def: r`$\operatorname{sen}^2 x + \cos^2 x = 1$ y sus derivadas.` },
        { term: 'Contraejemplo', def: r`Valor que muestra que una igualdad no es identidad.` }
      ],
      labs: [{ labId: 'identidades', label: 'Verificador de identidades' }]
    },
    {
      id: 'alg-5-v',
      title: 'Funciones trigonométricas inversas',
      source: src(null, IRREG),
      summary: r`Como las funciones trigonométricas no son inyectivas, se **restringe** su dominio a un intervalo principal para definir sus inversas: $\arcsen$, $\arccos$, $\arctan$, etc.`,
      levels: {
        basico: [
          r`$y = \arcsen x \iff \operatorname{sen}y = x$ con $y \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. Dom $= [-1, 1]$.`,
          r`$y = \arccos x \iff \cos y = x$ con $y \in [0, \pi]$. Dom $= [-1, 1]$.`,
          r`$y = \arctan x \iff \tan y = x$ con $y \in (-\tfrac{\pi}{2}, \tfrac{\pi}{2})$. Dom $= \mathbb{R}$.`
        ],
        intermedio: [
          r`Valores: $\arcsen\tfrac{1}{2} = \tfrac{\pi}{6}$, $\arccos\left(-\tfrac{1}{2}\right) = \tfrac{2\pi}{3}$, $\arctan(-1) = -\tfrac{\pi}{4}$. El resultado **siempre** está en el rango principal.`,
          r`Propiedades: $\arcsen(-x) = -\arcsen x$ (impar); $\arccos(-x) = \pi - \arccos x$; $\arcsen x + \arccos x = \tfrac{\pi}{2}$.`,
          r`Cuidado: $\operatorname{sen}(\arcsen x) = x$ para $x \in [-1, 1]$, pero $\arcsen(\operatorname{sen}x) = x$ **solo** si $x \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$. Por ejemplo, $\arcsen(\operatorname{sen}\tfrac{5\pi}{6}) = \tfrac{\pi}{6}$.`
        ],
        ampliado: [
          r`Inversas de las recíprocas: $\operatorname{arccot}x$ con rango $(0, \pi)$; $\operatorname{arcsec}x = \arccos\tfrac{1}{x}$ y $\operatorname{arccsc}x = \arcsen\tfrac{1}{x}$, con dominio $|x| \ge 1$.`,
          r`Expresiones compuestas con triángulos: $\cos(\arctan x) = \dfrac{1}{\sqrt{1 + x^2}}$ (cateto opuesto $x$, adyacente 1, hipotenusa $\sqrt{1 + x^2}$).`,
          r`Notación: $\operatorname{sen}^{-1}x$ significa $\arcsen x$, **no** $\tfrac{1}{\operatorname{sen}x}$ (eso es $\csc x$).`
        ]
      },
      easy: [
        r`La función seno responde «¿qué altura tengo si giro tal ángulo?». El arcoseno responde la pregunta al revés: «¿qué ángulo tengo que girar para quedar a tal altura?». Como hay muchos ángulos posibles, se elige siempre el de la «zona oficial» (el rango principal).`
      ],
      examples: [
        {
          title: r`Calcular $\cos\left(\arcsen\tfrac{3}{5}\right)$`,
          data: [r`$\theta = \arcsen\tfrac{3}{5}$, con $\theta \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$`],
          theory: r`$\operatorname{sen}\theta = \tfrac{3}{5}$; en ese rango $\cos\theta \ge 0$; identidad pitagórica.`,
          steps: [r`$\cos^2\theta = 1 - \operatorname{sen}^2\theta = 1 - \tfrac{9}{25} = \tfrac{16}{25}$`, r`Como $\cos\theta \ge 0$: $\cos\theta = \tfrac{4}{5}$`],
          result: r`$\cos\left(\arcsen\tfrac{3}{5}\right) = \tfrac{4}{5}$`,
          interpretation: r`Es el triángulo 3-4-5: opuesto 3, hipotenusa 5, adyacente 4.`,
          check: r`$\arcsen 0.6 \approx 0.6435$ rad y $\cos 0.6435 \approx 0.8$ ✓`
        }
      ],
      glossary: [
        { term: 'Rango principal', def: r`Intervalo al que se restringe la salida de una inversa trigonométrica.` },
        { term: 'Arcoseno', def: r`$\arcsen x$: ángulo de $[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$ cuyo seno es $x$.` },
        { term: 'Arcotangente', def: r`$\arctan x$: ángulo de $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$ cuya tangente es $x$.` }
      ],
      labs: [{ labId: 'ecuaciones-trig', preset: 'inversas', label: 'Inversas con rango principal' }]
    },
    {
      id: 'alg-5-e',
      title: 'Ecuaciones e inecuaciones trigonométricas',
      source: src(null, IRREG),
      summary: r`Una **ecuación trigonométrica** se cumple solo para ciertos ángulos. Se halla una solución con la inversa y luego todas las demás usando la simetría y la periodicidad. Las **inecuaciones** se resuelven por intervalos.`,
      levels: {
        basico: [
          r`$\operatorname{sen}x = k$ ($|k| \le 1$): en $[0, 2\pi)$ las soluciones son $\alpha = \arcsen k$ y $\pi - \alpha$ (ajustadas al intervalo). Solución general: $x = \alpha + 2n\pi$ o $x = \pi - \alpha + 2n\pi$, $n \in \mathbb{Z}$.`,
          r`$\cos x = k$ ($|k| \le 1$): $x = \pm\arccos k + 2n\pi$. $\tan x = k$: $x = \arctan k + n\pi$ (período $\pi$).`,
          r`Si $|k| > 1$, $\operatorname{sen}x = k$ y $\cos x = k$ **no tienen solución** real.`
        ],
        intermedio: [
          r`Ecuaciones con identidades: $2\operatorname{sen}^2 x - \operatorname{sen}x - 1 = 0$ es cuadrática en $u = \operatorname{sen}x$: $(2u + 1)(u - 1) = 0 \Rightarrow \operatorname{sen}x = -\tfrac{1}{2}$ o $\operatorname{sen}x = 1$.`,
          r`No dividas entre una expresión que puede ser 0 (se pierden soluciones): en $\operatorname{sen}x\cos x = \operatorname{sen}x$, factoriza $\operatorname{sen}x(\cos x - 1) = 0$.`,
          r`Comprueba siempre las soluciones, en especial si elevaste al cuadrado (pueden aparecer soluciones falsas).`
        ],
        ampliado: [
          r`**Inecuaciones**: se resuelve la ecuación asociada para hallar los «puntos frontera», se agregan las asíntotas (para tan, cot, sec, csc) y se prueba el signo en cada intervalo. Ejemplo: $\operatorname{sen}x > \tfrac{1}{2}$ en $[0, 2\pi)$: frontera en $\tfrac{\pi}{6}$ y $\tfrac{5\pi}{6}$; solución $(\tfrac{\pi}{6}, \tfrac{5\pi}{6})$.`,
          r`En el círculo unitario, $\operatorname{sen}x > k$ corresponde al arco que queda **por encima** de la recta horizontal $y = k$; $\cos x > k$, al arco a la **derecha** de la recta vertical $x = k$.`,
          r`Ecuaciones con ángulo múltiplo: $\operatorname{sen}2x = \tfrac{\sqrt{3}}{2}$ en $[0, 2\pi)$: $2x \in [0, 4\pi)$, así que hay 4 soluciones: $x = \tfrac{\pi}{6}, \tfrac{\pi}{3}, \tfrac{7\pi}{6}, \tfrac{4\pi}{3}$.`
        ]
      },
      easy: [
        r`Resolver $\operatorname{sen}x = \tfrac{1}{2}$ es preguntar: «¿en qué momentos de la vuelta de la noria estoy a media altura subiendo o bajando?». Hay dos en cada vuelta, y como la noria sigue girando, se repiten cada vuelta completa.`
      ],
      examples: [
        {
          title: r`Resolver $2\cos x + \sqrt{3} = 0$ en $[0, 2\pi)$`,
          data: [r`Intervalo: $[0, 2\pi)$`],
          theory: r`Despejar $\cos x$; usar el ángulo de referencia y los cuadrantes donde el coseno es negativo (II y III).`,
          setup: r`$\cos x = -\tfrac{\sqrt{3}}{2}$`,
          steps: [r`Ángulo de referencia: $\cos\alpha = \tfrac{\sqrt{3}}{2} \Rightarrow \alpha = \tfrac{\pi}{6}$`, r`II cuadrante: $x = \pi - \tfrac{\pi}{6} = \tfrac{5\pi}{6}$`, r`III cuadrante: $x = \pi + \tfrac{\pi}{6} = \tfrac{7\pi}{6}$`],
          result: r`$x = \tfrac{5\pi}{6}$ o $x = \tfrac{7\pi}{6}$ ($150^\circ$ y $210^\circ$)`,
          interpretation: r`Son los dos puntos del círculo cuya abscisa es $-\tfrac{\sqrt{3}}{2}$.`,
          check: r`$2\cos\tfrac{5\pi}{6} + \sqrt{3} = 2\left(-\tfrac{\sqrt{3}}{2}\right) + \sqrt{3} = 0$ ✓`
        }
      ],
      glossary: [
        { term: 'Solución general', def: r`Expresión con $n \in \mathbb{Z}$ que contiene todas las soluciones.` },
        { term: 'Solución principal', def: r`La que entrega la función inversa (en su rango principal).` },
        { term: 'Punto frontera', def: r`Valor donde una inecuación cambia de verdadera a falsa.` }
      ],
      labs: [{ labId: 'ecuaciones-trig', label: 'Ecuaciones e inecuaciones en el círculo' }]
    }
  ]
};

export const ALG_U6: Unit = {
  id: 'alg-6',
  subject: 'algebra',
  number: 6,
  title: 'Función exponencial y logarítmica',
  source: src('6'),
  topics: [
    {
      id: 'alg-6-1',
      title: 'Definición de función exponencial y logarítmica',
      source: src('6.1'),
      summary: r`La **exponencial** $f(x) = b^x$ ($b > 0$, $b \neq 1$) y el **logaritmo** $g(x) = \log_b x$ son funciones inversas: $\log_b x = y \iff b^y = x$.`,
      levels: {
        basico: [
          r`**Exponencial** $f(x) = b^x$: Dom $= \mathbb{R}$, Rg $= (0, +\infty)$, pasa por $(0, 1)$, asíntota horizontal $y = 0$. Creciente si $b > 1$; decreciente si $0 < b < 1$.`,
          r`**Logaritmo** $g(x) = \log_b x$: Dom $= (0, +\infty)$, Rg $= \mathbb{R}$, pasa por $(1, 0)$, asíntota vertical $x = 0$. Creciente si $b > 1$.`,
          r`**Definición**: $\log_b x$ es el exponente al que hay que elevar $b$ para obtener $x$. $\log_2 8 = 3$ porque $2^3 = 8$; $\log_{10} 0.01 = -2$ porque $10^{-2} = 0.01$.`
        ],
        intermedio: [
          r`Bases especiales: $\log x = \log_{10} x$ (decimal) y $\ln x = \log_e x$ (natural), con $e \approx 2.71828$.`,
          r`Como son inversas: $b^{\log_b x} = x$ (para $x > 0$) y $\log_b(b^x) = x$. Sus gráficas son simétricas respecto de $y = x$.`,
          r`¿Por qué $b > 0$ y $b \neq 1$? Si $b = 1$, $1^x = 1$ es constante (no invertible); si $b < 0$, $b^{1/2}$ no es real.`
        ],
        ampliado: [
          r`**Crecimiento y decaimiento**: $N(t) = N_0 e^{kt}$ ($k > 0$ crece, $k < 0$ decrece). Vida media de un fármaco o un isótopo: $t_{1/2} = \tfrac{\ln 2}{|k|}$.`,
          r`**Escala de pH**: $\text{pH} = -\log[\text{H}^+]$. Una disolución con $[\text{H}^+] = 10^{-3}$ M tiene pH 3; diez veces menos concentración de $\text{H}^+$ sube el pH en 1.`,
          r`Transformaciones: $y = b^{x - h} + k$ tiene asíntota $y = k$; $y = \log_b(x - h) + k$ tiene dominio $(h, +\infty)$ y asíntota $x = h$.`
        ]
      },
      easy: [
        r`La exponencial es «duplicar y duplicar»: muy lenta al principio y explosiva después. El logaritmo pregunta al revés: «¿cuántas veces tengo que duplicar para llegar a tal número?». $\log_2 1024 = 10$: hay que duplicar 10 veces.`
      ],
      examples: [
        {
          title: r`Dominio y asíntota de $f(x) = \log_3(x - 2) + 1$`,
          data: [r`Base 3, desplazada 2 a la derecha y 1 hacia arriba`],
          theory: r`El argumento del logaritmo debe ser positivo; la asíntota vertical está donde el argumento es 0.`,
          steps: [r`$x - 2 > 0 \Rightarrow x > 2$`, r`Asíntota vertical: $x = 2$`, r`Punto notable: argumento 1 → $x = 3$, $f(3) = \log_3 1 + 1 = 1$`, r`Otro punto: argumento 3 → $x = 5$, $f(5) = 1 + 1 = 2$`],
          result: r`Dom $= (2, +\infty)$; Rg $= \mathbb{R}$; asíntota $x = 2$`,
          interpretation: r`Es la gráfica de $\log_3 x$ trasladada; crece lentamente sin cota.`,
          check: r`$f(2.001) = \log_3 0.001 + 1 \approx -5.29$: baja mucho cerca de la asíntota ✓`
        }
      ],
      glossary: [
        { term: 'Base', def: r`El número $b$ que se eleva en $b^x$ o en el que se mide $\log_b$.` },
        { term: 'Número e', def: r`$e \approx 2.71828$, base de los logaritmos naturales.` },
        { term: 'Logaritmo', def: r`$\log_b x = y \iff b^y = x$, con $x > 0$.` },
        { term: 'Asíntota horizontal', def: r`En $b^x$, la recta $y = 0$.` }
      ],
      labs: [{ labId: 'explog', label: 'Exponencial y logaritmo con base variable' }]
    },
    {
      id: 'alg-6-2',
      title: 'Propiedades, ecuaciones e inecuaciones exponenciales y logarítmicas',
      source: src('6.2'),
      summary: r`Las **propiedades de los logaritmos** transforman productos en sumas y potencias en productos. Con ellas y con la inyectividad se resuelven ecuaciones; en las inecuaciones, la base decide si se conserva o se invierte el sentido.`,
      levels: {
        basico: [
          r`Propiedades ($x, y > 0$): $\log_b(xy) = \log_b x + \log_b y$; $\log_b\tfrac{x}{y} = \log_b x - \log_b y$; $\log_b x^n = n\log_b x$; $\log_b 1 = 0$; $\log_b b = 1$.`,
          r`**Cambio de base**: $\log_b x = \dfrac{\log x}{\log b} = \dfrac{\ln x}{\ln b}$. Así se calculan con la calculadora: $\log_2 10 = \tfrac{\ln 10}{\ln 2} \approx 3.3219$.`,
          r`Leyes de exponentes: $b^m b^n = b^{m+n}$, $\tfrac{b^m}{b^n} = b^{m-n}$, $(b^m)^n = b^{mn}$, $b^{-n} = \tfrac{1}{b^n}$, $b^{1/n} = \sqrt[n]{b}$.`
        ],
        intermedio: [
          r`**Ecuaciones exponenciales**: (1) igualar bases: $4^{x} = 32 \Rightarrow 2^{2x} = 2^5 \Rightarrow x = \tfrac{5}{2}$; (2) si no se puede, tomar logaritmos: $3^x = 7 \Rightarrow x = \tfrac{\ln 7}{\ln 3}$.`,
          r`**Ecuaciones logarítmicas**: primero el **dominio** (argumentos $> 0$); luego agrupar en un solo logaritmo y pasar a forma exponencial. Al final se descartan las soluciones que no cumplen el dominio.`,
          r`Ejemplo: $\log_2 x + \log_2(x - 2) = 3$. Dominio: $x > 2$. $\log_2[x(x - 2)] = 3 \Rightarrow x^2 - 2x - 8 = 0 \Rightarrow x = 4$ o $x = -2$. Solo $x = 4$ es válida.`
        ],
        ampliado: [
          r`**Inecuaciones**: si $b > 1$, $b^u < b^v \iff u < v$ y $\log_b u < \log_b v \iff u < v$ (se conserva). Si $0 < b < 1$, el sentido **se invierte**. En las logarítmicas, se intersecta siempre con el dominio.`,
          r`Ejemplo: $\left(\tfrac{1}{2}\right)^{x} > 8 = \left(\tfrac{1}{2}\right)^{-3} \Rightarrow x < -3$ (base menor que 1, se invierte).`,
          r`Ejemplo: $\log_3(2x - 1) \le 2$. Dominio $x > \tfrac{1}{2}$; $2x - 1 \le 9 \Rightarrow x \le 5$. Solución: $(\tfrac{1}{2}, 5]$.`,
          r`Ecuaciones con sustitución: $4^x - 3\cdot 2^x - 4 = 0$ con $u = 2^x > 0$: $u^2 - 3u - 4 = 0 \Rightarrow u = 4$ (se descarta $u = -1$) $\Rightarrow x = 2$.`
        ]
      },
      easy: [
        r`Los logaritmos convierten multiplicaciones en sumas, como una «calculadora antigua»: en lugar de multiplicar números enormes, sumas sus logaritmos. Y siempre revisa que lo que está dentro del logaritmo sea positivo: el logaritmo de un número negativo o de cero no existe.`
      ],
      examples: [
        {
          title: r`Resolver $\log_2 x + \log_2(x - 2) = 3$`,
          data: [r`Ecuación logarítmica`],
          theory: r`Producto: $\log_b x + \log_b y = \log_b(xy)$; definición de logaritmo; control de dominio.`,
          setup: r`Dominio: $x > 0$ y $x - 2 > 0 \Rightarrow x > 2$`,
          steps: [r`$\log_2[x(x - 2)] = 3$`, r`$x(x - 2) = 2^3 = 8$`, r`$x^2 - 2x - 8 = 0 \Rightarrow (x - 4)(x + 2) = 0$`, r`$x = 4$ ✓ (cumple $x > 2$); $x = -2$ ✗ (fuera del dominio)`],
          result: r`$x = 4$`,
          interpretation: r`La solución algebraica $x = -2$ es extraña: aparece al combinar logaritmos, pero no cumple el dominio.`,
          check: r`$\log_2 4 + \log_2 2 = 2 + 1 = 3$ ✓`
        },
        {
          title: r`Vida media de un fármaco`,
          data: [r`Concentración: $C(t) = C_0 e^{-0.173t}$ ($t$ en horas)`, r`¿Cuándo queda la mitad?`],
          theory: r`$C(t) = \tfrac{C_0}{2}$; se toma logaritmo natural.`,
          steps: [r`$e^{-0.173t} = \tfrac{1}{2}$`, r`$-0.173t = \ln\tfrac{1}{2} = -\ln 2$`, r`$t = \tfrac{\ln 2}{0.173} = \tfrac{0.6931}{0.173} \approx 4.0$ h`],
          result: r`$t_{1/2} \approx 4$ horas`,
          interpretation: r`Cada 4 horas la concentración del fármaco se reduce a la mitad.`,
          check: r`$e^{-0.173 \cdot 4} = e^{-0.692} \approx 0.5005$ ✓`
        }
      ],
      glossary: [
        { term: 'Cambio de base', def: r`$\log_b x = \tfrac{\ln x}{\ln b}$.` },
        { term: 'Solución extraña', def: r`Valor que aparece al operar pero no cumple la ecuación original o su dominio.` },
        { term: 'Vida media', def: r`Tiempo en que una cantidad que decae exponencialmente se reduce a la mitad.` }
      ],
      labs: [{ labId: 'explog', preset: 'ecuaciones', label: 'Resolver ecuaciones con verificación' }],
      generator: 'log-eq',
      pitfalls: [r`$\log(x + y) \neq \log x + \log y$.`, r`Olvidar invertir la desigualdad cuando la base está entre 0 y 1.`]
    }
  ]
};
