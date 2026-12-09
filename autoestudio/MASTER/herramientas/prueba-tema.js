// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-tema.js
// B12: modo día por defecto, botón «Modo noche» del marco y elección recordada (localStorage master-maui-tema).
// El sistema se emula en oscuro: las páginas no deben seguirlo.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
let browser, context, page, errores, red;
const talleres = resolve(__dirname, '../talleres');
const PAGINAS = ['D01-alta-socios/modulo',
  ...['D02-ficha-estilo', 'D03-lista-socios', 'D04-navegacion', 'D05-registro-bienestar', 'D06-persistencia', 'D07-simulacro']
    .flatMap(d => [`${d}/modulo`, `${d}/fusion`]),
  'D08-tienda/modulo', 'D09-diario-bienestar/modulo']; // prácticas completas: sin fusión
const CON_TEMA = ['D02-ficha-estilo/modulo', ...PAGINAS.filter(p => p.endsWith('fusion'))];
before(async () => { browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' }); });
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true, colorScheme: 'dark' });
  page = await context.newPage(); page.setDefaultTimeout(3000);
  errores = []; red = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!r.url().startsWith('file:')) red.push(r.url()); });
});
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'consola y recursos sin errores');
  assert.deepEqual(red, [], 'cero peticiones externas');
});
const abrir = p => page.goto(pathToFileURL(`${talleres}/${p}.html`).href);
const tema = () => page.locator('.app-ventana').getAttribute('data-tema');
const fondo = () => page.locator('.app-ventana').evaluate(e => getComputedStyle(e).backgroundColor);
const boton = () => page.locator('button.marco-tema');
async function esperar(valor) {
  assert.equal(await tema(), valor);
  assert.equal(await boton().innerText(), valor === 'oscuro' ? 'Modo día' : 'Modo noche');
  assert.equal(await boton().getAttribute('aria-pressed'), String(valor === 'oscuro'));
}

for (const p of PAGINAS) {
  test(`${p}: abre en claro con sistema oscuro, el botón va y vuelve, se recuerda y el sistema no manda`, async () => {
    await abrir(p);
    await esperar('claro');
    const claro = await fondo();
    await boton().click();
    await esperar('oscuro');
    assert.notEqual(await fondo(), claro, 'la ventana tiene estilos oscuros');
    await page.emulateMedia({ colorScheme: 'light' });
    await page.emulateMedia({ colorScheme: 'dark' });
    await esperar('oscuro');
    await page.reload();
    await esperar('oscuro');
    await boton().click();
    await esperar('claro');
    await page.emulateMedia({ colorScheme: 'dark' });
    await esperar('claro');
    assert.equal(await page.evaluate(() => localStorage.getItem('master-maui-tema')), 'claro');
  });
}

test('la elección pasa de un día a otro (D04 → D01) y con localStorage vacío vuelve a claro', async () => {
  await abrir('D04-navegacion/modulo');
  await boton().click(); await esperar('oscuro');
  await page.locator('.marco-dia', { hasText: 'Día 1' }).click();
  await page.waitForURL(/D01-alta-socios/);
  await esperar('oscuro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await esperar('claro');
});

for (const p of CON_TEMA) {
  test(`${p}: #tema y el botón del marco comparten estado`, async () => {
    await abrir(p);
    const simulado = page.locator('#tema');
    await simulado.evaluate(e => e.click()); // puede estar en una pantalla no visible
    await esperar('oscuro');
    assert.equal(await simulado.textContent(), 'Simular Windows claro');
    assert.match(await page.locator('#tema-actual').textContent(), /oscuro/);
    await boton().click();
    await esperar('claro');
    assert.equal(await simulado.textContent(), 'Simular Windows oscuro');
    assert.match(await page.locator('#tema-actual').textContent(), /claro/);
  });
}

// El botón nuevo no puede comerse la franja: a 900 px cada «Día N» se lee entero.
test('a 900×700 el botón cabe y los nueve «Día N» se leen enteros en los 15 HTML', async () => {
  await page.setViewportSize({ width: 900, height: 700 });
  for (const p of PAGINAS) {
    await abrir(p);
    const recortes = await page.$$eval('.marco-dia-num', ns => ns.filter(n =>
      n.getBoundingClientRect().right > n.closest('.marco-dia').getBoundingClientRect().right).map(n => n.textContent));
    assert.deepEqual(recortes, [], p);
    assert.equal(await page.locator('.marco-dia').count(), 9, `${p}: nueve días en la franja`);
    const b = await boton().boundingBox();
    assert.ok(b.x + b.width <= 900, `${p}: botón fuera de la franja`);
  }
});
