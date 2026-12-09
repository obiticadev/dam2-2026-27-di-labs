// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia3.js
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync, writeFileSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D03-lista-socios');
const capturas = process.env.MASTER_CAPTURAS;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  if (capturas) mkdirSync(capturas, { recursive: true });
});
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true, colorScheme: 'light', hasTouch: true });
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
const filas = () => page.locator('#lista .m-item');
const foto = async n => { if (capturas) await page.screenshot({ path: `${capturas}/${n}.png` }); };
const ir = id => page.locator('.marco-carril > ol button').filter({ hasText: ({ lista: 'Lista de socios', alta: 'Alta de socios', edicion: 'Edición', ficha: 'Ficha' })[id] }).click();
const ejemplos = () => page.locator('#ejemplos').click();
async function alta(nombre = 'Eva Soto', edad = '24', aceptar = true) {
  await ir('alta'); await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  await page.locator('#guardar').click();
  await page.getByRole('button', { name: aceptar ? 'Sí, dar de alta' : 'Cancelar', exact: true }).click();
}
async function editar(indice = 0) {
  await ir('lista'); await filas().nth(indice).click(); await page.locator('#editar').click();
}
const png = { name: 'retrato.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64') };
const subirFoto = archivo => page.locator('#archivo-foto').setInputFiles(archivo);

// Detecta EmptyView sin refrescar, selección múltiple y doble toque sobre el objeto equivocado.
test('vacío, datos, selección única y doble toque sobre el socio correcto', async () => {
  await abrir(); assert.equal(await page.locator('#vacio').isVisible(), true);
  assert.equal(await page.locator('#editar').isDisabled(), true);
  await foto('01-vacio-1920'); await ejemplos();
  assert.equal(await filas().count(), 2); assert.equal(await page.locator('#vacio').isVisible(), false);
  assert.equal(await page.locator('#ejemplos').isDisabled(), true); await foto('02-datos-1920');
  await filas().first().click(); assert.match(await texto('#seleccion'), /Ana Ruiz/);
  await filas().nth(1).focus(); await page.keyboard.press('Space');
  assert.equal(await page.locator('#lista [aria-selected="true"]').count(), 1);
  assert.match(await texto('#seleccion'), /Bruno Díaz/); await foto('03-seleccion-1920');
  await filas().first().dblclick(); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  assert.equal(await page.locator('[data-pantalla="ficha"]').isVisible(), true); await foto('04-ficha-1920');
  await page.locator('#volver-lista').click(); await filas().nth(1).dblclick();
  assert.equal(await texto('#ficha-nombre'), 'Bruno Díaz');
  await page.locator('#volver-lista').click(); await filas().first().tap(); await filas().first().tap();
  assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  assert.equal(await page.locator('[data-pantalla="ficha"]').isVisible(), true);
});

// Detecta guardado antes de confirmar y validaciones perdidas al integrar D01.
test('altas validadas, confirmadas y separadas del borrador; limpiar conserva resumen', async () => {
  await abrir(); await ir('alta'); await page.locator('#guardar').click(); assert.match(await texto('#error'), /nombre/);
  for (const edad of ['', 'abc', '15', '100', '16.5', '1e2', '0x20']) {
    await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill(edad); await page.locator('#guardar').click();
    assert.match(await texto('#error'), /16 y 99/); assert.equal(await page.locator('.m-alerta').count(), 0);
  }
  await alta('Eva Soto', '24', false); assert.equal(await filas().count(), 0);
  await page.locator('#edad').press('Enter');
  await page.locator('#guardar').evaluate(e => e.dispatchEvent(new Event('click')));
  assert.equal(await page.locator('.m-alerta').count(), 1); await foto('05-confirmar-1920');
  await page.getByRole('button', { name: 'Sí, dar de alta', exact: true }).click();
  assert.equal(await page.locator('#edad').evaluate(e => e === document.activeElement), true);
  await page.locator('#nombre').fill('Borrador'); await page.locator('#limpiar').click();
  assert.equal(await texto('#resumen-nombre'), 'Eva Soto'); assert.equal(await filas().count(), 1);
  await page.locator('#nombre').fill(' eva soto '); await page.locator('#edad').fill('99'); await page.locator('#guardar').click();
  assert.match(await texto('#error'), /Ya existe/); await foto('06-error-1920');
  await ir('lista'); await filas().first().dblclick(); assert.equal(await texto('#ficha-nombre'), 'Eva Soto');
});

