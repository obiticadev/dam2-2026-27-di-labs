// Pruebas de interfaz en Chrome headless con perfil temporal que Playwright borra al cerrar; red bloqueada.
// node browser.mjs [html]. Las capturas se guardan en la carpeta temporal del sistema (shot-*.png).
// CHROME=ruta para usar otro Chrome o Edge.
import { chromium } from 'playwright-core';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const file = process.argv[2] || fileURLToPath(new URL('../Chuleta entregable/CHULETA.html', import.meta.url));
const exe = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shot = n => join(tmpdir(), `shot-${n}.png`);
const browser = await chromium.launch({ executablePath: exe, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const results = [], external = [], errors = [];
const ok = (name, cond, extra = '') => { results.push({ name, ok: !!cond, extra }); };
for (const c of [ctx, mctx]) { c.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) external.push(r.url()); }); await c.route(/^https?:/, r => r.abort()); }
try {
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(file).href);
  await page.waitForLoadState('load');
  const st = () => page.evaluate(() => ({
    y: scrollY, exp: document.getElementById('find').getAttribute('aria-expanded'),
    ad: document.getElementById('find').getAttribute('aria-activedescendant'),
    open: !document.getElementById('f-res').hidden, n: document.querySelectorAll('#f-res [role=option]').length,
    status: document.getElementById('f-status').textContent, hash: location.hash,
    groups: [...document.querySelectorAll('#f-res .f-res-h span:first-child')].map(s => s.textContent),
    active: document.activeElement.id || document.activeElement.tagName
  }));
  const type = async q => { await page.fill('#find', ''); await page.type('#find', q, { delay: 15 }); await page.waitForTimeout(250); };

  // Estado inicial y regresiones generales
  const base = await page.evaluate(() => ({ toc: document.querySelectorAll('.p-body a[data-id]').length, copy: document.querySelectorAll('.copy').length, snippets: document.querySelectorAll('.snippet').length }));
  ok('índice dibujado', base.toc >= 10, JSON.stringify(base));
  ok('botón Copiar en cada fragmento', base.copy === base.snippets && base.copy > 0);
  await page.keyboard.press('t');
  ok('tema con T', await page.evaluate(() => document.documentElement.dataset.theme === 'dark'));
  await page.keyboard.press('t');

  // Escribir no desplaza la página
  await page.evaluate(() => scrollTo(0, 3000)); await page.waitForTimeout(100);
  await page.click('#find');
  const y0 = await page.evaluate(() => scrollY);
  await type('guardar json');
  let s = await st();
  ok('lista abierta y combobox expandido', s.open && s.exp === 'true' && s.ad === 'f-o0', JSON.stringify(s));
  ok('escribir no desplaza', s.y === y0, `${y0} → ${s.y}`);
  ok('grupos', s.groups.join('|') === 'Apartados|Texto exacto', s.groups.join('|'));
  ok('anuncio de estado', /apartado/.test(s.status) && /texto exacto/.test(s.status), s.status);
  const first = await page.evaluate(() => document.querySelector('#f-o0 .t').firstChild.textContent);
  await page.keyboard.press('ArrowDown');
  s = await st(); ok('flecha abajo mueve la opción activa', s.ad === 'f-o1');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  s = await st();
  ok('Intro abre el apartado', s.hash === '#json-fichero' && !s.open && s.active === 'json-fichero', JSON.stringify({ first, ...s }));
  const yJump = s.y;
  await page.goBack(); await page.waitForTimeout(250);
  s = await st(); ok('Atrás vuelve a la posición anterior', Math.abs(s.y - y0) < 4, `${s.y} vs ${y0}`);
  ok('el salto movió la página', yJump !== y0);

  // Escape: cerrar y luego borrar
  await page.click('#find'); await type('borrar producto');
  await page.keyboard.press('Escape'); s = await st(); ok('Esc cierra la lista', !s.open);
  await page.keyboard.press('Escape');
  ok('segundo Esc borra y sale', await page.evaluate(() => document.getElementById('find').value === '' && document.activeElement.id !== 'find'));

  // Coincidencias literales: correspondencia de rangos con el texto original
  for (const q of ['ItemsSource', 'pestana', 'accion', '??', '?.', 'C#', 'x:Name', 'añadir', 'MÁS']) {
    await page.click('#find'); await type(q);
    const r = await page.evaluate(q => {
      const f = s => [...s].map(c => { const d = c.normalize('NFD')[0].toLowerCase(); return d.length === 1 ? d : c; }).join('');
      const h = CSS.highlights.get('find'); if (!h) return { n: 0, bad: 0 };
      const rs = [...h]; return { n: rs.length, bad: rs.filter(x => f(x.toString()) !== f(q)).length, sample: rs.slice(0, 2).map(x => x.toString()) };
    }, q);
    ok(`resaltado exacto «${q}»`, r.bad === 0, JSON.stringify(r));
  }
  // Literales diversificadas: una opción por apartado
  await type('ItemsSource');
  const lit = await page.evaluate(() => [...document.querySelectorAll('#f-res .hit small')].map(x => x.textContent.split(' · ')[0]));
  ok('literales en apartados distintos', new Set(lit).size === lit.length && lit.length === 5, lit.join(' | '));
  ok('cabecera literal con total y apartados', await page.evaluate(() => /\d+ en \d+ apartados · 5 primeros/.test(document.querySelector('#f-g3').textContent)), await page.evaluate(() => document.querySelector('#f-g3').textContent));
  // Ctrl+↓ recorre coincidencias en la página
  await page.keyboard.press('Control+ArrowDown'); await page.waitForTimeout(100);
  ok('Ctrl+↓ va a una coincidencia', await page.evaluate(() => /de \d+/.test(document.querySelector('.f-count').textContent) && CSS.highlights.has('find-cur')));

  // La consulta compactada debe resaltar también el salto y la sangría del código original.
  const spaces = [];
  for (const gap of [' ', '  ', '\t']) {
    await page.fill('#find', `InitializeComponent();${gap}UserAppTheme = AppTheme.Light;`);
    await page.waitForTimeout(250);
    await page.keyboard.press('Control+ArrowDown');
    spaces.push(await page.evaluate(() => {
      const rs = [...CSS.highlights.get('find') || []], current = [...CSS.highlights.get('find-cur') || []];
      const expected = 'InitializeComponent();\n    UserAppTheme = AppTheme.Light;';
      return rs.length === 1 && rs[0].toString() === expected &&
        !!rs[0].startContainer.parentElement.closest('pre') &&
        rs[0].startContainer.parentElement.closest('pre') === rs[0].endContainer.parentElement.closest('pre') &&
        rs[0].getClientRects().length >= 2 && current.length === 1 && current[0].toString() === expected &&
        document.querySelector('#f-g3')?.textContent.includes('1 en 1 apartado') &&
        document.querySelector('#f-res .hit mark')?.textContent === expected;
    }));
  }
  ok('espacios equivalentes: salto de línea y sangría resaltados enteros', spaces.every(Boolean), JSON.stringify(spaces));

  // Errata y sinónimo
  await type('colecion');
  ok('aviso de corrección', await page.evaluate(() => /Resultados para «colecci[oó]n»/i.test(document.querySelector('.f-res-fix')?.textContent || '')), await page.evaluate(() => document.querySelector('.f-res-fix')?.textContent));
  await type('borrar producto');
  ok('extracto con marcas', await page.evaluate(() => !!document.querySelector('#f-o0 .ex mark')));

  // Cero resultados
  await type('qwxzy');
  s = await st(); ok('sin resultados ofrece salidas', s.groups[0] === 'Sin resultados' && s.n === 2 && /Sin resultados/.test(s.status), JSON.stringify(s));
  // Consulta de una letra y vacía
  await type('a'); s = await st(); ok('1 carácter no busca', !s.open && s.n === 0);
  // Escritura rápida y cambio de consulta: el resultado corresponde a la última consulta
  await page.fill('#find', ''); await page.type('#find', 'media entre fechas', { delay: 5 });
  await page.fill('#find', 'picker sin seleccionar'); await page.waitForTimeout(250);
  ok('consulta cambiada: sin restos', await page.evaluate(() => document.querySelector('#f-o0').textContent.includes('Picker')));
  // Ratón
  await type('elegir imagen');
  await page.click('#f-o0'); await page.waitForTimeout(200);
  ok('clic en una opción abre el apartado', (await st()).hash === '#elegir-imagen');
  // Muchas coincidencias
  await page.click('#find'); await type('de');
  ok('muchas coincidencias: cuenta y sin bloqueo', await page.evaluate(() => /\d{3,}/.test(document.querySelector('#f-g3')?.textContent || '')), await page.evaluate(() => document.querySelector('#f-g3')?.textContent));
  // Atajos de índice
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.keyboard.press('i');
  ok('I entra en el índice', await page.evaluate(() => !!document.activeElement.closest('.p-body')));

  // Escritorio: captura
  await page.click('#find'); await type('no se guarda al cerrar');
  await page.screenshot({ path: shot('desktop') });
  await type('qwxzy'); await page.screenshot({ path: shot('empty'), clip: { x: 380, y: 0, width: 600, height: 330 } });

  // Móvil (toque)
  const m = await mctx.newPage();
  m.on('pageerror', e => errors.push('móvil: ' + e));
  await m.goto(pathToFileURL(file).href);
  await m.tap('#find'); await m.type('#find', 'foto desaparece', { delay: 15 }); await m.waitForTimeout(250);
  const box = await m.evaluate(() => { const r = document.getElementById('f-res').getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth, open: !document.getElementById('f-res').hidden }; });
  ok('móvil: lista dentro de la pantalla', box.open && box.l >= 0 && box.r <= box.w, JSON.stringify(box));
  await m.screenshot({ path: shot('mobile') });
  await m.locator('#f-o0').tap(); await m.waitForTimeout(200);
  ok('móvil: tocar opción abre el apartado', (await m.evaluate(() => location.hash)) === '#guardar-imagen');
} finally {
  await browser.close();
}
ok('sin errores de JS', !errors.length, errors.join(' / '));
ok('sin solicitudes de red', !external.length, external.join(' '));
for (const r of results) console.log(r.ok ? 'OK  ' : 'FALLA', r.name, r.ok ? '' : r.extra);
console.log(results.filter(r => r.ok).length + '/' + results.length);
