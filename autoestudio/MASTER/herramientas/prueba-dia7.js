// NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia7.js
// Opcional: MASTER_CAPTURAS=/tmp/opencode/master-b10/capturas guarda estados a 1920, 1280 y 900 px (claro y oscuro).
// Cada caso abre un contexto nuevo: localStorage vacío, como una primera ejecución. La recarga simula cerrar y abrir.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync, readFileSync } = require('node:fs');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D07-simulacro');
const capturas = process.env.MASTER_CAPTURAS;
// PNG de 1×1 para el FilePicker simulado.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  if (capturas) mkdirSync(capturas, { recursive: true });
});
after(async () => { await browser?.close(); });
const nuevoContexto = async (colorScheme = 'light') => {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true, colorScheme });
  page = await context.newPage(); page.setDefaultTimeout(2500);
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
};
beforeEach(async () => { errores = []; red = []; await nuevoContexto(); });
afterEach(async () => {
  await context?.close();
  assert.deepEqual(errores, [], 'consola y recursos sin errores');
  assert.deepEqual(red, [], 'sin peticiones externas');
});
const abrir = async (t = 'modulo', hash = '') => { await page.goto(pathToFileURL(`${carpeta}/${t}.html`).href + hash); };
const recargar = () => page.reload();
const texto = s => page.locator(s).innerText();
const visible = s => page.locator(s).isVisible();
const valor = s => page.locator(s).inputValue();
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const alerta = () => page.locator('.m-alerta');
// Botones de la alerta si hay una abierta (la modal también tiene «Cancelar»).
const boton = nombre => page.locator('.m-alerta-botones').getByRole('button', { name: nombre, exact: true });
const pestana = nombre => page.locator('#pestanas .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
// Desde Datos o el Simulador las pestañas no se ven: se vuelve antes al FlyoutItem Escuela.
const tab = nombre => ({ click: async () => {
  if (!(await page.locator('#pestanas > .m-nav').isVisible())) await page.locator('#flyout .m-nav-item').filter({ hasText: /^Escuela$/ }).click();
  await pestana(nombre).click();
} });
const flyout = nombre => page.locator('#flyout .m-nav-item').filter({ hasText: new RegExp(`^${nombre}$`) });
const carril = nombre => page.locator('.marco-carril > ol button').filter({ hasText: new RegExp(`^${nombre}`) });
const filas = () => page.locator('#lista-alumnos .m-item');
const fila = nombre => filas().filter({ hasText: nombre });
const practicas = () => page.locator('#lista-practicas .m-item');
const clave = n => `master-d07-modulo/${n}`;
const leer = n => page.evaluate(k => localStorage.getItem(k), clave(n));
const escribir = (n, v) => page.evaluate(([k, v]) => localStorage.setItem(k, v), [clave(n), v]);
const borde = f => f.evaluate(e => getComputedStyle(e).borderTopColor);
const dos = n => String(n).padStart(2, '0');
const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
const es = iso => iso.split('-').reverse().join('/');
const slider = v => page.locator('#reg-valoracion').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, String(v));
const foto = async n => {
  if (!capturas) return;
  for (const [w, h] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.screenshot({ path: `${capturas}/${n}-${w}.png` });
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
};
const alta = async (nombre, edad, instrumento, { premium = false, confirmar = true } = {}) => {
  await tab('Alumnos').click(); await page.locator('#nuevo-alumno').click();
  await page.locator('#nombre').fill(nombre); await page.locator('#edad').fill(edad);
  if (instrumento) await page.locator('#instrumento').selectOption(instrumento);
  if (premium) await page.locator('#premium').check();
  await page.locator('#guardar').click();
  if (confirmar) await boton('Sí, guardar').click();
};
const ejemplos = async () => { await carril('Simulador').click(); await page.locator('#sim-ejemplos').click(); await tab('Alumnos').click(); };
const registrar = async (alumno, valoracion, notas = '', fecha) => {
  await tab('Registrar').click();
  if (alumno) await page.locator('#reg-alumno').selectOption({ label: alumno });
  if (fecha) await page.locator('#reg-fecha').fill(fecha);
  await slider(valoracion); await page.locator('#reg-notas').fill(notas); await page.locator('#reg-registrar').click();
};
const guardar = async () => { await flyout('Datos').click(); await page.locator('#guardar-json').click(); };

// ---------- Enunciado: primera ejecución, Shell y estados vacíos ----------
test('primera ejecución: lista vacía, Shell con flyout y pestañas, nada escrito en disco', async () => {
  await abrir();
  assert.equal(await activa(), 'alumnos');
  assert.equal(await visible('#vacio-alumnos'), true); assert.equal(await filas().count(), 0);
  assert.equal(await page.locator('#editar').isDisabled(), true); assert.equal(await page.locator('#borrar').isDisabled(), true);
  assert.deepEqual(await page.locator('#flyout [data-flyout]').allInnerTexts(), ['Escuela', 'Datos']);
  assert.deepEqual(await page.locator('#pestanas [data-tab]').allInnerTexts(), ['Alumnos', 'Registrar', 'Prácticas']);
  await page.locator('#hamburguesa').click(); assert.equal(await page.locator('#shell').evaluate(e => e.classList.contains('plegado')), true);
  await page.locator('#hamburguesa').click();
  await page.locator('#menu-acerca').click(); assert.match(await alerta().innerText(), /Acerca de/); await boton('OK').click();
  await flyout('Datos').click(); assert.equal(await activa(), 'datos');
  assert.equal(await visible('#pestanas > .m-nav'), false, 'Datos es otro FlyoutItem, sin pestañas');
  assert.match(await texto('#datos-estado'), /Primera ejecución/); assert.equal(await texto('#ultimo-guardado'), 'Último guardado: nunca');
  await flyout('Escuela').click(); assert.equal(await activa(), 'alumnos');
  await tab('Prácticas').click(); assert.equal(await texto('#vacio-practicas'), 'Todavía no hay prácticas.');
  assert.equal(await texto('#media-texto'), 'Media de valoración: sin datos');
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0);
  assert.equal(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('master-d07')).length), 0);
  await foto('01-vacio');
});

