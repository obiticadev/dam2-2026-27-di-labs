// Validación de las recetas añadidas (las nueve de e598a8a y las nueve siguientes). No modifica la chuleta ni el ranking.
// CHROME=/usr/bin/chromium [BASE=e598a8a] node ampliacion.mjs [directorio de evidencias]
// BASE: commit con el que se comparan CSS, JS y consultas reservadas (por defecto HEAD).
import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const here = fileURLToPath(new URL('.', import.meta.url));
const file = fileURLToPath(new URL('../Chuleta entregable/CHULETA.html', import.meta.url));
const out = resolve(process.argv[2] || '/tmp/opencode/chuleta-validacion');
mkdirSync(out, { recursive: true });
const BASE = process.env.BASE || 'HEAD';
const original = execFileSync('git', ['show', `${BASE}:autoestudio/MASTER/Chuleta entregable/CHULETA.html`], { cwd: here, encoding: 'utf8' });
const html = readFileSync(file, 'utf8');
assert.equal(html.match(/<style>[\s\S]*?<\/style>/)[0], original.match(/<style>[\s\S]*?<\/style>/)[0], 'CSS intacto');
assert.deepEqual(html.match(/<script>[\s\S]*?<\/script>/g), original.match(/<script>[\s\S]*?<\/script>/g), 'JavaScript, RANK, SINONIMOS y atajos intactos');
const queries = JSON.parse(readFileSync(new URL('./consultas.json', import.meta.url)));
const oldQueries = JSON.parse(execFileSync('git', ['show', `${BASE}:autoestudio/MASTER/pruebas-buscador/consultas.json`], { cwd: here, encoding: 'utf8' }));
for (const split of ['holdout', 'contexto']) assert.deepEqual(queries.filter(q => q.split === split), oldQueries.filter(q => q.split === split), `${split} intacto`);
const previas = ['detalle-navegacion', 'resaltar-seleccionado', 'carrusel-clientes', 'iconos-shell', 'binding-controles', 'menu-superior', 'dialogos-opciones', 'hora-limites-fecha', 'indicador-carga'];
const nuevas = ['tamano-ventana', 'entry-teclado', 'varios-botones-sender', 'suscribir-eventos', 'formato-numeros', 'toque-gesto', 'estados-boton', 'staticresource-dynamicresource', 'lista-vacia'];
const ids = [...previas, ...nuevas];
// Apartados existentes que recibieron fragmentos nuevos: solo se comprueban cabeceras y XML.
const tocados = ['dónde-declarar-recursos', 'linq-necesidad'];
const added = queries.slice(oldQueries.length);
const propias = queries.filter(q => q.kind === 'direct' && ['dev', 'sonda'].includes(q.split));
for (const id of ids) assert.ok(propias.filter(q => q.accept.includes(id)).length >= 2, `dos consultas: ${id}`);
for (const id of nuevas) assert.ok(added.filter(q => q.kind === 'direct' && q.accept.includes(id)).length >= 2, `dos consultas nuevas: ${id}`);
assert.ok(added.every(q => ['dev', 'sonda'].includes(q.split)));

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', headless: true });
const errors = [], results = [];
try {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' });
  await context.route(/^https?:/, route => route.abort());
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const snippets = await page.evaluate(([ids, tocados]) => {
    let xaml = 0, code = 0;
    const failures = [];
    for (const id of [...ids, ...tocados]) {
      const heading = document.getElementById(id);
      if (!heading) { failures.push(`${id}: no existe`); continue; }
      if (ids.includes(id) && (!/^[a-z0-9-]+$/.test(id) || /[áéíóúñ]/i.test(heading.dataset.k))) failures.push(`${id}: id o palabras clave`);
      for (let e = heading.nextElementSibling; e && !/^H[2-4]$/.test(e.tagName); e = e.nextElementSibling) {
        if (!e.matches('figure.snippet')) continue;
        code++;
        if (!e.querySelector('.lang') || !e.querySelector('.fname') || !e.querySelector('.kind')) failures.push(`${id}: cabecera de código`);
        if (!e.querySelector('.lang.xaml')) continue;
        let text = e.querySelector('code').textContent;
        if (e.querySelector('.fname').textContent.includes('atributos')) text = `<Shell ${text} />`;
        const doc = new DOMParser().parseFromString(`<Root xmlns="http://schemas.microsoft.com/dotnet/2021/maui" xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml">${text}</Root>`, 'application/xml');
        if (doc.querySelector('parsererror')) failures.push(`${id}: XML mal formado`);
        xaml++;
      }
    }
    return { xaml, code, failures };
  }, [ids, tocados]);
  assert.deepEqual(snippets.failures, [], 'cabeceras, palabras clave y sintaxis XML');
  const navigate = async id => {
    await page.evaluate(id => {
      const a = document.createElement('a');
      a.href = '#' + id; document.body.append(a); a.click(); a.remove();
    }, id);
    await page.waitForTimeout(100);
  };
  const checkWidth = async (label) => {
    const sizes = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth, x: scrollX }));
    assert.ok(sizes.document <= sizes.viewport && sizes.body <= sizes.viewport && sizes.x === 0, `${label}: sin desbordamiento de página ${JSON.stringify(sizes)}`);
    results.push({ label, ...sizes });
  };
  for (const theme of ['light', 'dark']) {
    await page.evaluate(t => { if (document.documentElement.dataset.theme !== t) document.getElementById('tema').click(); }, theme);
    for (const id of ['detalle-navegacion', 'resaltar-seleccionado', 'carrusel-clientes']) {
      await navigate(id);
      assert.equal(await page.locator(`.p-body a[data-id="${id}"]`).count(), 1, `${id}: en índice`);
      await checkWidth(`${theme}/${id}`);
      await page.screenshot({ path: join(out, `${theme}-${id}.png`) });
    }
    await page.fill('#find', 'abrir detalle de un cliente');
    await page.waitForTimeout(350);
    assert.ok(await page.locator('#f-o0').innerText().then(s => s.includes('Abrir detalle')));
    await checkWidth(`${theme}/buscador`);
    await page.screenshot({ path: join(out, `${theme}-buscador.png`) });
    await page.keyboard.press('Escape');
    await page.fill('#find', '');
    await page.keyboard.press('Tab');
  }
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ['light', 'dark']) {
      await page.evaluate(t => { if (document.documentElement.dataset.theme !== t) document.getElementById('tema').click(); }, theme);
      await navigate('estados-boton');
      await checkWidth(`${width}/${theme}/estados-boton`);
      await page.screenshot({ path: join(out, `${width}-${theme}-estados-boton.png`) });
      await page.fill('#find', 'toolbar');
      await page.waitForTimeout(350);
      assert.ok(await page.locator('#f-o0').innerText().then(s => s.includes('ToolbarItems')), `${width}/${theme}: «toolbar» abre 2.7 primero`);
      await checkWidth(`${width}/${theme}/buscador-toolbar`);
      await page.screenshot({ path: join(out, `${width}-${theme}-buscador-toolbar.png`) });
      await page.keyboard.press('Escape');
      await page.fill('#find', '');
      await page.keyboard.press('Tab');
    }
  }
  await page.setViewportSize({ width: 1366, height: 900 });
  // Toda receta nueva debe figurar en índice y mapa; comprobar también pantalla estrecha.
  for (const id of ids) {
    await navigate(id);
    assert.equal(await page.locator(`.p-body a[data-id="${id}"]`).count(), 1);
    assert.ok(await page.locator(`[data-busqueda="mapa"] a[href="#${id}"]`).count() >= 1);
  }
  for (const width of [390, 768, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const id of ids) { await navigate(id); await checkWidth(`${width}/${id}`); }
  }
  assert.deepEqual(errors, [], 'sin errores de consola');
  writeFileSync(join(out, 'comprobacion.json'), JSON.stringify({ addedQueries: added.length, recipes: ids, snippets, unchanged: ['CSS', 'JavaScript', 'RANK', 'SINONIMOS', 'atajos', 'holdout', 'contexto'], errors, widths: results }, null, 2) + '\n');
  console.log(`OK: ${ids.length} recetas, ${added.length} consultas nuevas, 16 capturas, ${results.length} comprobaciones de anchura; CSS/JS y conjuntos reservados intactos. Evidencias: ${out}`);
} finally {
  await browser.close();
}
