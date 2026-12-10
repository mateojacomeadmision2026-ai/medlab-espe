// Pruebas de extremo a extremo en Chromium (Playwright) contra el build de producción.
// Uso: node e2e/run.mjs [URL_BASE]   (por defecto levanta `vite preview` en el puerto 4173)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const OUT = new URL('./out/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
let base = process.argv[2];
let server;
if (!base) {
  base = 'http://localhost:4173/';
  server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { cwd: new URL('..', import.meta.url).pathname, stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(base);
      if (r.ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
}

const results = [];
const errors = [];
const test = async (name, fn) => {
  try {
    await fn();
    results.push(['✔', name]);
  } catch (e) {
    results.push(['✘', name, e.message.split('\n')[0]]);
  }
};
const expect = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 13'], locale: 'es-EC' });
const page = await ctx.newPage();
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
const go = async (hash) => {
  await page.goto(`${base}#${hash}`);
  await page.waitForTimeout(350);
};
const text = () => page.locator('main').innerText();
const shot = (n) => page.screenshot({ path: `${OUT}${n}.png`, fullPage: false });

await test('Inicio carga con las dos materias y barra inferior', async () => {
  await go('/');
  await page.getByTestId('subject-algebra').waitFor();
  await page.getByTestId('subject-quimica').waitFor();
  expect((await page.locator('.tabbar .tab').count()) === 4, 'la barra inferior debe tener 4 pestañas');
  await shot('01-inicio');
});

await test('Navegación: Aprender → 10 unidades → 35 temas con contenido', async () => {
  await go('/aprender');
  const units = await page.locator('[data-testid^="unit-"]').count();
  expect(units === 10, `se esperaban 10 unidades, hay ${units}`);
  await shot('02-aprender');
  let topics = 0;
  for (const u of ['alg-1', 'alg-2', 'alg-3', 'alg-4', 'alg-5', 'alg-6', 'qui-1', 'qui-2', 'qui-3', 'qui-4']) {
    await go(`/unidad/${u}`);
    const ids = await page.locator('[data-testid^="topic-"]').evaluateAll((els) => els.map((e) => e.dataset.testid.slice(6)));
    topics += ids.length;
    for (const id of ids) {
      await go(`/tema/${id}`);
      const lvl = await page.getByTestId('level-content').innerText();
      expect(lvl.length > 150, `tema ${id} sin contenido`);
      const katexErr = await page.locator('.katex-error').count();
      expect(katexErr === 0, `tema ${id} tiene ${katexErr} fórmulas con error`);
    }
  }
  expect(topics === 35, `se esperaban 35 temas, hay ${topics}`);
});

await test('Lección: niveles, tutor con 6 botones y marcar completado', async () => {
  await go('/tema/alg-4-3');
  await page.getByRole('button', { name: 'Ampliado' }).click();
  expect((await page.getByTestId('level-content').innerText()).includes('Racional'), 'nivel ampliado no cambió');
  for (const k of ['easy', 'deep', 'steps', 'another', 'meaning', 'visual']) await page.getByTestId(`tutor-${k}`).click();
  expect((await page.locator('.bubble').count()) === 6, 'el tutor debe responder a los 6 botones');
  await page.getByTestId('tutor-another').scrollIntoViewIfNeeded();
  await shot('03-leccion-tutor');
  await page.getByTestId('complete').click();
  await page.waitForTimeout(400);
  await go('/progreso');
  expect((await page.getByTestId('stat-topics').innerText()).startsWith('1/35'), 'el progreso no registró el tema');
});

await test('Pregunta de Álgebra: respuesta incorrecta, reintento y correcta con justificación', async () => {
  await go('/practica/alg-6');
  const card = page.getByTestId('quiz-q-alg6-1');
  await card.locator('.quiz-opt').nth(0).click();
  expect((await card.locator('.feedback.bad').count()) === 1, 'falta retroalimentación de error');
  await card.locator('.quiz-opt').nth(1).click();
  expect((await card.locator('.feedback.ok').innerText()).includes('32=5 porque'), 'falta justificación');
  await shot('04-pregunta-algebra');
});

await test('Pregunta de Química: correcta al primer intento', async () => {
  await go('/practica/qui-3');
  const card = page.getByTestId('quiz-q-qui3-2');
  await card.locator('.quiz-opt').nth(1).click();
  expect((await card.locator('.feedback.ok').count()) === 1, 'no se marcó como correcta');
});

await test('Laboratorio de lógica: tabla de verdad y tautología', async () => {
  await go('/lab/logica');
  await page.getByTestId('logic-input').fill('(p → q) ↔ (¬q → ¬p)');
  expect((await page.getByTestId('classification').innerText()).includes('Tautología'), 'debería ser tautología');
  expect((await page.locator('[data-testid="truth-table"] tbody tr').count()) === 4, 'deben ser 4 filas');
  await shot('05-lab-logica');
});

await test('Laboratorio de Venn: A Δ B con elementos', async () => {
  await go('/lab/venn');
  await page.getByTestId('venn-input').fill('A Δ B');
  await page.waitForTimeout(300);
  const els = await page.getByTestId('venn-result').getAttribute('data-elements');
  expect(els === '1,2,3,6,7', `diferencia simétrica incorrecta: ${els}`);
  await shot('06-lab-venn');
});

await test('Laboratorio de funciones: racional con asíntotas y paridad', async () => {
  await go('/lab/funciones?preset=racional');
  const t = await text();
  expect(t.includes('x = -1') || t.includes('x = −1'), 'falta asíntota vertical x = −1');
  expect(t.includes('y = 2'), 'falta asíntota horizontal y = 2');
  await page.getByTestId('fam-potpos').click();
  expect((await page.getByTestId('parity').innerText()).startsWith('impar'), 'x^3 debe ser impar');
  await page.getByTestId('fam-cuadratica').click();
  await shot('07-lab-funciones');
});

await test('Laboratorio de composición: dominio de √(x − 2)', async () => {
  await go('/lab/composicion');
  expect((await page.getByTestId('comp-dom').innerText()).includes('2'), 'dominio de f∘g incorrecto');
});

await test('Círculo trigonométrico: valores exactos a 30°', async () => {
  await go('/lab/circulo');
  const t = await page.getByTestId('trig-values').innerText();
  expect(t.includes('0.5') && t.includes('0.866'), 'sen 30° y cos 30° incorrectos');
  await shot('08-lab-circulo');
});

await test('Triángulos: caso ambiguo con dos soluciones', async () => {
  await go('/lab/triangulos?preset=oblicuangulo');
  expect((await page.getByTestId('tri-solution').count()) === 2, 'el caso ambiguo debe dar 2 soluciones');
});

await test('Balanceo: propano', async () => {
  await go('/lab/balanceo');
  const t = await page.getByTestId('atom-check').innerText();
  expect(!t.includes('✗'), 'hay elementos sin balancear');
  expect((await page.getByTestId('balanced').innerText()).includes('5'), 'coeficiente 5 de O2 no aparece');
  await shot('09-lab-balanceo');
});

await test('Estequiometría: limitante O2 en H2 + O2', async () => {
  await go('/lab/estequiometria');
  await page.getByTestId('st-eq').fill('H2 + O2 -> H2O');
  await page.getByTestId('lim-1').fill('10');
  await page.getByTestId('lim-2').fill('64');
  expect((await page.getByTestId('lim-result').innerText()).includes('O2'), 'limitante debe ser O2');
});

await test('Gases: 1 mol a 0 °C y 1 atm ocupa 22.4 L', async () => {
  await go('/lab/gases');
  await page.getByRole('button', { name: 'PV = nRT' }).click();
  expect((await page.getByTestId('gas-result').innerText()).includes('22.41'), 'volumen molar incorrecto');
  await shot('10-lab-gases');
});

await test('Tabla periódica y átomo', async () => {
  await go('/lab/tabla-periodica');
  await page.getByTestId('el-Fe').click();
  expect((await page.getByTestId('element-card').innerText()).includes('Hierro'), 'ficha de hierro no aparece');
  await shot('11-lab-tabla');
  await go('/lab/atomo');
  expect((await page.getByTestId('atom-config').innerText()).replace(/\s/g, '').includes('3d'), 'configuración del Fe incompleta');
});

await test('Todos los laboratorios abren sin errores', async () => {
  const ids = ['logica', 'venn', 'recta', 'sucesiones', 'funciones', 'composicion', 'circulo', 'triangulos', 'identidades', 'ecuaciones-trig', 'explog', 'atomo', 'tabla-periodica', 'enlaces', 'nomenclatura', 'estados', 'balanceo', 'estequiometria', 'gases'];
  for (const id of ids) {
    await go(`/lab/${id}`);
    await page.waitForTimeout(150);
    expect(!(await text()).includes('Cargando laboratorio'), `${id} no terminó de cargar`);
    expect((await page.locator('.katex-error').count()) === 0, `${id} tiene fórmulas con error`);
  }
});

await test('Modo oscuro', async () => {
  const dark = await browser.newContext({ ...devices['iPhone 13'], colorScheme: 'dark' });
  const p = await dark.newPage();
  await p.goto(`${base}#/tema/qui-3-2`);
  await p.waitForTimeout(500);
  const bg = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg === 'rgb(0, 0, 0)', `fondo en modo oscuro: ${bg}`);
  await p.screenshot({ path: `${OUT}12-oscuro.png` });
  await dark.close();
});

await test('Sin conexión: tras la primera carga, la app y un laboratorio funcionan offline', async () => {
  const c = await browser.newContext({ ...devices['iPhone 13'] });
  const p = await c.newPage();
  await p.goto(base);
  await p.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    return !!reg.active;
  });
  // esperar a que el precache termine
  await p.waitForFunction(async () => (await caches.keys()).length > 0 && (await (await caches.open((await caches.keys())[0])).keys()).length > 40, null, { timeout: 30000 });
  await c.setOffline(true);
  await p.goto(`${base}#/lab/funciones`);
  await p.reload();
  await p.waitForTimeout(800);
  const t = await p.locator('main').innerText();
  expect(t.includes('Plano cartesiano'), 'el laboratorio no cargó sin conexión');
  await p.goto(`${base}#/tema/qui-4-3`);
  await p.waitForTimeout(500);
  expect((await p.locator('main').innerText()).includes('Reactivo limitante'), 'la lección no cargó sin conexión');
  await c.close();
});

await test('Copia de seguridad: exportar produce un JSON válido', async () => {
  await go('/progreso');
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 5000 }), page.getByTestId('export').click()]);
  const path = await dl.path();
  const json = JSON.parse(require('node:fs').readFileSync(path, 'utf8'));
  expect(json.app === 'MedLab ESPE' && json.progress.completed, 'respaldo inválido');
});

await test('Sin desbordamiento horizontal en móvil', async () => {
  for (const h of ['/', '/tema/alg-1-1', '/lab/funciones', '/lab/tabla-periodica', '/progreso']) {
    await go(h);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over <= 1, `${h} desborda ${over}px`);
  }
});

await browser.close();
server?.kill();
for (const r of results) console.log(r.join('  '));
const failed = results.filter((r) => r[0] === '✘').length;
const relevant = errors.filter((e) => !e.includes('favicon'));
if (relevant.length) console.log('\nErrores de consola/página:\n' + [...new Set(relevant)].join('\n'));
console.log(`\n${results.length - failed}/${results.length} pruebas E2E superadas`);
process.exit(failed || relevant.length ? 1 : 0);
