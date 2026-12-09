// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia4.js
// Opcional: MASTER_CAPTURAS=/tmp/opencode/master-b7/capturas guarda estados a 1920, 1280 y 900 px.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D04-navegacion');
const capturas = process.env.MASTER_CAPTURAS;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  if (capturas) mkdirSync(capturas, { recursive: true });
});
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true, colorScheme: 'light' });
  page = await context.newPage(); page.setDefaultTimeout(2500);
  errores = []; red = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
});
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'consola y recursos sin errores');
  assert.deepEqual(red, [], 'sin peticiones externas');
});
const abrir = (tipo = 'modulo') => page.goto(pathToFileURL(`${carpeta}/${tipo}.html`).href);
const texto = s => page.locator(s).innerText();
const visible = s => page.locator(s).isVisible();
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const filas = () => page.locator('#lista .m-item');
const fila = nombre => filas().filter({ hasText: nombre });
const tab = nombre => page.locator('#pestanas .m-nav-item').filter({ hasText: nombre });
const flyout = nombre => page.locator('#flyout .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const boton = nombre => page.getByRole('button', { name: nombre, exact: true });
const atras = () => page.locator('.pantalla.activa .m-atras').click();
const foto = async n => {
  if (!capturas) return;
  for (const [w, h] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.screenshot({ path: `${capturas}/${n}-${w}.png` });
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
};
const seleccionado = async loc => (await loc.getAttribute('aria-current')) === 'page';

// ---------- Módulo ----------

// Falla si las pestañas o el flyout no cambian de página, no marcan la sección activa o no se pliegan.
test('pestañas, flyout abierto/plegado, MenuItem y sección activa', async () => {
  await abrir(); assert.equal(await activa(), 'socios'); assert.equal(await filas().count(), 3);
  assert.equal(await seleccionado(tab('Socios')), true); assert.equal(await seleccionado(flyout('Club')), true);
  assert.equal(await visible('#flyout-cabecera'), true); await foto('01-pestanas-flyout');
  await tab('Horario').click(); assert.equal(await activa(), 'horario');
  assert.equal(await seleccionado(tab('Horario')), true); assert.equal(await seleccionado(tab('Socios')), false);
  await page.locator('#hamburguesa').click();
  assert.equal(await page.locator('#hamburguesa').getAttribute('aria-expanded'), 'false');
  assert.equal(await flyout('Club').isVisible(), false); assert.equal(await tab('Socios').isVisible(), true);
  await page.locator('#hamburguesa').click(); assert.equal(await flyout('Club').isVisible(), true);
  await flyout('Acerca del club').click(); assert.equal(await activa(), 'acerca');
  assert.equal(await visible('#pestanas > .m-nav'), false); assert.equal(await seleccionado(flyout('Acerca del club')), true);
  await flyout('Club').click(); assert.equal(await activa(), 'horario', 'Club recuerda su pestaña');
  await flyout('Ayuda').click(); assert.match(await texto('.m-alerta'), /Ayuda/);
  await boton('OK').click(); assert.equal(await activa(), 'horario');
});

// Falla si el detalle muestra otro socio, ignora el parámetro o pierde la pila de su pestaña.
test('detalle por ruta con el id del socio tocado, volver y pila por pestaña', async () => {
  await abrir(); await fila('Bruno Díaz').click(); assert.equal(await activa(), 'detalle');
  assert.equal(await texto('#detalle-nombre'), 'Bruno Díaz'); assert.match(await texto('#detalle-ruta'), /id = 2\b/);
  assert.equal(await seleccionado(tab('Socios')), true); await foto('02-detalle-ruta');
  await atras(); assert.equal(await activa(), 'socios');
  await fila('Carla Gil').focus(); await page.keyboard.press('Enter');
  assert.equal(await texto('#detalle-nombre'), 'Carla Gil'); assert.match(await texto('#detalle-ruta'), /id = 3\b/);
  await tab('Horario').click(); await tab('Socios').click();
  assert.equal(await activa(), 'detalle'); assert.equal(await texto('#detalle-nombre'), 'Carla Gil');
  for (const n of ['Ana Ruiz', 'Bruno Díaz', 'Ana Ruiz']) {
    await atras(); await fila(n).click(); assert.equal(await texto('#detalle-nombre'), n);
  }
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Pestaña Socios' }).click();
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Detalle' }).click();
  assert.equal(await visible('#sin-detalle'), true, 'volver a la raíz vacía la pila: sin parámetro');
});

// Falla si el ToolbarItem es decorativo o el secundario no se agrupa en el menú «⋯».
test('ToolbarItem primario abre el modal; secundario en menú de tres puntos', async () => {
  await abrir(); assert.equal(await visible('#menu-secundario'), false);
  await page.locator('#mas-opciones').click(); assert.equal(await visible('#menu-secundario'), true);
  assert.equal(await page.locator('#mas-opciones').getAttribute('aria-expanded'), 'true'); await foto('03-toolbar-secundario');
  await page.keyboard.press('Escape'); assert.equal(await visible('#menu-secundario'), false);
  await page.locator('#mas-opciones').click(); await page.locator('#menu-secundario button').click();
  assert.match(await texto('.m-alerta'), /Ayuda/); await boton('OK').click();
  assert.equal(await visible('#menu-secundario'), false);
  await page.locator('#nuevo-socio').click(); assert.equal(await activa(), 'modal');
});

// Falla si el modal guarda al cancelar, conserva un borrador viejo, no valida o no se cierra al guardar.
test('modal: tapa la navegación, valida, cancelar descarta y guardar confirmado cierra', async () => {
  await abrir(); await page.locator('#nuevo-socio').click();
  assert.equal(await visible('#flyout'), false); assert.equal(await visible('#pestanas > .m-nav'), false);
  await page.locator('#guardar').click(); assert.match(await texto('#error'), /nombre/);
  await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill('24');
  await page.locator('#cancelar').click(); assert.equal(await activa(), 'socios'); assert.equal(await filas().count(), 3);
  await page.locator('#nuevo-socio').click();
  assert.equal(await page.locator('#nombre').inputValue(), ''); assert.equal(await visible('#error'), false);
  for (const edad of ['', 'abc', '15', '100', '16.5', '1e2']) {
    await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill(edad); await page.locator('#guardar').click();
    assert.match(await texto('#error'), /16 y 99/); assert.equal(await page.locator('.m-alerta').count(), 0);
  }
  await page.locator('#nombre').fill(' ana ruiz '); await page.locator('#edad').fill('30'); await page.locator('#guardar').click();
  assert.match(await texto('#error'), /Ya existe/); await foto('04-modal-error');
  await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill('24'); await page.locator('#guardar').click();
  await page.locator('.m-alerta').getByRole('button', { name: 'Cancelar' }).click(); assert.equal(await activa(), 'modal');
  assert.equal(await page.locator('#nombre').inputValue(), 'Eva Soto');
  await page.locator('#edad').press('Enter');
  await page.locator('#guardar').evaluate(e => e.dispatchEvent(new Event('click')));
  assert.equal(await page.locator('.m-alerta').count(), 1, 'sin diálogos apilados');
  await boton('Sí, dar de alta').click(); assert.equal(await activa(), 'socios'); assert.equal(await filas().count(), 4);
  await fila('Eva Soto').click(); assert.match(await texto('#detalle-ruta'), /id = 4\b/);
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Modal' }).click();
  await page.locator('#cancelar').click(); assert.equal(await activa(), 'detalle', 'vuelve a la página de debajo');
});

// Falla si TitleView aparece sin el interruptor, no lleva etiqueta o no refleja los datos.
test('interruptor: TitleView como ampliación; A/B y días posteriores pendientes', async () => {
  await abrir(); assert.equal(await visible('#titleview'), false); assert.equal(await visible('#titulo-socios'), true);
  await page.locator('.marco-interruptor input').check();
  assert.equal(await visible('#titleview'), true); assert.equal(await visible('#titulo-socios'), false);
  assert.match(await page.locator('.pantalla.activa .marco-amp').innerText(), /Ampliación: Shell.TitleView/);
  assert.match(await page.locator('.pantalla.activa .marco-amp').getAttribute('href'), /README\.html#5-ampliación-profesional$/);
  assert.match(await texto('#titleview'), /3 socios/); await foto('05-titleview');
  await page.reload(); assert.equal(await page.locator('.marco-interruptor input').isChecked(), true);
  await page.locator('.marco-interruptor input').uncheck();
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /fusion\.html/);
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /modulo\.html/);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href + '#detalle'); await page.reload(); assert.equal(await visible('#sin-detalle'), true);
});

