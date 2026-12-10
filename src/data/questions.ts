import type { Question } from './types';

const r = String.raw;

// Preguntas introductorias de selección múltiple: 4 opciones, una sola correcta, con justificación.
// Las respuestas numéricas se verifican con los motores locales en tests/content.test.ts.
export const QUESTIONS: Question[] = [
  // ---------------- Álgebra U1: Lógica
  {
    id: 'q-alg1-1',
    unitId: 'alg-1',
    topicId: 'alg-1-1',
    prompt: r`Si $p$ es verdadera y $q$ es falsa, ¿cuál es el valor de $p \rightarrow q$?`,
    options: [r`Verdadero`, r`Falso`, r`Depende de $r$`, r`No se puede determinar`],
    correct: 1,
    explanation: r`El condicional solo es falso cuando el antecedente es V y el consecuente es F: $V \rightarrow F = F$.`,
    feedback: [r`Revisa: es el único caso en que el condicional es falso.`, '', r`No aparece $r$ en la proposición.`, r`Con los valores de $p$ y $q$ basta para decidir.`]
  },
  {
    id: 'q-alg1-2',
    unitId: 'alg-1',
    topicId: 'alg-1-2',
    prompt: r`¿Cuál de las siguientes proposiciones es una tautología?`,
    options: [r`$p \land \neg p$`, r`$p \rightarrow q$`, r`$p \lor \neg p$`, r`$p \veebar p$`],
    correct: 2,
    explanation: r`$p \lor \neg p$ es V en todas las filas (ley del tercero excluido). $p \land \neg p$ y $p \veebar p$ son contradicciones; $p \rightarrow q$ es contingencia.`,
    feedback: [r`Es siempre falsa: contradicción.`, r`Es falsa cuando $p = V$, $q = F$: contingencia.`, '', r`Una proposición nunca difiere de sí misma: siempre F.`]
  },
  {
    id: 'q-alg1-3',
    unitId: 'alg-1',
    topicId: 'alg-1-3',
    prompt: r`Según las leyes de De Morgan, $\neg(p \land q)$ es equivalente a:`,
    options: [r`$\neg p \land \neg q$`, r`$\neg p \lor \neg q$`, r`$p \lor q$`, r`$\neg p \rightarrow q$`],
    correct: 1,
    explanation: r`Al negar una conjunción se cambia $\land$ por $\lor$ y se niega cada componente: $\neg(p \land q) \equiv \neg p \lor \neg q$.`,
    feedback: [r`Eso es $\neg(p \lor q)$.`, '', r`Falta negar los componentes.`, r`$\neg p \rightarrow q \equiv p \lor q$, no es lo pedido.`]
  },
  // ---------------- Álgebra U2: Conjuntos
  {
    id: 'q-alg2-1',
    unitId: 'alg-2',
    topicId: 'alg-2-3',
    prompt: r`Si $A = \{1, 2, 3, 4\}$ y $B = \{3, 4, 5\}$, ¿cuál es $A \triangle B$?`,
    options: [r`$\{3, 4\}$`, r`$\{1, 2\}$`, r`$\{1, 2, 5\}$`, r`$\{1, 2, 3, 4, 5\}$`],
    correct: 2,
    explanation: r`La diferencia simétrica tiene los elementos que están en uno solo de los conjuntos: $(A - B) \cup (B - A) = \{1, 2\} \cup \{5\} = \{1, 2, 5\}$.`,
    feedback: [r`Esa es la intersección.`, r`Esa es solo $A - B$; falta $B - A$.`, '', r`Esa es la unión.`]
  },
  {
    id: 'q-alg2-2',
    unitId: 'alg-2',
    topicId: 'alg-2-3',
    prompt: r`En un grupo, 30 estudian Química, 25 Álgebra y 10 ambas. ¿Cuántos estudian al menos una de las dos?`,
    options: [r`55`, r`45`, r`35`, r`40`],
    correct: 1,
    explanation: r`$n(Q \cup A) = n(Q) + n(A) - n(Q \cap A) = 30 + 25 - 10 = 45$.`,
    feedback: [r`Contaste dos veces a quienes estudian ambas.`, '', r`Eso es la diferencia simétrica (solo una).`, r`Revisa la fórmula de inclusión–exclusión.`]
  },
  {
    id: 'q-alg2-3',
    unitId: 'alg-2',
    topicId: 'alg-2-2',
    prompt: r`¿Cuántos subconjuntos tiene $A = \{a, b, c\}$?`,
    options: [r`3`, r`6`, r`7`, r`8`],
    correct: 3,
    explanation: r`Un conjunto de $k$ elementos tiene $2^k$ subconjuntos: $2^3 = 8$ (incluidos $\varnothing$ y $A$).`,
    feedback: [r`Esos son solo los unitarios.`, r`Revisa: la cantidad es una potencia de 2.`, r`7 son los subconjuntos propios.`, '']
  },
  // ---------------- Álgebra U3: Reales
  {
    id: 'q-alg3-1',
    unitId: 'alg-3',
    topicId: 'alg-3-2',
    prompt: r`En una progresión aritmética, $a_1 = 4$ y $d = 3$. ¿Cuánto vale $a_{20}$?`,
    options: [r`60`, r`61`, r`64`, r`57`],
    correct: 1,
    explanation: r`$a_n = a_1 + (n - 1)d = 4 + 19 \cdot 3 = 61$.`,
    feedback: [r`Recuerda que se multiplica $d$ por $n - 1$, no por $n$, y luego se suma $a_1$.`, '', r`Usaste $n$ en lugar de $n - 1$.`, r`Revisa la suma con $a_1$.`]
  },
  {
    id: 'q-alg3-2',
    unitId: 'alg-3',
    topicId: 'alg-3-3',
    prompt: r`La solución de $-2x + 5 > 1$ es:`,
    options: [r`$x > 2$`, r`$x < 2$`, r`$x > -2$`, r`$x < -3$`],
    correct: 1,
    explanation: r`$-2x > -4$; al dividir entre $-2$ (negativo) se invierte la desigualdad: $x < 2$. Intervalo $(-\infty, 2)$.`,
    feedback: [r`Olvidaste invertir la desigualdad al dividir entre un negativo.`, '', r`Revisa el signo del 4.`, r`Revisa la resta $1 - 5$.`]
  },
  {
    id: 'q-alg3-3',
    unitId: 'alg-3',
    topicId: 'alg-3-1',
    prompt: r`¿Qué axioma de cuerpo se usa en $a(b + c) = ab + ac$?`,
    options: [r`Conmutativo`, r`Asociativo`, r`Distributivo`, r`Elemento neutro`],
    correct: 2,
    explanation: r`La propiedad distributiva relaciona el producto con la suma: $a(b + c) = ab + ac$.`,
    feedback: [r`La conmutativa cambia el orden: $ab = ba$.`, r`La asociativa cambia la agrupación.`, '', r`El neutro es 0 en la suma y 1 en el producto.`]
  },
  // ---------------- Álgebra U4: Funciones algebraicas
  {
    id: 'q-alg4-1',
    unitId: 'alg-4',
    topicId: 'alg-4-1',
    prompt: r`¿Cuál es el dominio de $f(x) = \sqrt{x - 3}$?`,
    options: [r`$\mathbb{R}$`, r`$(3, +\infty)$`, r`$[3, +\infty)$`, r`$(-\infty, 3]$`],
    correct: 2,
    explanation: r`El radicando de una raíz cuadrada debe ser $\ge 0$: $x - 3 \ge 0 \Rightarrow x \ge 3$. Se incluye el 3 porque $\sqrt{0} = 0$ existe.`,
    feedback: [r`La raíz cuadrada de un negativo no es real.`, r`$x = 3$ sí pertenece: $\sqrt{0} = 0$.`, '', r`El signo de la desigualdad está invertido.`]
  },
  {
    id: 'q-alg4-2',
    unitId: 'alg-4',
    topicId: 'alg-4-3',
    prompt: r`El vértice de la parábola $f(x) = x^2 - 6x + 5$ es:`,
    options: [r`$(3, -4)$`, r`$(-3, 32)$`, r`$(3, 4)$`, r`$(6, 5)$`],
    correct: 0,
    explanation: r`$h = -\tfrac{b}{2a} = -\tfrac{-6}{2} = 3$ y $k = f(3) = 9 - 18 + 5 = -4$.`,
    feedback: ['', r`Revisa el signo: $h = -b/(2a)$ con $b = -6$.`, r`Revisa el cálculo de $f(3)$.`, r`El vértice no se lee directamente de los coeficientes.`]
  },
  {
    id: 'q-alg4-3',
    unitId: 'alg-4',
    topicId: 'alg-4-6',
    prompt: r`¿Cuál de estas funciones es impar?`,
    options: [r`$f(x) = x^2 + 1$`, r`$f(x) = |x|$`, r`$f(x) = x^3 - x$`, r`$f(x) = x + 1$`],
    correct: 2,
    explanation: r`$f(-x) = (-x)^3 - (-x) = -x^3 + x = -(x^3 - x) = -f(x)$: es impar.`,
    feedback: [r`Es par: $f(-x) = f(x)$.`, r`Es par.`, '', r`No es par ni impar: $f(-1) = 0$ y $f(1) = 2$.`]
  },
  {
    id: 'q-alg4-4',
    unitId: 'alg-4',
    topicId: 'alg-4-4',
    prompt: r`Si $f(x) = x^2$ y $g(x) = x + 1$, ¿cuánto vale $(f \circ g)(2)$?`,
    options: [r`5`, r`9`, r`6`, r`4`],
    correct: 1,
    explanation: r`$(f \circ g)(2) = f(g(2)) = f(3) = 9$. Primero se aplica $g$ y luego $f$.`,
    feedback: [r`Eso es $(g \circ f)(2) = g(4) = 5$.`, '', r`No se multiplican las funciones.`, r`Calculaste solo $f(2)$.`]
  },
  // ---------------- Álgebra U5: Trigonometría
  {
    id: 'q-alg5-1',
    unitId: 'alg-5',
    topicId: 'alg-5-2',
    prompt: r`¿Cuál es el valor exacto de $\operatorname{sen}210^\circ$?`,
    options: [r`$\tfrac{1}{2}$`, r`$-\tfrac{1}{2}$`, r`$-\tfrac{\sqrt{3}}{2}$`, r`$\tfrac{\sqrt{3}}{2}$`],
    correct: 1,
    explanation: r`$210^\circ$ está en el III cuadrante (seno negativo) y su ángulo de referencia es $30^\circ$: $\operatorname{sen}210^\circ = -\operatorname{sen}30^\circ = -\tfrac{1}{2}$.`,
    feedback: [r`En el III cuadrante el seno es negativo.`, '', r`Ese es $\cos 210^\circ$.`, r`Revisa el signo y el ángulo de referencia.`]
  },
  {
    id: 'q-alg5-2',
    unitId: 'alg-5',
    topicId: 'alg-5-3',
    prompt: r`¿Cuál es el período de $y = \tan x$?`,
    options: [r`$2\pi$`, r`$\pi$`, r`$\tfrac{\pi}{2}$`, r`$4\pi$`],
    correct: 1,
    explanation: r`$\tan(x + \pi) = \tfrac{-\operatorname{sen}x}{-\cos x} = \tan x$, y no hay período positivo menor: el período es $\pi$.`,
    feedback: [r`Ese es el período de seno y coseno.`, '', r`Revisa con $\tan 0 = 0$ y $\tan\tfrac{\pi}{2}$, que no existe.`, r`Es múltiplo del período, pero no el menor.`]
  },
  {
    id: 'q-alg5-3',
    unitId: 'alg-5',
    topicId: 'alg-5-e',
    prompt: r`¿Cuántas soluciones tiene $\operatorname{sen}x = \tfrac{1}{2}$ en $[0, 2\pi)$?`,
    options: [r`Ninguna`, r`Una`, r`Dos`, r`Infinitas`],
    correct: 2,
    explanation: r`$x = \tfrac{\pi}{6}$ (I cuadrante) y $x = \tfrac{5\pi}{6}$ (II cuadrante), donde el seno es positivo.`,
    feedback: [r`$\tfrac{1}{2}$ está en el rango del seno.`, r`Falta la solución del II cuadrante.`, '', r`En $[0, 2\pi)$ solo hay una vuelta.`]
  },
  {
    id: 'q-alg5-4',
    unitId: 'alg-5',
    topicId: 'alg-5-r',
    prompt: r`En un triángulo rectángulo, los catetos miden 6 y 8. ¿Cuánto mide la hipotenusa?`,
    options: [r`10`, r`14`, r`12`, r`$\sqrt{28}$`],
    correct: 0,
    explanation: r`$c = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
    feedback: ['', r`No se suman los catetos.`, r`Revisa el teorema de Pitágoras.`, r`Revisa: se suman los cuadrados.`]
  },
  // ---------------- Álgebra U6: Exponencial y logarítmica
  {
    id: 'q-alg6-1',
    unitId: 'alg-6',
    topicId: 'alg-6-1',
    prompt: r`¿Cuánto vale $\log_2 32$?`,
    options: [r`4`, r`5`, r`16`, r`6`],
    correct: 1,
    explanation: r`$\log_2 32 = 5$ porque $2^5 = 32$.`,
    feedback: [r`$2^4 = 16$.`, '', r`El logaritmo es un exponente, no una división.`, r`$2^6 = 64$.`]
  },
  {
    id: 'q-alg6-2',
    unitId: 'alg-6',
    topicId: 'alg-6-2',
    prompt: r`La solución de $\log_3(x - 1) = 2$ es:`,
    options: [r`$x = 7$`, r`$x = 9$`, r`$x = 10$`, r`$x = 5$`],
    correct: 2,
    explanation: r`$x - 1 = 3^2 = 9 \Rightarrow x = 10$, que cumple el dominio $x > 1$.`,
    feedback: [r`Revisa: $3^2 = 9$, no 6.`, r`Falta sumar el 1.`, '', r`Revisa la forma exponencial.`]
  },
  {
    id: 'q-alg6-3',
    unitId: 'alg-6',
    topicId: 'alg-6-1',
    prompt: r`¿Cuál es el dominio de $f(x) = \ln(x + 4)$?`,
    options: [r`$(-4, +\infty)$`, r`$[-4, +\infty)$`, r`$(4, +\infty)$`, r`$\mathbb{R}$`],
    correct: 0,
    explanation: r`El argumento del logaritmo debe ser positivo: $x + 4 > 0 \Rightarrow x > -4$. El $-4$ no se incluye porque $\ln 0$ no existe.`,
    feedback: ['', r`$\ln 0$ no está definido.`, r`Revisa el signo.`, r`El logaritmo no acepta argumentos $\le 0$.`]
  },
  // ---------------- Química U1
  {
    id: 'q-qui1-1',
    unitId: 'qui-1',
    topicId: 'qui-1-1',
    prompt: r`¿Cuál de los siguientes es un cambio químico?`,
    options: [r`Fundir hielo`, r`Disolver sal en agua`, r`Oxidación de un clavo de hierro`, r`Evaporar alcohol`],
    correct: 2,
    explanation: r`La oxidación forma una sustancia nueva (óxido de hierro). Los demás son cambios físicos: la sustancia sigue siendo la misma.`,
    feedback: [r`Es un cambio de estado (físico).`, r`La sal se recupera al evaporar el agua (físico).`, '', r`Es un cambio de estado (físico).`]
  },
  {
    id: 'q-qui1-2',
    unitId: 'qui-1',
    topicId: 'qui-1-3',
    prompt: r`¿Cuál es la distribución electrónica del oxígeno ($Z = 8$)?`,
    options: [r`$1s^2\,2s^2\,2p^4$`, r`$1s^2\,2s^2\,2p^6$`, r`$1s^2\,2p^6$`, r`$1s^2\,2s^4\,2p^2$`],
    correct: 0,
    explanation: r`8 electrones: $1s^2$ (2) + $2s^2$ (2) + $2p^4$ (4) = 8.`,
    feedback: ['', r`Eso suma 10 electrones (neón).`, r`Falta el subnivel 2s.`, r`El subnivel s admite máximo 2 electrones.`]
  },
  {
    id: 'q-qui1-3',
    unitId: 'qui-1',
    topicId: 'qui-1-4',
    prompt: r`¿Cuál es la masa molar del agua, $\mathrm{H_2O}$? (H = 1.008, O = 15.999)`,
    options: [r`17.007 g/mol`, r`18.015 g/mol`, r`16.999 g/mol`, r`20.015 g/mol`],
    correct: 1,
    explanation: r`$M = 2(1.008) + 15.999 = 18.015$ g/mol.`,
    feedback: [r`Hay dos átomos de hidrógeno.`, '', r`Revisa la suma.`, r`Revisa la cantidad de átomos.`]
  },
  {
    id: 'q-qui1-4',
    unitId: 'qui-1',
    topicId: 'qui-1-2',
    prompt: r`El paso directo de sólido a gas se llama:`,
    options: [r`Evaporación`, r`Condensación`, r`Sublimación`, r`Fusión`],
    correct: 2,
    explanation: r`La sublimación es el paso directo de sólido a gas, como el hielo seco ($\mathrm{CO_2}$ sólido).`,
    feedback: [r`La evaporación es de líquido a gas.`, r`La condensación es de gas a líquido.`, '', r`La fusión es de sólido a líquido.`]
  },
  // ---------------- Química U2
  {
    id: 'q-qui2-1',
    unitId: 'qui-2',
    topicId: 'qui-2-1',
    prompt: r`Un elemento con configuración $[\mathrm{Ne}]\,3s^2\,3p^5$ pertenece al:`,
    options: [r`Período 3, grupo 17`, r`Período 2, grupo 17`, r`Período 3, grupo 15`, r`Período 3, grupo 5`],
    correct: 0,
    explanation: r`El nivel más alto es $n = 3$ (período 3) y tiene $2 + 5 = 7$ electrones de valencia en bloque p (grupo 17). Es el cloro.`,
    feedback: ['', r`El nivel más alto ocupado es el 3.`, r`Cuenta todos los electrones de valencia: $3s^2 + 3p^5$.`, r`Los grupos del bloque p van del 13 al 18.`]
  },
  {
    id: 'q-qui2-2',
    unitId: 'qui-2',
    topicId: 'qui-2-4',
    prompt: r`Según la diferencia de electronegatividad, el enlace en el NaCl (Na 0.93; Cl 3.16) es:`,
    options: [r`Covalente apolar`, r`Covalente polar`, r`Iónico`, r`Metálico`],
    correct: 2,
    explanation: r`$\Delta EN = 3.16 - 0.93 = 2.23 \ge 1.7$: enlace predominantemente iónico (metal + no metal).`,
    feedback: [r`Eso requiere $\Delta EN < 0.4$.`, r`Eso corresponde a $0.4 \le \Delta EN < 1.7$.`, '', r`El enlace metálico se da entre metales.`]
  },
  {
    id: 'q-qui2-3',
    unitId: 'qui-2',
    topicId: 'qui-2-1',
    prompt: r`En la tabla periódica, la electronegatividad en general:`,
    options: [r`Aumenta hacia abajo en un grupo`, r`Aumenta hacia la derecha en un período`, r`Es igual en todo un período`, r`Es máxima en los metales alcalinos`],
    correct: 1,
    explanation: r`Aumenta hacia la derecha (mayor carga nuclear efectiva) y hacia arriba; el flúor es el más electronegativo.`,
    feedback: [r`Disminuye hacia abajo.`, '', r`Varía de forma periódica.`, r`Los alcalinos tienen las más bajas.`]
  },
  // ---------------- Química U3
  {
    id: 'q-qui3-1',
    unitId: 'qui-3',
    topicId: 'qui-3-1',
    prompt: r`¿Cuál es el nombre Stock de $\mathrm{Fe_2O_3}$?`,
    options: [r`Óxido de hierro(II)`, r`Óxido de hierro(III)`, r`Trióxido de hierro`, r`Óxido ferroso`],
    correct: 1,
    explanation: r`$2x + 3(-2) = 0 \Rightarrow x = +3$: óxido de hierro(III) (tradicional: óxido férrico; sistemático: trióxido de dihierro).`,
    feedback: [r`El hierro aquí tiene estado +3.`, '', r`Ese nombre olvida el «di» del hierro y no es Stock.`, r`«Ferroso» corresponde al +2.`]
  },
  {
    id: 'q-qui3-2',
    unitId: 'qui-3',
    topicId: 'qui-3-2',
    prompt: r`Un gas ocupa 6 L a 1 atm. A temperatura constante, ¿qué volumen ocupa a 3 atm?`,
    options: [r`18 L`, r`2 L`, r`3 L`, r`6 L`],
    correct: 1,
    explanation: r`Ley de Boyle: $P_1V_1 = P_2V_2 \Rightarrow V_2 = \tfrac{1 \cdot 6}{3} = 2$ L.`,
    feedback: [r`Presión y volumen son inversamente proporcionales.`, '', r`Revisa la división.`, r`El volumen cambia al cambiar la presión.`]
  },
  {
    id: 'q-qui3-3',
    unitId: 'qui-3',
    topicId: 'qui-3-2',
    prompt: r`En la ecuación $PV = nRT$, la temperatura debe expresarse en:`,
    options: [r`Grados Celsius`, r`Grados Fahrenheit`, r`Kelvin`, r`Cualquier escala`],
    correct: 2,
    explanation: r`Las leyes de los gases usan temperatura absoluta: $T(\text{K}) = t(^\circ\text{C}) + 273.15$.`,
    feedback: [r`Con Celsius, a 0 °C la ecuación daría volumen cero.`, r`No es una escala absoluta.`, '', r`Solo la escala absoluta es proporcional a la energía cinética.`]
  },
  {
    id: 'q-qui3-4',
    unitId: 'qui-3',
    topicId: 'qui-3-1',
    prompt: r`La fórmula del sulfato de aluminio es:`,
    options: [r`$\mathrm{AlSO_4}$`, r`$\mathrm{Al_3(SO_4)_2}$`, r`$\mathrm{Al_2(SO_4)_3}$`, r`$\mathrm{Al_2SO_4}$`],
    correct: 2,
    explanation: r`$\mathrm{Al^{3+}}$ y $\mathrm{SO_4^{2-}}$: se cruzan las cargas → $\mathrm{Al_2(SO_4)_3}$; $2(+3) + 3(-2) = 0$.`,
    feedback: [r`Cargas: $+3 - 2 \neq 0$.`, r`Cargas: $3(+3) + 2(-2) = 5 \neq 0$.`, '', r`Cargas: $2(+3) - 2 = 4 \neq 0$.`]
  },
  // ---------------- Química U4
  {
    id: 'q-qui4-1',
    unitId: 'qui-4',
    topicId: 'qui-4-1',
    prompt: r`Al balancear $a\,\mathrm{Fe} + b\,\mathrm{O_2} \to c\,\mathrm{Fe_2O_3}$ con enteros mínimos, los coeficientes son:`,
    options: [r`$2, 3, 1$`, r`$4, 3, 2$`, r`$2, 1, 1$`, r`$4, 6, 2$`],
    correct: 1,
    explanation: r`Fe: $a = 2c$; O: $2b = 3c$. Con $c = 2$: $a = 4$, $b = 3$. $\mathrm{4Fe + 3O_2 \to 2Fe_2O_3}$.`,
    feedback: [r`Con $b = 3$ hay 6 O a la izquierda y solo 3 a la derecha.`, '', r`El oxígeno no queda balanceado.`, r`El oxígeno queda 12 a 6.`]
  },
  {
    id: 'q-qui4-2',
    unitId: 'qui-4',
    topicId: 'qui-4-2',
    prompt: r`«En una reacción química, la masa total de los reactivos es igual a la de los productos» es la ley de:`,
    options: [r`Proust`, r`Dalton`, r`Lavoisier`, r`Richter`],
    correct: 2,
    explanation: r`Es la ley de conservación de la masa de Lavoisier.`,
    feedback: [r`Proust: proporciones definidas.`, r`Dalton: proporciones múltiples.`, '', r`Richter: proporciones recíprocas.`]
  },
  {
    id: 'q-qui4-3',
    unitId: 'qui-4',
    topicId: 'qui-4-3',
    prompt: r`En $\mathrm{2H_2 + O_2 \to 2H_2O}$, ¿cuántos moles de agua se forman con 3 mol de $\mathrm{O_2}$ (y $\mathrm{H_2}$ en exceso)?`,
    options: [r`3 mol`, r`6 mol`, r`1.5 mol`, r`2 mol`],
    correct: 1,
    explanation: r`Relación molar: $\tfrac{2\ \text{mol H}_2\text{O}}{1\ \text{mol O}_2}$. $3 \times 2 = 6$ mol de agua.`,
    feedback: [r`La relación $\mathrm{O_2 : H_2O}$ es $1 : 2$.`, '', r`Invertiste la relación molar.`, r`Ese es el coeficiente, no la cantidad pedida.`]
  }
];
