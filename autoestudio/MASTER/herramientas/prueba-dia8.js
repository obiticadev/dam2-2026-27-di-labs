// NODE_PATH=<node_modules con playwright-core> node --test herramientas/prueba-dia8.js
// D08 · TienDaApp (práctica completa 4). Cada caso abre un contexto nuevo: localStorage vacío = primera ejecución.
// La recarga simula cerrar y abrir la app. Los textos esperados son los de la sección 6 del README.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D08-tienda');
const ORIGINAL = 'Luis#Fernandez Alcaraz#Madrid#lfa@pmail.com#Elegante#True\n' +
  'Maria#Huerta Perines#Ceuta#mhp@yaju.es#Simpatica y alta#False\n' +
  'Bermudo#Kilom Poope#Madrid#bkp@reko.ism#muy joven#True\n';
before(async () => { browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' }); });
after(async () => { await browser?.close(); });
beforeEach(async () => {
  errores = []; red = [];
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  page = await context.newPage(); page.setDefaultTimeout(2500);
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href);
});
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'consola y recursos sin errores');
  assert.deepEqual(red, [], 'sin peticiones externas');
});
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const pestana = nombre => page.locator('.pantalla.activa [data-tab]').filter({ hasText: new RegExp(`^${nombre}$`) });
const alerta = () => page.locator('.m-alerta');
const boton = nombre => page.locator('.m-alerta-botones').getByRole('button', { name: nombre, exact: true });
const mensaje = async () => { const t = await alerta().innerText(); return t; };
const cerrar = async (nombre = 'OK') => { await boton(nombre).click(); await alerta().waitFor({ state: 'detached' }); };
const altas = () => page.locator('#altas-lista .m-item');
const rellenar = async datos => { for (const [k, v] of Object.entries(datos)) await page.fill(`#alta-${k}`, v); };
const archivo = () => page.evaluate(() => localStorage.getItem('master-d08-modulo/datosClientes.txt'));
const NUEVO = { nombre: 'Ana', apellidos: 'Ruiz Gil', ciudad: 'Toledo', correo: 'ana@correo.es', comentarios: 'Nueva' };

test('arranque: Bienvenida con logo, nombre y reloj que avanza; cuatro pestañas bajo la barra', async () => {
  assert.equal(await activa(), 'bienvenida');
  assert.equal(await page.locator('.app-ventana').getAttribute('data-titulo'), 'TienDaApp');
  assert.ok(await page.locator('.m-logo-tienda').isVisible());
  assert.equal(await page.locator('.m-nombre-tienda').innerText(), 'Ultramarinos La Esquina');
  const reloj = page.locator('#reloj');
  assert.match(await reloj.innerText(), /^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}$/);
  const antes = await reloj.innerText();
  await page.waitForTimeout(1100);
  assert.notEqual(await reloj.innerText(), antes, 'el reloj se actualiza cada segundo');
  assert.deepEqual(await page.locator('.pantalla.activa [data-tab]').allInnerTexts(),
    ['Bienvenida', 'Altas', 'Consulta Lista', 'Consulta individual con búsqueda']);
  const barra = await page.locator('.pantalla.activa .m-barra').boundingBox();
  const nav = await page.locator('.pantalla.activa .m-nav').boundingBox();
  assert.ok(nav.y >= barra.y + barra.height - 1, 'en Windows las pestañas van debajo de la barra');
  assert.equal(await page.locator('.marco-dia').count(), 9);
  assert.equal(await page.locator('.marco-ab .no-existe').innerText(), 'B · Fusión', 'sin fusión');
  assert.equal(await page.locator('.marco-ab a[href="fusion.html"]').count(), 0);
});

test('Altas: lista «Apellidos Nombre» ordenada; seleccionar carga el formulario y se resalta', async () => {
  await pestana('Altas').click();
  assert.equal(await activa(), 'altas');
  assert.deepEqual(await altas().allInnerTexts(), ['Fernandez Alcaraz Luis', 'Huerta Perines Maria', 'Kilom Poope Bermudo']);
  assert.deepEqual(await page.locator('.pantalla.activa .m-toolbar-item').allInnerTexts(), ['Añadir', 'Modificar', 'Borrar', 'Limpiar', 'Guardar clientes']);
  await altas().nth(1).click();
  assert.equal(await page.inputValue('#alta-nombre'), 'Maria');
  assert.equal(await page.inputValue('#alta-correo'), 'mhp@yaju.es');
  assert.equal(await page.isChecked('#alta-vip'), false);
  assert.match(await altas().nth(1).getAttribute('class'), /seleccionado/);
  await page.click('#limpiar');
  assert.equal(await page.inputValue('#alta-nombre'), '');
  assert.equal(await page.locator('#altas-lista .seleccionado').count(), 0);
});