// ---------- Fusión D01–D04 ----------
const altaFusion = async (nombre, edad) => {
  await tab('Alta').click(); await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  await page.locator('#guardar').click(); await boton('Sí, dar de alta').click();
};

// Falla si la ficha sigue la selección o el último alta en vez del id de la ruta, o si el modal filtra el borrador.
test('fusión: alta en pestaña, ficha por ruta, edición modal y resumen independiente', async () => {
  await abrir('fusion'); assert.equal(await visible('#vacio'), true);
  await altaFusion('Ana Ruiz', '28'); await altaFusion('Bruno Díaz', '37');
  assert.equal(await texto('#resumen-nombre'), 'Bruno Díaz');
  await page.locator('#nombre').fill('Borrador'); await page.locator('#limpiar').click();
  assert.equal(await texto('#resumen-nombre'), 'Bruno Díaz');
  await tab('Socios').click(); assert.equal(await filas().count(), 2);
  await fila('Bruno Díaz').click(); await fila('Ana Ruiz').dblclick();
  assert.equal(await activa(), 'ficha'); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  assert.match(await texto('#ficha-ruta'), /id = 1\b/); await foto('06-fusion-ficha');
  await page.locator('#editar-ficha').click(); assert.equal(await activa(), 'edicion');
  assert.equal(await visible('#flyout'), false); assert.equal(await page.locator('#edit-nombre').inputValue(), 'Ana Ruiz');
  await page.locator('#edit-nombre').fill('Ana Prado'); await page.locator('#cancelar-edicion').click();
  assert.equal(await activa(), 'ficha'); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  await page.locator('#editar-ficha').click(); assert.equal(await page.locator('#edit-nombre').inputValue(), 'Ana Ruiz');
  await page.locator('#edit-nombre').fill('bruno díaz'); await page.locator('#guardar-edicion').click();
  assert.match(await texto('#error-edicion'), /Ya existe/);
  await page.locator('#edit-nombre').fill('Ana Prado'); await page.locator('#guardar-edicion').click();
  await boton('Sí, guardar').click(); assert.equal(await activa(), 'ficha');
  assert.equal(await texto('#ficha-nombre'), 'Ana Prado'); assert.match(await texto('#ficha-ruta'), /id = 1\b/);
  await atras(); assert.match(await fila('Ana Prado').innerText(), /28 años/); assert.match(await fila('Bruno Díaz').innerText(), /37 años/);
  await tab('Alta').click(); assert.equal(await texto('#resumen-nombre'), 'Bruno Díaz');
});

