// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia5.js
// Opcional: MASTER_CAPTURAS=/tmp/opencode/master-b8/capturas guarda estados a 1920, 1280 y 900 px.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D05-registro-bienestar');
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
const valor = s => page.locator(s).inputValue();
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const registros = () => page.locator('#lista-registros .m-item');
const boton = nombre => page.getByRole('button', { name: nombre, exact: true });
const tab = nombre => page.locator('#pestanas .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const flyout = nombre => page.locator('#flyout .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const carril = nombre => page.locator('.marco-carril > ol button').filter({ hasText: nombre });
const atras = () => page.locator('.pantalla.activa .m-atras').click();
// Fecha local del navegador desplazada n días, como la daría DateTime.Today.AddDays(n).
const dia = n => page.evaluate(n => {
  const d = new Date(); d.setDate(d.getDate() + n);
  const dos = x => String(x).padStart(2, '0');
  return { iso: `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`, es: `${dos(d.getDate())}/${dos(d.getMonth() + 1)}/${d.getFullYear()}` };
}, n);
const slider = v => page.locator('#reg-animo').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v));
const registrar = async ({ socio, fecha, animo, notas = '', mas = 0 }) => {
  if (socio) await page.locator('#reg-socio').selectOption({ label: socio });
  if (fecha) await page.locator('#reg-fecha').fill(fecha);
  if (animo) await slider(animo);
  for (let i = 0; i < mas; i++) await page.locator('#horas-mas').click();
  await page.locator('#reg-notas').fill(notas);
  await page.locator('#reg-guardar').click();
};
const foto = async n => {
  if (!capturas) return;
  for (const [w, h] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.screenshot({ path: `${capturas}/${n}-${w}.png` });
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
};

// ---------- Módulo ----------

// Falla si algún control es decorativo: Picker sin título, fechas sin límites, Slider/Stepper sin rango o sin evento.
test('formulario: Picker, DatePicker, Slider, Stepper y Editor con sus límites y eventos', async () => {
  await abrir(); assert.equal(await activa(), 'registrar');
  const hoy = await dia(0), min = await dia(-30);
  assert.equal(await valor('#reg-socio'), ''); assert.match(await page.locator('#reg-socio option:checked').innerText(), /Elige un socio/);
  assert.deepEqual(await page.locator('#reg-socio option:not([disabled])').allInnerTexts(), ['Ana Ruiz', 'Bruno Díaz', 'Carla Gil']);
  assert.equal(await valor('#reg-fecha'), hoy.iso);
  assert.equal(await page.locator('#reg-fecha').getAttribute('max'), hoy.iso);
  assert.equal(await page.locator('#reg-fecha').getAttribute('min'), min.iso);
  assert.equal(await page.locator('#reg-animo').getAttribute('min'), '1'); assert.equal(await page.locator('#reg-animo').getAttribute('max'), '10');
  assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 5 / 10');
  await slider(8); assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 8 / 10');
  assert.equal(await texto('#reg-horas-texto'), 'Horas de entrenamiento: 1,0 h');
  await page.locator('#horas-mas').click(); assert.equal(await texto('#reg-horas-texto'), 'Horas de entrenamiento: 1,5 h');
  for (let i = 0; i < 6; i++) await page.locator('#horas-menos').click();
  assert.equal(await texto('#reg-horas-texto'), 'Horas de entrenamiento: 0,0 h', 'no baja de Minimum');
  for (let i = 0; i < 15; i++) await page.locator('#horas-mas').click();
  assert.equal(await texto('#reg-horas-texto'), 'Horas de entrenamiento: 6,0 h', 'no pasa de Maximum');
  assert.equal(await page.locator('#reg-notas').getAttribute('maxlength'), '200');
  await page.locator('#reg-notas').fill('Rodaje'); assert.equal(await texto('#reg-notas-cuenta'), '6 / 200');
  await foto('01-formulario');
});

// Falla si guarda sin socio, acepta fechas fuera de rango, abre diálogo con error o borra lo escrito.
test('validación: socio obligatorio y fecha dentro de límites, sin diálogo y sin perder el borrador', async () => {
  await abrir();
  await registrar({ animo: 7, notas: 'Rodaje suave' });
  assert.match(await texto('#reg-error'), /socio/); assert.equal(await page.locator('.m-alerta').count(), 0);
  assert.equal(await valor('#reg-notas'), 'Rodaje suave'); assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 7 / 10');
  for (const n of [1, -31]) {
    await registrar({ socio: 'Ana Ruiz', fecha: (await dia(n)).iso, notas: 'Rodaje suave' });
    assert.match(await texto('#reg-error'), /fecha/); assert.equal(await page.locator('.m-alerta').count(), 0);
  }
  await page.locator('#reg-fecha').fill(''); await page.locator('#reg-guardar').click();
  assert.match(await texto('#reg-error'), /fecha/); await foto('02-error');
  assert.equal(await valor('#reg-socio') !== '', true, 'conserva el socio elegido');
});

// Falla si cancelar guarda, si hay diálogos apilados, si el duplicado (socio+día) pasa o si el formulario no se reinicia.
test('alta confirmada: cancelar conserva, confirmar guarda uno, duplicado socio+día rechazado', async () => {
  await abrir(); const hoy = await dia(0);
  await registrar({ socio: 'Ana Ruiz', animo: 8, mas: 1, notas: 'Rodaje y estiramientos' });
  assert.match(await texto('.m-alerta'), /Ana Ruiz/); assert.match(await texto('.m-alerta'), new RegExp(hoy.es));
  await page.locator('.m-alerta').getByRole('button', { name: 'Cancelar' }).click();
  assert.equal(await valor('#reg-notas'), 'Rodaje y estiramientos'); assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 8 / 10');
  await page.locator('#reg-guardar').click(); await page.locator('#reg-guardar').evaluate(e => e.dispatchEvent(new Event('click')));
  assert.equal(await page.locator('.m-alerta').count(), 1, 'sin diálogos apilados');
  await boton('Sí, guardar').click();
  assert.match(await texto('#reg-estado'), /Ana Ruiz/);
  assert.equal(await valor('#reg-socio'), ''); assert.equal(await valor('#reg-notas'), '');
  assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 5 / 10'); assert.equal(await texto('#reg-horas-texto'), 'Horas de entrenamiento: 1,0 h');
  await registrar({ socio: 'Ana Ruiz', notas: 'Otra vez hoy' });
  assert.match(await texto('#reg-error'), /ya tiene un registro/); assert.equal(await page.locator('.m-alerta').count(), 0);
  await registrar({ socio: 'Bruno Díaz', notas: 'Pesas' }); await boton('Sí, guardar').click();
  await tab('Registros').click(); assert.equal(await registros().count(), 2);
  const ana = registros().filter({ hasText: 'Ana Ruiz' });
  assert.match(await ana.innerText(), /Ánimo 8 \/ 10/); assert.match(await ana.innerText(), /1,5 h/); assert.match(await ana.innerText(), /Rodaje y estiramientos/);
});

// Falla si no hay EmptyView, si Average se llama sin elementos (barra no a 0) o si el orden no es por fecha descendente.
test('lista vacía y con datos; ProgressBar a 0 sin registros y media/10 con datos', async () => {
  await abrir(); await tab('Registros').click(); assert.equal(await activa(), 'registros');
  assert.equal(await visible('#vacio-registros'), true); assert.equal(await registros().count(), 0);
  assert.match(await texto('#media-texto'), /sin datos/i);
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0); await foto('03-lista-vacia');
  await page.locator('#ejemplos').click();
  assert.equal(await registros().count(), 4); assert.equal(await visible('#vacio-registros'), false);
  assert.equal(await page.locator('#ejemplos').isDisabled(), true);
  const fechas = await registros().evaluateAll(fs => fs.map(f => f.dataset.fecha));
  assert.deepEqual(fechas, [...fechas].sort().reverse(), 'más reciente primero');
  assert.equal(await texto('#media-texto'), 'Media de ánimo: 7,0 / 10 (4 registros)');
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0.7);
  assert.equal(await texto('#cuenta-registros'), '4 de 4 registros'); await foto('04-lista-datos');
});

