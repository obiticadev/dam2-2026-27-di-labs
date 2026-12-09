// NODE_PATH=<scratch>/node_modules node --test herramientas/prueba-dia1.js
// Dependencia de pruebas fuera del MASTER: playwright-core; navegador: /usr/bin/chromium.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { mkdirSync } = require('node:fs');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

const archivo = resolve(__dirname, '../talleres/D01-alta-socios/modulo.html');
const capturas = process.env.MASTER_CAPTURAS;
let browser, context, page, errores, red;

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  if (capturas) mkdirSync(capturas, { recursive: true });
});
after(async () => { await browser?.close(); });
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  page = await context.newPage();
  page.setDefaultTimeout(3000);
  errores = []; red = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(`${r.url()}: ${r.failure().errorText}`));
  page.on('request', r => { if (!r.url().startsWith('file:')) red.push(r.url()); });
  await page.goto(pathToFileURL(archivo).href);
});
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'sin errores de consola ni recursos fallidos');
  assert.deepEqual(red, [], 'sin peticiones de red');
});

const visible = selector => page.locator(selector).isVisible();
const texto = selector => page.locator(selector).innerText();
const foto = async nombre => { if (capturas) await page.screenshot({ path: `${capturas}/${nombre}.png` }); };
async function rellenar(nombre = 'Ana Ruiz', edad = '28') {
  await page.locator('#nombre').fill(nombre);
  await page.locator('#edad').fill(edad);
}
async function aceptarAlta() {
  await page.locator('#guardar').click();
  await page.getByRole('button', { name: 'Sí, dar de alta', exact: true }).click();
}

test('inicio: formulario vacío, marco del día 1 y resumen sin altas', async () => {
  assert.equal(await page.locator('.marco-dia').count(), 9);
  assert.equal(await page.locator('.marco-carril > ol button').count(), 1);
  assert.equal(await visible('[data-pantalla="alta"]'), true);
  assert.equal(await page.locator('#nombre').inputValue(), '');
  assert.equal(await page.locator('#edad').inputValue(), '');
  assert.equal(await visible('#error'), false);
  assert.equal(await visible('#sin-altas'), true);
  assert.equal(await visible('#resumen'), false);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  assert.equal(await page.locator('.marco-interruptor input').isChecked(), false);
  assert.equal(await page.locator('.marco-ab a').count(), 0, 'D01 no duplica el módulo como fusión');
  assert.equal(await page.locator('.marco-enlace').getAttribute('href'), 'README.html');
  await foto('01-vacio-1920');
});

test('validar nombre vacío y edades no enteras o fuera de 16–99 sin perder datos', async () => {
  await rellenar('   ', '28');
  await page.locator('#guardar').click();
  assert.equal(await texto('#error'), 'Escribe el nombre del socio.');
  assert.equal(await page.locator('#nombre').inputValue(), '   ');
  for (const edad of ['', 'abc', '15', '100', '16.5', '1e2', '0x20', '999999999999999999999']) {
    await rellenar('Ana Ruiz', edad);
    await page.locator('#guardar').click();
    assert.equal(await texto('#error'), 'La edad debe ser un número entero entre 16 y 99 años.', edad);
    assert.equal(await visible('#error'), true);
    assert.equal(await page.locator('#nombre').inputValue(), 'Ana Ruiz');
    assert.equal(await page.locator('#edad').inputValue(), edad);
    assert.equal(await page.locator('.m-alerta').count(), 0);
    assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  }
  await foto('02-validacion-1920');
});

test('cancelar con botón o Escape no crea un socio ni borra lo escrito', async () => {
  await rellenar();
  await page.locator('#guardar').click();
  assert.equal(await page.locator('#guardar').isDisabled(), true);
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Sí, dar de alta');
  await page.getByRole('button', { name: 'Cancelar', exact: true }).click();
  assert.equal(await page.locator('#guardar').isEnabled(), true);
  assert.equal(await page.locator('#guardar').evaluate(e => e === document.activeElement), true, 'el foco vuelve al botón que abrió la confirmación');
  await page.locator('#guardar').click();
  await foto('03-confirmacion-1920');
  await page.keyboard.press('Escape');
  assert.equal(await visible('#sin-altas'), true);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  assert.equal(await page.locator('#nombre').inputValue(), 'Ana Ruiz');
  assert.equal(await page.locator('#edad').inputValue(), '28');
  assert.equal(await page.locator('#guardar').isEnabled(), true);
});

test('confirmar crea una sola alta y el resumen conserva el objeto aunque edites los campos', async () => {
  await rellenar('  Ana Ruiz  ', ' 28 ');
  await aceptarAlta();
  assert.equal(await visible('#error'), false);
  assert.equal(await visible('#sin-altas'), false);
  assert.equal(await visible('#resumen'), true);
  assert.equal(await texto('#resumen-nombre'), 'Ana Ruiz');
  assert.equal(await texto('#resumen-edad'), '28 años');
  assert.equal(await texto('#total'), 'Altas de esta sesión: 1');
  await rellenar('Otro nombre', '40');
  assert.equal(await texto('#resumen-nombre'), 'Ana Ruiz', 'no es un reflejo de los Entry');
  assert.equal(await texto('#resumen-edad'), '28 años');
  await foto('04-alta-1920');
});

