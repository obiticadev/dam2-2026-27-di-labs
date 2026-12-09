// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia2.js
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D02-ficha-estilo');
const capturas = process.env.MASTER_CAPTURAS;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  if (capturas) mkdirSync(capturas, { recursive: true });
});
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true, colorScheme: 'light' });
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
const abrir = (tipo = 'modulo') => page.goto(pathToFileURL(`${carpeta}/${tipo}.html`).href);
const texto = s => page.locator(s).innerText();
const estilo = (s, propiedad) => page.locator(s).evaluate((e, p) => getComputedStyle(e)[p], propiedad);
const foto = async n => { if (capturas) await page.screenshot({ path: `${capturas}/${n}.png` }); };
async function alta(nombre = 'Ana Ruiz', edad = '28', aceptar = true) {
  await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  await page.locator('#guardar').click();
  await page.getByRole('button', { name: aceptar ? 'Sí, dar de alta' : 'Cancelar', exact: true }).click();
}

// Sin el cambio de variante, el contenido y el aspecto siguen siendo los normales.
test('VIP cambia estilo y contenido sin perder el socio; vuelve al estilo base', async () => {
  await abrir();
  const normal = await estilo('#tarjeta', 'backgroundColor');
  await foto('01-normal-1920');
  await page.locator('#vip').click();
  assert.equal(await texto('#ficha-tipo'), 'Socio VIP');
  assert.notEqual(await estilo('#tarjeta', 'backgroundColor'), normal);
  assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  assert.equal(await texto('#ficha-edad'), '28 años');
  assert.equal(await page.locator('#vip').getAttribute('aria-pressed'), 'true');
  await foto('02-vip-1920');
  await page.locator('#vip').click();
  assert.equal(await texto('#ficha-tipo'), 'Socio normal');
  assert.equal(await estilo('#tarjeta', 'backgroundColor'), normal);
});

test('Entry valida y aplica texto seguro; bloqueo real y estados Focused, Disabled y Normal', async () => {
  await abrir();
  await page.locator('#nombre-carne').fill('   '); await page.locator('#aplicar').click();
  assert.equal(await page.locator('#error-ficha').isVisible(), true);
  assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  await foto('03-error-1920');
  await page.locator('#nombre-carne').fill('  <b>Eva</b>  '); await page.locator('#aplicar').click();
  assert.equal(await texto('#ficha-nombre'), '<b>Eva</b>');
  assert.equal(await page.locator('#tarjeta b').count(), 0);
  assert.equal(await page.locator('#error-ficha').isVisible(), false);
  await page.locator('#color').focus(); await page.mouse.move(0, 0);
  const normal = await estilo('#nombre-carne', 'backgroundColor');
  await page.locator('#nombre-carne').focus();
  assert.notEqual(await estilo('#nombre-carne', 'backgroundColor'), normal);
  await foto('04-foco-1920');
  await page.locator('#bloquear').click();
  assert.equal(await page.locator('#nombre-carne').isDisabled(), true);
  assert.equal(await page.locator('#aplicar').isDisabled(), true);
  assert.notEqual(await estilo('#nombre-carne', 'backgroundColor'), normal);
  await foto('05-deshabilitado-1920');
  await page.locator('#bloquear').click();
  assert.equal(await page.locator('#nombre-carne').isEnabled(), true);
  assert.equal(await page.locator('#aplicar').isEnabled(), true);
  await page.locator('#color').focus(); await page.mouse.move(0, 0);
  assert.equal(await estilo('#nombre-carne', 'backgroundColor'), normal);
  await page.locator('#nombre-carne').fill('N'.repeat(41));
  assert.equal((await page.locator('#nombre-carne').inputValue()).length, 40);
});

test('reemplazar un recurso actualiza solo el dinámico sin borrar borrador ni VIP', async () => {
  await abrir(); await page.locator('#vip').click();
  await page.locator('#nombre-carne').fill('Borrador');
  const fijo = await estilo('#recurso-estatico', 'backgroundColor');
  const inicial = await estilo('#recurso-dinamico', 'backgroundColor');
  await page.locator('#color').click();
  assert.equal(await estilo('#recurso-estatico', 'backgroundColor'), fijo);
  assert.notEqual(await estilo('#recurso-dinamico', 'backgroundColor'), inicial);
  assert.equal(await page.locator('#nombre-carne').inputValue(), 'Borrador');
  assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz');
  assert.equal(await texto('#ficha-tipo'), 'Socio VIP');
  await page.locator('#color').click();
  assert.equal(await estilo('#recurso-dinamico', 'backgroundColor'), inicial);
});

