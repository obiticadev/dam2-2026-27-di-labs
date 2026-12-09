// NODE_PATH=<node_modules con playwright-core> node --test herramientas/prueba-dia9.js
// D09 · Mi Diario de Bienestar (práctica completa 5). Cada caso abre un contexto nuevo: sin preferencias.
// La recarga simula cerrar y abrir la app. Los valores esperados son los de la sección 6 del README.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { test, before, after, beforeEach, afterEach } = require('node:test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
let browser, context, page, errores, red;
const carpeta = resolve(__dirname, '../talleres/D09-diario-bienestar');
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
const dos = n => String(n).padStart(2, '0');
const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
const es = iso => iso.split('-').reverse().join('/');
const activa = () => page.locator('.pantalla.activa').getAttribute('data-pantalla');
const ir = id => page.evaluate(id => Marco.ir(id), id);
const menu = nombre => page.locator('#flyout [data-flyout]').filter({ hasText: new RegExp(`^${nombre}$`) });
const alerta = () => page.locator('.m-alerta');
const boton = nombre => page.locator('.m-alerta-botones').getByRole('button', { name: nombre, exact: true });
const cerrar = async (nombre = 'OK') => { await boton(nombre).click(); await alerta().waitFor({ state: 'detached' }); };
const filas = () => page.locator('#lista-registros .m-registro');
const progreso = s => page.locator(s).evaluate(e => e.value);
const ejemplos = async () => { await ir('simulador'); await page.click('#sim-ejemplos'); };
const fijarSlider = v => page.locator('#reg-actividad').evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);

test('arranque: Inicio con Flyout de cuatro páginas y saludo sin pedir el nombre', async () => {
  assert.equal(await activa(), 'inicio');
  assert.equal(await page.locator('.app-ventana').getAttribute('data-titulo'), 'Mi Diario de Bienestar');
  assert.deepEqual(await page.locator('#flyout [data-flyout]').allInnerTexts(), ['Inicio', 'Registro diario', 'Estadísticas', 'Registros']);
  assert.equal(await page.locator('#saludo').innerText(), '¡Bienvenido, María!');
  assert.ok(await page.locator('.m-ilustracion').isVisible());
  assert.ok(await page.locator('.m-instrucciones').isVisible());
  await ir('simulador');
  await page.fill('#sim-usuario', 'oliwheel');
  await menu('Inicio').click();
  assert.equal(await page.locator('#saludo').innerText(), '¡Bienvenido, oliwheel!');
  await page.click('#hamburguesa');
  assert.equal(await page.getAttribute('#hamburguesa', 'aria-expanded'), 'false');
  assert.equal(await page.locator('.marco-dia').count(), 9);
  assert.equal(await page.locator('.marco-ab .no-existe').innerText(), 'B · Fusión', 'sin fusión');
});

test('Registro: valores iniciales, barra en tiempo real y Stepper entre 1 y 5', async () => {
  await menu('Registro diario').click();
  assert.equal(await page.inputValue('#reg-fecha'), dia(0));
  assert.equal(await page.inputValue('#reg-nota'), '');
  assert.equal(await page.getAttribute('#reg-nota', 'placeholder'), 'Escribe cómo te sientes…');
  assert.equal(await page.locator('label[for="reg-nota"]').innerText(), '¿Cómo te sientes hoy?');
  assert.equal(await page.locator('#reg-actividad-texto').innerText(), 'Actividad física: 0 / 10');
  assert.equal(await progreso('#reg-barra'), 0);
  assert.equal(await page.locator('#reg-energia-texto').innerText(), 'Nivel de energía: 1');
  await fijarSlider(7);
  assert.equal(await page.locator('#reg-actividad-texto').innerText(), 'Actividad física: 7 / 10');
  assert.equal(await progreso('#reg-barra'), 0.7);
  await page.click('#energia-menos');
  assert.equal(await page.locator('#reg-energia-texto').innerText(), 'Nivel de energía: 1');
  for (let i = 0; i < 5; i++) await page.click('#energia-mas');
  assert.equal(await page.locator('#reg-energia-texto').innerText(), 'Nivel de energía: 5');
});

test('Guardar Registro: aviso, formulario reiniciado y persiste tras recargar (JSON en registrosDiarios)', async () => {
  await menu('Registro diario').click();
  await page.fill('#reg-fecha', dia(-3));
  await page.fill('#reg-nota', 'Buen día');
  await fijarSlider(7);
  await page.click('#energia-mas'); await page.click('#energia-mas');
  await page.click('#reg-guardar');
  assert.match(await alerta().innerText(), new RegExp(`Registro guardado[\\s\\S]*Registro del ${es(dia(-3))} guardado\\.`));
  await cerrar();
  assert.equal(await page.inputValue('#reg-fecha'), dia(0));
  assert.equal(await page.inputValue('#reg-nota'), '');
  assert.equal(await page.locator('#reg-actividad-texto').innerText(), 'Actividad física: 0 / 10');
  assert.equal(await page.locator('#reg-energia-texto').innerText(), 'Nivel de energía: 1');
  const json = JSON.parse(await page.evaluate(() => localStorage.getItem('master-d09-modulo/pref/registrosDiarios')));
  assert.deepEqual(json, [{ Fecha: `${dia(-3)}T00:00:00`, Nota: 'Buen día', NivelActividad: 7, NivelEnergia: 3 }]);
  await page.reload();
  await ir('registros');
  assert.equal(await filas().count(), 1);
  assert.match(await filas().first().innerText(), /Buen día[\s\S]*Actividad física: 7 · Nivel de energía: 3/);
});

