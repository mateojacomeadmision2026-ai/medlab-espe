# MedLab ESPE — Álgebra y Química

Aplicación web progresiva (PWA) para estudiar **Álgebra** y **Química** desde cero, pensada para aspirantes a Ciencias de la Vida y Medicina. Basada en el temario de admisión **ESPE SII-2026** visible en las capturas aportadas por el usuario. **No es un producto oficial de la ESPE**, no usa sus logos y no garantiza la vigencia del temario en convocatorias futuras.

- Funciona **sin conexión** después de la primera carga (service worker).
- Se instala en iPhone/iPad desde Safari: **Compartir → Agregar a pantalla de inicio**. Es una app web, no una app de la App Store.
- Sin cuentas, pagos, anuncios, cookies de seguimiento ni inteligencia artificial: todo se calcula en el dispositivo.
- Progreso guardado en **IndexedDB**, con **copia de seguridad exportable/importable** (archivo JSON).
- Modo claro/oscuro, opción de movimiento reducido y texto grande.

## Qué contiene

| Materia | Unidades | Temas |
|---|---|---|
| Álgebra | 1 Lógica · 2 Conjuntos · 3 Números reales · 4 Funciones algebraicas · 5 Funciones trigonométricas · 6 Exponencial y logarítmica | 24 |
| Química | 1 Estructura de la materia · 2 Tabla periódica y enlaces · 3 Nomenclatura y gases · 4 Reacciones y estequiometría | 11 |

Cada tema tiene: resumen, explicación en tres niveles (básico, intermedio, ampliado), «explícamelo fácil», ejemplos resueltos (datos, teoría, despeje, pasos, resultado, interpretación y comprobación), errores frecuentes, glosario, enlaces a laboratorios y un **tutor guiado offline** (Explícamelo fácil, Profundiza, Paso a paso, Otro ejemplo, ¿Qué significa?, Muéstramelo visualmente). El tutor usa textos preparados y ejemplos generados con cálculo determinista; no es un chatbot.

Hay **34 preguntas** de selección múltiple (al menos 2 por unidad; 4 opciones, una correcta, justificación y reintento ilimitado; sin cronómetro ni puntuaciones oficiales).

Notas de procedencia respetadas:
- Trigonometría: la captura tiene numeración irregular (5.5 repetido, 5.4 fuera de orden). Los cuatro apartados afectados se conservan con IDs internos (`alg-5-r`, `alg-5-i`, `alg-5-v`, `alg-5-e`) sin inventar números.
- Química unidad 2: la fuente lista 2.1 y 2.4; **no** se inventaron 2.2 ni 2.3.

### 19 laboratorios interactivos (cálculo local)

Álgebra: tablas de verdad y equivalencias (con verificación de 24 leyes), diagramas de Venn de 2 y 3 conjuntos, recta real e intervalos, progresiones, plano cartesiano con 9 familias (dominio, rango, raíces, asíntotas, discontinuidades, paridad, monotonía) y modo libre, composición e inversa con restricción de dominio, círculo unitario sincronizado con las seis funciones, resolución de triángulos (incluido el caso ambiguo), verificador de identidades, ecuaciones/inecuaciones e inversas trigonométricas, exponencial y logaritmo.

Química: modelo de capas y distribución electrónica (con excepciones Cr, Cu…, diagrama de orbitales y números cuánticos), tabla periódica de 118 elementos con mapa de electronegatividad, enlaces por ΔEN y estructuras de Lewis, nomenclatura (sistemática, Stock, tradicional), estados de la materia y curva de calentamiento, balanceo algebraico paso a paso con comprobación de átomos y masas, masa molar y estequiometría con reactivo limitante y rendimiento, leyes de los gases con pistón y conversión de unidades.

Se usan diagramas 2D (SVG/Canvas) porque son más claros que 3D para estos temas; no se incluyó Three.js.

## Tecnología

React 19 + TypeScript + Vite 6, CSS propio, SVG/Canvas, KaTeX (empaquetado localmente, sin CDN), vite-plugin-pwa (Workbox), Vitest y Playwright. Enrutado por `#hash` y `base: './'`: la carpeta `dist/` funciona en cualquier hosting estático o subcarpeta.

```
src/data/        catálogo (2 materias, 10 unidades, 35 temas) y preguntas
src/lib/         motores: lógica, conjuntos, expresiones, trigonometría, química, generadores
src/labs/        19 laboratorios
src/pages/       pantallas
tests/           pruebas unitarias y de contenido (Vitest)
e2e/run.mjs      pruebas de extremo a extremo en Chromium (Playwright)
```

## Comandos (solo para quien mantenga el código)

```
npm ci          # dependencias
npm test        # 50 pruebas unitarias y de contenido
npm run build   # compila en dist/
npm run e2e     # 20 pruebas E2E en Chromium (requiere Playwright instalado)
```

El usuario final no necesita ejecutar nada: la publicación se hace con GitHub Actions (ver `docs/DESPLIEGUE.md`).

## Documentación

- `docs/DESPLIEGUE.md` — publicación, migración de hosting y copia de seguridad.
- `docs/INFORME-PRUEBAS.md` — informe de pruebas y pendientes.

Licencia: MIT (ver `LICENSE`).
