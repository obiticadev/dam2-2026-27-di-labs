// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia6.js
// Opcional: MASTER_CAPTURAS=/tmp/opencode/master-b9/capturas guarda estados a 1920, 1280 y 900 px.
// Cada caso abre un contexto nuevo: localStorage vacío, como una primera ejecución. La recarga simula cerrar y abrir.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D06-persistencia');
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
let tipo = 'modulo';
const abrir = async (t = 'modulo') => { tipo = t; await page.goto(pathToFileURL(`${carpeta}/${t}.html`).href); };
const recargar = () => page.reload();
const texto = s => page.locator(s).innerText();
const visible = s => page.locator(s).isVisible();
const valor = s => page.locator(s).inputValue();
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const boton = nombre => page.getByRole('button', { name: nombre, exact: true });
const tab = nombre => page.locator('#pestanas .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const flyout = nombre => page.locator('#flyout .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const carril = nombre => page.locator('.marco-carril > ol button').filter({ hasText: nombre });
const registros = () => page.locator('#lista-registros .m-item');
const clave = n => `master-d06-${tipo}/${n}`;
const leer = n => page.evaluate(k => localStorage.getItem(k), clave(n));
const escribir = (n, v) => page.evaluate(([k, v]) => localStorage.setItem(k, v), [clave(n), v]);
const json = async n => JSON.parse(await leer(n));
const borde = fila => fila.evaluate(e => getComputedStyle(e).borderTopColor);
const slider = v => page.locator('#reg-animo').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v));
const anadir = async (socio, animo, notas = '') => {
  if (socio) await page.locator('#reg-socio').selectOption({ label: socio });
  await slider(animo); await page.locator('#reg-notas').fill(notas); await page.locator('#reg-anadir').click();
};
const guardar = async () => { await tab('Datos').click(); await page.locator('#guardar-json').click(); };
const foto = async n => {
  if (!capturas) return;
  for (const [w, h] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.screenshot({ path: `${capturas}/${n}-${w}.png` });
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
};
const ORO = 'rgb(184, 134, 11)', GRIS = 'rgb(128, 128, 128)'; // Colors.DarkGoldenrod y Colors.Gray

// ---------- Módulo ----------

// Falla si al arrancar sin archivos la app escribe algo, no arranca con los socios iniciales o no lo dice.
test('primera ejecución: sin archivos, socios iniciales, lista vacía, medias sin datos y nada escrito', async () => {
  await abrir(); assert.equal(await activa(), 'socios');
  assert.deepEqual(await page.locator('#lista-socios .m-item strong').allInnerTexts(), ['Ana Ruiz', 'Bruno Díaz', 'Carla Gil']);
  assert.equal(await visible('.m-alerta'), false, 'sin archivo no es un error');
  await tab('Registros').click();
  assert.equal(await registros().count(), 0); assert.equal(await texto('#vacio-registros'), 'Todavía no hay registros.');
  await tab('Medias').click();
  assert.equal(await texto('#media-general'), 'Media general: sin datos');
  assert.deepEqual(await page.locator('#medias-socio .m-label').allInnerTexts(),
    ['Ana Ruiz: sin datos', 'Bruno Díaz: sin datos', 'Carla Gil: sin datos']);
  await tab('Datos').click();
  assert.match(await texto('#datos-estado'), /Primera ejecución/);
  assert.equal(await texto('#ultimo-guardado'), 'Último guardado: nunca');
  for (const n of ['socios.json', 'registros.json', 'resumen.txt', 'pref/ultimoSocio', 'pref/ultimoGuardado'])
    assert.equal(await leer(n), null, `${n} no se crea al arrancar`);
  await carril('Simulador').click();
  assert.match(await texto('#archivo-socios'), /no existe/); assert.match(await texto('#archivo-registros'), /no existe/);
  await foto('01-primera-ejecucion');
});

// Falla si el binding con x:Reference no se ve, si añadir no valida o si la preferencia no sobrevive a la recarga.
test('añadir registro: validación, ánimo y contador enlazados; la preferencia se recuerda y los datos no sin Guardar', async () => {
  await abrir(); await tab('Registros').click();
  await page.locator('#reg-anadir').click(); assert.match(await texto('#reg-error'), /socio/); assert.equal(await registros().count(), 0);
  await page.locator('#reg-socio').selectOption({ label: 'Bruno Díaz' });
  await slider(8); assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 8 / 10');
  await page.locator('#reg-notas').fill('Rodaje'); assert.equal(await texto('#reg-notas-cuenta'), '6 / 200');
  await page.locator('#reg-anadir').click();
  assert.equal(await visible('#reg-error'), false); assert.equal(await registros().count(), 1);
  const fila = await registros().first().innerText();
  assert.match(fila, /\d\d\/\d\d\/\d{4} \d\d:\d\d · Bruno Díaz/); assert.match(fila, /Ánimo 8 \/ 10/); assert.match(fila, /Rodaje/);
  assert.equal(await page.locator('#reg-socio option:checked').innerText(), 'Bruno Díaz', 'el socio sigue elegido');
  assert.equal(await texto('#reg-animo-texto'), 'Ánimo: 5 / 10'); assert.equal(await valor('#reg-notas'), '');
  await tab('Datos').click(); assert.equal(await texto('#cambios'), 'Hay cambios sin guardar.');
  assert.equal(await leer('pref/ultimoSocio'), '2'); assert.equal(await leer('registros.json'), null);
  await recargar(); await tab('Registros').click();
  assert.equal(await registros().count(), 0, 'sin Guardar, cerrar pierde los registros');
  assert.equal(await page.locator('#reg-socio option:checked').innerText(), 'Bruno Díaz', 'Preferences recuerda el socio');
});

// Falla si Guardar no escribe JSON con ids, si al recargar no se carga o si el siguiente id no sale del máximo.
test('guardar y recargar: JSON con SocioId, VIP guardado, último guardado y siguiente id desde el máximo', async () => {
  await abrir(); await tab('Registros').click();
  await anadir('Ana Ruiz', 8, 'Pista'); await anadir('Bruno Díaz', 6);
  await tab('Socios').click(); await page.locator('#lista-socios .m-item').filter({ hasText: 'Carla Gil' }).click();
  await page.locator('#cambiar-vip').click();
  await guardar();
  assert.equal(await texto('#datos-estado'), 'Guardado: 3 socios y 2 registros en socios.json y registros.json.');
  assert.equal(await texto('#cambios'), 'Sin cambios pendientes.');
  assert.match(await texto('#ultimo-guardado'), /^Último guardado: \d\d\/\d\d\/\d{4} \d\d:\d\d$/);
  const regs = await json('registros.json');
  assert.deepEqual(regs.map(r => [r.Id, r.SocioId, r.Animo]), [[1, 1, 8], [2, 2, 6]]);
  assert.match(await leer('registros.json'), /\n  \{/, 'WriteIndented');
  assert.equal((await json('socios.json')).find(s => s.Nombre === 'Carla Gil').Vip, true);
  await recargar();
  assert.equal(await visible('.m-alerta'), false); await tab('Socios').click();
  assert.equal(await page.locator('#lista-socios .m-item').filter({ hasText: 'Carla Gil' }).locator('.vip-etiqueta').isVisible(), true);
  await tab('Registros').click(); assert.equal(await registros().count(), 2);
  assert.equal(await registros().filter({ hasText: 'Pista' }).filter({ hasText: 'Ana Ruiz' }).count(), 1, 'cada registro sigue con su socio');
  await tab('Datos').click(); assert.equal(await texto('#datos-estado'), 'Datos cargados: 3 socios y 2 registros.');
  assert.match(await texto('#ultimo-guardado'), /\d\d:\d\d$/);
  // Huecos en los id: el siguiente sale del máximo cargado, no de la cantidad.
  await escribir('registros.json', JSON.stringify([{ Id: 2, SocioId: 1, Fecha: '2026-12-01T10:00:00', Animo: 7, Notas: '' },
    { Id: 7, SocioId: 3, Fecha: '2026-12-02T10:00:00', Animo: 9, Notas: '' }]));
  await recargar(); await tab('Registros').click(); await anadir('Carla Gil', 4); await guardar();
  assert.deepEqual((await json('registros.json')).map(r => r.Id), [2, 7, 8]);
});

// Falla si Cargar pisa cambios sin preguntar, si cancelar cambia algo o si cargar sin archivo vacía la app.
test('cargar: con cambios pide confirmación; cancelar no toca nada; sin archivo conserva lo que hay', async () => {
  await abrir(); await tab('Registros').click(); await anadir('Ana Ruiz', 8); await guardar();
  await tab('Registros').click(); await anadir('Bruno Díaz', 3); assert.equal(await registros().count(), 2);
  await tab('Datos').click(); await page.locator('#cargar-json').click();
  assert.match(await texto('.m-alerta'), /cambios sin guardar/); await page.keyboard.press('Escape');
  await tab('Registros').click(); assert.equal(await registros().count(), 2, 'cancelar no carga');
  assert.equal((await json('registros.json')).length, 1, 'cancelar no guarda');
  await tab('Datos').click(); await page.locator('#cargar-json').click(); await boton('Sí, cargar').click();
  assert.equal(await texto('#datos-estado'), 'Datos cargados: 3 socios y 1 registro.');
  await tab('Registros').click(); assert.equal(await registros().count(), 1);
  await carril('Simulador').click(); await page.locator('#sim-borrar').click();
  assert.match(await texto('#archivo-registros'), /no existe/);
  await tab('Datos').click(); await page.locator('#cargar-json').click();
  assert.match(await texto('#datos-estado'), /No hay datos guardados/);
  await tab('Registros').click(); assert.equal(await registros().count(), 1, 'sin archivo no se borra lo que hay');
});

// Falla si un archivo vacío o corrupto cierra la app, se sobrescribe o borra los datos en memoria.
test('archivo vacío o corrupto: aviso al arrancar, archivo intacto; Cargar falla sin perder lo que hay', async () => {
  await abrir(); await escribir('socios.json', JSON.stringify([{ Id: 1, Nombre: 'Ana Ruiz', Edad: 28, Vip: true }]));
  await escribir('registros.json', '{"Id": 1, "SocioId":');
  await recargar();
  assert.match(await texto('.m-alerta'), /registros\.json/); assert.match(await texto('.m-alerta'), /no es JSON válido/);
  await boton('OK').click();
  assert.equal(await page.locator('#lista-socios .m-item').count(), 3, 'arranca como la primera vez, sin cargar a medias');
  assert.equal(await leer('registros.json'), '{"Id": 1, "SocioId":', 'el archivo no se toca');
  await tab('Registros').click(); await anadir('Carla Gil', 7); assert.equal(await registros().count(), 1, 'la app sigue funcionando');
  await escribir('registros.json', ''); await recargar();
  assert.match(await texto('.m-alerta'), /vacío/); await boton('OK').click();
  await page.evaluate(() => localStorage.clear()); await recargar();
  await tab('Registros').click(); await anadir('Ana Ruiz', 9); await guardar();
  await carril('Simulador').click(); await page.locator('#sim-corromper').click();
  assert.match(await texto('#archivo-registros'), /^\{roto/);
  await tab('Datos').click(); await page.locator('#cargar-json').click();
  assert.match(await texto('#datos-error'), /registros\.json/); assert.match(await texto('#datos-error'), /se conservan/i);
  await tab('Registros').click(); assert.equal(await registros().count(), 1, 'los datos en memoria siguen');
  await carril('Simulador').click(); await page.locator('#sim-vaciar').click();
  await tab('Datos').click(); await page.locator('#cargar-json').click(); assert.match(await texto('#datos-error'), /vacío/);
  await foto('05-corrupto');
});

// Falla si alguna media llama a Average sin datos o si la media por socio mezcla socios.
test('medias: general y por socio, con y sin datos', async () => {
  await abrir(); await tab('Registros').click();
  await anadir('Ana Ruiz', 8); await anadir('Ana Ruiz', 5); await anadir('Bruno Díaz', 6);
  await tab('Medias').click();
  assert.equal(await texto('#media-general'), 'Media general: 6,3 / 10 (3 registros)');
  assert.deepEqual(await page.locator('#medias-socio .m-label').allInnerTexts(),
    ['Ana Ruiz: 6,5 / 10 (2 registros)', 'Bruno Díaz: 6,0 / 10 (1 registro)', 'Carla Gil: sin datos']);
  await foto('06-medias');
});

// Falla si el VIP no sale del converter (borde dorado/gris) o cambia con el tema.
test('VIP por converter: borde y etiqueta en claro y oscuro; Cambiar VIP lo refresca', async () => {
  await abrir();
  const fila = n => page.locator('#lista-socios .m-item').filter({ hasText: n });
  assert.equal(await borde(fila('Bruno Díaz')), ORO); assert.equal(await borde(fila('Ana Ruiz')), GRIS);
  assert.equal(await fila('Bruno Díaz').locator('.vip-etiqueta').isVisible(), true);
  assert.equal(await fila('Ana Ruiz').locator('.vip-etiqueta').isVisible(), false);
  assert.match(await fila('Ana Ruiz').innerText(), /28 años/);
  assert.equal(await page.locator('#cambiar-vip').isDisabled(), true);
  await fila('Ana Ruiz').click(); await page.locator('#cambiar-vip').click();
  assert.equal(await borde(fila('Ana Ruiz')), ORO); assert.equal(await fila('Ana Ruiz').locator('.vip-etiqueta').isVisible(), true);
  await foto('07-vip-claro');
  await page.locator('button.marco-tema').click();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  assert.equal(await borde(fila('Ana Ruiz')), ORO); assert.equal(await borde(fila('Carla Gil')), GRIS);
  await foto('07-vip-oscuro');
});

// Falla si el resumen de texto no se escribe/lee con su contenido o si leer sin archivo falla.
test('texto: exportar y leer resumen.txt; leer sin archivo avisa', async () => {
  await abrir(); await tab('Datos').click(); await page.locator('#leer-txt').click();
  assert.match(await texto('#datos-estado'), /Todavía no has exportado/); assert.equal(await visible('#resumen-txt'), false);
  await tab('Registros').click(); await anadir('Ana Ruiz', 8, 'Pista');
  await tab('Datos').click(); await page.locator('#exportar-txt').click();
  assert.match(await texto('#datos-estado'), /Resumen exportado en resumen\.txt/);
  const txt = await leer('resumen.txt');
  assert.match(txt, /Ana Ruiz · ánimo 8 · Pista/); assert.match(txt, /Media general: 8,0 \/ 10/);
  await recargar(); await tab('Datos').click(); await page.locator('#leer-txt').click();
  assert.equal(await texto('#resumen-txt'), txt.trim());
  await foto('08-texto');
});

// Falla si hay más de una ampliación (B19: INotifyPropertyChanged) o si D06 no queda enlazado con D07 ya listo.
test('interruptor con una ampliación (B19); A/B, días y hash', async () => {
  await abrir();
  assert.equal(await page.locator('.app-ventana [data-ampliacion]').count(), 1);
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /fusion\.html/);
  assert.equal(await page.locator('.app-ventana [data-ampliacion]').count(), 1);
  await page.locator('.marco-ab a').click(); assert.match(page.url(), /modulo\.html/);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  assert.deepEqual(await page.locator('a.marco-dia').evaluateAll(as => as.map(a => a.getAttribute('href'))),
    ['../D01-alta-socios/modulo.html', '../D02-ficha-estilo/modulo.html', '../D03-lista-socios/modulo.html',
      '../D04-navegacion/modulo.html', '../D05-registro-bienestar/modulo.html', '../D07-simulacro/modulo.html', '../D08-tienda/modulo.html', '../D09-diario-bienestar/modulo.html']);
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href + '#datos'); await recargar();
  assert.equal(await activa(), 'datos');
});

// ---------- Fusión D01–D06 ----------
const altaFusion = async (nombre, edad) => {
  await flyout('Club').click(); await tab('Alta').click();
  await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  await page.locator('#guardar').click(); await boton('Sí, dar de alta').click();
};
const bienestar = async pestana => { await flyout('Bienestar').click(); await tab(pestana).click(); };
const datos = async () => { await flyout('Datos').click(); assert.equal(await activa(), 'datos'); };
const guardarFusion = async () => { await datos(); await page.locator('#guardar-json').click(); };
const ejemplos = async () => { await flyout('Club').click(); await tab('Socios').click(); await page.locator('#ejemplos').click(); };
const registrar = async (socio, animo, notas) => {
  await bienestar('Registrar'); await page.locator('#reg-socio').selectOption({ label: socio });
  await slider(animo); await page.locator('#reg-notas').fill(notas);
  await page.locator('#reg-guardar').click(); await boton('Sí, guardar').click();
};

// Falla si tras guardar y recargar un registro cambia de socio o un alta posterior reutiliza un id.
test('fusión: guardar, recargar y cargar conservan la identidad; el alta siguiente no reutiliza ids', async () => {
  await abrir('fusion'); await datos(); assert.match(await texto('#datos-estado'), /Primera ejecución/);
  await ejemplos(); await altaFusion('Lucía Mora', '31'); await registrar('Lucía Mora', 9, 'Pista');
  await guardarFusion(); assert.equal(await texto('#datos-estado'), 'Guardado: 3 socios y 4 registros en socios.json y registros.json.');
  await recargar(); assert.equal(await visible('.m-alerta'), false);
  await bienestar('Registros'); assert.equal(await registros().count(), 4);
  await page.locator('#filtro-socio').selectOption({ label: 'Lucía Mora' });
  assert.equal(await registros().count(), 1); assert.match(await registros().first().innerText(), /Pista/);
  await altaFusion('Pepe Gil', '40');
  await tab('Socios').click(); await page.locator('#lista .m-item').filter({ hasText: 'Pepe Gil' }).dblclick();
  assert.match(await texto('#ficha-ruta'), /id = 4\b/);
  await guardarFusion(); assert.deepEqual((await json('socios.json')).map(s => s.Id), [1, 2, 3, 4]);
  assert.equal((await json('registros.json')).find(r => r.Notas === 'Pista').SocioId, 3);
  await foto('09-fusion-datos');
});

// Falla si renombrar/borrar no quedan guardados de forma coherente o si la preferencia del filtro apunta a un borrado.
test('fusión: renombrar y borrar con cascada se guardan coherentes; el filtro se recuerda y se limpia al borrar', async () => {
  await abrir('fusion'); await ejemplos();
  await bienestar('Registros'); await page.locator('#filtro-socio').selectOption({ label: 'Ana Ruiz' });
  assert.equal(await leer('pref/filtroSocio'), '1');
  await guardarFusion(); await recargar();
  await bienestar('Registros'); assert.equal(await page.locator('#filtro-socio option:checked').innerText(), 'Ana Ruiz');
  assert.equal(await registros().count(), 2);
  await flyout('Club').click(); await tab('Socios').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Ana Ruiz' }).dblclick();
  await page.locator('#nombre-carne').fill('Ana Prado'); await page.locator('#aplicar').click();
  await page.locator('.pantalla.activa .m-atras').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Bruno Díaz' }).click();
  await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  await guardarFusion();
  assert.deepEqual((await json('socios.json')).map(s => s.Nombre), ['Ana Prado']);
  assert.deepEqual((await json('registros.json')).map(r => r.SocioId), [1, 1], 'sin registros huérfanos');
  await recargar(); await bienestar('Registros');
  assert.equal(await page.locator('#filtro-socio option:checked').innerText(), 'Ana Prado');
  assert.equal(await registros().filter({ hasText: 'Ana Prado' }).count(), 2);
  await flyout('Club').click(); await tab('Socios').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Ana Prado' }).click();
  await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  assert.equal(await leer('pref/filtroSocio'), null, 'la preferencia no apunta a un socio borrado');
  assert.deepEqual((await json('socios.json')).map(s => s.Nombre), ['Ana Prado'], 'borrar sin Guardar no escribe');
});

// Falla si un archivo corrupto borra datos guardados o en memoria.
test('fusión: un fallo al cargar no borra lo que había', async () => {
  await abrir('fusion'); await ejemplos(); await guardarFusion();
  const socios = await leer('socios.json');
  await escribir('registros.json', '[{"Id": 1,'); await recargar();
  assert.match(await texto('.m-alerta'), /registros\.json/); await boton('OK').click();
  assert.equal(await leer('socios.json'), socios); assert.equal(await leer('registros.json'), '[{"Id": 1,');
  await ejemplos(); assert.equal(await page.locator('#lista .m-item').count(), 2);
  await datos(); await page.locator('#cargar-json').click(); await boton('Sí, cargar').click();
  assert.match(await texto('#datos-error'), /se conservan/i);
  await flyout('Club').click(); assert.equal(await page.locator('#lista .m-item').count(), 2);
});

// Falla si cancelar, navegar o filtrar escriben en los archivos.
test('fusión: cancelar, navegar o filtrar no guardan borradores', async () => {
  await abrir('fusion'); await ejemplos(); await guardarFusion();
  const antes = [await leer('socios.json'), await leer('registros.json')];
  await flyout('Club').click(); await tab('Alta').click(); await page.locator('#nombre').fill('Borrador'); await page.locator('#edad').fill('30');
  await tab('Socios').click(); await page.locator('#lista .m-item').filter({ hasText: 'Ana Ruiz' }).click();
  await page.locator('#editar').click(); await page.locator('#edit-nombre').fill('Cambio'); await page.locator('#cancelar-edicion').click();
  await page.locator('#lista .m-item').filter({ hasText: 'Bruno Díaz' }).click(); await page.locator('#borrar').click();
  await page.keyboard.press('Escape');
  await bienestar('Registrar'); await page.locator('#reg-notas').fill('Sin guardar');
  await tab('Registros').click(); await page.locator('#filtro-texto').fill('rodaje');
  await datos(); assert.equal(await texto('#cambios'), 'Sin cambios pendientes.');
  assert.deepEqual([await leer('socios.json'), await leer('registros.json')], antes);
  await recargar(); await flyout('Club').click();
  assert.deepEqual(await page.locator('#lista .m-item strong').allInnerTexts(), ['Ana Ruiz', 'Bruno Díaz']);
});

// Falla si la integración rompe el Shell de D04, los filtros de D05 o no añade medias y VIP por converter.
test('fusión: Shell de D04, filtros de D05, medias y VIP por converter juntos', async () => {
  await abrir('fusion'); await ejemplos();
  const fila = n => page.locator('#lista .m-item').filter({ hasText: n });
  assert.equal(await borde(fila('Bruno Díaz')), ORO); assert.equal(await borde(fila('Ana Ruiz')), GRIS);
  await fila('Bruno Díaz').dblclick(); assert.match(await texto('#ficha-ruta'), /id = 2\b/);
  await bienestar('Registros'); await page.locator('#filtro-texto').fill('DESCANSO');
  assert.equal(await registros().count(), 1); await page.locator('#limpiar-filtros').click(); assert.equal(await registros().count(), 3);
  await tab('Medias').click();
  assert.equal(await texto('#media-general'), 'Media general: 6,3 / 10 (3 registros)');
  assert.deepEqual(await page.locator('#medias-socio .m-label').allInnerTexts(),
    ['Ana Ruiz: 6,5 / 10 (2 registros)', 'Bruno Díaz: 6,0 / 10 (1 registro)']);
  await datos(); assert.equal(await visible('#pestanas > .m-nav'), false, 'Datos no tiene pestañas');
  await flyout('Club').click(); assert.equal(await activa(), 'ficha', 'la pila de Socios se conserva');
  await page.locator('#editar-ficha').click(); assert.equal(await activa(), 'edicion'); await page.locator('#cancelar-edicion').click();
  await page.locator('#tema').evaluate(e => e.click());
  await page.locator('.pantalla.activa .m-atras').click(); assert.equal(await borde(fila('Bruno Díaz')), ORO);
  await foto('10-fusion-oscuro');
});

// Revisión B9 (1): una preferencia de filtro cuyo socio no se cargó se borra; si no, la heredaría otro socio con ese id.
test('fusión: la preferencia del filtro de un socio no guardado no pasa a otro socio con su id', async () => {
  await abrir('fusion'); await ejemplos(); await guardarFusion();
  await altaFusion('Lucía Mora', '31'); await bienestar('Registros');
  await page.locator('#filtro-socio').selectOption({ label: 'Lucía Mora' }); assert.equal(await leer('pref/filtroSocio'), '3');
  await recargar();
  assert.equal(await leer('pref/filtroSocio'), null, 'el socio 3 no existe tras cargar');
  await altaFusion('Pepe Gil', '40'); await guardarFusion(); await recargar();
  await bienestar('Registros'); assert.equal(await valor('#filtro-socio'), '', 'Pepe Gil no hereda el filtro');
});

// Revisión B9 (4): tras un fallo de carga la pantalla no coincide con el disco: Guardar no debe parecer inocuo.
test('fallo de carga al arrancar: Datos avisa de que lo que se ve no es lo guardado', async () => {
  await abrir(); await tab('Registros').click(); await anadir('Ana Ruiz', 8); await guardar();
  await escribir('registros.json', '{roto'); await recargar(); await boton('OK').click();
  await tab('Datos').click(); assert.equal(await texto('#cambios'), 'Hay cambios sin guardar.');
  // Revisión B11 (como D07): Guardar tras un fallo de carga no sustituye socios.json válido sin avisar.
  const socios = await leer('socios.json');
  await page.locator('#guardar-json').click();
  assert.match(await texto('.m-alerta'), /Guardar datos[\s\S]*no se pudieron cargar/); await boton('Cancelar').click();
  assert.equal(await leer('socios.json'), socios); assert.equal(await leer('registros.json'), '{roto');
  await page.locator('#guardar-json').click(); await boton('Sí, guardar').click();
  assert.notEqual(await leer('registros.json'), '{roto'); assert.equal(await texto('#cambios'), 'Sin cambios pendientes.');
});

// B19 · INotifyPropertyChanged: con el interruptor, Cambiar VIP cambia la propiedad del mismo objeto y su fila se
// refresca en su sitio (el elemento de la fila es el mismo y sigue seleccionado). Apagado, como hoy: el objeto se
// sustituye y la fila se vuelve a crear. dia6.js lo comparten la fusión de D06 y la de D07: las dos lo llevan.
for (const t of ['modulo', 'fusion', '../D07-simulacro/fusion']) {
  test(`B19 ${t}: encendido, VIP cambia la misma fila sin perder la selección; apagado, la fila se sustituye`, async () => {
    await abrir(t);
    const modulo = t === 'modulo';
    if (!modulo) await ejemplos();
    const lista = modulo ? '#lista-socios' : '#lista';
    const fila = n => page.locator(`${lista} .m-item`).filter({ hasText: n });
    const nombre = modulo ? 'Carla Gil' : 'Bruno Díaz';
    const cambiar = async () => {
      if (modulo) return page.locator('#cambiar-vip').click();
      await fila(nombre).dblclick(); await page.locator('#vip').click();
      await page.locator('.pantalla.activa .m-atras').click();
    };
    await fila(nombre).click();
    let antes = await fila(nombre).elementHandle();
    await cambiar();
    assert.equal(await antes.evaluate(e => e.isConnected), false, 'apagado: el objeto se sustituye y la fila se vuelve a crear');
    assert.equal(await fila(nombre).getAttribute('aria-selected'), 'true');
    if (modulo) { await guardar(); await tab('Socios').click(); }
    else { await guardarFusion(); await flyout('Club').click(); await tab('Socios').click(); } // así el cambio encendido se ve en Datos

    await page.locator('.marco-interruptor input').check();
    assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '1');
    const entrada = page.locator('section.marco-amps button');
    assert.equal(await entrada.count(), 1);
    assert.match(await entrada.innerText(), /INotifyPropertyChanged[\s\S]*Socios/);
    const etiqueta = page.locator('a.marco-amp');
    assert.ok(await etiqueta.isVisible());
    assert.match(await etiqueta.innerText(), /Ampliación: INotifyPropertyChanged/);
    assert.ok((await etiqueta.getAttribute('href')).startsWith('README.html#5-'));
    assert.equal(await etiqueta.evaluate((a, l) => !!a.closest('.pantalla')?.querySelector(l), lista), true, 'la etiqueta está junto a la lista');

    const vip = await borde(fila(nombre));
    antes = await fila(nombre).elementHandle();
    await cambiar();
    assert.equal(await antes.evaluate(e => e.isConnected), true, 'encendido: la misma fila, no una nueva');
    assert.notEqual(await borde(fila(nombre)), vip, 'el borde del converter se refresca');
    assert.equal(await antes.evaluate(e => e.getAttribute('aria-selected')), 'true', 'sigue seleccionada');
    if (modulo) assert.equal(await fila(nombre).locator('.vip-etiqueta').isVisible(), vip === GRIS);
    else assert.match(await fila(nombre).innerText(), vip === ORO ? /Normal/ : /VIP/);
    if (modulo) await tab('Datos').click(); else await datos();
    assert.equal(await texto('#cambios'), 'Hay cambios sin guardar.');
    await foto(`b19-${t.replace(/\W+/g, '-')}`);

    await page.locator('.marco-interruptor input').uncheck();
    if (modulo) await tab('Socios').click(); else { await flyout('Club').click(); await tab('Socios').click(); }
    antes = await fila(nombre).elementHandle();
    await cambiar();
    assert.equal(await antes.evaluate(e => e.isConnected), false, 'apagado de nuevo: como hoy');
  });
}