// Detecta edición por índice equivocado y fugas de borrador, incluso al cancelar confirmación.
test('editar y cancelar no filtra datos; guardar refresca solo la fila elegida y los duplicados', async () => {
  await abrir(); await ejemplos(); await editar(1);
  await page.locator('#edit-nombre').fill('Cancelado'); await page.locator('#edit-edad').fill('50');
  await page.locator('#cancelar-edicion').click(); assert.match(await filas().nth(1).innerText(), /Bruno Díaz/);
  await editar(1); await page.locator('#edit-nombre').fill(' ana ruiz '); await page.locator('#guardar-edicion').click();
  assert.match(await texto('#error-edicion'), /Ya existe/);
  await page.locator('#edit-nombre').fill(''); await page.locator('#guardar-edicion').click(); assert.match(await texto('#error-edicion'), /nombre/);
  await page.locator('#edit-nombre').fill('Bruno Díaz'); await page.locator('#edit-edad').fill('15');
  await page.locator('#guardar-edicion').click(); assert.match(await texto('#error-edicion'), /16 y 99/);
  await page.locator('#edit-edad').fill('40'); await page.locator('#guardar-edicion').click();
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
  await page.locator('#cancelar-edicion').click(); assert.match(await filas().nth(1).innerText(), /37 años/);
  await editar(1); await page.locator('#edit-nombre').fill('  <b>Eva</b>  '); await page.locator('#edit-edad').fill('40');
  await foto('07-edicion-1920'); await page.locator('#guardar-edicion').click();
  await page.getByRole('button', { name: 'Sí, guardar', exact: true }).click();
  assert.match(await filas().nth(1).innerText(), /<b>Eva<\/b>.*40 años/s);
  assert.match(await filas().first().innerText(), /Ana Ruiz.*28 años/s); assert.equal(await page.locator('#lista b').count(), 0);
  await ir('alta'); await page.locator('#nombre').fill('<B>EVA</B>'); await page.locator('#edad').fill('28'); await page.locator('#guardar').click();
  assert.match(await texto('#error'), /Ya existe/);
});

test('navegar fuera de edición descarta borrador; volver nunca lo guarda en otro socio', async () => {
  await abrir(); await ejemplos(); await editar(0); await page.locator('#edit-nombre').fill('No guardar');
  await ir('lista'); await editar(1); assert.equal(await page.locator('#edit-nombre').inputValue(), 'Bruno Díaz');
  await ir('ficha'); assert.equal(await texto('#ficha-nombre'), 'Bruno Díaz');
  await ir('edicion'); assert.equal(await page.locator('#edit-nombre').inputValue(), 'Bruno Díaz');
  await page.locator('#cancelar-edicion').click(); assert.match(await filas().first().innerText(), /Ana Ruiz/);
});

// Detecta borrado prematuro, sobre otro socio y ficha huérfana tras eliminar.
test('borrar confirma el socio correcto, cancelar conserva todo y el último devuelve EmptyView', async () => {
  await abrir(); await ejemplos(); await filas().nth(1).click(); await page.locator('#borrar').click();
  assert.match(await texto('.m-alerta'), /Bruno Díaz/); await page.keyboard.press('Escape');
  assert.equal(await filas().count(), 2); assert.match(await texto('#seleccion'), /Bruno Díaz/);
  await page.locator('#borrar').click(); await page.getByRole('button', { name: 'Sí, borrar', exact: true }).click();
  assert.equal(await filas().count(), 1); assert.match(await filas().first().innerText(), /Ana Ruiz/);
  assert.equal(await page.locator('#borrar').isDisabled(), true);
  await ir('ficha'); assert.equal(await page.locator('#sin-ficha').isVisible(), true);
  await ir('lista'); await filas().first().click(); await page.locator('#borrar').click();
  await page.getByRole('button', { name: 'Sí, borrar', exact: true }).click();
  assert.equal(await page.locator('#vacio').isVisible(), true); assert.equal(await filas().count(), 0);
});

