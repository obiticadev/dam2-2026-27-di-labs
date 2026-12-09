const { chromium } = require('playwright-core');
const assert = require('assert');
const url = 'file://' + process.argv[2];
const out = process.argv[3];
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  const page = await ctx.newPage();
  const errores = [], red = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(e.message));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
  await page.goto(url);
  const vis = s => page.locator(s).first().isVisible();

  // Carril y navegación
  assert.equal(await page.locator('.marco-carril > ol button').count(), 3);
  assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '2');
  assert.equal(await vis('.marco-amps'), false);
  assert.equal(await page.locator('.marco-amp-marca:visible').count(), 0);
  assert.equal(await page.locator('.marco-dia').count(), 9);
  assert.ok(await vis('[data-pantalla="alta"]'));
  assert.ok(await page.locator('.m-nav-item[data-ir="alta"]').evaluate(e => e.classList.contains('seleccionado')), 'el Flyout marca la pantalla inicial');
  // Ampliaciones ocultas por defecto
  assert.ok(!(await page.locator('.marco-amp').first().isVisible()));
  await page.screenshot({ path: out + '/1-alta.png' });

  // Validaciones
  await page.click('#guardar');
  assert.equal(await page.textContent('#error'), 'El nombre es obligatorio.');
  await page.fill('#nombre', 'Lucía Ferrer'); await page.fill('#edad', '30'); await page.click('#guardar');
  assert.equal(await page.textContent('#error'), 'Ya existe un socio con ese nombre.');
  await page.fill('#nombre', 'Ana Ruiz'); await page.fill('#edad', '10'); await page.click('#guardar');
  assert.equal(await page.textContent('#error'), 'La edad debe ser un número entre 16 y 99.');
  assert.equal(await page.inputValue('#nombre'), 'Ana Ruiz'); // no se pierde lo escrito
  await page.screenshot({ path: out + '/2-error.png' });
  await page.fill('#edad', '28'); await page.click('#guardar');
  assert.ok(await vis('.m-alerta'));
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Sí');
  await page.screenshot({ path: out + '/3-alerta.png' });
  await page.click('.m-alerta button:text("Sí")');
  await page.click('.m-alerta button:text("OK")');
  assert.ok(!(await vis('.m-alerta')));

  // Lista, selección y vaciado (EmptyView)
  await page.click('.marco-carril button:has-text("Socios")');
  assert.ok(await vis('[data-pantalla="socios"]'));
  assert.equal(await page.locator('#lista .m-item').count(), 3);
  await page.click('#lista .m-item >> nth=1');
  assert.ok(await page.locator('#lista .m-item >> nth=1').evaluate(e => e.classList.contains('seleccionado')));
  assert.ok(!(await vis('[data-ampliacion="Order secundario"]')));
  await page.click('#vaciar');
  await page.keyboard.press('Escape'); // cancelar con Escape
  assert.equal(await page.locator('#lista .m-item').count(), 3);
  await page.click('#vaciar'); await page.click('.m-alerta button:text("Borrar")');
  assert.ok(await vis('#vacio'));
  assert.ok(page.url().endsWith('#socios'));

  // Interruptor de ampliaciones
  await page.click('.marco-interruptor');
  assert.ok(await vis('.marco-amps'));
  assert.equal(await page.locator('.marco-amps button').count(), 2);
  assert.equal(await page.locator('.marco-amp-marca:visible').count(), 2);
  assert.ok(await vis('[data-ampliacion="Order secundario"]'));
  assert.equal(await page.locator('.marco-amp').first().textContent(), 'Ampliación: Order secundario');
  assert.ok((await page.locator('.marco-amp').first().getAttribute('href')).endsWith('README.md#ampliacion'));
  await page.screenshot({ path: out + '/4-socios-amp.png' });
  await page.locator('.marco-amps button', { hasText: 'StrokeShape redondeado' }).click();
  assert.ok(await page.locator('[data-ampliacion="StrokeShape redondeado"]').evaluate(e => e.classList.contains('marco-destello')));
  assert.ok(!(await vis('[data-solo-temario]')));
  assert.ok(await vis('[data-ampliacion="StrokeShape redondeado"]'));
  await page.screenshot({ path: out + '/5-controles-amp.png' });
  await page.reload();
  assert.ok(await page.isChecked('.marco-interruptor input'), 'el interruptor se recuerda');
  assert.ok(await vis('[data-pantalla="controles"]'), 'la pantalla se recuerda por el hash');
  await page.click('.marco-interruptor');
  assert.ok(await vis('[data-solo-temario]'));

  // Marco.ir desde la app
  await page.evaluate(() => Marco.ir('alta'));
  assert.ok(await vis('[data-pantalla="alta"]'));
  // Enlaces de la franja: días pendientes no son enlaces; A/B
  assert.deepEqual(await page.locator('a.marco-dia').evaluateAll(enlaces => enlaces.map(a => a.getAttribute('href'))), [
    '../D02-ficha-estilo/modulo.html',
    '../D03-lista-socios/modulo.html',
    '../D04-navegacion/modulo.html',
    '../D05-registro-bienestar/modulo.html',
    '../D06-persistencia/modulo.html',
    '../D07-simulacro/modulo.html',
    '../D08-tienda/modulo.html',
    '../D09-diario-bienestar/modulo.html',
  ]);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  assert.equal(await page.locator('.marco-ab [aria-current="page"]').textContent(), 'A · Módulo');

  await page.click('.m-hamburguesa'); assert.ok(!(await vis('.m-nav-item'))); await page.click('.m-hamburguesa');
  assert.equal(await page.locator('.marco-dia[aria-current="page"]').evaluate(e => e.classList.contains('pendiente')), false);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.screenshot({ path: out + '/6-1280.png' });

  console.log('errores consola:', errores.length ? errores : 'ninguno');
  console.log('peticiones de red:', red.length ? red : 'ninguna');
  assert.deepEqual(errores, []);
  assert.deepEqual(red, []);
  console.log('PRUEBAS OK');
  await browser.close();
})().catch(e => { console.error('FALLO:', e.message); process.exit(1); });