// Falla si la modal no valida en orden, pierde lo escrito o guarda sin confirmar.
test('modal de alumno: validación, confirmación, cancelar y duplicados', async () => {
  await abrir(); await page.locator('#nuevo-alumno').click();
  assert.equal(await activa(), 'alumno'); assert.equal(await texto('#modal-titulo'), 'Nuevo alumno');
  assert.equal(await visible('#flyout'), false); assert.equal(await visible('#pestanas > .m-nav'), false);
  await page.locator('#guardar').click(); assert.equal(await texto('#error'), 'Escribe el nombre del alumno.');
  await page.locator('#nombre').fill('  Lucía Torres  ');
  for (const edad of ['', 'abc', '5', '91', '7.5']) {
    await page.locator('#edad').fill(edad); await page.locator('#guardar').click();
    assert.equal(await texto('#error'), 'La edad debe ser un número entero entre 6 y 90 años.', edad);
  }
  await page.locator('#edad').fill('14'); await page.locator('#guardar').click();
  assert.equal(await texto('#error'), 'Elige un instrumento.');
  await page.locator('#instrumento').selectOption('Piano'); await page.locator('#premium').check();
  await foto('02-modal-error');
  await page.locator('#guardar').click(); assert.match(await alerta().innerText(), /Confirmar alta[\s\S]*Lucía Torres/);
  await foto('03-confirmacion');
  await boton('Cancelar').click();
  assert.equal(await activa(), 'alumno'); assert.equal(await valor('#nombre'), '  Lucía Torres  ');
  await page.locator('#guardar').click(); await boton('Sí, guardar').click();
  assert.equal(await activa(), 'alumnos'); assert.equal(await filas().count(), 1);
  assert.match(await filas().first().innerText(), /Lucía Torres[\s\S]*Piano[\s\S]*14 años/);
  assert.equal(await texto('#alumnos-estado'), 'Alumno guardado: Lucía Torres.');
  await page.locator('#nuevo-alumno').click(); assert.equal(await valor('#nombre'), '', 'cada apertura es una página nueva');
  await page.locator('#nombre').fill('lucía torres'); await page.locator('#edad').fill('20'); await page.locator('#instrumento').selectOption('Canto');
  await page.locator('#guardar').click(); assert.equal(await texto('#error'), 'Ya existe un alumno con ese nombre.');
  assert.equal(await valor('#nombre'), 'lucía torres');
  await page.locator('#cancelar').click(); assert.equal(await activa(), 'alumnos'); assert.equal(await filas().count(), 1);
});

