# Informe de pruebas — MedLab ESPE v1.0 (23-11-2026)

Todo lo que sigue se ejecutó de verdad en el entorno de nube y en GitHub Actions; no hay resultados simulados.

## 1. Pruebas unitarias y de contenido (Vitest) — 50/50 superadas

| Archivo | Qué verifica |
|---|---|
| `logic.test.ts` (7) | Tablas de los 7 conectivos (incluidos ↓ y ⊻), precedencia, tautología/contradicción/contingencia, 24 leyes como equivalencias, contraejemplos, errores de sintaxis |
| `sets.test.ts` (5) | Unión, intersección, diferencia, diferencia simétrica, complemento con elementos; regiones de Venn de 2 y 3 conjuntos; De Morgan; operaciones exactas entre intervalos (abiertos, cerrados, infinitos) |
| `expr.test.ts` (5) | Evaluación con valores conocidos, multiplicación implícita, raíces reales de índice impar, dominios (1/x, √x, ln x, tan x), raíces y raíz doble, dominios como intervalos, cortes de la gráfica en asíntotas y saltos de la parte entera |
| `trig.test.ts` (7) | Valores exactos de ángulos notables en los 4 cuadrantes, las seis funciones, triángulo 3-4-5, casos LLL/LAL/ALA, caso ambiguo (2 y 0 soluciones), desigualdad triangular, ecuaciones e inecuaciones en [0, 2π), 12 identidades verificadas numéricamente |
| `chem.test.ts` (16) | 118 elementos en posiciones únicas, suma de electrones = Z para los 118, Madelung y excepciones (Cr, Cu), números cuánticos, análisis de fórmulas e hidratos, masas molares (H₂O 18.015; CO₂ 44.009; NaCl 58.44; glucosa 180.156; H₂SO₄ 98.07), balanceo de 7 ecuaciones (incluida KMnO₄ + HCl), PV = nRT (22.41 L a CNPT), Boyle y Charles, conversión de unidades, gramos→gramos, reactivo limitante, fórmulas y nombres en los tres sistemas |
| `content.test.ts` (10) | 2 materias, 10 unidades (6 + 4), exactamente 35 subtemas con sus IDs; IDs únicos; procedencia; no se inventaron 2.2/2.3 de Química; los 4 apartados de trigonometría sin numeración fiable están marcados; cada tema con 3 niveles, ejemplos completos, glosario y > 1200 caracteres; **todas las fórmulas compilan en KaTeX**; laboratorios y generadores referenciados existen; ≥ 2 preguntas por unidad, 4 opciones distintas, una correcta; respuestas numéricas recalculadas con los motores; 14 generadores × 40 semillas reproducibles y con fórmulas válidas |

## 2. Pruebas de extremo a extremo (Playwright + Chromium, emulación iPhone 13) — 20/20 superadas

Inicio y barra inferior de 4 pestañas · navegación por las 10 unidades y apertura de los 35 temas sin errores de fórmula · niveles de explicación, los 6 botones del tutor y marcar completado (refleja 1/35 en Progreso) · pregunta de Álgebra (error → retroalimentación → reintento → justificación) · pregunta de Química · tabla de verdad (contrarrecíproca = tautología, 4 filas) · Venn A Δ B = {1, 2, 3, 6, 7} · función racional con asíntotas x = −1, y = 2 y paridad de x³ · dominio de √(x − 2) · círculo unitario a 30° · caso ambiguo con 2 triángulos · balanceo del propano · limitante O₂ · 22.41 L a CNPT · tabla periódica (Fe) y configuración · **los 19 laboratorios abren sin errores** · modo oscuro · **funcionamiento sin conexión** (tras la primera carga se cortó la red y se recargó: laboratorio y lección cargan) · exportar respaldo JSON válido · sin desbordamiento horizontal en 5 pantallas móviles. Sin errores en consola.

## 3. Integración continua (GitHub Actions)

Ejecución #1 del flujo `MedLab ESPE` sobre la rama `claude/new-session-3zqj41`: instalar → `npm test` → `npm run build` → publicación en la rama `gh-pages`: **todo correcto**. El paso opcional de activar GitHub Pages respondió **403 «Resource not accessible by integration»**: el token automático no puede activar Pages y el repositorio es privado.

## 4. Publicación

- **GitHub Pages**: la rama `gh-pages` ya contiene la app compilada, pero **no está publicada todavía** (repositorio privado en plan gratuito). Requiere la acción descrita en `DESPLIEGUE.md`. Además, desde este entorno no se puede abrir `*.github.io` (la red del contenedor lo bloquea), así que esa URL no ha sido verificada.
- **Vista previa en claude.ai (Artifact)**: publicada con la compilación real (sin service worker). Es privada hasta que su dueño la comparta y depende de claude.ai, así que es solo una vista previa, no el hosting definitivo.

## 5. Limitaciones y pendientes reconocidos

- Las pruebas E2E usan Chromium con emulación de iPhone; **no se probó en Safari real de iOS** (no hay dispositivo en el entorno). La instalación «Agregar a pantalla de inicio» no se pudo verificar.
- Modo «Escribir f(x)»: dominio, ceros y paridad son **aproximaciones numéricas** en [−20, 20] (se indica en pantalla). Las 9 familias del temario sí se analizan de forma exacta.
- Balanceo: método algebraico exacto; el método redox se explica con un ejemplo resuelto, pero no hay un asistente interactivo de estados de oxidación.
- Nomenclatura: tabla de 26 cationes y 20 aniones frecuentes; la nomenclatura sistemática de oxisales (tetraoxidosulfato…) no se genera.
- Clasificación de reacciones: heurística según la forma de la ecuación (se avisa en pantalla).
- Modelo atómico: diagrama de capas 2D conceptual; no hay representación 3D de orbitales (se decidió 2D por claridad; una vista 3D quedaría para una fase posterior).
- Simulaciones de partículas (estados, gases): cualitativas.
- Datos de elementos: masas IUPAC abreviadas y electronegatividades de Pauling transcritas manualmente; se verificaron por pruebas las más usadas, no las 118 una por una contra una fuente externa.