// Detecta foto guardada sin confirmar, selección inválida y foto aplicada al socio equivocado.
test('foto local: vista previa, cancelar selector/edición, error y guardado por identidad', async () => {
  await abrir(); await ejemplos(); await editar(1);
  await subirFoto({ name: 'texto.txt', mimeType: 'text/plain', buffer: Buffer.from('no es foto') });
  assert.match(await texto('#error-foto'), /PNG o JPEG/);
  await subirFoto(png); await page.waitForFunction(() => !document.querySelector('#foto-borrador').hidden);
  const fuente = await page.locator('#foto-borrador').getAttribute('src'); assert.match(fuente, /^data:image\/png/);
  await subirFoto([]); assert.equal(await page.locator('#foto-borrador').getAttribute('src'), fuente);
  await foto('08-foto-borrador-1920'); await page.locator('#cancelar-edicion').click();
  assert.equal(await page.locator('#lista img').count(), 0);
  await editar(1); assert.equal(await page.locator('#foto-borrador').isVisible(), false);
  await subirFoto(png); await page.waitForFunction(() => !document.querySelector('#foto-borrador').hidden);
  await page.locator('#guardar-edicion').click(); await page.getByRole('button', { name: 'Sí, guardar', exact: true }).click();
  assert.equal(await filas().nth(1).locator('img').count(), 1); assert.equal(await filas().first().locator('img').count(), 0);
  await filas().nth(1).dblclick(); assert.equal(await page.locator('#foto-ficha').isVisible(), true);
  assert.equal(await page.locator('#foto-ficha').getAttribute('src'), fuente); await foto('09-ficha-foto-1920');
});

test('fusión comparte alta, lista y ficha D02; resumen independiente de selección, recursos y tema', async () => {
  await abrir('fusion'); await alta('Ana Ruiz', '28'); await alta('Bruno Díaz', '37');
  await ir('lista'); await filas().first().dblclick(); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  await page.locator('#vip').click(); await page.locator('#nombre-carne').fill('Ana Prado');
  await page.locator('#bloquear').click(); assert.equal(await page.locator('#aplicar').isDisabled(), true);
  await page.locator('#bloquear').click(); await page.locator('#aplicar').click(); assert.equal(await texto('#ficha-nombre'), 'Ana Prado');
  await ir('alta'); assert.equal(await texto('#resumen-nombre'), 'Bruno Díaz');
  await editar(1); await page.locator('#edit-nombre').fill('Bruno Sol'); await page.locator('#guardar-edicion').click();
  await page.getByRole('button', { name: 'Sí, guardar', exact: true }).click();
  await ir('alta'); assert.equal(await texto('#resumen-nombre'), 'Bruno Sol');
  await page.locator('#nombre').fill(' ana prado '); await page.locator('#edad').fill('28'); await page.locator('#guardar').click();
  assert.match(await texto('#error'), /Ya existe/);
  await ir('lista'); await filas().first().dblclick(); assert.equal(await texto('#ficha-tipo'), 'Socio VIP');
  const fijo = await page.locator('#recurso-estatico').evaluate(e => getComputedStyle(e).backgroundColor);
  await page.locator('#color').click();
  assert.equal(await page.locator('#recurso-estatico').evaluate(e => getComputedStyle(e).backgroundColor), fijo);
  assert.notEqual(await page.locator('#recurso-dinamico').evaluate(e => getComputedStyle(e).backgroundColor), fijo);
  await page.locator('#tema').click(); assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  await foto('10-fusion-oscuro-1920'); await ir('lista'); assert.match(await filas().first().innerText(), /Ana Prado.*VIP/s);
  await page.reload(); assert.equal(await filas().count(), 0);
});