test('Altas: validaciones en orden (vacío → # → duplicado) y Modificar/Borrar sin selección', async () => {
  await pestana('Altas').click();
  await page.click('#anadir');
  assert.match(await mensaje(), /Todos los campos deben estar llenos\./); await cerrar();
  await rellenar({ ...NUEVO, comentarios: 'a#b' });
  await page.click('#anadir');
  assert.match(await mensaje(), /Los campos no pueden contener el carácter #\./); await cerrar();
  await rellenar({ ...NUEVO, correo: 'LFA@pmail.com' });
  await page.click('#anadir');
  assert.match(await mensaje(), /El cliente ya existe\./); await cerrar();
  await page.click('#limpiar');
  await page.click('#modificar');
  assert.match(await mensaje(), /Debe seleccionar un cliente para modificar\./); await cerrar();
  await page.click('#borrar');
  assert.match(await mensaje(), /Debe seleccionar un cliente para borrar\./); await cerrar();
  assert.equal(await altas().count(), 3);
});

test('Altas: añadir, modificar y borrar; sin Guardar no llega al archivo y se pierde al recargar', async () => {
  await pestana('Altas').click();
  await rellenar(NUEVO); await page.check('#alta-vip');
  await page.click('#anadir');
  assert.equal(await alerta().count(), 0);
  assert.equal(await page.inputValue('#alta-nombre'), '', 'el formulario se limpia');
  assert.deepEqual(await altas().allInnerTexts(), ['Fernandez Alcaraz Luis', 'Huerta Perines Maria', 'Kilom Poope Bermudo', 'Ruiz Gil Ana']);
  await altas().filter({ hasText: 'Huerta' }).click();
  await page.fill('#alta-ciudad', 'Sevilla');
  await page.click('#modificar');
  await altas().filter({ hasText: 'Huerta' }).click();
  assert.equal(await page.inputValue('#alta-ciudad'), 'Sevilla');
  await page.click('#borrar');
  assert.match(await mensaje(), /Éxito[\s\S]*Cliente borrado correctamente\./); await cerrar();
  assert.equal(await altas().filter({ hasText: 'Huerta' }).count(), 0);
  assert.equal(await archivo(), ORIGINAL, 'el archivo no cambia hasta Guardar');
  await page.reload();
  await pestana('Altas').click();
  assert.equal(await altas().count(), 3, 'lo no guardado se pierde al reabrir');
});

test('Guardar clientes escribe el archivo con # y True/False; sobrevive a la recarga', async () => {
  await pestana('Altas').click();
  await rellenar(NUEVO);
  await page.click('#anadir');
  await page.click('#guardar');
  assert.match(await mensaje(), /Clientes guardados en datosClientes\.txt\./); await cerrar();
  assert.equal(await archivo(), ORIGINAL + 'Ana#Ruiz Gil#Toledo#ana@correo.es#Nueva#False\n');
  await page.reload();
  await pestana('Altas').click();
  assert.equal(await altas().count(), 4);
});

test('ampliación: Borrar pide confirmación solo con el interruptor; Cancelar no borra', async () => {
  await pestana('Altas').click();
  assert.equal(await page.locator('#altas-ampliacion').isVisible(), false);
  await page.getByRole('switch').check();
  assert.ok(await page.locator('#altas-ampliacion').isVisible());
  await altas().first().click();
  await page.click('#borrar');
  assert.match(await mensaje(), /¿Borrar a Luis Fernandez Alcaraz\?/);
  await cerrar('Cancelar');
  assert.equal(await altas().count(), 3);
  await page.click('#borrar');
  await boton('Sí, borrar').click(); // le sigue la alerta de Éxito
  await boton('Sí, borrar').waitFor({ state: 'detached' });
  assert.match(await mensaje(), /Cliente borrado correctamente\./); await cerrar();
  assert.equal(await altas().count(), 2);
});

test('Consulta Lista: Pickers Todas/Todos, ciudades distintas y filtros combinados', async () => {
  await pestana('Consulta Lista').click();
  assert.equal(await page.inputValue('#lista-ciudad'), 'Todas');
  assert.equal(await page.inputValue('#lista-tipo'), 'Todos');
  assert.deepEqual(await page.locator('#lista-ciudad option').allInnerTexts(), ['Todas', 'Madrid', 'Ceuta']);
  const filas = page.locator('#lista-filas .m-item');
  assert.equal(await filas.count(), 3);
  assert.deepEqual(await filas.first().locator('[role="cell"]').allInnerTexts(),
    ['Fernandez Alcaraz', 'Luis', 'Madrid', 'lfa@pmail.com', 'Elegante', 'Sí']);
  await page.selectOption('#lista-ciudad', 'Madrid');
  assert.equal(await filas.count(), 2);
  await page.selectOption('#lista-tipo', 'No VIP');
  assert.equal(await filas.count(), 0);
  assert.equal(await page.locator('#lista-vacio').innerText(), 'Ningún cliente coincide con los filtros.');
  await page.selectOption('#lista-ciudad', 'Ceuta');
  assert.deepEqual(await filas.locator('[role="cell"]:nth-child(2)').allInnerTexts(), ['Maria']);
});

test('Consulta individual: primero seleccionado, Anterior/Siguiente en los extremos, búsqueda y estrella VIP', async () => {
  await pestana('Consulta individual con búsqueda').click();
  const tarjetas = page.locator('#individual-lista .m-tarjeta');
  assert.equal(await tarjetas.count(), 3);
  assert.match(await tarjetas.first().getAttribute('class'), /seleccionado/);
  assert.equal(await page.isDisabled('#anterior'), true);
  assert.equal(await page.isDisabled('#siguiente'), false);
  assert.equal(await tarjetas.first().locator('.m-estrella').getAttribute('aria-label'), 'Cliente VIP');
  assert.equal(await tarjetas.nth(1).locator('.m-estrella').getAttribute('aria-label'), 'Cliente no VIP');
  await page.click('#siguiente'); await page.click('#siguiente');
  assert.match(await tarjetas.nth(2).getAttribute('class'), /seleccionado/);
  assert.equal(await page.isDisabled('#siguiente'), true);
  await page.click('#anterior');
  assert.match(await tarjetas.nth(1).getAttribute('class'), /seleccionado/);
  assert.equal(await page.getAttribute('#buscar', 'placeholder'), 'Buscar cliente...');
  await page.fill('#buscar', 'madrid');
  assert.equal(await tarjetas.count(), 2);
  assert.match(await tarjetas.first().getAttribute('class'), /seleccionado/);
  await page.fill('#buscar', 'yaju');
  assert.deepEqual(await tarjetas.locator('strong').allInnerTexts(), ['Maria']);
  assert.equal(await page.isDisabled('#anterior'), true);
  assert.equal(await page.isDisabled('#siguiente'), true);
  await page.fill('#buscar', 'zzz');
  assert.equal(await tarjetas.count(), 0);
  assert.equal(await page.locator('#individual-vacio').innerText(), 'Ningún cliente coincide con la búsqueda.');
});

test('Simulador: sin archivo arranca sin clientes; restaurar devuelve los tres del aula', async () => {
  await page.evaluate(() => Marco.ir('simulador'));
  assert.equal(await page.inputValue('#sim-archivo'), ORIGINAL);
  await page.click('#sim-borrar');
  await page.reload();
  await page.evaluate(() => Marco.ir('altas'));
  assert.equal(await altas().count(), 0);
  assert.ok(await page.locator('#altas-vacio').isVisible());
  await page.evaluate(() => Marco.ir('lista'));
  assert.equal(await page.locator('#lista-vacio').innerText(), 'No hay clientes.');
  await page.evaluate(() => Marco.ir('simulador'));
  await page.click('#sim-restaurar');
  await page.reload();
  await page.evaluate(() => Marco.ir('altas'));
  assert.equal(await altas().count(), 3);
});

for (const [ancho, alto] of [[1920, 1080], [1280, 800], [900, 700]]) {
  test(`${ancho}×${alto}: ninguna pantalla desborda en horizontal, en claro y oscuro`, async () => {
    await page.setViewportSize({ width: ancho, height: alto });
    for (const tema of ['claro', 'oscuro']) {
      await page.evaluate(t => Marco.tema(t), tema);
      for (const p of ['bienvenida', 'altas', 'lista', 'individual', 'simulador']) {
        await page.evaluate(id => Marco.ir(id), p);
        const desborde = await page.evaluate(() => {
          const v = document.querySelector('.app-ventana');
          return [document.documentElement.scrollWidth > innerWidth, v.scrollWidth > v.clientWidth + 1];
        });
        assert.deepEqual(desborde, [false, false], `${p} (${tema})`);
      }
    }
  });
}
