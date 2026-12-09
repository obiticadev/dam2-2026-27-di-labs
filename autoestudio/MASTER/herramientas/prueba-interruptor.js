// B13 · NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-interruptor.js
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
let browser, context, page, errores, red;
const url = p => pathToFileURL(resolve(__dirname, '../talleres', p + '.html')).href;
const paginas = ['D04-navegacion/modulo', 'D04-navegacion/fusion',
  'D05-registro-bienestar/modulo', 'D05-registro-bienestar/fusion', '_marco/ejemplo'];
before(async () => { browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' }); });
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  page = await context.newPage(); page.setDefaultTimeout(2000);
  errores = []; red = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(e.message));
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
});
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'consola y recursos sin errores');
  assert.deepEqual(red, [], 'solo file:/data:');
});
const encender = () => page.locator('.marco-interruptor input').check();

for (const p of paginas) {
  test(`${p}: cuenta exacta, visible apagado y oculta solo por debajo de 1400 px`, async () => {
    await page.goto(url(p));
    const cuenta = page.locator('.marco-interruptor .marco-amp-cuenta');
    assert.equal(await cuenta.textContent(), p.startsWith('_marco') ? '2' : '1');
    assert.ok(await cuenta.isVisible());
    await encender();
    assert.ok(await cuenta.isVisible());
    for (const width of [1400, 1280, 900]) {
      await page.setViewportSize({ width, height: 700 });
      assert.equal(await cuenta.isVisible(), width >= 1400);
    }
  });
  test(`${p}: lista y marcas solo encendidas, una entrada por ampliación y marca por pantalla contenedora`, async () => {
    await page.goto(url(p));
    const lista = page.locator('section.marco-amps');
    assert.equal(await lista.count(), 1);
    assert.equal(await lista.isVisible(), false);
    assert.equal(await page.locator('.marco-amp-marca:visible').count(), 0);
    await encender();
    assert.ok(await lista.isVisible());
    assert.equal(await lista.locator('h2').textContent(), 'Ampliaciones de hoy');
    const esperadas = await page.locator('.app-ventana [data-ampliacion]').evaluateAll(es =>
      es.map(e => ({ nombre: e.dataset.ampliacion, pantalla: e.closest('.pantalla').dataset.nombre })));
    assert.equal(await lista.locator('button').count(), esperadas.length);
    for (const { nombre, pantalla } of esperadas) {
      const entrada = lista.getByRole('button', { name: `${nombre} en «${pantalla}»`, exact: true });
      assert.ok(await entrada.isVisible());
      const tecla = page.locator('.marco-carril > ol button').filter({ hasText: pantalla });
      assert.equal(await tecla.locator('.marco-amp-marca').textContent(), 'amp.');
      assert.ok(await tecla.locator('.marco-amp-marca').isVisible());
    }
    await page.locator('.marco-interruptor input').uncheck();
    assert.equal(await lista.isVisible(), false);
    assert.equal(await page.locator('.marco-amp-marca:visible').count(), 0);
  });
  test(`${p}: cada entrada navega desde otra pantalla y resalta su elemento, también al repetir`, async () => {
    await page.goto(url(p)); await encender();
    const objetivos = await page.locator('.app-ventana [data-ampliacion]').evaluateAll(es =>
      es.map(e => ({ nombre: e.dataset.ampliacion, id: e.closest('.pantalla').dataset.pantalla })));
    for (const { nombre, id } of objetivos) {
      const otro = p.startsWith('D04') ? 'horario' : p.startsWith('D05') ? 'registrar' : 'alta';
      await page.evaluate(id => Marco.ir(id), otro);
      const entrada = page.locator('.marco-amps button').filter({ hasText: nombre });
      await entrada.click();
      assert.equal(await page.locator('.pantalla.activa').getAttribute('data-pantalla'), id);
      const objetivo = page.locator(`.app-ventana [data-ampliacion=${JSON.stringify(nombre)}]`);
      assert.ok(await objetivo.isVisible());
      assert.ok(await objetivo.evaluate(e => e.classList.contains('marco-destello')));
      if (p.startsWith('D04')) assert.ok(await page.locator('#titleview').isVisible());
      await page.waitForFunction(nombre => ![...document.querySelectorAll('.marco-destello')]
        .some(e => e.dataset.ampliacion === nombre), nombre);
      await entrada.click();
      assert.ok(await objetivo.evaluate(e => e.classList.contains('marco-destello')));
    }
  });
}
for (const tipo of ['modulo', 'fusion']) {
  test(`${tipo}: D04 → D05 recuerda encendido y apagado en master-maui-ampliaciones`, async () => {
    await page.goto(url(`D04-navegacion/${tipo}`)); await encender();
    assert.equal(await page.evaluate(() => localStorage.getItem('master-maui-ampliaciones')), '1');
    await page.locator('.marco-dia', { hasText: 'Día 5' }).click();
    await page.waitForURL(/D05-registro-bienestar/);
    assert.ok(await page.locator('.marco-interruptor input').isChecked());
    assert.ok(await page.locator('.marco-amps').isVisible());
    await page.locator('.marco-interruptor input').uncheck();
    await page.goto(url(`D04-navegacion/${tipo}`));
    assert.equal(await page.locator('.marco-interruptor input').isChecked(), false);
    assert.equal(await page.locator('.marco-amps').isVisible(), false);
    assert.equal(await page.evaluate(() => localStorage.getItem('master-maui-ampliaciones')), '0');
  });
}

for (const p of ['D04-navegacion/modulo', 'D04-navegacion/fusion', '_marco/ejemplo']) {
  test(`${p}: a 900 px los nombres técnicos no dejan letras sueltas en otra línea`, async () => {
    await page.setViewportSize({ width: 900, height: 700 });
    await page.goto(url(p)); await encender();
    const nombre = p.startsWith('D04') ? 'Shell.TitleView' : 'StrokeShape redondeado';
    const rotas = await page.locator('.marco-amps strong').filter({ hasText: nombre }).evaluate(e => {
      const palabras = e.textContent.startsWith('Shell') ? ['Shell.', 'TitleView'] : ['Stroke', 'Shape', 'redondeado'];
      const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      const nodos = []; while (walker.nextNode()) nodos.push(walker.currentNode);
      return palabras.filter(palabra => {
        const inicio = e.textContent.indexOf(palabra), fin = inicio + palabra.length;
        const rango = document.createRange(); let offset = 0;
        for (const n of nodos) {
          if (inicio >= offset && inicio < offset + n.length) rango.setStart(n, inicio - offset);
          if (fin > offset && fin <= offset + n.length) rango.setEnd(n, fin - offset);
          offset += n.length;
        }
        return new Set([...rango.getClientRects()].filter(r => r.width > 0).map(r => r.y)).size > 1;
      });
    });
    assert.deepEqual(rotas, []);
  });
}