// Detecta etiqueta VIP obsoleta tras cambiar socio y un selector inválido que deja Guardar bloqueado.
test('VIP refleja el socio abierto; cambiar de archivo durante lectura no bloquea la edición', async () => {
  await abrir('fusion'); await ejemplos(); await filas().nth(1).dblclick();
  assert.equal(await page.locator('#vip').getAttribute('aria-pressed'), 'true');
  assert.equal(await texto('#vip'), 'Quitar VIP');
  await page.locator('#vip').click(); assert.equal(await texto('#vip'), 'Activar VIP');
  await editar(1);
  await page.locator('#archivo-foto').evaluate(input => {
    const seleccionar = archivo => {
      const datos = new DataTransfer(); datos.items.add(archivo); input.files = datos.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };
    seleccionar(new File([new Uint8Array(100000)], 'grande.png', { type: 'image/png' }));
    seleccionar(new File(['texto'], 'invalido.txt', { type: 'text/plain' }));
  });
  assert.equal(await page.locator('#guardar-edicion').isEnabled(), true);
  assert.match(await texto('#error-foto'), /PNG o JPEG/);
});

test('selector real con archivo en disco, imagen ilegible y lectura cancelada al salir', async () => {
  await abrir(); await ejemplos(); await editar(0);
  mkdirSync('/tmp/opencode/master-b6', { recursive: true });
  writeFileSync('/tmp/opencode/master-b6/retrato-local.png', png.buffer);
  const selector = page.waitForEvent('filechooser'); await page.locator('#elegir-foto').click();
  await (await selector).setFiles('/tmp/opencode/master-b6/retrato-local.png');
  await page.waitForFunction(() => !document.querySelector('#foto-borrador').hidden);
  const anterior = await page.locator('#foto-borrador').getAttribute('src');
  await subirFoto({ name: 'rota.png', mimeType: 'image/png', buffer: Buffer.from('imagen ilegible') });
  await page.waitForFunction(() => document.querySelector('#error-foto').textContent.includes('No se pudo leer'));
  assert.equal(await page.locator('#foto-borrador').getAttribute('src'), anterior);
  assert.equal(await page.locator('#guardar-edicion').isEnabled(), true);
  await page.locator('#archivo-foto').evaluate(input => {
    const archivos = new DataTransfer();
    archivos.items.add(new File([new Uint8Array(100000)], 'tardia.png', { type: 'image/png' }));
    input.files = archivos.files; input.dispatchEvent(new Event('change', { bubbles: true }));
    Marco.ir('lista');
  });
  await editar(1); assert.equal(await page.locator('#foto-borrador').isVisible(), false);
  assert.equal(await page.locator('#guardar-edicion').isEnabled(), true);
  assert.equal(await page.locator('#error-foto').isVisible(), false);
});