// Falla si el borde no depende de Premium, si un toque abre la ficha o si la ficha no sigue el id de la ruta.
test('Premium por converter, selección, doble toque y ficha por ruta con media del alumno', async () => {
  await abrir(); await ejemplos();
  assert.equal(await filas().count(), 3);
  assert.equal(await borde(fila('Lucía Torres')), 'rgb(184, 134, 11)'); assert.equal(await borde(fila('Marcos Vidal')), 'rgb(128, 128, 128)');
  await fila('Marcos Vidal').click(); assert.equal(await activa(), 'alumnos');
  assert.equal(await texto('#seleccion'), 'Seleccionado: Marcos Vidal.'); assert.equal(await page.locator('#editar').isDisabled(), false);
  await foto('04-seleccion');
  await fila('Lucía Torres').dblclick(); assert.equal(await activa(), 'ficha');
  assert.equal(await texto('#ficha-nombre'), 'Lucía Torres'); assert.equal(await texto('#ficha-numero'), 'N.º de matrícula: 1');
  assert.equal(await texto('#ficha-matricula'), 'Matrícula Premium');
  assert.equal(await page.locator('#tarjeta').evaluate(e => e.classList.contains('premium')), true);
  assert.equal(await texto('#ficha-practicas'), '2 prácticas · valoración media 7,0 / 10');
  await foto('05-ficha-premium');
  await page.locator('.pantalla.activa .m-atras').click(); assert.equal(await activa(), 'alumnos');
  await fila('Sara Núñez').dblclick(); assert.equal(await texto('#ficha-practicas'), 'Sin prácticas todavía.');
  assert.equal(await page.locator('#tarjeta').evaluate(e => e.classList.contains('premium')), false);
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href + '#ficha'); await recargar();
  assert.equal(await visible('#sin-ficha'), true); assert.equal(await visible('#con-ficha'), false);
});

// Falla si la foto no se elige con un selector de archivos o si un archivo malo borra la anterior.
test('foto con selector de archivos: vista previa, fila, ficha y archivo inválido', async () => {
  await abrir(); await page.locator('#nuevo-alumno').click();
  assert.equal(await visible('#sin-foto'), true);
  await page.locator('#archivo-foto').setInputFiles({ name: 'lucia.png', mimeType: 'image/png', buffer: PNG });
  await page.waitForFunction(() => !document.querySelector('#foto-previa').hidden);
  await page.locator('#archivo-foto').setInputFiles({ name: 'notas.txt', mimeType: 'text/plain', buffer: Buffer.from('hola') });
  assert.equal(await texto('#error'), 'Elige una imagen PNG o JPEG. Se conserva la foto anterior.');
  assert.equal(await visible('#foto-previa'), true);
  await page.locator('#nombre').fill('Lucía Torres'); await page.locator('#edad').fill('14'); await page.locator('#instrumento').selectOption('Piano');
  await page.locator('#guardar').click(); await boton('Sí, guardar').click();
  assert.equal(await fila('Lucía Torres').locator('img').count(), 1);
  await fila('Lucía Torres').dblclick(); assert.equal(await visible('#foto-ficha'), true); assert.equal(await visible('#sin-foto-ficha'), false);
});

// Falla si editar crea otro alumno, si cambia el id o si borrar deja prácticas huérfanas.
test('editar conserva el id y borrar se confirma y arrastra sus prácticas', async () => {
  await abrir(); await ejemplos();
  await fila('Lucía Torres').click(); await page.locator('#editar').click();
  assert.equal(await texto('#modal-titulo'), 'Editar alumno'); assert.equal(await valor('#nombre'), 'Lucía Torres');
  assert.equal(await page.locator('#premium').isChecked(), true);
  await page.locator('#nombre').fill('Lucía Torres Gil'); await page.locator('#guardar').click();
  assert.match(await alerta().innerText(), /Guardar cambios/); await boton('Sí, guardar').click();
  assert.equal(await filas().count(), 3); await fila('Lucía Torres Gil').dblclick();
  assert.equal(await texto('#ficha-numero'), 'N.º de matrícula: 1');
  await tab('Prácticas').click(); assert.equal(await practicas().filter({ hasText: 'Lucía Torres Gil' }).count(), 2);
  await tab('Alumnos').click(); await fila('Lucía Torres Gil').click(); await page.locator('#borrar').click();
  assert.match(await alerta().innerText(), /Lucía Torres Gil[\s\S]*2 prácticas/); await boton('Cancelar').click();
  assert.equal(await filas().count(), 3);
  await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  assert.equal(await filas().count(), 2); assert.equal(await texto('#seleccion'), 'Ningún alumno seleccionado.');
  await tab('Prácticas').click(); assert.equal(await practicas().count(), 1);
});

