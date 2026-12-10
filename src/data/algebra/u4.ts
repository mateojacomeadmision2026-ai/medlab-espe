import type { Unit } from '../types';
import { SOURCE_DOC } from '../types';

const r = String.raw;
const src = (label: string | null, note?: string) => ({ doc: SOURCE_DOC, originalLabel: label, note });

export const ALG_U4: Unit = {
  id: 'alg-4',
  subject: 'algebra',
  number: 4,
  title: 'Funciones algebraicas',
  source: src('4'),
  topics: [
    {
      id: 'alg-4-1',
      title: 'Relación y función; dominio y rango',
      source: src('4.1'),
      summary: r`Una **relación** asocia elementos de un conjunto con los de otro. Una **función** es una relación en la que cada elemento del dominio tiene **exactamente una** imagen.`,
      levels: {
        basico: [
          r`Una relación de $A$ en $B$ es un conjunto de pares ordenados $(x, y)$ con $x \in A$, $y \in B$. Es **función** si a cada $x$ le corresponde un único $y$; se escribe $y = f(x)$.`,
          r`**Dominio** $\text{Dom}(f)$: valores de $x$ para los que $f(x)$ existe. **Rango** (recorrido) $\text{Rg}(f)$: valores que toma $y$.`,
          r`**Prueba de la recta vertical**: una gráfica representa una función si ninguna recta vertical la corta en más de un punto. Una circunferencia no es función.`
        ],
        intermedio: [
          r`Reglas para el **dominio** en reales: (1) denominadores $\neq 0$; (2) radicandos de raíz **par** $\ge 0$; (3) argumentos de logaritmos $> 0$. Si no hay restricciones, $\text{Dom} = \mathbb{R}$.`,
          r`Ejemplo: $f(x) = \dfrac{\sqrt{x + 3}}{x - 2}$ exige $x + 3 \ge 0$ y $x \neq 2$: $\text{Dom}(f) = [-3, 2) \cup (2, +\infty)$.`,
          r`Para hallar el **rango**, se despeja $x$ en función de $y$ y se estudia para qué $y$ existe $x$, o se analiza la gráfica (vértice, asíntotas).`
        ],
        ampliado: [
          r`Ejemplo de rango por despeje: $y = \dfrac{2x + 1}{x - 1}$. Despejando: $y(x - 1) = 2x + 1 \Rightarrow x(y - 2) = y + 1 \Rightarrow x = \dfrac{y + 1}{y - 2}$, que existe si $y \neq 2$. $\text{Rg} = \mathbb{R} - \{2\}$.`,
          r`Notación: $f: A \to B$, $x \mapsto f(x)$. $B$ es el **codominio**; el rango es el subconjunto de $B$ que realmente se alcanza.`,
          r`Las **intersecciones con los ejes**: con el eje $y$, se calcula $f(0)$ (si $0 \in \text{Dom}$); con el eje $x$ (ceros o raíces), se resuelve $f(x) = 0$.`
        ]
      },
      easy: [
        r`Una función es como una máquina expendedora: cada botón ($x$) entrega **un solo** producto ($y$). Si un botón diera dos productos distintos, la máquina estaría «dañada»: no sería función. El dominio son los botones que funcionan; el rango, los productos que salen.`
      ],
      examples: [
        {
          title: r`Dominio de $f(x) = \dfrac{\sqrt{x+3}}{x-2}$`,
          data: [r`Raíz cuadrada en el numerador, denominador $x - 2$`],
          theory: r`Radicando de raíz par $\ge 0$ y denominador $\neq 0$.`,
          steps: [r`Radicando: $x + 3 \ge 0 \Rightarrow x \ge -3$`, r`Denominador: $x - 2 \neq 0 \Rightarrow x \neq 2$`, r`Intersección de condiciones: $[-3, +\infty) - \{2\}$`],
          result: r`$\text{Dom}(f) = [-3, 2) \cup (2, +\infty)$`,
          interpretation: r`La gráfica empieza en $x = -3$ y tiene una asíntota vertical en $x = 2$.`,
          check: r`$f(-3) = 0/(-5) = 0$ existe ✓; $f(2)$ tendría denominador 0 ✗; $f(-4)$ tendría $\sqrt{-1}$ ✗.`
        }
      ],
      glossary: [
        { term: 'Función', def: r`Relación en la que cada elemento del dominio tiene una única imagen.` },
        { term: 'Dominio', def: r`Conjunto de valores de entrada $x$ admisibles.` },
        { term: 'Rango', def: r`Conjunto de valores de salida $y = f(x)$ efectivamente alcanzados.` },
        { term: 'Imagen', def: r`El valor $f(a)$ que la función asigna a $a$.` },
        { term: 'Preimagen', def: r`Un valor $x$ tal que $f(x) = b$.` }
      ],
      labs: [{ labId: 'funciones', preset: 'custom', label: 'Plano cartesiano: dominio y rango' }]
    },
    {
      id: 'alg-4-2',
      title: 'Función biyectiva e inversa',
      source: src('4.2'),
      summary: r`Una función es **biyectiva** si es inyectiva (no repite imágenes) y sobreyectiva (alcanza todo el codominio). Solo las biyectivas tienen **inversa** $f^{-1}$, que «deshace» lo que hace $f$.`,
      levels: {
        basico: [
          r`**Inyectiva** (uno a uno): elementos distintos tienen imágenes distintas: si $f(a) = f(b)$ entonces $a = b$. Gráficamente: **ninguna recta horizontal** corta la gráfica más de una vez.`,
          r`**Sobreyectiva**: todo elemento del codominio es imagen de alguno: $\text{Rg}(f) = $ codominio. **Biyectiva**: inyectiva y sobreyectiva a la vez.`,
          r`La **inversa** cumple $f^{-1}(f(x)) = x$ y $f(f^{-1}(y)) = y$. Su gráfica es la reflexión de la de $f$ respecto a la recta $y = x$. Además, $\text{Dom}(f^{-1}) = \text{Rg}(f)$ y $\text{Rg}(f^{-1}) = \text{Dom}(f)$.`
        ],
        intermedio: [
          r`**Cómo calcular la inversa**: (1) escribe $y = f(x)$; (2) despeja $x$; (3) intercambia $x$ e $y$. Ejemplo: $y = 2x + 3 \Rightarrow x = \tfrac{y - 3}{2} \Rightarrow f^{-1}(x) = \tfrac{x - 3}{2}$.`,
          r`**Restricción del dominio**: $f(x) = x^2$ no es inyectiva en $\mathbb{R}$ ($f(-2) = f(2)$). Si se restringe a $[0, +\infty)$ sí lo es, y su inversa es $f^{-1}(x) = \sqrt{x}$. Si se restringe a $(-\infty, 0]$, la inversa es $-\sqrt{x}$.`,
          r`Para probar inyectividad algebraicamente: se supone $f(a) = f(b)$ y se demuestra que $a = b$.`
        ],
        ampliado: [
          r`Inversa de una homográfica: $f(x) = \dfrac{x + 1}{x - 2}$, $x \neq 2$. Despejando $y(x - 2) = x + 1 \Rightarrow x(y - 1) = 2y + 1 \Rightarrow x = \dfrac{2y + 1}{y - 1}$. Así $f^{-1}(x) = \dfrac{2x + 1}{x - 1}$, con $\text{Dom}(f^{-1}) = \mathbb{R} - \{1\} = \text{Rg}(f)$.`,
          r`Toda función **estrictamente monótona** (siempre creciente o siempre decreciente) es inyectiva. Por eso $e^x$, $\ln x$ y $x^3$ tienen inversa en todo su dominio.`,
          r`Las funciones trigonométricas no son inyectivas (son periódicas); sus inversas se definen restringiendo el dominio (ver Unidad 5).`
        ]
      },
      easy: [
        r`Si $f$ es «ponerse los zapatos», $f^{-1}$ es «quitárselos». Para poder deshacer, cada resultado tiene que venir de un solo punto de partida: por eso hace falta que la función sea inyectiva.`
      ],
      examples: [
        {
          title: r`Inversa de $f(x) = \dfrac{x+1}{x-2}$`,
          data: [r`$\text{Dom}(f) = \mathbb{R} - \{2\}$`],
          theory: r`Despejar $x$ e intercambiar variables; el dominio de la inversa es el rango de $f$.`,
          steps: [r`$y = \dfrac{x+1}{x-2} \Rightarrow y(x - 2) = x + 1$`, r`$xy - 2y = x + 1 \Rightarrow xy - x = 2y + 1$`, r`$x(y - 1) = 2y + 1 \Rightarrow x = \dfrac{2y+1}{y-1}$`, r`Intercambiando: $f^{-1}(x) = \dfrac{2x+1}{x-1}$`],
          result: r`$f^{-1}(x) = \dfrac{2x + 1}{x - 1}$, con $\text{Dom}(f^{-1}) = \mathbb{R} - \{1\}$`,
          interpretation: r`La asíntota vertical de $f$ ($x = 2$) se convierte en la horizontal de $f^{-1}$ ($y = 2$), y viceversa.`,
          check: r`$f(3) = \tfrac{4}{1} = 4$ y $f^{-1}(4) = \tfrac{9}{3} = 3$ ✓`
        }
      ],
      glossary: [
        { term: 'Inyectiva', def: r`Imágenes distintas para elementos distintos.` },
        { term: 'Sobreyectiva', def: r`El rango coincide con el codominio.` },
        { term: 'Biyectiva', def: r`Inyectiva y sobreyectiva: admite inversa.` },
        { term: 'Función inversa', def: r`$f^{-1}$ tal que $f^{-1}(f(x)) = x$; su gráfica es simétrica a la de $f$ respecto de $y = x$.` }
      ],
      labs: [{ labId: 'composicion', preset: 'inversa', label: 'Inversa y reflexión en y = x' }]
    },
    {
      id: 'alg-4-3',
      title: 'Funciones: afín, lineal, valor absoluto, cuadrática, potencias, raíz n-ésima, polinomial, racional y parte entera',
      source: src('4.3'),
      summary: r`Cada familia de funciones tiene una forma, un dominio, un rango y una gráfica característicos. Conocerlos permite reconocer y graficar funciones rápidamente.`,
      levels: {
        basico: [
          r`**Afín** $f(x) = mx + b$: recta de pendiente $m$ y ordenada en el origen $b$. Si $b = 0$ es **lineal** $f(x) = mx$ (pasa por el origen). Dom $= \mathbb{R}$; Rg $= \mathbb{R}$ si $m \neq 0$. Si $m = 0$ es constante.`,
          r`**Valor absoluto** $f(x) = a|x - h| + k$: forma de «V» con vértice $(h, k)$. Dom $= \mathbb{R}$; Rg $= [k, +\infty)$ si $a > 0$. Recuerda: $|x| = x$ si $x \ge 0$ y $|x| = -x$ si $x < 0$.`,
          r`**Cuadrática** $f(x) = ax^2 + bx + c$ ($a \neq 0$): parábola. Vértice $h = -\tfrac{b}{2a}$, $k = f(h)$. Abre hacia arriba si $a > 0$. Raíces: $x = \tfrac{-b \pm \sqrt{\Delta}}{2a}$, $\Delta = b^2 - 4ac$.`
        ],
        intermedio: [
          r`**Potencia positiva** $f(x) = x^n$ ($n \in \mathbb{N}$): si $n$ es par, gráfica en forma de U, función par, Rg $= [0, +\infty)$; si $n$ es impar, función impar, Rg $= \mathbb{R}$.`,
          r`**Potencia negativa** $f(x) = x^{-n} = \tfrac{1}{x^n}$: Dom $= \mathbb{R} - \{0\}$, asíntotas $x = 0$ (vertical) y $y = 0$ (horizontal). Si $n$ es impar (hipérbola $1/x$), Rg $= \mathbb{R} - \{0\}$; si $n$ es par, Rg $= (0, +\infty)$.`,
          r`**Raíz n-ésima** $f(x) = \sqrt[n]{x}$: si $n$ es par, Dom $= \text{Rg} = [0, +\infty)$; si $n$ es impar, Dom $= \text{Rg} = \mathbb{R}$ (por ejemplo $\sqrt[3]{-8} = -2$).`,
          r`**Polinomial** $P(x) = a_n x^n + \dots + a_1 x + a_0$: Dom $= \mathbb{R}$, continua, tiene a lo más $n$ raíces reales. Si el grado es impar, Rg $= \mathbb{R}$.`
        ],
        ampliado: [
          r`**Racional** $f(x) = \dfrac{P(x)}{Q(x)}$: Dom $= \{x \mid Q(x) \neq 0\}$. **Asíntota vertical** en los ceros de $Q$ que no anulan $P$ (si anulan ambos, puede haber un «hueco»). **Asíntota horizontal**: si grado $P <$ grado $Q$, $y = 0$; si son iguales, $y = \tfrac{\text{coef. principal de } P}{\text{coef. principal de } Q}$; si grado $P$ = grado $Q + 1$, asíntota oblicua.`,
          r`Homográfica $f(x) = \dfrac{ax + b}{cx + d}$ ($c \neq 0$, $ad - bc \neq 0$): asíntotas $x = -\tfrac{d}{c}$ y $y = \tfrac{a}{c}$; Dom $= \mathbb{R} - \{-\tfrac{d}{c}\}$, Rg $= \mathbb{R} - \{\tfrac{a}{c}\}$.`,
          r`**Parte entera** $f(x) = \lfloor x \rfloor$ (también $[\![x]\!]$): el mayor entero menor o igual que $x$. $\lfloor 2.7 \rfloor = 2$, $\lfloor -1.2 \rfloor = -2$. Gráfica en escalones: punto cerrado a la izquierda y abierto a la derecha de cada escalón. Dom $= \mathbb{R}$, Rg $= \mathbb{Z}$; es discontinua en cada entero.`,
          r`**Transformaciones**: $f(x - h)$ desplaza $h$ a la derecha; $f(x) + k$ sube $k$; $a\,f(x)$ estira verticalmente (y refleja si $a < 0$); $f(-x)$ refleja respecto del eje $y$.`
        ]
      },
      easy: [
        r`Cada familia tiene su «silueta»: la afín es una rampa recta, el valor absoluto una V, la cuadrática una U (o una ∩), la raíz cuadrada media ceja que empieza en un punto, la racional dos ramas que se acercan a rectas sin tocarlas, y la parte entera una escalera.`
      ],
      examples: [
        {
          title: r`Analizar $f(x) = \dfrac{2x - 4}{x + 1}$`,
          data: [r`Homográfica con $a = 2$, $b = -4$, $c = 1$, $d = 1$`],
          theory: r`Asíntota vertical $x = -d/c$; horizontal $y = a/c$; cero donde el numerador se anula.`,
          steps: [r`$ad - bc = 2(1) - (-4)(1) = 6 \neq 0$ (no se simplifica)`, r`Asíntota vertical: $x = -1$`, r`Asíntota horizontal: $y = \tfrac{2}{1} = 2$`, r`Cero: $2x - 4 = 0 \Rightarrow x = 2$; corte con eje $y$: $f(0) = -4$`],
          result: r`Dom $= \mathbb{R} - \{-1\}$; Rg $= \mathbb{R} - \{2\}$; corta en $(2, 0)$ y $(0, -4)$`,
          interpretation: r`La gráfica tiene dos ramas separadas por $x = -1$ que se acercan a $y = 2$ cuando $|x|$ crece.`,
          check: r`$f(100) = \tfrac{196}{101} \approx 1.94$, cerca de 2 ✓`
        },
        {
          title: r`Valores de la parte entera`,
          data: [r`Calcula $\lfloor 3.9 \rfloor$, $\lfloor -0.5 \rfloor$, $\lfloor 5 \rfloor$`],
          theory: r`$\lfloor x \rfloor = n \iff n \le x < n + 1$, $n \in \mathbb{Z}$.`,
          steps: [r`$3 \le 3.9 < 4 \Rightarrow \lfloor 3.9 \rfloor = 3$`, r`$-1 \le -0.5 < 0 \Rightarrow \lfloor -0.5 \rfloor = -1$`, r`$5 \le 5 < 6 \Rightarrow \lfloor 5 \rfloor = 5$`],
          result: r`$3$, $-1$ y $5$`,
          interpretation: r`Para negativos no se «corta» el decimal: se baja al entero inferior.`,
          check: r`En el laboratorio, la gráfica de parte entera pasa por $(-0.5, -1)$ ✓`
        }
      ],
      glossary: [
        { term: 'Pendiente', def: r`En $y = mx + b$, el número $m$: cuánto sube $y$ por cada unidad que avanza $x$.` },
        { term: 'Vértice', def: r`Punto máximo o mínimo de una parábola, $(-\tfrac{b}{2a}, f(-\tfrac{b}{2a}))$.` },
        { term: 'Discriminante', def: r`$\Delta = b^2 - 4ac$: dos raíces si $\Delta > 0$, una doble si $\Delta = 0$, ninguna real si $\Delta < 0$.` },
        { term: 'Asíntota', def: r`Recta a la que la gráfica se acerca indefinidamente.` },
        { term: 'Parte entera', def: r`$\lfloor x \rfloor$: mayor entero menor o igual que $x$.` }
      ],
      labs: [
        { labId: 'funciones', preset: 'afin', label: 'Afín y lineal' },
        { labId: 'funciones', preset: 'abs', label: 'Valor absoluto' },
        { labId: 'funciones', preset: 'cuadratica', label: 'Cuadrática' },
        { labId: 'funciones', preset: 'potpos', label: 'Potencia positiva' },
        { labId: 'funciones', preset: 'potneg', label: 'Potencia negativa' },
        { labId: 'funciones', preset: 'raiz', label: 'Raíz n-ésima' },
        { labId: 'funciones', preset: 'polinomial', label: 'Polinomial' },
        { labId: 'funciones', preset: 'racional', label: 'Racional' },
        { labId: 'funciones', preset: 'entera', label: 'Parte entera' }
      ],
      generator: 'quadratic'
    },
    {
      id: 'alg-4-4',
      title: 'Operaciones con funciones; productos notables; factorización; racionalización; composición',
      source: src('4.4'),
      summary: r`Las funciones se suman, restan, multiplican, dividen y **componen**. Para simplificar las expresiones resultantes se usan **productos notables**, **factorización** y **racionalización**.`,
      levels: {
        basico: [
          r`$(f \pm g)(x) = f(x) \pm g(x)$, $(fg)(x) = f(x)g(x)$, $\left(\tfrac{f}{g}\right)(x) = \tfrac{f(x)}{g(x)}$. El dominio es $\text{Dom} f \cap \text{Dom} g$; en el cociente, además, $g(x) \neq 0$.`,
          r`**Productos notables**: $(a + b)^2 = a^2 + 2ab + b^2$; $(a - b)^2 = a^2 - 2ab + b^2$; $(a + b)(a - b) = a^2 - b^2$; $(x + a)(x + b) = x^2 + (a + b)x + ab$; $(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$.`,
          r`**Factorización** (lo inverso): factor común $ax + ay = a(x + y)$; diferencia de cuadrados $a^2 - b^2 = (a + b)(a - b)$; trinomio cuadrado perfecto; trinomio $x^2 + bx + c = (x + m)(x + n)$ con $m + n = b$, $mn = c$.`
        ],
        intermedio: [
          r`Más factorizaciones: suma y diferencia de cubos $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$; trinomio $ax^2 + bx + c = a(x - x_1)(x - x_2)$ usando sus raíces; agrupación de términos.`,
          r`**Racionalización**: eliminar radicales del denominador. Monomio: $\dfrac{a}{\sqrt{b}} = \dfrac{a\sqrt{b}}{b}$. Binomio: se multiplica por el **conjugado**: $\dfrac{1}{\sqrt{a} - \sqrt{b}} = \dfrac{\sqrt{a} + \sqrt{b}}{a - b}$.`,
          r`**Composición** $(f \circ g)(x) = f(g(x))$: primero se aplica $g$, luego $f$. Dominio: $\{x \in \text{Dom}\,g \mid g(x) \in \text{Dom}\,f\}$. En general $f \circ g \neq g \circ f$.`
        ],
        ampliado: [
          r`Ejemplo de dominio de una composición: $f(x) = \sqrt{x}$, $g(x) = x - 2$. $(f \circ g)(x) = \sqrt{x - 2}$, Dom $= [2, +\infty)$. En cambio $(g \circ f)(x) = \sqrt{x} - 2$, Dom $= [0, +\infty)$.`,
          r`Simplificación de fracciones algebraicas: se factoriza numerador y denominador y se cancelan factores comunes, recordando excluir del dominio los valores que anulaban el denominador original. $\dfrac{x^2 - 9}{x^2 - x - 6} = \dfrac{(x+3)(x-3)}{(x-3)(x+2)} = \dfrac{x+3}{x+2}$, $x \neq 3, -2$.`,
          r`Racionalización con raíz cúbica: $\dfrac{1}{\sqrt[3]{a} - \sqrt[3]{b}}$ se multiplica por $\sqrt[3]{a^2} + \sqrt[3]{ab} + \sqrt[3]{b^2}$, usando la diferencia de cubos.`
        ]
      },
      easy: [
        r`Componer funciones es como una cadena de montaje: la pieza sale de la máquina $g$ y entra directamente en la máquina $f$. Si la pieza que sale de $g$ no cabe en $f$, ese $x$ no está en el dominio de la composición.`,
        r`Factorizar es «deshacer la multiplicación»: si $6 = 2 \cdot 3$, entonces $x^2 - 9 = (x + 3)(x - 3)$.`
      ],
      examples: [
        {
          title: r`Racionalizar $\dfrac{6}{\sqrt{5} - \sqrt{2}}$`,
          data: [r`Denominador binomio con raíces`],
          theory: r`Se multiplica por el conjugado $\sqrt{5} + \sqrt{2}$ y se aplica $(a - b)(a + b) = a^2 - b^2$.`,
          steps: [r`$\dfrac{6}{\sqrt{5} - \sqrt{2}} \cdot \dfrac{\sqrt{5} + \sqrt{2}}{\sqrt{5} + \sqrt{2}}$`, r`Denominador: $(\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3$`, r`$\dfrac{6(\sqrt{5} + \sqrt{2})}{3} = 2(\sqrt{5} + \sqrt{2})$`],
          result: r`$2\sqrt{5} + 2\sqrt{2}$`,
          interpretation: r`El valor no cambia (se multiplicó por 1); solo cambia su forma.`,
          check: r`Numéricamente: $6/(2.2361 - 1.4142) \approx 7.300$ y $2(2.2361 + 1.4142) \approx 7.300$ ✓`
        },
        {
          title: r`Factorizar y simplificar $\dfrac{x^2 - 9}{x^2 - x - 6}$`,
          data: [r`Fracción algebraica`],
          theory: r`Diferencia de cuadrados y trinomio $x^2 + bx + c$.`,
          steps: [r`$x^2 - 9 = (x + 3)(x - 3)$`, r`$x^2 - x - 6 = (x - 3)(x + 2)$ (números que suman $-1$ y multiplican $-6$: $-3$ y $2$)`, r`Cancelar $(x - 3)$: $\dfrac{x + 3}{x + 2}$`],
          result: r`$\dfrac{x+3}{x+2}$, con $x \neq 3$ y $x \neq -2$`,
          interpretation: r`La función original tiene un «hueco» en $x = 3$ y una asíntota vertical en $x = -2$.`,
          check: r`Con $x = 0$: original $\tfrac{-9}{-6} = 1.5$; simplificada $\tfrac{3}{2} = 1.5$ ✓`
        }
      ],
      glossary: [
        { term: 'Producto notable', def: r`Multiplicación con resultado conocido de memoria, como $(a+b)^2$.` },
        { term: 'Factorizar', def: r`Escribir una expresión como producto de factores.` },
        { term: 'Conjugado', def: r`De $a + b$ es $a - b$; se usa para racionalizar.` },
        { term: 'Composición', def: r`$(f \circ g)(x) = f(g(x))$.` }
      ],
      labs: [{ labId: 'composicion', preset: 'comp', label: 'Composición con dominio correcto' }],
      generator: 'composition',
      pitfalls: [r`$(a + b)^2 \neq a^2 + b^2$: falta el término $2ab$.`, r`$\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.`]
    },
    {
      id: 'alg-4-5',
      title: 'Monotonía de funciones',
      source: src('4.5'),
      summary: r`Una función es **creciente** en un intervalo si al aumentar $x$ aumenta $f(x)$, y **decreciente** si disminuye. Los cambios de monotonía ocurren en máximos y mínimos.`,
      levels: {
        basico: [
          r`**Creciente** en $I$: si $x_1 < x_2$ entonces $f(x_1) < f(x_2)$. **Decreciente**: si $x_1 < x_2$ entonces $f(x_1) > f(x_2)$. **Constante**: $f(x_1) = f(x_2)$.`,
          r`Gráficamente, una función creciente «sube» de izquierda a derecha y una decreciente «baja».`,
          r`La recta $y = mx + b$ es creciente si $m > 0$ y decreciente si $m < 0$ en todo $\mathbb{R}$.`
        ],
        intermedio: [
          r`Parábola $f(x) = ax^2 + bx + c$ con $a > 0$: decreciente en $(-\infty, h]$ y creciente en $[h, +\infty)$, con $h = -\tfrac{b}{2a}$. Si $a < 0$, al revés.`,
          r`$f(x) = \tfrac{1}{x}$ es decreciente en $(-\infty, 0)$ y en $(0, +\infty)$ por separado, pero **no** en su dominio completo: $f(-1) = -1 < f(1) = 1$.`,
          r`Las exponenciales $b^x$ son crecientes si $b > 1$ y decrecientes si $0 < b < 1$. La parte entera es **creciente en sentido amplio** (no decreciente): nunca baja, pero tiene tramos constantes.`
        ],
        ampliado: [
          r`Demostración algebraica: $f(x) = x^3$ es creciente porque si $x_1 < x_2$, $x_2^3 - x_1^3 = (x_2 - x_1)(x_2^2 + x_1x_2 + x_1^2) > 0$ (el segundo factor es positivo salvo si ambos son 0).`,
          r`Toda función estrictamente monótona es inyectiva, y su inversa tiene la misma monotonía.`,
          r`Monotonía y composición: si $f$ y $g$ son ambas crecientes (o ambas decrecientes), $f \circ g$ es creciente; si una crece y la otra decrece, $f \circ g$ decrece.`
        ]
      },
      easy: [
        r`Imagina que caminas sobre la gráfica de izquierda a derecha: si vas cuesta arriba, la función es creciente; si vas cuesta abajo, decreciente; si caminas en plano, constante.`
      ],
      examples: [
        {
          title: r`Intervalos de monotonía de $f(x) = -x^2 + 4x + 1$`,
          data: [r`$a = -1$, $b = 4$, $c = 1$`],
          theory: r`Parábola con $a < 0$: crece hasta el vértice y luego decrece.`,
          steps: [r`$h = -\tfrac{4}{2(-1)} = 2$`, r`$k = f(2) = -4 + 8 + 1 = 5$`, r`Creciente en $(-\infty, 2]$; decreciente en $[2, +\infty)$`],
          result: r`Máximo en $(2, 5)$; crece en $(-\infty, 2]$ y decrece en $[2, +\infty)$`,
          interpretation: r`El vértice es el punto donde cambia la monotonía.`,
          check: r`$f(1) = 4 < f(2) = 5$ y $f(3) = 4 < f(2)$ ✓`
        }
      ],
      glossary: [
        { term: 'Creciente', def: r`$x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$.` },
        { term: 'Decreciente', def: r`$x_1 < x_2 \Rightarrow f(x_1) > f(x_2)$.` },
        { term: 'Extremo relativo', def: r`Máximo o mínimo donde la función cambia de monotonía.` }
      ],
      labs: [{ labId: 'funciones', preset: 'cuadratica', label: 'Monotonía en el plano cartesiano' }]
    },
    {
      id: 'alg-4-6',
      title: 'Paridad de funciones',
      source: src('4.6'),
      summary: r`Una función es **par** si $f(-x) = f(x)$ (simétrica respecto al eje $y$) e **impar** si $f(-x) = -f(x)$ (simétrica respecto al origen).`,
      levels: {
        basico: [
          r`**Par**: $f(-x) = f(x)$ para todo $x$ del dominio. Ejemplos: $x^2$, $|x|$, $\cos x$, $x^4 - 3x^2$.`,
          r`**Impar**: $f(-x) = -f(x)$. Ejemplos: $x$, $x^3$, $\tfrac{1}{x}$, $\operatorname{sen} x$, $\tan x$.`,
          r`Muchas funciones no son ni pares ni impares: $x^2 + x$, $e^x$, $\sqrt{x}$.`
        ],
        intermedio: [
          r`Requisito: el dominio debe ser **simétrico** (si $x$ está, también $-x$). $\sqrt{x}$ no puede ser par ni impar porque su dominio $[0, \infty)$ no es simétrico.`,
          r`Polinomios: si solo tiene potencias pares (incluida la constante), es par; si solo tiene potencias impares, es impar.`,
          r`Una función impar definida en $x = 0$ cumple $f(0) = 0$.`
        ],
        ampliado: [
          r`Álgebra de la paridad: par·par = par; impar·impar = par; par·impar = impar. Suma de pares es par; suma de impares es impar.`,
          r`Toda función con dominio simétrico se descompone en parte par y parte impar: $f(x) = \underbrace{\tfrac{f(x) + f(-x)}{2}}_{\text{par}} + \underbrace{\tfrac{f(x) - f(-x)}{2}}_{\text{impar}}$.`,
          r`La única función que es a la vez par e impar (en un dominio simétrico) es $f(x) = 0$.`
        ]
      },
      easy: [
        r`Par: dobla la hoja por el eje $y$ y las dos mitades coinciden (como una mariposa). Impar: gira la gráfica media vuelta alrededor del origen y queda igual (como un molinete).`
      ],
      examples: [
        {
          title: r`Paridad de $f(x) = x^3 - 4x$ y $g(x) = x^4 + x^2 - 1$`,
          data: [r`Dominios: $\mathbb{R}$ (simétricos)`],
          theory: r`Se calcula $f(-x)$ y se compara con $f(x)$ y $-f(x)$.`,
          steps: [r`$f(-x) = (-x)^3 - 4(-x) = -x^3 + 4x = -(x^3 - 4x) = -f(x)$ → impar`, r`$g(-x) = (-x)^4 + (-x)^2 - 1 = x^4 + x^2 - 1 = g(x)$ → par`],
          result: r`$f$ es impar; $g$ es par.`,
          interpretation: r`La gráfica de $f$ es simétrica respecto del origen; la de $g$, respecto del eje $y$.`,
          check: r`$f(2) = 0$, $f(-2) = 0$; $f(1) = -3$, $f(-1) = 3 = -f(1)$ ✓`
        }
      ],
      glossary: [
        { term: 'Función par', def: r`$f(-x) = f(x)$: simetría respecto del eje $y$.` },
        { term: 'Función impar', def: r`$f(-x) = -f(x)$: simetría respecto del origen.` },
        { term: 'Dominio simétrico', def: r`Si $x$ pertenece, también $-x$.` }
      ],
      labs: [{ labId: 'funciones', preset: 'potpos', label: 'Paridad en el plano cartesiano' }]
    }
  ]
};
