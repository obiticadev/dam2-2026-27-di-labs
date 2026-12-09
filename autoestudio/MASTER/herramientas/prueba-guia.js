// B16 · Chromium file:// offline. NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-guia.js
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { spawnSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const raiz = path.resolve(__dirname, '..');
const dias = fs.readdirSync(path.join(raiz, 'talleres')).filter(d => /^D0[1-9]-/.test(d)).sort();
const paginas = dias.flatMap((d, i) => (fs.existsSync(path.join(raiz, 'talleres', d, 'fusion.html')) && i ? ['modulo', 'fusion'] : ['modulo']).map(tipo => ({ d, n: i + 1, tipo })));
const nombres = ['Enunciado', 'Vídeos', 'Qué hacer y lógica', 'Documentación', 'Comprobar'];
let salida, browser;
before(async () => {
  fs.mkdirSync('/tmp/opencode/master-b16/capturas', { recursive: true });
  salida = fs.mkdtempSync('/tmp/opencode/master-b16/prueba-');
  const generado = spawnSync(process.execPath, [path.join(__dirname, 'publicar.js')], {
    env: { ...process.env, PUBLICAR_SALIDA: salida }, encoding: 'utf8',
  });
  assert.equal(generado.status, 0, generado.stderr);
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
});
after(async () => { await browser?.close(); if (salida) fs.rmSync(salida, { recursive: true, force: true }); });

async function abrir(t, relativa = `talleres/${dias[3]}/modulo.html`, width = 900, ausente = false) {
  const ctx = await browser.newContext({ viewport: { width, height: 700 }, offline: true, colorScheme: 'dark' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(1800);
  const errores = [], red = [], fallidas = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(e.message));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
  page.on('requestfailed', r => fallidas.push(r.url()));
  t.after(async () => {
    await ctx.close();
    assert.deepEqual(errores, []); assert.deepEqual(red, []);
    // Solo el caso explícito sin guía permite el intento de archivo ausente y lo cuenta.
    if (ausente) assert.deepEqual(fallidas, [pathToFileURL(path.join(salida, path.dirname(relativa), 'guia.js')).href]);
    else assert.deepEqual(fallidas, []);
  });
  await page.goto(pathToFileURL(path.join(salida, relativa)).href);
  return page;
}
async function abrirPanel(page) {
  await page.locator('button.marco-guia').click();
  await page.locator('#marco-guia [role="tab"]').first().waitFor();
}

for (const { d, n, tipo } of paginas) test(`${d}/${tipo}: panel, secciones exactas, vídeos, README HTML y cierre`, async t => {
  const page = await abrir(t, `talleres/${d}/${tipo}.html`);
  const boton = page.locator('button.marco-guia'), panel = page.locator('aside#marco-guia');
  assert.equal(await boton.textContent(), 'Guía del día');
  assert.equal(await boton.getAttribute('aria-controls'), 'marco-guia');
  assert.equal(await boton.getAttribute('aria-expanded'), 'false');
  assert.equal(await panel.isVisible(), false);
  const readme = await page.locator('.marco-enlace').getAttribute('href');
  assert.equal(readme, 'README.html');
  assert.ok(fs.existsSync(path.join(salida, 'talleres', d, readme)));
  await abrirPanel(page);
  assert.equal(await boton.getAttribute('aria-expanded'), 'true');
  assert.equal(await panel.getAttribute('role'), 'dialog');
  assert.equal(await panel.getAttribute('aria-modal'), 'false');
  assert.equal(await panel.getAttribute('aria-label'), 'Guía del día');
  assert.deepEqual(await panel.getByRole('tab').allTextContents(), nombres);
  assert.equal(await page.locator('script[src="guia.js"]').count(), 1);
  const comparar = async (nombre, numeros) => {
    await panel.getByRole('tab', { name: nombre, exact: true }).click();
    assert.ok(await page.evaluate(nums => {
      const normalizar = html => { const tmp = document.createElement('div'); tmp.innerHTML = html;
        tmp.querySelectorAll('a').forEach(a => { a.removeAttribute('target'); a.removeAttribute('rel'); });
        return tmp.innerHTML.trim(); };
      return normalizar(document.querySelector('#marco-guia [role="tabpanel"]').innerHTML) ===
        normalizar(nums.map(n => window.MASTER_GUIA.secciones[n].html).join('\n'));
    }, numeros), nombre + ': solo el HTML generado del README');
  };
  await comparar('Enunciado', tipo === 'fusion' ? [1, 7] : [1]);
  await comparar('Vídeos', [2]);
  if (n === 7) assert.match(await panel.getByRole('tabpanel').textContent(), /no tiene vídeos/);
  else {
    const enlaces = await panel.locator('a[href*="youtube.com"]').evaluateAll(as => as.map(a => [a.target, a.rel]));
    assert.ok(enlaces.length > 0);
    assert.ok(enlaces.every(([target, rel]) => target === '_blank' && rel.split(' ').includes('noopener')));
  }
  await comparar('Qué hacer y lógica', [4]); await comparar('Documentación', [3]); await comparar('Comprobar', [6]);
  assert.equal(await panel.getByRole('link', { name: 'Abrir el README completo' }).getAttribute('href'), 'README.html');
  await page.keyboard.press('Escape');
  assert.equal(await panel.isVisible(), false); assert.ok(await boton.evaluate(e => e === document.activeElement));
  await abrirPanel(page); await panel.getByRole('button', { name: 'Cerrar', exact: true }).click();
  assert.ok(await boton.evaluate(e => e === document.activeElement));
  await abrirPanel(page); await boton.click(); assert.equal(await panel.isVisible(), false);
});

test('ampliaciones: pestaña y enlaces HTML, apagado desde la pestaña activa sin foco perdido', async t => {
  const page = await abrir(t); await abrirPanel(page);
  await page.getByRole('switch').check();
  const panel = page.locator('#marco-guia');
  assert.deepEqual(await panel.getByRole('tab').allTextContents(), [...nombres, 'Ampliaciones']);
  await panel.getByRole('tab', { name: 'Ampliaciones', exact: true }).click();
  assert.match(await panel.getByRole('tabpanel').textContent(), /TitleView/);
  const enlaces = await page.locator('.marco-amp').evaluateAll(as => as.map(a => a.href));
  for (const url of enlaces) {
    const u = new URL(url); const id = decodeURIComponent(u.hash.slice(1)); u.hash = '';
    assert.ok(fileURLToPath(u).endsWith('README.html'));
    assert.ok(fs.readFileSync(fileURLToPath(u), 'utf8').includes(`id="${id}"`));
  }
  await page.getByRole('switch').uncheck();
  assert.deepEqual(await panel.getByRole('tab').allTextContents(), nombres);
  assert.equal(await panel.locator('[aria-selected="true"]').textContent(), 'Enunciado');
  assert.ok(await page.evaluate(() => document.activeElement && !document.activeElement.closest('[hidden]')));
});

test('lectura: código completo en la guía sin scroll horizontal, sin alterar el texto ni el ancho de la app', async t => {
  for (const width of [900, 1448, 1600, 1920]) {
    const page = await abrir(t, `talleres/${dias[2]}/modulo.html`, width);
    const app = await page.locator('.app-ventana').boundingBox();
    await abrirPanel(page);
    await page.getByRole('switch').check();
    const panel = page.locator('#marco-guia');
    await panel.getByRole('tab', { name: 'Ampliaciones', exact: true }).click();
    for (const tema of ['claro', 'oscuro']) {
      if (tema === 'oscuro') await page.locator('button.marco-tema').click();
      const medidas = await panel.getByRole('tabpanel').evaluate(contenido => {
        const fuente = document.createElement('template');
        fuente.innerHTML = window.MASTER_GUIA.secciones[5].html;
        const bloques = [...contenido.querySelectorAll('pre')];
        contenido.scrollTop = contenido.scrollHeight;
        return { fuente: [...fuente.content.querySelectorAll('pre')].map(e => e.textContent),
          texto: bloques.map(e => e.textContent),
          anchos: bloques.map(e => e.scrollWidth <= e.clientWidth + 1),
          overflow: bloques.map(e => getComputedStyle(e).overflowX),
          panel: contenido.scrollWidth <= contenido.clientWidth + 1,
          pagina: document.scrollingElement.scrollHeight <= innerHeight,
          final: contenido.lastElementChild.getBoundingClientRect().bottom <= contenido.getBoundingClientRect().bottom + 1 };
      });
      const contexto = `${width}px · ${tema}`;
      assert.ok(medidas.texto.length >= 2, contexto + ': XAML y C# reales de D03');
      assert.deepEqual(medidas.texto, medidas.fuente, contexto + ': código copiable intacto');
      assert.ok(medidas.anchos.every(Boolean), contexto + ': líneas largas ajustadas');
      assert.ok(medidas.overflow.every(v => v === 'visible'), contexto + ': no ocultar ni recortar el código');
      assert.equal(medidas.panel, true, contexto + ': sin desplazamiento horizontal del panel');
      assert.equal(medidas.pagina, true, contexto + ': solo scroll vertical interior');
      assert.equal(medidas.final, true, contexto + ': final alcanzable');
      assert.equal((await page.locator('.app-ventana').boundingBox()).width, app.width, contexto);
      assert.ok(await panel.getByRole('button', { name: 'Cerrar', exact: true }).isVisible());
    }
    // También se ajustan identificadores sin espacios; el texto no se modifica al presentarlo.
    const largo = 'IdentificadorLargo'.repeat(30);
    await panel.locator('pre code').first().evaluate((e, largo) => { e.textContent += '\n' + largo; }, largo);
    assert.ok((await panel.locator('pre').first().textContent()).endsWith('\n' + largo));
    assert.ok(await panel.locator('pre').first().evaluate(e => e.scrollWidth <= e.clientWidth + 1));
  }
});

test('pestañas accesibles con flechas/Home/End; Escape respeta primero la alerta y no bloquea la app', async t => {
  const page = await abrir(t); await abrirPanel(page);
  assert.equal(await page.locator(':focus').textContent(), 'Enunciado');
  await page.keyboard.press('ArrowRight'); assert.equal(await page.locator(':focus').textContent(), 'Vídeos');
  await page.keyboard.press('End'); assert.equal(await page.locator(':focus').textContent(), 'Comprobar');
  await page.keyboard.press('Home'); assert.equal(await page.locator(':focus').textContent(), 'Enunciado');
  assert.equal(await page.locator('#marco-guia [role="tab"][tabindex="0"]').count(), 1);
  // La navegación real de la app sigue funcionando con el panel no modal abierto.
  const ultimo = page.locator('.marco-carril > ol button').last(); await ultimo.click();
  assert.equal(await ultimo.getAttribute('aria-current'), 'true');
  assert.equal(await page.locator('#marco-guia').isVisible(), true);
  await page.locator('.marco-carril > ol button').first().click();
  const hamburguesa = page.locator('#hamburguesa');
  const plegado = await page.locator('#shell').evaluate(e => e.classList.contains('plegado'));
  await hamburguesa.click();
  assert.equal(await page.locator('#shell').evaluate(e => e.classList.contains('plegado')), !plegado);
  assert.equal(await page.locator('#marco-guia').isVisible(), true);
  await page.evaluate(() => { window.Marco.alerta('Prueba', 'Prioridad de Escape'); });
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.m-alerta').count(), 0);
  assert.equal(await page.locator('#marco-guia').isVisible(), true);
  await page.keyboard.press('Escape'); assert.equal(await page.locator('#marco-guia').isVisible(), false);
});

test('900×700: contenido con scroll propio, cierre y pie visibles; días ≥50 px y mandos enteros', async t => {
  const page = await abrir(t); await abrirPanel(page);
  await page.getByRole('tab', { name: 'Documentación', exact: true }).click();
  const medidas = await page.evaluate(() => {
    const contenido = document.querySelector('#marco-guia [role="tabpanel"]');
    contenido.scrollTop = contenido.scrollHeight;
    const ultimo = contenido.lastElementChild.getBoundingClientRect(), c = contenido.getBoundingClientRect();
    return { pagina: document.scrollingElement.scrollHeight <= innerHeight,
      scroll: contenido.scrollHeight > contenido.clientHeight && contenido.scrollTop > 0,
      final: ultimo.bottom <= c.bottom + 1,
      dias: [...document.querySelectorAll('.marco-dia')].map(e => ({ ancho: e.getBoundingClientRect().width,
        entero: e.querySelector('.marco-dia-num').scrollWidth <= e.querySelector('.marco-dia-num').clientWidth })),
      mandos: [...document.querySelectorAll('.marco-mandos button,.marco-mandos a,.marco-interruptor')].every(e => {
        const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= 64;
      }) };
  });
  assert.equal(medidas.pagina, true); assert.equal(medidas.scroll, true); assert.equal(medidas.final, true);
  // Con nueve días (D08–D09) cada uno mide ~52 px a 900 px; antes, con siete, ≥60. «Día N» sigue entero.
  assert.equal(medidas.dias.length, 9); assert.ok(medidas.dias.every(d => d.ancho >= 50 && d.entero)); assert.equal(medidas.mandos, true);
  for (const selector of ['.marco-guia-cerrar', '.marco-guia-pie']) {
    const r = await page.locator(selector).boundingBox();
    assert.ok(r.y >= 64 && r.y + r.height <= 700, selector);
  }
});

for (const width of [1600, 1920]) test(`${width}px: panel sin solapar ni encoger app, modo noche no oscurece la guía`, async t => {
  const page = await abrir(t, undefined, width);
  const antes = await page.locator('.app-ventana').boundingBox(); await abrirPanel(page);
  const app = await page.locator('.app-ventana').boundingBox(), guia = await page.locator('#marco-guia').boundingBox();
  assert.equal(app.width, antes.width); assert.equal(app.width, 1024);
  assert.ok(app.x + app.width <= guia.x); assert.ok(app.x >= 168);
  assert.ok(guia.width >= 340 && guia.width <= 480);
  await page.locator('button.marco-tema').click();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  assert.equal(await page.locator('#marco-guia [role="tabpanel"]').evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(251, 252, 251)');
  if (width === 1920) assert.ok(await page.locator('.marco-dia-nombre').first().isVisible());
});

test('sin guia.js: aviso real sin errores de consola; data-readme explícito conserva precedencia', async t => {
  const dir = path.join(salida, 'talleres/sin-guia'); fs.mkdirSync(dir);
  // Copia de una página real con sus recursos, pero deliberadamente sin guia.js.
  const real = path.join(salida, 'talleres', dias[0]);
  fs.writeFileSync(path.join(dir, 'modulo.html'), fs.readFileSync(path.join(real, 'modulo.html'), 'utf8')
    .replace('<body ', '<body data-readme="manual.html" '));
  fs.copyFileSync(path.join(real, 'alta.css'), path.join(dir, 'alta.css'));
  fs.writeFileSync(path.join(dir, 'manual.html'), '<h1>Manual</h1>');
  const page = await abrir(t, 'talleres/sin-guia/modulo.html', 900, true);
  await page.locator('button.marco-guia').click();
  await page.locator('#marco-guia code').waitFor();
  assert.match(await page.locator('#marco-guia').textContent(), /Genera la guía con\s*node herramientas\/publicar\.js/);
  assert.equal(await page.locator('.marco-enlace').getAttribute('href'), 'manual.html');
  assert.equal(await page.locator('#marco-guia a').last().getAttribute('href'), 'manual.html');
  assert.equal(await page.locator('script[src="guia.js"]').count(), 0, 'un archivo ausente nunca se inyecta como script');
});