// Falla si el registro no valida en orden o admite dos prácticas del mismo alumno el mismo día.
test('Registrar: Picker, DatePicker, Slider, Stepper, Editor y validación', async () => {
  await abrir(); await ejemplos(); await tab('Registrar').click();
  assert.equal(await page.locator('#reg-fecha').getAttribute('min'), dia(-30)); assert.equal(await valor('#reg-fecha'), dia(0));
  assert.equal(await texto('#reg-valoracion-texto'), 'Valoración: 5 / 10'); assert.equal(await texto('#reg-horas-texto'), 'Horas: 1,0 h');
  await page.locator('#reg-registrar').click(); assert.equal(await texto('#reg-error'), 'Elige un alumno.');
  await page.locator('#reg-alumno').selectOption({ label: 'Sara Núñez' });
  await page.locator('#reg-fecha').fill(dia(-31)); await page.locator('#reg-registrar').click();
  assert.equal(await texto('#reg-error'), `La fecha debe estar entre el ${es(dia(-30))} y hoy (${es(dia(0))}).`);
  await foto('06-registrar-error');
  await page.locator('#reg-fecha').fill(dia(0));
  await page.locator('#horas-menos').click(); await page.locator('#horas-menos').click(); assert.equal(await texto('#reg-horas-texto'), 'Horas: 0,5 h');
  for (let i = 0; i < 9; i++) await page.locator('#horas-mas').click();
  assert.equal(await texto('#reg-horas-texto'), 'Horas: 4,0 h');
  await slider(7); assert.equal(await texto('#reg-valoracion-texto'), 'Valoración: 7 / 10');
  await page.locator('#reg-notas').fill('Vibrato'); assert.equal(await texto('#reg-notas-cuenta'), '7 / 200');
  await page.locator('#reg-registrar').click();
  assert.equal(await texto('#reg-estado'), `Práctica registrada: Sara Núñez, ${es(dia(0))}.`); assert.equal(await visible('#reg-error'), false);
  assert.equal(await valor('#reg-notas'), '');
  await registrar('Sara Núñez', 5, 'Otra vez', dia(0));
  assert.equal(await texto('#reg-error'), `Sara Núñez ya tiene una práctica el ${es(dia(0))}.`); assert.equal(await valor('#reg-notas'), 'Otra vez');
  await tab('Prácticas').click(); assert.match(await practicas().first().innerText(), /Sara Núñez[\s\S]*Valoración 7 \/ 10 · 4,0 h[\s\S]*Vibrato/);
});

// Falla si la media no es la de lo filtrado, si se calcula sobre una lista vacía o si el filtro no se recuerda.
test('Prácticas: filtros combinados, media con caso vacío y filtro recordado', async () => {
  await abrir(); await ejemplos(); await tab('Prácticas').click();
  assert.equal(await practicas().count(), 3);
  assert.deepEqual(await practicas().evaluateAll(fs => fs.map(f => f.dataset.fecha)), [dia(-1), dia(-2), dia(-3)]);
  assert.equal(await texto('#media-texto'), 'Media de valoración: 7,7 / 10 (3 prácticas)');
  await page.locator('#filtro-alumno').selectOption({ label: 'Lucía Torres' });
  assert.equal(await practicas().count(), 2); assert.equal(await texto('#media-texto'), 'Media de valoración: 7,0 / 10 (2 prácticas)');
  assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0.7);
  await page.locator('#buscar').fill('ESCALAS'); assert.equal(await practicas().count(), 1);
  await page.locator('#buscar').fill('cejilla');
  assert.equal(await practicas().count(), 0); assert.equal(await texto('#vacio-practicas'), 'Ninguna práctica coincide con los filtros.');
  assert.equal(await texto('#media-texto'), 'Media de valoración: sin datos'); assert.equal(await page.locator('#media-barra').evaluate(e => e.value), 0);
  await foto('07-filtro-vacio');
  await page.locator('#buscar').fill('');
  assert.equal(await leer('pref/filtroAlumno'), '1');
  await recargar(); await tab('Prácticas').click();
  assert.equal(await page.locator('#filtro-alumno option:checked').innerText(), 'Lucía Torres');
  assert.equal(await practicas().count(), 2);
  await page.locator('#limpiar').click(); assert.equal(await practicas().count(), 3); assert.equal(await leer('pref/filtroAlumno'), null);
  await page.locator('#filtro-alumno').selectOption({ label: 'Lucía Torres' });
  await tab('Alumnos').click(); await fila('Lucía Torres').click(); await page.locator('#borrar').click(); await boton('Sí, borrar').click();
  assert.equal(await leer('pref/filtroAlumno'), null, 'el filtro no apunta a un alumno borrado');
});