test('fusión: límites, resumen tras borrar, foco/tema/duplicados y recursos sobre el socio correcto', async () => {
  await abrir('fusion'); await alta('Ana Ruiz', '+16'); await alta('Bruno Díaz', '99');
  await ir('lista'); await filas().first().dblclick();
  await page.locator('#nombre-carne').fill('BRUNO DÍAZ'); await page.locator('#aplicar').click();
  assert.match(await texto('#error-ficha'), /Ya existe/); assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  await page.locator('#nombre-carne').fill('   '); await page.locator('#aplicar').click();
  assert.match(await texto('#error-ficha'), /nombre/);
  const estilo = (s, p) => page.locator(s).evaluate((e, propiedad) => getComputedStyle(e)[propiedad], p);
  const marco = await estilo('.marco-franja', 'backgroundColor');
  const fijo = await estilo('#recurso-estatico', 'backgroundColor');
  await page.locator('#tema').click();
  assert.equal(await estilo('.marco-franja', 'backgroundColor'), marco);
  await page.locator('#nombre-carne').fill('Borrador');
  await page.locator('#color').focus(); await page.mouse.move(0, 0);
  const normal = await estilo('#nombre-carne', 'backgroundColor');
  await page.locator('#nombre-carne').focus(); assert.notEqual(await estilo('#nombre-carne', 'backgroundColor'), normal);
  await foto('12-oscuro-foco-1920'); await page.locator('#bloquear').click();
  await page.keyboard.press('Tab'); assert.notEqual(await page.evaluate(() => document.activeElement.id), 'nombre-carne');
  assert.notEqual(await estilo('#nombre-carne', 'backgroundColor'), normal); await foto('13-oscuro-bloqueo-1920');
  await page.locator('#vip').click(); const trazoVIP = await estilo('#tarjeta', 'borderTopColor');
  await page.locator('#color').click(); assert.equal(await estilo('#tarjeta', 'borderTopColor'), trazoVIP);
  assert.equal(await estilo('#recurso-estatico', 'backgroundColor'), fijo);
  assert.equal(await page.locator('#nombre-carne').inputValue(), 'Borrador');
  await page.locator('#vip').click(); assert.equal(await estilo('#tarjeta', 'borderTopColor'), 'rgb(0, 107, 94)');
  await page.locator('#tema').click();
  await page.locator('button.marco-tema').click();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  await page.locator('button.marco-tema').click();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'claro');
  await ir('lista'); await filas().nth(1).click(); await page.locator('#borrar').click();
  await page.getByRole('button', { name: 'Sí, borrar', exact: true }).click();
  await ir('alta'); assert.equal(await page.locator('#resumen').isVisible(), false);
  assert.match(await texto('#sin-altas'), /eliminado/); assert.match(await texto('#total'), /1/);
  await alta('Bruno Díaz', '37'); assert.equal(await filas().count(), 2);
  await editar(1); await page.locator('#edit-nombre').fill('Bruno Sol'); await page.locator('#guardar-edicion').click();
  await page.getByRole('button', { name: 'Sí, guardar', exact: true }).click();
  assert.match(await filas().first().innerText(), /Ana Ruiz.*16 años/s);
  assert.match(await filas().nth(1).innerText(), /Bruno Sol.*37 años/s);
});

test('interruptor con una ampliación (B18), enlaces A/B, hash y tamaños de uso', async () => {
  await abrir(); await ejemplos(); await page.locator('.marco-interruptor input').check();
  assert.equal(await page.locator('[data-ampliacion]').count(), 1); assert.equal(await filas().count(), 2);
  await page.reload(); assert.equal(await page.locator('.marco-interruptor input').isChecked(), true);
  await ejemplos(); await filas().first().dblclick(); await page.reload();
  assert.equal(await page.locator('[data-pantalla="ficha"]').isVisible(), true); assert.equal(await page.locator('#sin-ficha').isVisible(), true);
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /fusion.html/);
  await alta('Nombre largo de cuarenta caracteres aquí', '99');
  for (const [width, height] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height });
    for (const id of ['alta', 'lista', 'edicion', 'ficha']) {
      await ir(id); assert.equal(await page.locator('.pantalla.activa').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true);
      await foto(`11-fusion-${id}-${width}`);
    }
  }
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /modulo.html/);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  await ejemplos();
  for (const [width, height] of [[1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height });
    await filas().first().click();
    for (const id of ['lista', 'alta', 'edicion', 'ficha']) {
      await ir(id);
      assert.equal(await page.locator('.pantalla.activa').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true);
      await foto(`14-modulo-${id}-${width}`);
    }
    await ir('lista');
  }
});