// Falla si borrar deja una ficha huérfana en la pila o actúa sobre otro socio.
test('fusión: pila por pestaña, Abrir ficha por selección, borrar limpia la ficha y el resumen', async () => {
  await abrir('fusion'); await page.locator('#ejemplos').click(); await altaFusion('Eva Soto', '24');
  await tab('Socios').click(); await fila('Eva Soto').click(); await page.locator('#abrir-ficha').click();
  assert.equal(await texto('#ficha-nombre'), 'Eva Soto');
  await tab('Alta').click(); await tab('Socios').click(); assert.equal(await texto('#ficha-nombre'), 'Eva Soto');
  await atras(); assert.equal(await activa(), 'lista');
  await page.locator('#borrar').click(); assert.match(await texto('.m-alerta'), /Eva Soto/);
  await page.keyboard.press('Escape'); assert.equal(await filas().count(), 3);
  await fila('Eva Soto').dblclick(); await atras();
  await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  assert.equal(await filas().count(), 2); assert.equal(await page.locator('#borrar').isDisabled(), true);
  await tab('Alta').click(); await tab('Socios').click(); assert.equal(await activa(), 'lista');
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Detalle' }).click();
  assert.equal(await visible('#sin-ficha'), true);
  await tab('Alta').click(); assert.match(await texto('#sin-altas'), /eliminado/);
});