// Falla si algo se escribe sin pulsar Guardar, si el siguiente id no sale del máximo o si se pierde la identidad.
test('Datos: Guardar explícito, JSON, recarga con identidad por id y siguiente id desde el máximo', async () => {
  await abrir(); await alta('Lucía Torres', '14', 'Piano');
  await flyout('Datos').click(); assert.equal(await texto('#cambios'), 'Hay cambios sin guardar.');
  await recargar(); assert.equal(await filas().count(), 0, 'sin Guardar no se escribe nada');
  await alta('Lucía Torres', '14', 'Piano', { premium: true }); await registrar('Lucía Torres', 9, 'Bach');
  await guardar();
  assert.match(await texto('#datos-estado'), /Guardado: 1 alumno y 1 práctica en alumnos\.json y practicas\.json\./);
  assert.equal(await texto('#cambios'), 'Sin cambios pendientes.'); assert.match(await texto('#ultimo-guardado'), /Último guardado: \d\d\/\d\d\/\d{4} \d\d:\d\d/);
  const a = JSON.parse(await leer('alumnos.json')); assert.equal(a[0].Nombre, 'Lucía Torres'); assert.equal(a[0].Premium, true);
  const p = JSON.parse(await leer('practicas.json')); assert.equal(p[0].AlumnoId, 1); assert.equal(p[0].Fecha, `${dia(0)}T00:00:00`);
  await recargar(); assert.equal(await filas().count(), 1); assert.equal(await borde(fila('Lucía Torres')), 'rgb(184, 134, 11)');
  await tab('Prácticas').click(); assert.match(await practicas().first().innerText(), /Lucía Torres/);
  await escribir('alumnos.json', JSON.stringify([{ Id: 2, Nombre: 'Ana', Edad: 30, Instrumento: 'Canto', Premium: false, Foto: '' },
    { Id: 7, Nombre: 'Leo', Edad: 12, Instrumento: 'Batería', Premium: false, Foto: '' }]));
  await escribir('practicas.json', '[]'); await recargar();
  await alta('Nuevo Alumno', '20', 'Piano'); await fila('Nuevo Alumno').dblclick();
  assert.equal(await texto('#ficha-numero'), 'N.º de matrícula: 8');
  await flyout('Datos').click(); await page.locator('#cargar-json').click();
  assert.match(await alerta().innerText(), /cambios sin guardar/); await boton('Sí, cargar').click();
  assert.match(await texto('#datos-estado'), /Datos cargados: 2 alumnos y 0 prácticas\./);
  await foto('08-datos');
});

// Falla si un archivo vacío o corrupto se aplica a medias, se sobrescribe o pasa sin aviso.
test('fallo de carga: archivo corrupto o vacío avisa al abrir y no toca nada', async () => {
  await abrir(); await ejemplos(); await guardar();
  const alumnos = await leer('alumnos.json');
  await carril('Simulador').click(); await page.locator('#sim-corromper').click();
  assert.equal(await texto('#archivo-practicas'), '{roto');
  await recargar();
  await alerta().waitFor(); assert.match(await alerta().innerText(), /Datos no cargados[\s\S]*practicas\.json no es JSON válido/);
  await foto('09-fallo-carga');
  await boton('OK').click();
  assert.equal(await filas().count(), 0); assert.equal(await leer('alumnos.json'), alumnos); assert.equal(await leer('practicas.json'), '{roto');
  await flyout('Datos').click(); assert.match(await texto('#datos-error'), /No se pudo cargar: practicas\.json no es JSON válido/);
  assert.equal(await texto('#cambios'), 'Hay cambios sin guardar.');
  // Revisión B10: Guardar tras un fallo de carga no puede sustituir alumnos.json sin avisar.
  await page.locator('#guardar-json').click();
  assert.match(await alerta().innerText(), /Guardar datos[\s\S]*no se pudieron cargar/); await boton('Cancelar').click();
  assert.equal(await leer('alumnos.json'), alumnos); assert.equal(await leer('practicas.json'), '{roto');
  await carril('Simulador').click(); await page.locator('#sim-vaciar').click();
  await flyout('Datos').click(); await page.locator('#cargar-json').click(); await boton('Sí, cargar').click();
  assert.match(await texto('#datos-error'), /practicas\.json está vacío/);
  await carril('Simulador').click(); await page.locator('#sim-borrar').click();
  assert.equal(await texto('#archivo-alumnos'), '(no existe)');
  await flyout('Datos').click(); await page.locator('#cargar-json').click(); await boton('Sí, cargar').click();
  assert.equal(await texto('#datos-estado'), 'No hay datos guardados todavía: no se ha cambiado nada.');
});