// Falla si un filtro no se combina, si la media no es la de lo filtrado o si filtrar toca registros o borrador.
test('filtros: SearchBar en notas, Picker de socio, combinados, sin coincidencias y limpiar', async () => {
  await abrir(); await page.locator('#reg-notas').fill('Borrador sin guardar');
  await tab('Registros').click(); await page.locator('#ejemplos').click();
  await page.locator('#filtro-texto').fill('DESCANSO');
  assert.equal(await registros().count(), 1); assert.equal(await texto('#media-texto'), 'Media de ánimo: 5,0 / 10 (1 registro)');
  await page.locator('#filtro-texto').fill('');
  await page.locator('#filtro-socio').selectOption({ label: 'Ana Ruiz' });
  assert.equal(await registros().count(), 2); assert.equal(await texto('#media-texto'), 'Media de ánimo: 6,5 / 10 (2 registros)');
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0.65);
  await page.locator('#filtro-texto').fill('rodaje');
  assert.equal(await registros().count(), 1); assert.match(await registros().innerText(), /Ana Ruiz/);
  assert.equal(await texto('#cuenta-registros'), '1 de 4 registros'); await foto('05-filtros');
  await page.locator('#filtro-socio').selectOption({ label: 'Carla Gil' });
  assert.equal(await registros().count(), 0); assert.equal(await visible('#vacio-registros'), true);
  assert.match(await texto('#vacio-registros'), /coincide/); assert.match(await texto('#media-texto'), /sin datos/i);
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0);
  await page.locator('#limpiar-filtros').click();
  assert.equal(await valor('#filtro-texto'), ''); assert.equal(await valor('#filtro-socio'), '');
  assert.equal(await registros().count(), 4); assert.equal(await texto('#media-texto'), 'Media de ánimo: 7,0 / 10 (4 registros)');
  await tab('Registrar').click(); assert.equal(await valor('#reg-notas'), 'Borrador sin guardar', 'filtrar no toca el borrador');
});