test('tema arranca en claro y se simula con el botón sin cambiar el marco ni los datos', async () => {
  await abrir();
  const marco = await estilo('.marco-franja', 'backgroundColor');
  const claro = await estilo('.app-ventana', 'backgroundColor');
  await page.locator('#vip').click(); await page.locator('#tema').click();
  assert.notEqual(await estilo('.app-ventana', 'backgroundColor'), claro);
  assert.equal(await estilo('.marco-franja', 'backgroundColor'), marco);
  assert.equal(await texto('#ficha-tipo'), 'Socio VIP');
  await page.locator('#nombre-carne').focus(); await foto('06-oscuro-foco-1920');
  await page.locator('#tema').click();
  assert.equal(await estilo('.app-ventana', 'backgroundColor'), claro);
  await page.emulateMedia({ colorScheme: 'dark' });
  assert.equal(await estilo('.app-ventana', 'backgroundColor'), claro, 'el sistema no manda');
  await page.locator('button.marco-tema').click();
  assert.notEqual(await estilo('.app-ventana', 'backgroundColor'), claro);
  assert.equal(await estilo('.marco-franja', 'backgroundColor'), marco);
  await page.reload();
  assert.notEqual(await estilo('.app-ventana', 'backgroundColor'), claro, 'la elección se recuerda');
  assert.equal(await texto('#ficha-tipo'), 'Socio normal');
});

test('interruptor con una ampliación (B18), hash y tamaños de uso; A/B disponible al cerrar D02', async () => {
  await abrir(); await page.locator('.marco-interruptor input').check();
  assert.equal(await page.locator('[data-ampliacion]').count(), 1);
  assert.equal(await page.locator('#tarjeta').isVisible(), true);
  await page.reload();
  assert.equal(await page.locator('.marco-interruptor input').isChecked(), true);
  assert.equal(await page.locator('[data-pantalla="ficha"]').isVisible(), true);
  assert.equal(await page.locator('.marco-ab a').getAttribute('href'), 'fusion.html');
  for (const [width, height] of [[1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height }); await page.locator('#vip').click();
    await page.locator('#nombre-carne').fill('Nombre largo de cuarenta caracteres aquí');
    await page.locator('#aplicar').click();
    assert.equal(await page.locator('.pantalla.activa').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true);
    await foto(`07-ficha-${width}`); await page.locator('#tema').click(); await foto(`08-oscuro-${width}`);
  }
});

test('fusión vacía, cancelación, objeto compartido, limpieza y duplicados tras editar la ficha', async () => {
  await abrir('fusion'); await page.locator('#abrir-ficha').click();
  assert.equal(await page.locator('#sin-ficha').isVisible(), true);
  assert.equal(await page.locator('#con-ficha').isVisible(), false);
  await foto('09-fusion-vacia-1920'); await page.locator('#volver-alta').click();
  await alta('Ana Ruiz', '28', false);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  await alta(); await page.locator('#nombre').fill('Borrador distinto'); await page.locator('#limpiar').click();
  await page.locator('#abrir-ficha').click();
  assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz'); assert.equal(await texto('#ficha-edad'), '28 años');
  await page.locator('#vip').click(); await page.locator('#nombre-carne').fill('Eva Soto');
  await page.locator('#aplicar').click(); await page.locator('#volver-alta').click();
  assert.equal(await texto('#resumen-nombre'), 'Eva Soto'); assert.equal(await texto('#total'), 'Altas de esta sesión: 1');
  await page.locator('#nombre').fill(' eva soto '); await page.locator('#edad').fill('28'); await page.locator('#guardar').click();
  assert.equal(await texto('#error'), 'Ya existe un socio con ese nombre.');
  await alta('Otro socio', '99'); await page.locator('#abrir-ficha').click();
  assert.equal(await texto('#ficha-tipo'), 'Socio normal');
  await page.locator('#nombre-carne').fill('EVA SOTO'); await page.locator('#aplicar').click();
  assert.equal(await page.locator('#error-ficha').isVisible(), true);
  assert.equal(await texto('#ficha-nombre'), 'Otro socio');
  await foto('10-fusion-error-1920'); await page.reload();
  assert.equal(await page.locator('#sin-ficha').isVisible(), true);
});