test('texto: exportar y leer el resumen', async () => {
  await abrir(); await flyout('Datos').click(); await page.locator('#leer-txt').click();
  assert.equal(await texto('#datos-estado'), 'Todavía no has exportado el resumen: no existe resumen.txt.');
  await ejemplos(); await flyout('Datos').click(); await page.locator('#exportar-txt').click();
  const txt = await leer('resumen.txt');
  assert.match(txt, /^Resumen de la escuela · /); assert.match(txt, /Lucía Torres · Piano · 2 prácticas · media 7,0/);
  assert.match(txt, /Sara Núñez · Violín · 0 prácticas · sin datos/);
  await page.locator('#leer-txt').click(); assert.equal(await texto('#resumen-txt'), txt.trim());
});

// Falla si la ventana filtra la solución con el interruptor apagado (el enunciado no cambia con la ampliación B19).
test('enunciado sin solución (interruptor apagado), dos ampliaciones marcadas, marco y tamaños', async () => {
  await abrir(); await ejemplos();
  const prohibido = /AppDataDirectory|Preferences|ObservableCollection|CollectionView|Converter|Binding|LINQ|Average|Where\(|GoToAsync|PushModal|DisplayAlert|FilePicker|JsonSerializer|QueryProperty|Shell|ToolbarItem|TapGesture|\.xaml|\.cs\b|x:|<\w|localStorage/i;
  const textos = await page.locator('.app-ventana .pantalla').evaluateAll(ps => ps.filter(p => p.dataset.pantalla !== 'archivos').map(p => p.textContent));
  textos.forEach(t => assert.doesNotMatch(t, prohibido));
  assert.equal(await page.locator('.app-ventana [data-ampliacion]').count(), 2);
  assert.equal(await page.locator('.app-ventana [data-solo-temario]').count(), 2);
  assert.equal(await page.locator('.app-ventana [data-ampliacion]:visible').count(), 0, 'apagado: nada de la ampliación a la vista');
  assert.deepEqual(await page.locator('.marco-carril > ol button').allInnerTexts(), [
    'Alumnos · vacío, con datos y selección', 'Modal Alumno · validación y confirmación', 'Ficha por ruta · doble toque',
    'Registrar práctica · validación', 'Prácticas · filtros y media', 'Datos · guardar, cargar y fallo de carga',
    'Simulador de archivos (solo HTML)']);
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  assert.deepEqual(await page.locator('a.marco-dia').evaluateAll(as => as.map(a => a.getAttribute('href'))),
    ['../D01-alta-socios/modulo.html', '../D02-ficha-estilo/modulo.html', '../D03-lista-socios/modulo.html',
      '../D04-navegacion/modulo.html', '../D05-registro-bienestar/modulo.html', '../D06-persistencia/modulo.html', '../D08-tienda/modulo.html', '../D09-diario-bienestar/modulo.html']);
  assert.equal(await page.locator('.marco-enlace').getAttribute('href'), 'README.html');
  await fila('Lucía Torres').click();
  for (const [width, height] of [[1920, 1080], [1280, 800], [900, 700]]) {
    await page.setViewportSize({ width, height });
    for (const id of ['alumnos', 'alumno', 'ficha', 'registrar', 'practicas', 'datos', 'archivos']) {
      await carril({ alumnos: 'Alumnos', alumno: 'Modal', ficha: 'Ficha', registrar: 'Registrar', practicas: 'Prácticas', datos: 'Datos', archivos: 'Simulador' }[id]).click();
      assert.equal(await page.locator('.pantalla.activa').evaluate(e => e.scrollWidth <= e.clientWidth + 1), true, `${id} ${width}`);
      const ultimo = page.locator('.pantalla.activa :is(button, input, select, textarea):visible').last();
      await ultimo.scrollIntoViewIfNeeded(); assert.equal(await ultimo.isVisible(), true);
      const dentro = await ultimo.evaluate(e => { const r = e.getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; });
      assert.equal(dentro, true, `controles inferiores accesibles en ${id} a ${width}`);
    }
  }
  await page.goto(pathToFileURL(`${carpeta}/modulo.html`).href + '#practicas'); await recargar(); assert.equal(await activa(), 'practicas');
});

test('tema: con el sistema oscuro abre en claro y el botón Modo noche pone la ventana en oscuro', async () => {
  await context.close(); await nuevoContexto('dark');
  await abrir(); await ejemplos();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'claro');
  await page.locator('button.marco-tema').click();
  assert.equal(await page.locator('.app-ventana').getAttribute('data-tema'), 'oscuro');
  assert.equal(await borde(fila('Lucía Torres')), 'rgb(184, 134, 11)', 'el converter da el mismo color en los dos temas');
  await foto('10-oscuro-lista'); await fila('Lucía Torres').dblclick(); await foto('11-oscuro-ficha');
  await tab('Prácticas').click(); await foto('12-oscuro-practicas');
});