// Revisión de B7 aplicada a D05: confirmar después de navegar fuera no guarda el borrador abandonado.
test('confirmación tardía tras navegar por el carril no guarda', async () => {
  await abrir(); await registrar({ socio: 'Carla Gil', notas: 'Natación' });
  await carril('Registros').click(); await boton('Sí, guardar').click();
  assert.equal(await activa(), 'registros'); assert.equal(await registros().count(), 0);
  assert.equal(await texto('#reg-estado'), '');
});

// Falla si ProgressTo aparece sin interruptor, sin etiqueta, o no llega a la media; o si el marco no habilita D05.
test('interruptor: ProgressTo como única ampliación; A/B, días pendientes y hash', async () => {
  await abrir(); await tab('Registros').click(); await page.locator('#ejemplos').click();
  assert.equal(await visible('#media-barra'), true); assert.equal(await visible('#media-barra-animada'), false);
  await page.locator('.marco-interruptor input').check();
  assert.equal(await visible('#media-barra'), false); assert.equal(await visible('#media-barra-animada'), true);
  assert.equal(await page.locator('.app-ventana [data-ampliacion]').count(), 1);
  assert.match(await page.locator('.pantalla.activa .marco-amp').innerText(), /Ampliación: ProgressTo/);
  assert.match(await page.locator('.pantalla.activa .marco-amp').getAttribute('href'), /README\.html#5-ampliación-profesional$/);
  await page.locator('#filtro-socio').selectOption({ label: 'Ana Ruiz' });
  await page.waitForFunction(() => document.querySelector('#media-barra-animada').value === 0.65);
  await foto('06-progressto');
  await page.reload(); assert.equal(await page.locator('.marco-interruptor input').isChecked(), true);
  await page.locator('.marco-interruptor input').uncheck();
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /fusion\.html/);
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /modulo\.html/);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  assert.deepEqual(await page.locator('a.marco-dia').evaluateAll(as => as.map(a => a.getAttribute('href'))),
    ['../D01-alta-socios/modulo.html', '../D02-ficha-estilo/modulo.html', '../D03-lista-socios/modulo.html', '../D04-navegacion/modulo.html', '../D06-persistencia/modulo.html', '../D07-simulacro/modulo.html', '../D08-tienda/modulo.html', '../D09-diario-bienestar/modulo.html']);
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href + '#registros'); await page.reload();
  assert.equal(await activa(), 'registros'); assert.equal(await registros().count(), 0, 'todo se reinicia al recargar');
});

