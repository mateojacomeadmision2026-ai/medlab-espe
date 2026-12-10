import type { Unit } from '../types';
import { SOURCE_DOC } from '../types';

const r = String.raw;
const src = (label: string | null, note?: string) => ({ doc: SOURCE_DOC, originalLabel: label, note });

export const ALG_U1: Unit = {
  id: 'alg-1',
  subject: 'algebra',
  number: 1,
  title: 'Lógica matemática',
  source: src('1'),
  topics: [
    {
      id: 'alg-1-1',
      title: 'Proposiciones, conectivos lógicos y tablas de verdad',
      source: src('1.1'),
      summary: r`Una **proposición** es un enunciado que es verdadero (V) o falso (F), pero no ambas cosas. Los **conectivos** unen proposiciones y las **tablas de verdad** muestran el valor del resultado en todos los casos posibles.`,
      levels: {
        basico: [
          r`Una **proposición** es una frase con valor de verdad definido. «Quito es la capital de Ecuador» es una proposición verdadera; «$2 + 2 = 5$» es una proposición falsa. En cambio, «¡Estudia!» (orden), «¿Qué hora es?» (pregunta) o «$x + 1 = 3$» (depende de $x$) **no** son proposiciones.`,
          r`Las proposiciones se nombran con letras minúsculas: $p, q, r, s$. Una proposición **simple** no contiene conectivos; una **compuesta** se forma uniendo simples con conectivos.`,
          r`Los siete conectivos del temario: **negación** $\neg p$ («no p»), **conjunción** $p \land q$ («p y q»), **disyunción** $p \lor q$ («p o q», inclusiva), **condicional** $p \rightarrow q$ («si p, entonces q»), **bicondicional** $p \leftrightarrow q$ («p si y solo si q»), **conjunción negativa** $p \downarrow q$ («ni p ni q») y **disyunción exclusiva** $p \veebar q$ («o p o q, pero no ambas»).`
        ],
        intermedio: [
          r`Reglas para recordar las tablas: la **conjunción** solo es V cuando ambas son V. La **disyunción** solo es F cuando ambas son F. El **condicional** solo es F cuando el antecedente es V y el consecuente es F ($V \rightarrow F = F$). El **bicondicional** es V cuando ambas tienen el mismo valor. La **disyunción exclusiva** es V cuando tienen valores distintos (es la negación del bicondicional). La **conjunción negativa** es V solo cuando ambas son F: $p \downarrow q \equiv \neg p \land \neg q$.`,
          r`Con $n$ proposiciones simples la tabla tiene $2^n$ filas. Por convención, la primera columna alterna en bloques de $2^{n-1}$: con dos variables $p$ = V V F F y $q$ = V F V F.`,
          r`Para construir la tabla de una proposición compuesta se calcula primero lo que está dentro de los paréntesis más internos y se avanza hacia afuera; la **columna principal** es la del último conectivo que se evalúa (el de mayor jerarquía).`
        ],
        ampliado: [
          r`**Jerarquía de conectivos** (cuando faltan paréntesis): primero $\neg$, luego $\land$, después $\lor$ (y $\veebar$, $\downarrow$), luego $\rightarrow$ y al final $\leftrightarrow$. En exámenes se recomienda usar siempre signos de agrupación para evitar ambigüedades.`,
          r`En el condicional $p \rightarrow q$: $p$ es el **antecedente** (condición suficiente) y $q$ el **consecuente** (condición necesaria). Variantes: **recíproca** $q \rightarrow p$, **inversa** $\neg p \rightarrow \neg q$, **contrarrecíproca** $\neg q \rightarrow \neg p$. Solo la contrarrecíproca es equivalente a la original.`,
          r`Expresiones del lenguaje: «p pero q», «p aunque q», «p sin embargo q» se traducen como $p \land q$. «p solo si q» es $p \rightarrow q$. «p siempre que q» y «p si q» son $q \rightarrow p$. «Ni p ni q» es $p \downarrow q$.`
        ]
      },
      easy: [
        r`Piensa en interruptores de luz: V = encendido, F = apagado. La conjunción es como dos interruptores en fila: la luz se prende solo si **ambos** están encendidos. La disyunción es como dos interruptores en paralelo: basta **uno** encendido.`,
        r`El condicional es una **promesa**: «Si apruebas, te regalo un libro». Solo se rompe la promesa si apruebas (V) y no hay libro (F). Si no apruebas, la promesa no se incumple, pase lo que pase.`
      ],
      examples: [
        {
          title: r`Valor de verdad de $(p \land \neg q) \rightarrow r$`,
          data: [r`$p$: V`, r`$q$: V`, r`$r$: F`],
          theory: r`Se evalúa desde dentro: negación, luego conjunción y al final el condicional ($V \rightarrow F = F$; cualquier otro caso es V).`,
          steps: [r`$\neg q = \neg V = F$`, r`$p \land \neg q = V \land F = F$`, r`$(p \land \neg q) \rightarrow r = F \rightarrow F = V$`],
          result: r`La proposición es **verdadera** (V).`,
          interpretation: r`Un condicional con antecedente falso siempre es verdadero.`,
          check: r`Revisa con el laboratorio de tablas de verdad la fila $p = V$, $q = V$, $r = F$.`
        },
        {
          title: r`Tabla de verdad de $p \downarrow q$ y $p \veebar q$`,
          data: [r`Dos variables: $2^2 = 4$ filas`],
          theory: r`$p \downarrow q$ es V solo si ambas son F. $p \veebar q$ es V si tienen valores distintos.`,
          steps: [r`Filas $(p, q)$: (V,V), (V,F), (F,V), (F,F)`, r`$p \downarrow q$: F, F, F, V`, r`$p \veebar q$: F, V, V, F`],
          result: r`$p \downarrow q$ = F F F V; $p \veebar q$ = F V V F`,
          interpretation: r`«Ni llueve ni hace frío» solo es cierta cuando no ocurre ninguna de las dos cosas.`,
          check: r`$p \downarrow q$ coincide fila a fila con $\neg p \land \neg q$ ✓`
        }
      ],
      glossary: [
        { term: 'Proposición', def: r`Enunciado que es verdadero o falso, pero no ambas cosas a la vez.` },
        { term: 'Conectivo lógico', def: r`Símbolo que une proposiciones: $\neg, \land, \lor, \rightarrow, \leftrightarrow, \downarrow, \veebar$.` },
        { term: 'Antecedente', def: r`En $p \rightarrow q$, la proposición $p$ (lo que va después del «si»).` },
        { term: 'Consecuente', def: r`En $p \rightarrow q$, la proposición $q$ (lo que va después del «entonces»).` },
        { term: 'Tabla de verdad', def: r`Lista de todos los valores posibles de las variables y el valor resultante: $2^n$ filas para $n$ variables.` }
      ],
      labs: [{ labId: 'logica', preset: 'tabla', label: 'Generador de tablas de verdad' }],
      generator: 'truth-table',
      pitfalls: [r`Confundir $p \lor q$ (inclusiva: puede ser ambas) con $p \veebar q$ (exclusiva: solo una).`, r`Creer que $F \rightarrow V$ es falso: es **verdadero**.`]
    },
    {
      id: 'alg-1-2',
      title: 'Tautología, contradicción y contingencia',
      source: src('1.2'),
      summary: r`Según su columna final, una proposición compuesta es **tautología** (siempre V), **contradicción** (siempre F) o **contingencia** (a veces V y a veces F).`,
      levels: {
        basico: [
          r`**Tautología**: la columna principal tiene solo V. Ejemplo: $p \lor \neg p$ («llueve o no llueve»).`,
          r`**Contradicción**: la columna principal tiene solo F. Ejemplo: $p \land \neg p$ («llueve y no llueve»).`,
          r`**Contingencia**: la columna principal tiene al menos una V y al menos una F. Ejemplo: $p \rightarrow q$.`
        ],
        intermedio: [
          r`Dos proposiciones $A$ y $B$ son **lógicamente equivalentes** ($A \equiv B$) cuando $A \leftrightarrow B$ es tautología, es decir, tienen la misma columna final.`,
          r`Una proposición $A$ **implica lógicamente** a $B$ ($A \Rightarrow B$) cuando $A \rightarrow B$ es tautología. Ejemplo clásico (modus ponens): $[(p \rightarrow q) \land p] \rightarrow q$ es tautología.`,
          r`La negación de una tautología es una contradicción, y viceversa. La negación de una contingencia sigue siendo contingencia.`
        ],
        ampliado: [
          r`**Método abreviado (por absurdo)** para probar que algo es tautología: se supone que la columna principal es F y se buscan valores de las variables; si se llega a una contradicción (una variable tendría que ser V y F a la vez), la proposición es tautología. Así se evita construir tablas de 8 o 16 filas.`,
          r`Ejemplo: ¿$(p \rightarrow q) \rightarrow (\neg q \rightarrow \neg p)$ es tautología? Para que sea F: antecedente V y consecuente F. Consecuente F exige $\neg q = V$ y $\neg p = F$, o sea $q = F$, $p = V$. Entonces el antecedente $V \rightarrow F = F$, no V. Contradicción: es **tautología**.`
        ]
      },
      easy: [
        r`Una tautología es como decir «mañana será martes o no será martes»: siempre es verdad. Una contradicción, «hoy es martes y no es martes»: siempre falsa. Una contingencia, «hoy es martes»: depende del día.`
      ],
      examples: [
        {
          title: r`Clasificar $(p \rightarrow q) \land (p \land \neg q)$`,
          data: [r`Dos variables, 4 filas`],
          theory: r`Se calcula la columna principal y se observa si es toda V, toda F o mixta.`,
          steps: [r`$p \rightarrow q$: V F V V`, r`$\neg q$: F V F V`, r`$p \land \neg q$: F V F F`, r`$(p \rightarrow q) \land (p \land \neg q)$: F F F F`],
          result: r`Es una **contradicción**.`,
          interpretation: r`$p \land \neg q$ es justo la negación de $p \rightarrow q$; una proposición y su negación nunca son verdaderas a la vez.`,
          check: r`El laboratorio de lógica la clasifica como contradicción ✓`
        }
      ],
      glossary: [
        { term: 'Tautología', def: r`Proposición verdadera para todos los valores de sus variables.` },
        { term: 'Contradicción', def: r`Proposición falsa para todos los valores de sus variables.` },
        { term: 'Contingencia', def: r`Proposición que es verdadera en unos casos y falsa en otros.` },
        { term: 'Equivalencia lógica', def: r`$A \equiv B$ si $A \leftrightarrow B$ es tautología (misma tabla).` }
      ],
      labs: [{ labId: 'logica', preset: 'tabla', label: 'Clasificar proposiciones' }],
      generator: 'truth-table'
    },
    {
      id: 'alg-1-3',
      title: 'Leyes del álgebra proposicional',
      source: src('1.3'),
      summary: r`Las **leyes lógicas** son equivalencias (tautologías) que permiten simplificar proposiciones sin hacer tablas: De Morgan, distributivas, absorción, condicional, etc.`,
      levels: {
        basico: [
          r`**Idempotencia**: $p \land p \equiv p$; $p \lor p \equiv p$. **Conmutativas**: $p \land q \equiv q \land p$; $p \lor q \equiv q \lor p$. **Doble negación**: $\neg\neg p \equiv p$.`,
          r`**Identidad**: $p \land V \equiv p$; $p \lor F \equiv p$. **Dominación**: $p \lor V \equiv V$; $p \land F \equiv F$. **Complemento**: $p \lor \neg p \equiv V$; $p \land \neg p \equiv F$.`
        ],
        intermedio: [
          r`**Asociativas**: $(p \land q) \land r \equiv p \land (q \land r)$, igual con $\lor$. **Distributivas**: $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$ y $p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$.`,
          r`**De Morgan**: $\neg(p \land q) \equiv \neg p \lor \neg q$ y $\neg(p \lor q) \equiv \neg p \land \neg q$. Al negar, se cambia $\land$ por $\lor$ (y viceversa) y se niega cada parte.`,
          r`**Absorción**: $p \land (p \lor q) \equiv p$; $p \lor (p \land q) \equiv p$. También: $p \lor (\neg p \land q) \equiv p \lor q$ y $p \land (\neg p \lor q) \equiv p \land q$.`
        ],
        ampliado: [
          r`**Condicional**: $p \rightarrow q \equiv \neg p \lor q$. **Contrarrecíproca**: $p \rightarrow q \equiv \neg q \rightarrow \neg p$. **Bicondicional**: $p \leftrightarrow q \equiv (p \rightarrow q) \land (q \rightarrow p)$. **Disyunción exclusiva**: $p \veebar q \equiv \neg(p \leftrightarrow q)$.`,
          r`Para **simplificar**, se suele: (1) eliminar $\rightarrow$ y $\leftrightarrow$ con sus leyes; (2) llevar las negaciones hacia dentro con De Morgan; (3) aplicar distributiva, absorción, complemento e identidad.`,
          r`Ejemplo: $\neg(p \rightarrow q) \equiv \neg(\neg p \lor q) \equiv \neg\neg p \land \neg q \equiv p \land \neg q$.`
        ]
      },
      easy: [
        r`Las leyes son como las propiedades de la suma en aritmética: permiten «reordenar y simplificar» sin cambiar el resultado. De Morgan dice: «No es cierto que (vaya al cine y al parque)» equivale a «no voy al cine o no voy al parque».`
      ],
      examples: [
        {
          title: r`Simplificar $\neg(p \rightarrow q) \lor q$`,
          data: [r`Proposición: $\neg(p \rightarrow q) \lor q$`],
          theory: r`Ley del condicional, De Morgan, distributiva, complemento e identidad.`,
          steps: [
            r`Condicional: $\neg(\neg p \lor q) \lor q$`,
            r`De Morgan y doble negación: $(p \land \neg q) \lor q$`,
            r`Distributiva: $(p \lor q) \land (\neg q \lor q)$`,
            r`Complemento: $(p \lor q) \land V$`,
            r`Identidad: $p \lor q$`
          ],
          result: r`$\neg(p \rightarrow q) \lor q \equiv p \lor q$`,
          interpretation: r`La proposición original y $p \lor q$ tienen exactamente la misma tabla de verdad.`,
          check: r`En el laboratorio de equivalencias, ambas columnas coinciden: V V V F ✓`
        }
      ],
      glossary: [
        { term: 'Ley lógica', def: r`Equivalencia que se cumple siempre (su bicondicional es tautología).` },
        { term: 'Leyes de De Morgan', def: r`$\neg(p \land q) \equiv \neg p \lor \neg q$; $\neg(p \lor q) \equiv \neg p \land \neg q$.` },
        { term: 'Absorción', def: r`$p \land (p \lor q) \equiv p$; $p \lor (p \land q) \equiv p$.` }
      ],
      labs: [
        { labId: 'logica', preset: 'leyes', label: 'Verificador de leyes' },
        { labId: 'logica', preset: 'equivalencia', label: 'Comparar dos proposiciones' }
      ],
      pitfalls: [r`Negar $p \rightarrow q$ como $\neg p \rightarrow \neg q$: la negación correcta es $p \land \neg q$.`]
    }
  ]
};