test('fusión mantiene validación D01, Completed, límites y guardia contra doble confirmación', async () => {
  await abrir('fusion'); await page.locator('#guardar').click();
  assert.equal(await texto('#error'), 'Escribe el nombre del socio.');
  for (const edad of ['', 'abc', '15', '100', '16.5', '1e2', '0x20']) {
    await page.locator('#nombre').fill('Ana'); await page.locator('#edad').fill(edad); await page.locator('#guardar').click();
    assert.equal(await texto('#error'), 'La edad debe ser un número entero entre 16 y 99 años.');
    assert.equal(await page.locator('.m-alerta').count(), 0);
  }
  await page.locator('#edad').fill('+16'); await page.locator('#edad').press('Enter');
  assert.equal(await page.locator('#guardar').isDisabled(), true);
  await page.locator('#guardar').evaluate(e => e.dispatchEvent(new Event('click')));
  assert.equal(await page.locator('.m-alerta').count(), 1); await page.keyboard.press('Escape');
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  await page.locator('#edad').press('Enter');
  await page.getByRole('button', { name: 'Sí, dar de alta', exact: true }).click();
  assert.equal(await texto('#resumen-edad'), '16 años');
  assert.equal(await page.locator('#edad').evaluate(e => e === document.activeElement), true);
  await page.locator('.marco-carril > ol button').filter({ hasText: 'Ficha normal' }).click();
  assert.equal(await texto('#ficha-nombre'), 'Ana'); await page.locator('#tema').click();
  await page.locator('#volver-alta').click(); await foto('11-fusion-alta-oscura-1920');
  for (const [width, height] of [[1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height });
    assert.equal(await page.locator('.pantalla.activa').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true);
    await foto(`12-fusion-alta-${width}`); await page.locator('#abrir-ficha').click();
    await foto(`13-fusion-ficha-${width}`); await page.locator('#volver-alta').click();
  }
});

// B18 · estados propios Válido/Inválido con VisualStateManager.GoToState desde TextChanged.
// Como en el vídeo 090, el estado cambia el fondo del Entry (en MAUI Entry no tiene color de borde).
for (const tipo of ['modulo', 'fusion']) {
  test(`B18 ${tipo}: encendido, el nombre del carné pasa a Válido/Inválido al escribir; apagado, no cambia`, async () => {
    await abrir(tipo);
    if (tipo === 'fusion') { await alta(); await page.locator('#abrir-ficha').click(); }
    const campo = page.locator('#nombre-carne');
    const fondo = async valor => {
      await campo.fill(valor); await campo.evaluate(e => e.blur());
      return estilo('#nombre-carne', 'backgroundColor');
    };
    const normal = await fondo('Ana Ruiz');
    assert.equal(await fondo(''), normal, 'apagado: vacío no cambia el fondo');
    assert.equal(await campo.getAttribute('aria-invalid'), null);
    await page.locator('.marco-interruptor input').check();
    assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '1');
    const entrada = page.locator('section.marco-amps button');
    assert.equal(await entrada.count(), 1);
    assert.match(await entrada.innerText(), /VisualStateManager\.\s*GoToState[\s\S]*Ficha normal/);
    assert.ok(await page.locator('a.marco-amp').isVisible());
    assert.ok((await page.locator('a.marco-amp').getAttribute('href')).startsWith('README.html#5-'));
    const invalido = await estilo('#nombre-carne', 'backgroundColor');
    assert.notEqual(invalido, normal, 'al encender se aplica el estado del texto actual (vacío → Inválido)');
    assert.equal(await campo.getAttribute('aria-invalid'), 'true');
    const valido = await fondo('Eva Soto');
    assert.notEqual(valido, normal); assert.notEqual(valido, invalido);
    assert.equal(await campo.getAttribute('aria-invalid'), 'false');
    assert.equal(await fondo('   '), invalido, 'solo espacios → Inválido');
    await campo.evaluate(e => { e.value = 'x'.repeat(41); e.dispatchEvent(new Event('input', { bubbles: true })); e.blur(); });
    assert.equal(await estilo('#nombre-carne', 'backgroundColor'), invalido, 'más de 40 → Inválido');
    assert.equal(await fondo('Eva Soto'), valido);
    assert.equal(await texto('#ficha-nombre'), 'Ana Ruiz', 'el estado no aplica el nombre');
    await foto(`b18-${tipo}-valido-1920`);
    await page.locator('.marco-interruptor input').uncheck();
    assert.equal(await estilo('#nombre-carne', 'backgroundColor'), normal, 'al apagar vuelve al fondo normal');
    assert.equal(await campo.getAttribute('aria-invalid'), null);
    assert.equal(await fondo(''), normal);
  });
}