// ---------- Fusión D01–D05 ----------
const altaFusion = async (nombre, edad) => {
  await flyout('Club').click(); await tab('Alta').click();
  await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  await page.locator('#guardar').click(); await boton('Sí, dar de alta').click();
};
const bienestar = async pestana => { await flyout('Bienestar').click(); await tab(pestana).click(); };

// Falla si Bienestar no es otro FlyoutItem con sus pestañas, o si el Picker no sigue a los socios de Club.
test('fusión: Bienestar en el flyout; el Picker usa los socios dados de alta en Club', async () => {
  await abrir('fusion'); await bienestar('Registrar');
  assert.equal(await activa(), 'registrar'); assert.equal(await tab('Socios').isVisible(), false);
  assert.equal(await tab('Registrar').isVisible(), true); assert.equal(await tab('Registros').isVisible(), true);
  assert.equal(await page.locator('#reg-socio option:not([disabled])').count(), 0);
  assert.equal(await visible('#reg-sin-socios'), true);
  await registrar({ notas: 'x' }); assert.match(await texto('#reg-error'), /socio/);
  await altaFusion('Lucía Mora', '31');
  assert.equal(await tab('Registrar').isVisible(), false);
  await flyout('Bienestar').click(); assert.equal(await activa(), 'registrar', 'Bienestar recuerda su pestaña');
  assert.deepEqual(await page.locator('#reg-socio option:not([disabled])').allInnerTexts(), ['Lucía Mora']);
  assert.equal(await visible('#reg-sin-socios'), false);
  await registrar({ socio: 'Lucía Mora', animo: 9, notas: 'Pista' }); await boton('Sí, guardar').click();
  await tab('Registros').click(); assert.equal(await registros().count(), 1);
  assert.deepEqual(await page.locator('#filtro-socio option').allInnerTexts(), ['Todos los socios', 'Lucía Mora']);
  await foto('07-fusion-registros');
});

// Regla de identidad: el registro guarda SocioId. Renombrar se refleja; borrar elimina sus registros con aviso.
test('fusión: renombrar socio conserva sus registros; borrarlo los elimina y limpia filtro y borrador', async () => {
  await abrir('fusion'); await flyout('Club').click(); await page.locator('#ejemplos').click();
  await bienestar('Registros'); assert.equal(await registros().count(), 3);
  await page.locator('#filtro-socio').selectOption({ label: 'Ana Ruiz' }); assert.equal(await registros().count(), 2);
  await tab('Registrar').click(); await page.locator('#reg-socio').selectOption({ label: 'Ana Ruiz' }); await page.locator('#reg-notas').fill('Borrador de Ana');
  await flyout('Club').click(); await tab('Socios').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Ana Ruiz' }).dblclick();
  await page.locator('#editar-ficha').click(); await page.locator('#edit-nombre').fill('Ana Prado');
  await page.locator('#guardar-edicion').click(); await boton('Sí, guardar').click();
  await bienestar('Registros');
  assert.equal(await registros().filter({ hasText: 'Ana Prado' }).count(), 2); assert.equal(await registros().filter({ hasText: 'Ana Ruiz' }).count(), 0);
  assert.equal(await page.locator('#filtro-socio option:checked').innerText(), 'Ana Prado');
  await tab('Registrar').click(); assert.equal(await page.locator('#reg-socio option:checked').innerText(), 'Ana Prado');
  await registrar({ socio: 'Ana Prado', notas: 'Mismo día' }); assert.match(await texto('#reg-error'), /Ana Prado ya tiene un registro/);
  await page.locator('#reg-notas').fill('Borrador de Ana');
  await altaFusion('Ana Ruiz', '40'); // nuevo socio con el nombre antiguo: id nuevo, sin registros
  await bienestar('Registros'); await page.locator('#filtro-socio').selectOption({ label: 'Ana Ruiz' });
  assert.equal(await registros().count(), 0, 'el nombre antiguo no hereda registros');
  await page.locator('#filtro-socio').selectOption({ label: 'Ana Prado' });
  await flyout('Club').click(); await tab('Socios').click(); await atras();
  await page.locator('#lista .m-item').filter({ hasText: 'Ana Prado' }).click(); await page.locator('#borrar').click();
  assert.match(await texto('.m-alerta'), /2 registros/); await page.keyboard.press('Escape');
  await bienestar('Registros'); assert.equal(await registros().count(), 2, 'cancelar no borra');
  await flyout('Club').click(); await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  await bienestar('Registros');
  assert.equal(await valor('#filtro-socio'), ''); assert.equal(await registros().count(), 1);
  assert.equal(await registros().filter({ hasText: 'Bruno Díaz' }).count(), 1);
  assert.equal(await texto('#media-texto'), 'Media de ánimo: 6,0 / 10 (1 registro)');
  await tab('Registrar').click(); assert.equal(await valor('#reg-socio'), '', 'el borrador no apunta a un socio borrado');
  assert.equal(await valor('#reg-notas'), 'Borrador de Ana');
  await registrar({ notas: 'Borrador de Ana' }); assert.match(await texto('#reg-error'), /socio/);
});