// Falla si VIP/bloqueo/recursos/tema de D02 se pierden al navegar o se aplican a otro socio.
test('fusión: VIP, bloqueo, recursos y tema sobre el socio de la ruta, ToolbarItem a //alta', async () => {
  await abrir('fusion'); await page.locator('#ejemplos').click();
  await fila('Ana Ruiz').dblclick(); await page.locator('#vip').click();
  assert.equal(await texto('#ficha-tipo'), 'Socio VIP');
  await page.locator('#nombre-carne').fill('Ana Prado'); await page.locator('#bloquear').click();
  assert.equal(await page.locator('#nombre-carne').isDisabled(), true); assert.equal(await page.locator('#aplicar').isDisabled(), true);
  await page.locator('#bloquear').click(); await page.locator('#aplicar').click();
  assert.equal(await texto('#ficha-nombre'), 'Ana Prado');
  await page.locator('#tema').click(); assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  await page.locator('#color').click(); await foto('07-fusion-oscuro');
  await atras(); assert.match(await fila('Ana Prado').innerText(), /VIP/); assert.match(await fila('Bruno Díaz').innerText(), /VIP/);
  await fila('Bruno Díaz').dblclick(); assert.equal(await texto('#ficha-nombre'), 'Bruno Díaz');
  assert.equal(await page.locator('#nombre-carne').inputValue(), 'Bruno Díaz');
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  await atras(); await page.locator('#nuevo-socio').click(); assert.equal(await activa(), 'alta');
  assert.equal(await seleccionado(tab('Alta')), true);
  await tab('Socios').click(); await page.locator('#mas-opciones').click(); await page.locator('#menu-secundario button').click();
  await boton('OK').click(); await flyout('Acerca del club').click(); assert.equal(await activa(), 'acerca');
  await page.locator('.marco-interruptor input').check(); assert.equal(await tab('Socios').isVisible(), false);
  await flyout('Club').click(); await tab('Socios').click(); assert.match(await texto('#titleview'), /2 socios/);
});

// Falla si la foto o la edición se guardan al cerrar el modal o navegar fuera, o en otro socio.
test('fusión: foto en el modal de edición; salir sin guardar no la aplica', async () => {
  const png = { name: 'retrato.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64') };
  await abrir('fusion'); await page.locator('#ejemplos').click();
  await fila('Bruno Díaz').click(); await page.locator('#editar').click(); assert.equal(await activa(), 'edicion');
  await page.locator('#archivo-foto').setInputFiles(png); await page.waitForFunction(() => !document.querySelector('#foto-borrador').hidden);
  await page.locator('#edit-nombre').fill('No guardar');
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Pestaña Socios' }).click();
  assert.equal(await filas().locator('img').count(), 0); assert.equal(await fila('Bruno Díaz').count(), 1);
  await fila('Ana Ruiz').click(); await page.locator('#editar').click();
  assert.equal(await page.locator('#edit-nombre').inputValue(), 'Ana Ruiz'); assert.equal(await visible('#foto-borrador'), false);
  await page.locator('#archivo-foto').setInputFiles(png); await page.waitForFunction(() => !document.querySelector('#foto-borrador').hidden);
  await page.locator('#guardar-edicion').click(); await boton('Sí, guardar').click();
  assert.equal(await activa(), 'lista'); assert.equal(await fila('Ana Ruiz').locator('img').count(), 1);
  assert.equal(await fila('Bruno Díaz').locator('img').count(), 0);
});

// Revisión B7: confirmar un alta tras salir de la modal no debe guardar el borrador abandonado ni cerrar la modal nueva.
test('módulo: confirmación tardía de una modal abandonada no guarda ni cierra la nueva', async () => {
  await abrir(); await page.locator('#nuevo-socio').click();
  await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill('24'); await page.locator('#guardar').click();
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Pestaña Socios' }).click();
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Modal' }).click();
  await page.locator('#nombre').fill('Otro');
  await boton('Sí, dar de alta').click();
  assert.equal(await activa(), 'modal'); assert.equal(await page.locator('#nombre').inputValue(), 'Otro');
  await page.locator('#cancelar').click(); assert.equal(await filas().count(), 3);
  await page.locator('#nuevo-socio').click(); await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill('24');
  await page.locator('#guardar').click(); await boton('Sí, dar de alta').click();
  assert.equal(await page.locator('#nuevo-socio').evaluate(e => e === document.activeElement), true, 'el foco vuelve al ToolbarItem');
});

// Revisión B7: la edición abierta encima de la ficha edita el socio de la ruta, no la selección.
test('fusión: edición sobre la ficha usa el id de la ruta aunque la selección sea otra', async () => {
  await abrir('fusion'); await page.locator('#ejemplos').click(); await fila('Ana Ruiz').dblclick();
  await altaFusion('Eva Soto', '24'); await tab('Socios').click(); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Modal' }).click();
  assert.equal(await page.locator('#edit-nombre').inputValue(), 'Ana Ruiz');
});