export const ALG_U2: Unit = {
  id: 'alg-2',
  subject: 'algebra',
  number: 2,
  title: 'Conjuntos',
  source: src('2'),
  topics: [
    {
      id: 'alg-2-1',
      title: 'Definición y determinación de conjuntos; vacío y universo; finito e infinito',
      source: src('2.1'),
      summary: r`Un **conjunto** es una colección bien definida de objetos (elementos). Se determina por **extensión** (listando elementos) o por **comprensión** (dando una propiedad).`,
      levels: {
        basico: [
          r`Los conjuntos se nombran con mayúsculas y sus elementos se escriben entre llaves: $A = \{a, e, i, o, u\}$. Se escribe $a \in A$ («a pertenece a A») y $b \notin A$.`,
          r`**Por extensión**: se nombran todos los elementos, $B = \{2, 4, 6, 8\}$. **Por comprensión**: se da la propiedad que los caracteriza, $B = \{x \mid x \text{ es par}, 0 < x < 10\}$.`,
          r`**Conjunto vacío** $\varnothing = \{\}$: no tiene elementos. **Conjunto universo** $U$: contiene todos los elementos que se consideran en un problema.`
        ],
        intermedio: [
          r`**Cardinal** $n(A)$: número de elementos distintos. Los elementos repetidos se cuentan una sola vez: $\{1, 1, 2\} = \{1, 2\}$, cardinal 2. El orden no importa.`,
          r`**Finito**: se pueden contar sus elementos y el conteo termina ($\{x \in \mathbb{N} \mid x < 100\}$). **Infinito**: el conteo no termina ($\mathbb{N}$, los números pares, los puntos de un segmento).`,
          r`**Unitario**: un solo elemento, $\{0\}$. Ojo: $\{0\} \neq \varnothing$ y $\{\varnothing\} \neq \varnothing$ (el primero tiene un elemento).`
        ],
        ampliado: [
          r`**Conjunto potencia** $P(A)$: el conjunto de todos los subconjuntos de $A$. Si $n(A) = k$, entonces $n(P(A)) = 2^k$. Para $A = \{1, 2\}$: $P(A) = \{\varnothing, \{1\}, \{2\}, \{1, 2\}\}$.`,
          r`Conjuntos numéricos: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$; los irracionales $\mathbb{I} = \mathbb{R} - \mathbb{Q}$ (como $\sqrt{2}$, $\pi$). Todos son infinitos.`
        ]
      },
      easy: [
        r`Un conjunto es como una mochila con objetos: lo importante es **qué** hay dentro, no el orden ni cuántas veces lo nombras. Por extensión es abrir la mochila y listar; por comprensión es decir «todo lo que sea útil para matemáticas».`
      ],
      examples: [
        {
          title: r`Pasar de comprensión a extensión`,
          data: [r`$A = \{x \in \mathbb{Z} \mid -2 \le x < 3\}$`, r`$B = \{x^2 \mid x \in A\}$`],
          theory: r`Se listan los enteros que cumplen la condición; luego se aplica la regla a cada uno, sin repetir resultados.`,
          steps: [r`$A = \{-2, -1, 0, 1, 2\}$`, r`Cuadrados: $4, 1, 0, 1, 4$`, r`Sin repetir: $B = \{0, 1, 4\}$`],
          result: r`$A = \{-2,-1,0,1,2\}$ con $n(A) = 5$; $B = \{0,1,4\}$ con $n(B) = 3$`,
          interpretation: r`Aunque $A$ tiene 5 elementos, $B$ tiene solo 3 porque los cuadrados se repiten.`,
          check: r`Cada elemento de $B$ es el cuadrado de algún elemento de $A$ ✓`
        }
      ],
      glossary: [
        { term: 'Pertenencia', def: r`Relación elemento–conjunto: $x \in A$.` },
        { term: 'Extensión', def: r`Determinar un conjunto listando todos sus elementos.` },
        { term: 'Comprensión', def: r`Determinar un conjunto mediante una propiedad común de sus elementos.` },
        { term: 'Cardinal', def: r`Número de elementos distintos de un conjunto finito, $n(A)$.` },
        { term: 'Conjunto universo', def: r`Conjunto de referencia $U$ que contiene a todos los conjuntos del problema.` }
      ],
      labs: [{ labId: 'venn', label: 'Conjuntos con elementos y diagramas de Venn' }],
      generator: 'set-ops'
    },
    {
      id: 'alg-2-2',
      title: 'Relaciones entre conjuntos: igualdad, equivalencia e inclusión',
      source: src('2.2'),
      summary: r`Dos conjuntos pueden ser **iguales** (mismos elementos), **equivalentes** (mismo cardinal) o uno puede estar **incluido** en el otro (subconjunto).`,
      levels: {
        basico: [
          r`**Inclusión**: $A \subseteq B$ si todo elemento de $A$ también está en $B$. Ejemplo: $\{1, 2\} \subseteq \{1, 2, 3\}$. Si además $A \neq B$, se dice subconjunto propio: $A \subset B$.`,
          r`**Igualdad**: $A = B$ si tienen exactamente los mismos elementos, es decir, $A \subseteq B$ y $B \subseteq A$.`,
          r`**Equivalencia** (conjuntos coordinables): $A$ y $B$ son equivalentes si tienen el mismo número de elementos, $n(A) = n(B)$. $\{a, b, c\}$ y $\{1, 2, 3\}$ son equivalentes pero no iguales.`
        ],
        intermedio: [
          r`Propiedades de la inclusión: **reflexiva** ($A \subseteq A$), **antisimétrica** (si $A \subseteq B$ y $B \subseteq A$, entonces $A = B$) y **transitiva** (si $A \subseteq B$ y $B \subseteq C$, entonces $A \subseteq C$). El vacío es subconjunto de todo conjunto: $\varnothing \subseteq A$.`,
          r`No confundir $\in$ con $\subseteq$: $1 \in \{1, 2\}$ (elemento) pero $\{1\} \subseteq \{1, 2\}$ (subconjunto).`,
          r`Conjuntos **disjuntos**: no tienen elementos comunes, $A \cap B = \varnothing$. Dos conjuntos iguales siempre son equivalentes, pero no al revés.`
        ],
        ampliado: [
          r`Un conjunto con $k$ elementos tiene $2^k$ subconjuntos y $2^k - 1$ subconjuntos propios.`,
          r`Para conjuntos infinitos, la equivalencia se define con una **correspondencia biunívoca** (función biyectiva): $\mathbb{N}$ y los números pares son equivalentes mediante $n \mapsto 2n$, aunque uno contenga al otro.`
        ]
      },
      easy: [
        r`Igualdad: dos listas de invitados con exactamente las mismas personas. Equivalencia: dos equipos con el mismo número de jugadores, aunque sean personas distintas. Inclusión: todos los de tu grupo de amigos están en tu curso.`
      ],
      examples: [
        {
          title: r`Analizar relaciones`,
          data: [r`$A = \{x \in \mathbb{N} \mid x \text{ divide a } 6\}$`, r`$B = \{1, 2, 3, 6\}$`, r`$C = \{2, 4, 6, 8\}$`],
          theory: r`Igualdad: mismos elementos. Equivalencia: mismo cardinal. Inclusión: todos los elementos de uno están en el otro.`,
          steps: [r`Divisores de 6: $A = \{1, 2, 3, 6\}$`, r`$A$ y $B$ tienen los mismos elementos → $A = B$`, r`$n(A) = 4 = n(C)$ → $A$ y $C$ son equivalentes`, r`$1 \in A$ pero $1 \notin C$ → $A \not\subseteq C$`],
          result: r`$A = B$; $A$ equivalente a $C$; $A \not\subseteq C$`,
          interpretation: r`La equivalencia solo compara cantidades, no elementos.`,
          check: r`$A \subseteq B$ y $B \subseteq A$ ✓`
        }
      ],
      glossary: [
        { term: 'Subconjunto', def: r`$A \subseteq B$: todo elemento de $A$ pertenece a $B$.` },
        { term: 'Conjuntos equivalentes', def: r`Conjuntos con el mismo cardinal (coordinables).` },
        { term: 'Conjuntos disjuntos', def: r`Conjuntos sin elementos en común.` }
      ],
      labs: [{ labId: 'venn', preset: 'inclusion', label: 'Ver inclusión en el diagrama de Venn' }]
    },
    {
      id: 'alg-2-3',
      title: 'Operaciones con conjuntos',
      source: src('2.3'),
      summary: r`**Unión**, **intersección**, **diferencia**, **diferencia simétrica** y **complemento** producen nuevos conjuntos; los diagramas de Venn los representan como regiones sombreadas.`,
      levels: {
        basico: [
          r`**Unión** $A \cup B = \{x \mid x \in A \lor x \in B\}$: elementos que están en $A$, en $B$ o en ambos.`,
          r`**Intersección** $A \cap B = \{x \mid x \in A \land x \in B\}$: elementos comunes.`,
          r`**Diferencia** $A - B = \{x \mid x \in A \land x \notin B\}$: están en $A$ pero no en $B$. **Complemento** $A' = A^c = U - A$: lo que falta a $A$ para ser $U$.`,
          r`**Diferencia simétrica** $A \triangle B = (A - B) \cup (B - A)$: elementos que están en uno solo de los dos.`
        ],
        intermedio: [
          r`Las operaciones de conjuntos siguen las mismas leyes que la lógica: $\cup \leftrightarrow \lor$, $\cap \leftrightarrow \land$, complemento $\leftrightarrow \neg$. Por eso también hay **leyes de De Morgan**: $(A \cup B)' = A' \cap B'$ y $(A \cap B)' = A' \cup B'$.`,
          r`Identidades útiles: $A - B = A \cap B'$; $A \triangle B = (A \cup B) - (A \cap B)$; $A \cup A' = U$; $A \cap A' = \varnothing$.`,
          r`**Cardinal de la unión** (principio de inclusión–exclusión): $n(A \cup B) = n(A) + n(B) - n(A \cap B)$. Para tres conjuntos: $n(A \cup B \cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(A\cap C) - n(B \cap C) + n(A \cap B \cap C)$.`
        ],
        ampliado: [
          r`**Problemas de conteo**: se llena el diagrama de Venn **de adentro hacia afuera**: primero la intersección de todos, luego las intersecciones de dos, luego las regiones de un solo conjunto y por último la región exterior.`,
          r`Ejemplo de enunciado: «De 50 aspirantes, 30 estudian Química, 25 Álgebra y 10 ambas». Solo Química: $30 - 10 = 20$; solo Álgebra: $25 - 10 = 15$; al menos una: $20 + 15 + 10 = 45$; ninguna: $50 - 45 = 5$.`
        ]
      },
      easy: [
        r`Unión = juntar dos grupos de amigos en una fiesta (sin contar dos veces a quien está en ambos). Intersección = los amigos en común. Diferencia = los de tu grupo que no conocen al otro grupo. Complemento = todos los demás del colegio.`
      ],
      examples: [
        {
          title: r`Problema de cardinales con Venn`,
          data: [r`$n(U) = 50$`, r`$n(Q) = 30$, $n(A) = 25$`, r`$n(Q \cap A) = 10$`],
          theory: r`$n(Q \cup A) = n(Q) + n(A) - n(Q \cap A)$; los que no estudian ninguna: $n(U) - n(Q \cup A)$.`,
          steps: [r`Solo Química: $n(Q - A) = 30 - 10 = 20$`, r`Solo Álgebra: $n(A - Q) = 25 - 10 = 15$`, r`$n(Q \cup A) = 30 + 25 - 10 = 45$`, r`Ninguna: $50 - 45 = 5$`],
          result: r`45 estudian al menos una materia y 5 ninguna; $n(Q \triangle A) = 35$.`,
          interpretation: r`Se resta la intersección porque al sumar $n(Q) + n(A)$ esas 10 personas se cuentan dos veces.`,
          check: r`Regiones: $20 + 10 + 15 + 5 = 50 = n(U)$ ✓`
        }
      ],
      glossary: [
        { term: 'Unión', def: r`$A \cup B$: elementos de $A$ o de $B$.` },
        { term: 'Intersección', def: r`$A \cap B$: elementos comunes a $A$ y $B$.` },
        { term: 'Diferencia', def: r`$A - B$: elementos de $A$ que no están en $B$.` },
        { term: 'Diferencia simétrica', def: r`$A \triangle B$: elementos que están en exactamente uno de los dos conjuntos.` },
        { term: 'Complemento', def: r`$A' = U - A$.` }
      ],
      labs: [{ labId: 'venn', label: 'Diagramas de Venn interactivos' }],
      generator: 'set-ops',
      pitfalls: [r`Sumar $n(A) + n(B)$ para la unión sin restar la intersección.`, r`Confundir $A - B$ con $B - A$: la diferencia no es conmutativa.`]
    }
  ]
};