// B19 · versión profesional opcional (repaso de D02 y D03): SwipeView en Alumnos y Válido/Inválido en el nombre.
// Teclado documentado: con el foco en la fila, Flecha izquierda abre (Open(OpenSwipeItem.RightItems)) y enfoca
// Editar; Flecha derecha o Escape cierran y devuelven el foco a la fila.
async function deslizar(f, dx = -120) {
  const caja = await f.boundingBox();
  const y = caja.y + caja.height / 2, x = dx < 0 ? caja.x + caja.width / 2 : caja.x + 20; // desde el contenido, no desde un SwipeItem
  await page.mouse.move(x, y); await page.mouse.down();
  await page.mouse.move(x + dx / 2, y, { steps: 3 }); await page.mouse.move(x + dx, y, { steps: 3 });
  await page.mouse.up();
}
const accion = (f, nombre) => f.getByRole('button', { name: nombre, exact: true });
test('B19 módulo: encendido, SwipeView en Alumnos y Válido/Inválido en el nombre; apagado, nada cambia', async () => {
  await abrir(); await ejemplos();
  const lucia = fila('Lucía Torres');
  await deslizar(lucia);
  assert.equal(await accion(lucia, 'Editar').isVisible(), false, 'apagado: la fila no se desliza');
  await lucia.focus(); await page.keyboard.press('ArrowLeft');
  assert.equal(await accion(lucia, 'Editar').isVisible(), false, 'apagado: el teclado tampoco');
  await page.locator('#nuevo-alumno').click(); await page.locator('#nombre').fill('Ana');
  assert.equal(await page.locator('#nombre').getAttribute('data-estado'), null, 'apagado: el nombre no cambia de estado');
  await page.locator('#cancelar').click();

  await page.locator('.marco-interruptor input').check();
  assert.equal(await page.locator('.marco-amp-cuenta').textContent(), '2');
  const entradas = await page.locator('section.marco-amps button').allInnerTexts();
  assert.equal(entradas.length, 2);
  assert.ok(entradas.some(e => /SwipeView[\s\S]*Alumnos/.test(e)), 'SwipeView en Alumnos');
  assert.ok(entradas.some(e => /VisualStateManager\.GoToState[\s\S]*Modal Alumno/.test(e)), 'GoToState en la modal');
  assert.ok((await page.locator('a.marco-amp').first().getAttribute('href')).startsWith('README.html#5-'));

  await tab('Alumnos').click();
  await deslizar(lucia);
  assert.ok(await accion(lucia, 'Editar').isVisible()); assert.ok(await accion(lucia, 'Borrar').isVisible());
  assert.equal(await filas().filter({ has: page.locator('.m-swipe:visible') }).count(), 1, 'solo se abre la fila deslizada');
  await foto('b19-swipe');
  await accion(lucia, 'Borrar').click();
  assert.match(await alerta().innerText(), /Borrar alumno[\s\S]*¿Borrar a Lucía Torres\?/, 'la misma confirmación que el botón');
  await boton('Cancelar').click();
  assert.equal(await fila('Lucía Torres').count(), 1, 'cancelar no borra');
  assert.equal(await accion(lucia, 'Borrar').isVisible(), false, 'tras invocar, la fila se cierra');
  await deslizar(lucia); await deslizar(lucia, 120);
  assert.equal(await accion(lucia, 'Editar').isVisible(), false, 'deslizar a la derecha la cierra');

  await lucia.focus(); await page.keyboard.press('ArrowLeft');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Editar');
  await page.keyboard.press('Escape');
  assert.equal(await lucia.evaluate(e => e === document.activeElement), true, 'Escape devuelve el foco a la fila');
  await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Enter');
  assert.equal(await activa(), 'alumno', 'Editar abre la modal como el botón');
  assert.equal(await valor('#nombre'), 'Lucía Torres');

  const estado = () => page.locator('#nombre').getAttribute('data-estado');
  assert.equal(await estado(), 'valido', 'al abrir la edición con un nombre válido');
  await page.locator('#nombre').fill('');
  assert.equal(await estado(), 'invalido'); assert.equal(await page.locator('#nombre').getAttribute('aria-invalid'), 'true');
  await page.locator('#nombre').fill('   ');
  assert.equal(await estado(), 'invalido', 'solo espacios');
  await page.locator('#nombre').fill('Lucía Torres');
  assert.equal(await estado(), 'valido');
  await page.locator('#nombre').fill(''); await foto('b19-invalido');
  await page.locator('.marco-interruptor input').uncheck();
  assert.equal(await estado(), null, 'al apagar vuelve al estado normal');
  await page.locator('#cancelar').click();
  await deslizar(lucia);
  assert.equal(await accion(lucia, 'Editar').isVisible(), false, 'apagado de nuevo: no se desliza');
});