test('rechazar duplicados por nombre normalizado incluso después de otra alta', async () => {
  await rellenar(); await aceptarAlta();
  await rellenar('Marcos Ibáñez', '37'); await aceptarAlta();
  await rellenar('  aNA rUIZ  ', '30');
  await page.locator('#guardar').click();
  assert.equal(await texto('#error'), 'Ya existe un socio con ese nombre.');
  assert.equal(await texto('#total'), 'Altas de esta sesión: 2');
  assert.equal(await texto('#resumen-nombre'), 'Marcos Ibáñez');
  assert.equal(await page.locator('.m-alerta').count(), 0);
  assert.equal(await page.locator('#nombre').inputValue(), '  aNA rUIZ  ');
});

test('TextChanged actualiza el contador y Completed permite el alta con edades límite', async () => {
  await rellenar('A'.repeat(41), '16');
  assert.equal((await page.locator('#nombre').inputValue()).length, 40);
  assert.equal(await texto('#caracteres'), '40 / 40 caracteres');
  await page.locator('#edad').press('Enter');
  await page.getByRole('button', { name: 'Sí, dar de alta', exact: true }).click();
  assert.equal(await texto('#resumen-edad'), '16 años');
  assert.equal(await page.locator('#edad').evaluate(e => e === document.activeElement), true, 'Completed conserva el foco del campo');
  await rellenar('Otra socia', '+99'); await aceptarAlta();
  assert.equal(await texto('#resumen-edad'), '99 años');
  assert.equal(await texto('#total'), 'Altas de esta sesión: 2');
});

test('Limpiar vacía los Entry y el error, pero conserva las altas y el último resumen', async () => {
  await rellenar('<img src=x onerror=alert(1)>', '28'); await aceptarAlta();
  assert.equal(await texto('#resumen-nombre'), '<img src=x onerror=alert(1)>');
  assert.equal(await page.locator('#resumen img').count(), 0, 'el nombre se presenta como texto');
  await rellenar('Borrador', 'abc'); await page.locator('#guardar').click();
  await page.locator('#limpiar').click();
  assert.equal(await page.locator('#nombre').inputValue(), '');
  assert.equal(await page.locator('#edad').inputValue(), '');
  assert.equal(await texto('#caracteres'), '0 / 40 caracteres');
  assert.equal(await visible('#error'), false);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 1');
  assert.equal(await texto('#resumen-nombre'), '<img src=x onerror=alert(1)>');
  assert.equal(await page.locator('#nombre').evaluate(e => e === document.activeElement), true);
});

test('interruptor recordado con una ampliación (B18); recargar reinicia solo los datos', async () => {
  await rellenar(); await aceptarAlta();
  await page.locator('.marco-interruptor input').check();
  assert.equal(await visible('[data-pantalla="alta"]'), true);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 1');
  assert.equal(await page.locator('[data-ampliacion]').count(), 1);
  await page.reload();
  assert.equal(await page.locator('.marco-interruptor input').isChecked(), true);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  assert.equal(await visible('#sin-altas'), true);
  assert.equal(await page.locator('#nombre').inputValue(), '');
  await page.locator('.marco-interruptor input').uncheck();
  for (const [width, height] of [[1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height });
    await rellenar('Socio con nombre largo para comprobar', '99'); await aceptarAlta();
    const medidas = await page.locator('[data-pantalla="alta"]').evaluate(e => ({ ancho: e.clientWidth, contenido: e.scrollWidth }));
    assert.ok(medidas.contenido <= medidas.ancho + 1, 'sin desbordamiento horizontal en la app');
    await foto(`05-alta-${width}`);
    await page.reload();
  }
});

// B18 · ampliación ReturnType="Next" + Completed: tecla documentada = Intro (Enter) en Nombre.
const foco = () => page.evaluate(() => document.activeElement?.id || '');
test('B18 ampliación: encendida, Intro en Nombre pasa el foco a Edad (numérica); apagada, Intro no hace nada', async () => {
  await page.locator('#nombre').fill('Ana Ruiz');
  await page.locator('#nombre').press('Enter');
  assert.equal(await foco(), 'nombre', 'apagado: el foco se queda en Nombre');
  assert.equal(await visible('#error'), false);
  assert.equal(await page.locator('.m-alerta').count(), 0);
  assert.equal(await texto('#total'), 'Altas de esta sesión: 0');
  assert.equal(await page.locator('.marco-amp-marca:visible').count(), 0);

  await page.locator('.marco-interruptor input').check();
  assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '1');
  const entrada = page.locator('section.marco-amps button');
  assert.equal(await entrada.count(), 1);
  assert.match(await entrada.innerText(), /ReturnType\s*y\s*Completed[\s\S]*Alta de socios/);
  const etiqueta = page.locator('a.marco-amp');
  assert.equal(await etiqueta.innerText(), 'Ampliación: ReturnType y Completed');
  assert.ok((await etiqueta.getAttribute('href')).startsWith('README.html#5-'));
  assert.ok(await etiqueta.isVisible());
  assert.equal(await page.locator('#edad').getAttribute('inputmode'), 'numeric');
  await page.locator('#nombre').press('Enter');
  assert.equal(await foco(), 'edad', 'encendido: Intro en Nombre pasa a Edad');
  assert.equal(await visible('#error'), false, 'pasar de campo no valida');
  assert.equal(await page.locator('.m-alerta').count(), 0);
  await page.locator('#edad').fill('28'); await page.locator('#edad').press('Enter');
  await page.getByRole('button', { name: 'Sí, dar de alta', exact: true }).click();
  assert.equal(await texto('#total'), 'Altas de esta sesión: 1', 'Intro en Edad sigue dando de alta');

  await page.locator('.marco-interruptor input').uncheck();
  await page.locator('#nombre').focus(); await page.locator('#nombre').press('Enter');
  assert.equal(await foco(), 'nombre', 'apagado de nuevo: comportamiento de siempre');
});