export const ALG_U3: Unit = {
  id: 'alg-3',
  subject: 'algebra',
  number: 3,
  title: 'Operaciones con números reales',
  source: src('3'),
  topics: [
    {
      id: 'alg-3-1',
      title: 'Axiomas de cuerpo de los números reales; axiomas de identidad',
      source: src('3.1'),
      summary: r`Los números reales con la suma y el producto forman un **cuerpo**: cumplen clausura, conmutatividad, asociatividad, existencia de neutros e inversos y distributividad. Los **axiomas de identidad (igualdad)** dicen cómo se manipula el signo $=$.`,
      levels: {
        basico: [
          r`Para todo $a, b, c \in \mathbb{R}$: **Clausura**: $a + b \in \mathbb{R}$, $ab \in \mathbb{R}$. **Conmutativa**: $a + b = b + a$, $ab = ba$. **Asociativa**: $(a + b) + c = a + (b + c)$, $(ab)c = a(bc)$.`,
          r`**Neutros**: $a + 0 = a$ (el 0 es neutro aditivo) y $a \cdot 1 = a$ (el 1 es neutro multiplicativo). **Inversos**: $a + (-a) = 0$ (opuesto) y, si $a \neq 0$, $a \cdot a^{-1} = 1$ con $a^{-1} = \tfrac{1}{a}$ (recíproco).`,
          r`**Distributiva**: $a(b + c) = ab + ac$. Es el axioma que conecta la suma con el producto.`
        ],
        intermedio: [
          r`**Axiomas de identidad (igualdad)**: reflexiva ($a = a$), simétrica (si $a = b$ entonces $b = a$), transitiva (si $a = b$ y $b = c$ entonces $a = c$). **Uniformidad**: si $a = b$, entonces $a + c = b + c$ y $ac = bc$. Gracias a ellos se puede «hacer lo mismo a ambos lados» de una ecuación.`,
          r`**Cancelativa** (consecuencia): si $a + c = b + c$ entonces $a = b$; si $ac = bc$ y $c \neq 0$ entonces $a = b$.`,
          r`El 0 no tiene recíproco: $\tfrac{1}{0}$ no existe. Por eso la división entre cero no está definida.`
        ],
        ampliado: [
          r`Teoremas que se deducen de los axiomas: $a \cdot 0 = 0$; $-(-a) = a$; $(-a)b = -(ab)$; $(-a)(-b) = ab$; si $ab = 0$ entonces $a = 0$ o $b = 0$ (base de la resolución de ecuaciones por factorización).`,
          r`Demostración de $a \cdot 0 = 0$: $a\cdot 0 = a(0 + 0) = a\cdot 0 + a \cdot 0$ (neutro y distributiva). Sumando $-(a \cdot 0)$ a ambos lados (uniformidad): $0 = a \cdot 0$.`,
          r`La **resta** y la **división** se definen con los inversos: $a - b = a + (-b)$ y $\tfrac{a}{b} = a \cdot b^{-1}$ ($b \neq 0$). Por eso no son conmutativas ni asociativas.`
        ]
      },
      easy: [
        r`Los axiomas son las «reglas del juego» de los números. Por ejemplo, la conmutativa dice que $3 + 5$ y $5 + 3$ dan lo mismo, igual que da lo mismo ponerte primero el zapato izquierdo o el derecho.`,
        r`Los axiomas de igualdad son como una balanza: si está equilibrada y pones el mismo peso en ambos platos, sigue equilibrada.`
      ],
      examples: [
        {
          title: r`Resolver $3x - 7 = 11$ justificando cada paso`,
          data: [r`Ecuación: $3x - 7 = 11$`],
          theory: r`Uniformidad de la igualdad, inverso aditivo, inverso multiplicativo y neutros.`,
          steps: [r`Uniformidad (sumar 7): $3x - 7 + 7 = 11 + 7$`, r`Inverso aditivo y neutro: $3x + 0 = 18 \Rightarrow 3x = 18$`, r`Uniformidad (multiplicar por $\tfrac{1}{3}$): $\tfrac{1}{3}(3x) = \tfrac{1}{3}\cdot 18$`, r`Asociativa, inverso multiplicativo y neutro: $1 \cdot x = 6 \Rightarrow x = 6$`],
          result: r`$x = 6$`,
          interpretation: r`Cada paso «despejar» es en realidad la aplicación de un axioma.`,
          check: r`$3(6) - 7 = 18 - 7 = 11$ ✓`
        }
      ],
      glossary: [
        { term: 'Cuerpo', def: r`Conjunto con dos operaciones que cumplen clausura, conmutativa, asociativa, neutros, inversos y distributiva.` },
        { term: 'Neutro', def: r`Elemento que no cambia al operar: 0 en la suma, 1 en el producto.` },
        { term: 'Opuesto', def: r`Inverso aditivo de $a$: $-a$, con $a + (-a) = 0$.` },
        { term: 'Recíproco', def: r`Inverso multiplicativo de $a \neq 0$: $\tfrac{1}{a}$.` },
        { term: 'Uniformidad', def: r`Si $a = b$, al sumar o multiplicar ambos lados por lo mismo se mantiene la igualdad.` }
      ],
      labs: [{ labId: 'recta', label: 'Recta real' }]
    },
    {
      id: 'alg-3-2',
      title: 'Sucesiones, progresiones aritméticas y geométricas',
      source: src('3.2'),
      summary: r`Una **sucesión** es una lista ordenada de números $a_1, a_2, a_3, \dots$. En una **progresión aritmética** se suma una diferencia constante $d$; en una **geométrica** se multiplica por una razón constante $r$.`,
      levels: {
        basico: [
          r`Una sucesión puede darse por su **término general** (fórmula de $a_n$), por ejemplo $a_n = 2n + 1$: $3, 5, 7, 9, \dots$`,
          r`**Progresión aritmética (PA)**: $a_{n+1} = a_n + d$. Término general: $a_n = a_1 + (n - 1)d$. Ejemplo: $5, 8, 11, 14, \dots$ con $d = 3$.`,
          r`**Progresión geométrica (PG)**: $a_{n+1} = a_n \cdot r$. Término general: $a_n = a_1 \, r^{n-1}$. Ejemplo: $3, 6, 12, 24, \dots$ con $r = 2$.`
        ],
        intermedio: [
          r`**Suma de una PA**: $S_n = \dfrac{n(a_1 + a_n)}{2} = \dfrac{n[2a_1 + (n-1)d]}{2}$. Truco de Gauss: $1 + 2 + \dots + 100 = \tfrac{100 \cdot 101}{2} = 5050$.`,
          r`**Suma de una PG** ($r \neq 1$): $S_n = a_1\dfrac{r^n - 1}{r - 1}$. Si $|r| < 1$, la suma infinita converge: $S_\infty = \dfrac{a_1}{1 - r}$.`,
          r`**Términos medios**: en una PA, cada término es la media aritmética de sus vecinos: $a_n = \tfrac{a_{n-1} + a_{n+1}}{2}$. En una PG con términos positivos, la media geométrica: $a_n = \sqrt{a_{n-1}\,a_{n+1}}$.`
        ],
        ampliado: [
          r`**Interpolar** $k$ medios aritméticos entre $a$ y $b$: se forma una PA de $k + 2$ términos, así que $d = \dfrac{b - a}{k + 1}$. Para medios geométricos: $r = \sqrt[k+1]{b/a}$.`,
          r`Aplicación en ciencias de la vida: el crecimiento de bacterias que se duplican cada ciclo es una PG ($N_n = N_0 \cdot 2^n$); una dosis que aumenta 5 mg cada día es una PA.`,
          r`Una PA es **creciente** si $d > 0$ y decreciente si $d < 0$. Una PG con $r > 1$ y $a_1 > 0$ crece; con $0 < r < 1$ decrece; con $r < 0$ alterna signos.`
        ]
      },
      easy: [
        r`PA: subir una escalera donde cada escalón mide lo mismo (siempre sumas el mismo número). PG: un rumor que cada persona cuenta a 2 más (siempre multiplicas).`
      ],
      examples: [
        {
          title: r`Término y suma de una PA`,
          data: [r`$a_1 = 4$`, r`$d = 3$`, r`$n = 20$`],
          theory: r`$a_n = a_1 + (n-1)d$; $S_n = \tfrac{n(a_1 + a_n)}{2}$`,
          steps: [r`$a_{20} = 4 + 19\cdot 3 = 61$`, r`$S_{20} = \tfrac{20(4 + 61)}{2} = 10 \cdot 65 = 650$`],
          result: r`$a_{20} = 61$; $S_{20} = 650$`,
          interpretation: r`El vigésimo término es 61 y la suma de los veinte primeros es 650.`,
          check: r`Con la otra fórmula: $S_{20} = \tfrac{20[2(4) + 19(3)]}{2} = 10 \cdot 65 = 650$ ✓`
        },
        {
          title: r`Crecimiento bacteriano (PG)`,
          data: [r`$N_0 = 500$ bacterias`, r`Se duplican cada hora`, r`¿Cuántas hay a las 6 horas?`],
          theory: r`PG con $a_1 = 500$ (hora 0) y $r = 2$: tras $t$ horas, $N = 500 \cdot 2^t$.`,
          steps: [r`$N(6) = 500 \cdot 2^6$`, r`$2^6 = 64$`, r`$N(6) = 500 \cdot 64 = 32\,000$`],
          result: r`32 000 bacterias`,
          interpretation: r`El crecimiento geométrico es muy rápido: en 6 horas la población se multiplica por 64.`,
          check: r`500, 1000, 2000, 4000, 8000, 16 000, 32 000 (7 valores: horas 0 a 6) ✓`
        }
      ],
      glossary: [
        { term: 'Sucesión', def: r`Función de $\mathbb{N}$ en $\mathbb{R}$: una lista ordenada $a_1, a_2, a_3, \ldots$` },
        { term: 'Diferencia (d)', def: r`En una PA, $d = a_{n+1} - a_n$ (constante).` },
        { term: 'Razón (r)', def: r`En una PG, $r = a_{n+1}/a_n$ (constante).` },
        { term: 'Serie', def: r`Suma de los términos de una sucesión, $S_n$.` }
      ],
      labs: [{ labId: 'sucesiones', label: 'Progresiones con parámetros' }],
      generator: 'arith-seq'
    },
    {
      id: 'alg-3-3',
      title: 'Axiomas de orden de los números reales; intervalos',
      source: src('3.3'),
      summary: r`Los **axiomas de orden** permiten comparar reales ($<$, $>$) y resolver **inecuaciones**. Los **intervalos** son tramos de la recta real.`,
      levels: {
        basico: [
          r`**Tricotomía**: para $a, b$ reales se cumple una y solo una: $a < b$, $a = b$ o $a > b$. **Transitiva**: si $a < b$ y $b < c$, entonces $a < c$.`,
          r`**Monotonía de la suma**: si $a < b$, entonces $a + c < b + c$. **Monotonía del producto**: si $a < b$ y $c > 0$, entonces $ac < bc$; pero si $c < 0$, **se invierte**: $ac > bc$.`,
          r`Intervalos: abierto $(a, b) = \{x \mid a < x < b\}$; cerrado $[a, b] = \{x \mid a \le x \le b\}$; semiabiertos $[a, b)$ y $(a, b]$; infinitos $(a, +\infty)$, $(-\infty, b]$, etc. Con $\infty$ siempre se usa paréntesis.`
        ],
        intermedio: [
          r`En la recta: un punto **relleno** (●) indica que el extremo pertenece al intervalo (cerrado); un punto **vacío** (○) indica que no pertenece (abierto).`,
          r`Inecuación lineal: $-2x + 5 > 1 \Rightarrow -2x > -4 \Rightarrow x < 2$ (se invirtió al dividir entre $-2$). Solución: $(-\infty, 2)$.`,
          r`Operaciones con intervalos: son conjuntos, así que se pueden unir, intersecar o restar. $[1, 5) \cap (3, 8] = (3, 5)$; $[1, 5) \cup (3, 8] = [1, 8]$.`
        ],
        ampliado: [
          r`**Valor absoluto e intervalos**: $|x - a| < r \iff a - r < x < a + r$ (intervalo centrado en $a$ de radio $r$). $|x - a| > r \iff x < a - r \lor x > a + r$.`,
          r`Inecuaciones cuadráticas: se hallan las raíces y se analiza el signo por intervalos. $x^2 - x - 6 \le 0 \iff (x - 3)(x + 2) \le 0 \iff x \in [-2, 3]$.`,
          r`Propiedades adicionales: si $0 < a < b$, entonces $\tfrac{1}{a} > \tfrac{1}{b}$ y $a^2 < b^2$; para todo real, $a^2 \ge 0$.`
        ]
      },
      easy: [
        r`Un intervalo es como un rango de edades para una actividad: «de 12 a 15 años» incluye a los de 12 y 15 (cerrado). «Mayores de 18» no incluye a los de 18 justos (abierto).`,
        r`Multiplicar por un negativo es como mirarse al espejo: lo que estaba a la izquierda pasa a la derecha, por eso el signo $<$ se voltea.`
      ],
      examples: [
        {
          title: r`Resolver $\dfrac{3 - x}{2} \ge x - 3$`,
          data: [r`Inecuación lineal en $x$`],
          theory: r`Monotonía de la suma y del producto (se invierte si se multiplica por un negativo).`,
          steps: [r`Multiplica por 2 (positivo, no cambia): $3 - x \ge 2x - 6$`, r`Suma $x + 6$: $9 \ge 3x$`, r`Divide entre 3: $3 \ge x$, es decir $x \le 3$`],
          result: r`$x \in (-\infty, 3]$`,
          interpretation: r`Todo número menor o igual que 3 cumple la desigualdad.`,
          check: r`Con $x = 3$: $\tfrac{0}{2} = 0 \ge 0$ ✓. Con $x = 4$: $-\tfrac{1}{2} \ge 1$ ✗ (correcto que no esté).`
        }
      ],
      glossary: [
        { term: 'Intervalo abierto', def: r`No incluye sus extremos: $(a, b)$.` },
        { term: 'Intervalo cerrado', def: r`Incluye sus extremos: $[a, b]$.` },
        { term: 'Tricotomía', def: r`Entre dos reales se cumple exactamente una relación: $<$, $=$ o $>$.` },
        { term: 'Inecuación', def: r`Desigualdad con incógnita; su solución suele ser un intervalo o unión de intervalos.` }
      ],
      labs: [{ labId: 'recta', label: 'Recta real e intervalos' }],
      generator: 'intervals',
      pitfalls: [r`Olvidar invertir la desigualdad al multiplicar o dividir por un número negativo.`, r`Escribir $[a, \infty]$: el infinito nunca es un extremo cerrado.`]
    }
  ]
};