test('Registros: orden del más reciente al más antiguo y vacío sin registros', async () => {
  await menu('Registros').click();
  assert.equal(await filas().count(), 0);
  assert.equal(await page.locator('#registros-vacio').innerText(), 'Todavía no hay registros.');
  await ejemplos();
  await menu('Registros').click();
  assert.deepEqual(await filas().evaluateAll(fs => fs.map(f => f.dataset.fecha)), [dia(0), dia(-2), dia(-5), dia(-9), dia(-20)]);
  assert.ok(await filas().first().getByRole('button', { name: /Eliminar/ }).isVisible());
});

test('Eliminar: «No» conserva y «Sí» borra de verdad (no vuelve al recargar)', async () => {
  await ejemplos();
  await menu('Registros').click();
  await filas().nth(1).getByRole('button', { name: /Eliminar/ }).click();
  assert.match(await alerta().innerText(), new RegExp(`¿Seguro que quieres eliminar el registro del ${es(dia(-2))}\\?`));
  await cerrar('No');
  assert.equal(await filas().count(), 5);
  await filas().nth(1).getByRole('button', { name: /Eliminar/ }).click();
  await cerrar('Sí');
  assert.equal(await filas().count(), 4);
  await page.reload();
  await ir('registros');
  assert.deepEqual(await filas().evaluateAll(fs => fs.map(f => f.dataset.fecha)), [dia(0), dia(-5), dia(-9), dia(-20)]);
});

test('Estadísticas: última semana al entrar, rango de 30 días, sin datos y recálculo al volver', async () => {
  await ejemplos();
  await menu('Estadísticas').click();
  assert.equal(await page.inputValue('#est-desde'), dia(-7));
  assert.equal(await page.inputValue('#est-hasta'), dia(0));
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: 5,7');
  assert.equal(await page.locator('#est-energia').innerText(), 'Promedio energía: 3,7');
  assert.ok(Math.abs(await progreso('#est-barra-actividad') - 0.567) < 0.01);
  assert.ok(Math.abs(await progreso('#est-barra-energia') - 0.733) < 0.01);
  assert.match(await page.getAttribute('#est-barra-actividad', 'class'), /\broja\b/);
  assert.match(await page.getAttribute('#est-barra-energia', 'class'), /\bazul\b/);
  await page.fill('#est-desde', dia(-30));
  await page.click('#est-calcular');
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: 5,6');
  assert.equal(await page.locator('#est-energia').innerText(), 'Promedio energía: 3,4');
  await page.fill('#est-desde', dia(-1)); await page.fill('#est-hasta', dia(-1));
  await page.click('#est-calcular');
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: Sin datos');
  assert.equal(await page.locator('#est-energia').innerText(), 'Promedio energía: Sin datos');
  assert.equal(await progreso('#est-barra-actividad'), 0);
  assert.equal(await progreso('#est-barra-energia'), 0);
  await menu('Inicio').click();
  await menu('Estadísticas').click();
  assert.equal(await page.inputValue('#est-desde'), dia(-7));
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: 5,7');
});

test('ampliación: rango invertido da «Sin datos» apagado y aviso rojo encendido sin cambiar resultados', async () => {
  await ejemplos();
  await menu('Estadísticas').click();
  assert.equal(await page.locator('#est-ampliacion').isVisible(), false);
  await page.fill('#est-desde', dia(0)); await page.fill('#est-hasta', dia(-7));
  await page.click('#est-calcular');
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: Sin datos');
  await menu('Inicio').click(); await menu('Estadísticas').click();
  await page.getByRole('switch').check();
  assert.ok(await page.locator('#est-ampliacion').isVisible());
  await page.fill('#est-desde', dia(0)); await page.fill('#est-hasta', dia(-7));
  await page.click('#est-calcular');
  assert.equal(await page.locator('#est-error').innerText(), 'La fecha Desde no puede ser posterior a Hasta.');
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: 5,7');
});

test('Simulador: borrar las preferencias deja la lista vacía y las estadísticas sin datos', async () => {
  await ejemplos();
  assert.match(await page.inputValue('#sim-json'), /"NivelActividad": 6/);
  await page.click('#sim-borrar');
  assert.equal(await page.inputValue('#sim-json'), '(la clave no existe)');
  await page.reload();
  await ir('registros');
  assert.equal(await page.locator('#registros-vacio').innerText(), 'Todavía no hay registros.');
  await ir('estadisticas');
  assert.equal(await page.locator('#est-actividad').innerText(), 'Promedio actividad física: Sin datos');
});

for (const [ancho, alto] of [[1920, 1080], [1280, 800], [900, 700]]) {
  test(`${ancho}×${alto}: ninguna pantalla desborda en horizontal, en claro y oscuro`, async () => {
    await ejemplos();
    await page.setViewportSize({ width: ancho, height: alto });
    for (const tema of ['claro', 'oscuro']) {
      await page.evaluate(t => Marco.tema(t), tema);
      for (const p of ['inicio', 'registro', 'estadisticas', 'registros', 'simulador']) {
        await ir(p);
        const desborde = await page.evaluate(() => {
          const v = document.querySelector('.app-ventana');
          return [document.documentElement.scrollWidth > innerWidth, v.scrollWidth > v.clientWidth + 1];
        });
        assert.deepEqual(desborde, [false, false], `${p} (${tema})`);
      }
    }
  });
}