// Falla si la integración rompe la navegación Shell de D04 o las reglas de D01–D03.
test('fusión: Shell de D04 intacto (pestañas, ruta, modal, ToolbarItem) junto a Bienestar', async () => {
  await abrir('fusion'); await flyout('Club').click(); await page.locator('#ejemplos').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Bruno Díaz' }).dblclick();
  assert.equal(await activa(), 'ficha'); assert.match(await texto('#ficha-ruta'), /id = 2\b/);
  await bienestar('Registros'); await flyout('Club').click();
  assert.equal(await activa(), 'ficha', 'la pila de Socios se conserva'); assert.equal(await texto('#ficha-nombre'), 'Bruno Díaz');
  await page.locator('#editar-ficha').click(); assert.equal(await activa(), 'edicion');
  assert.equal(await visible('#flyout'), false); assert.equal(await visible('#pestanas > .m-nav'), false);
  await page.locator('#cancelar-edicion').click(); assert.equal(await activa(), 'ficha');
  await atras(); await page.locator('#nuevo-socio').click(); assert.equal(await activa(), 'alta');
  await page.locator('#nombre').fill('Bruno díaz'); await page.locator('#edad').fill('30'); await page.locator('#guardar').click();
  assert.match(await texto('#error'), /Ya existe/);
  await flyout('Acerca del club').click(); assert.equal(await visible('#pestanas > .m-nav'), false);
  await flyout('Ayuda').click(); assert.match(await texto('.m-alerta'), /Ayuda/); await boton('OK').click();
  await page.locator('#tema').evaluate(e => e.click());
  await bienestar('Registros'); assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  await foto('08-fusion-oscuro');
});

// Revisión B8: tras renombrar o borrar un socio, Registrar no debe seguir mostrando mensajes con su nombre antiguo.
test('fusión: renombrar o borrar un socio limpia los mensajes de Registrar que lo nombraban', async () => {
  await abrir('fusion'); await flyout('Club').click(); await page.locator('#ejemplos').click();
  await bienestar('Registrar'); await registrar({ socio: 'Bruno Díaz', fecha: (await dia(-1)).iso, notas: 'x' });
  assert.match(await texto('#reg-error'), /Bruno Díaz ya tiene/);
  await flyout('Club').click(); await page.locator('#lista .m-item').filter({ hasText: 'Bruno Díaz' }).click();
  await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  await bienestar('Registrar'); assert.equal(await visible('#reg-error'), false, 'sin error del socio borrado');
  await registrar({ socio: 'Ana Ruiz', fecha: (await dia(-5)).iso, notas: 'y' }); await boton('Sí, guardar').click();
  assert.match(await texto('#reg-estado'), /Ana Ruiz/);
  await flyout('Club').click(); await page.locator('#lista .m-item').filter({ hasText: 'Ana Ruiz' }).dblclick();
  await page.locator('#nombre-carne').fill('Ana Prado'); await page.locator('#aplicar').click();
  await bienestar('Registrar'); assert.doesNotMatch(await texto('#reg-estado'), /Ana Ruiz/);
});