// ---------- Fusión: la app del club de D06, sin cambios de comportamiento ----------
test('fusión D07 = fusión D06: mismas pantallas y mismo disco', async () => {
  await abrir('fusion');
  assert.equal(await page.locator('body').getAttribute('data-dia'), '7');
  assert.equal(await page.title(), 'Día 7 · Fusión D01–D06: la app del club completa');
  const ids = () => page.locator('.pantalla').evaluateAll(ps => ps.map(p => `${p.dataset.pantalla}|${p.dataset.nombre}`));
  const d07 = await ids();
  assert.deepEqual(await page.locator('#flyout [data-flyout]').allInnerTexts(), ['Club', 'Bienestar', 'Datos', 'Acerca del club']);
  await flyout('Club').click(); await tab('Alta').click();
  await page.locator('#nombre').fill('Eva Soto'); await page.locator('#edad').fill('24');
  await page.locator('#guardar').click(); await boton('Sí, dar de alta').click();
  await flyout('Datos').click(); await page.locator('#guardar-json').click();
  assert.equal(await page.locator('.marco-dia.pendiente').count(), 0);
  assert.deepEqual(await page.locator('a.marco-dia').evaluateAll(as => as.map(a => a.getAttribute('href'))),
    ['../D01-alta-socios/modulo.html', '../D02-ficha-estilo/fusion.html', '../D03-lista-socios/fusion.html',
      '../D04-navegacion/fusion.html', '../D05-registro-bienestar/fusion.html', '../D06-persistencia/fusion.html', '../D08-tienda/modulo.html', '../D09-diario-bienestar/modulo.html']); // D08–D09 sin fusión: abren su módulo
  await page.goto(pathToFileURL(resolve(carpeta, '../D06-persistencia/fusion.html')).href);
  assert.deepEqual(await ids(), d07, 'mismas pantallas que la fusión de D06');
  await flyout('Club').click(); await tab('Socios').click();
  assert.match(await page.locator('#lista').innerText(), /Eva Soto/, 'comparte los archivos de la fusión de D06');
});

// ---------- README: requisitos, tabla de temas, tiempo y sin código ----------
test('README: requisitos citados en los criterios, temas de los días 1–6, ≤ 105 min y sin bloques de código', () => {
  const md = readFileSync(`${carpeta}/README.md`, 'utf8');
  assert.doesNotMatch(md, /```/);
  const reqs = [...md.matchAll(/^\*\*R(\d+)\.\*\*/gm)].map(m => Number(m[1]));
  assert.ok(reqs.length >= 10); assert.deepEqual(reqs, reqs.map((_, i) => i + 1));
  const criterios = md.split(/^## 6\./m)[1].split(/^## 7\./m)[0];
  reqs.forEach(n => assert.match(criterios, new RegExp(`\\bR${n}\\b`), `R${n} sin criterio`));
  const est = md.split(/^### Estimación/m)[1].split(/^#/m)[0];
  const minutos = [...est.matchAll(/^\|[^|]+\|\s*(\d+)\s*min\s*\|/gm)].map(m => Number(m[1]));
  assert.ok(minutos.length >= 6); assert.equal(minutos.reduce((a, b) => a + b, 0), 105);
  const tabla = md.split(/^### Tema → día → pantalla/m)[1].split(/^#/m)[0];
  for (const tema of ['validación', 'Estilos', 'CRUD', 'FilePicker', 'Doble toque', 'Flyout', 'Pestañas', 'Ruta con parámetro', 'ToolbarItem', 'Modal',
    'Picker', 'DatePicker', 'Slider', 'Stepper', 'Editor', 'Filtros', 'Medias', 'JSON', 'Texto', 'Preferences', 'converter'])
    assert.match(tabla, new RegExp(tema), `falta ${tema}`);
  // Revisión B10: núcleo y orden de recorte explícitos; 8–10 filas imprescindibles (★) para los 15 min.
  assert.match(est, /\*\*Núcleo:\*\*/); assert.match(est, /\*\*Si vas justo/);
  const imprescindibles = (criterios.match(/^\| ★ /gm) || []).length;
  assert.ok(imprescindibles >= 8 && imprescindibles <= 10, `filas ★: ${imprescindibles}`);
  for (const d of [1, 2, 3, 4, 5, 6]) assert.match(tabla, new RegExp(`\\| ${d} \\|`), `falta el día ${d}`);
});