// B18 · SwipeView: arrastrar la fila hacia la izquierda muestra Editar y Borrar (RightItems).
// Teclado documentado: con el foco en la fila, Flecha izquierda abre (swipeView.Open(OpenSwipeItem.RightItems))
// y lleva el foco a Editar; Flecha derecha o Escape la cierran y devuelven el foco a la fila.
async function deslizar(fila, dx = -120) {
  const caja = await fila.boundingBox();
  const y = caja.y + caja.height / 2, x = dx < 0 ? caja.x + caja.width - 20 : caja.x + 20; // desde el contenido, no desde un SwipeItem
  await page.mouse.move(x, y); await page.mouse.down();
  await page.mouse.move(x + dx / 2, y, { steps: 3 }); await page.mouse.move(x + dx, y, { steps: 3 });
  await page.mouse.up();
}
const accion = (fila, nombre) => fila.getByRole('button', { name: nombre, exact: true });
for (const tipo of ['modulo', 'fusion']) {
  test(`B18 ${tipo}: SwipeView encendido con puntero y teclado, Borrar confirma igual; apagado no se desliza`, async () => {
    await abrir(tipo); await ejemplos();
    const ana = filas().nth(0), bruno = filas().nth(1);
    await deslizar(ana);
    assert.equal(await accion(ana, 'Editar').isVisible(), false, 'apagado: la fila no se desliza');
    await bruno.focus(); await page.keyboard.press('ArrowLeft');
    assert.equal(await accion(bruno, 'Editar').isVisible(), false, 'apagado: el teclado tampoco');

    await page.locator('.marco-interruptor input').check();
    assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '1');
    const entrada = page.locator('section.marco-amps button');
    assert.equal(await entrada.count(), 1);
    assert.match(await entrada.innerText(), /SwipeView[\s\S]*Lista de socios/);
    assert.ok(await page.locator('a.marco-amp').isVisible());
    assert.ok((await page.locator('a.marco-amp').getAttribute('href')).startsWith('README.html#5-'));

    await deslizar(ana);
    assert.ok(await accion(ana, 'Editar').isVisible()); assert.ok(await accion(ana, 'Borrar').isVisible());
    assert.equal(await accion(bruno, 'Editar').isVisible(), false, 'solo se abre la fila deslizada');
    await foto(`b18-${tipo}-swipe-1920`);
    await accion(ana, 'Borrar').click();
    assert.equal(await page.locator('.m-alerta').count(), 1);
    assert.match(await page.locator('.m-alerta').innerText(), /Confirmar borrado[\s\S]*¿Borrar a Ana Ruiz\? No se puede deshacer\./);
    await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
    assert.equal(await filas().count(), 2, 'cancelar no borra');
    assert.equal(await accion(ana, 'Borrar').isVisible(), false, 'tras invocar, la fila se cierra');
    await deslizar(ana); await deslizar(ana, 120);
    assert.equal(await accion(ana, 'Editar').isVisible(), false, 'deslizar a la derecha la cierra');

    await bruno.focus(); await page.keyboard.press('ArrowLeft');
    assert.ok(await accion(bruno, 'Borrar').isVisible());
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Editar');
    await page.keyboard.press('Escape');
    assert.equal(await accion(bruno, 'Editar').isVisible(), false);
    assert.equal(await bruno.evaluate(e => e === document.activeElement), true, 'Escape devuelve el foco a la fila');
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Enter');
    assert.equal(await page.locator('[data-pantalla="edicion"]').isVisible(), true, 'Editar abre la edición');
    assert.match(await page.locator('#edit-nombre').inputValue(), /^Bruno/);
    await ir('lista');
    await bruno.focus(); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.match(await page.locator('.m-alerta').innerText(), /¿Borrar a Bruno/);
    await page.getByRole('button', { name: 'Sí, borrar', exact: true }).click();
    assert.equal(await filas().count(), 1);

    await page.locator('.marco-interruptor input').uncheck();
    await deslizar(filas().first());
    assert.equal(await accion(filas().first(), 'Editar').isVisible(), false, 'apagado de nuevo: no se desliza');
  });
}
