// Comprobación de las ilustraciones (figure.ilustracion) de la chuleta. No modifica nada.
// CHROME=/usr/bin/chromium node ilustraciones.mjs [directorio de capturas]
// Guarda una captura de cada figura a 390 y 1366 px, en claro y en oscuro, y ilustraciones.json.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const file = fileURLToPath(new URL('../Chuleta entregable/CHULETA.html', import.meta.url));
const out = resolve(process.argv[2] || join(tmpdir(), 'chuleta-ilustraciones'));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', headless: true });
const errors = [], failures = [], report = { figures: [], widths: [] };
try {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' });
  await context.route(/^https?:/, route => route.abort());
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);

  // Estructura y colores: independientes del ancho y del tema.
  const figs = await page.evaluate(() => [...document.querySelectorAll('figure.ilustracion')].map(f => {
    const prev = f.previousElementSibling, svgs = f.querySelectorAll('svg'), s = svgs[0], bad = [];
    if (!prev || !/^H[34]$/.test(prev.tagName) || !prev.id) bad.push('no va justo después de un h3/h4');
    if (svgs.length !== 1) bad.push(`${svgs.length} svg`);
    if (s && !s.getAttribute('viewBox')) bad.push('sin viewBox');
    if (s && s.getAttribute('role') !== 'img') bad.push('sin role="img"');
    if (s && !(s.getAttribute('aria-label') || '').trim()) bad.push('aria-label vacío');
    if (f.matches('.snippet') || f.querySelector('[id]')) bad.push('class snippet o id dentro');
    if (f.querySelector('img,image,a,use,foreignObject,script,style,[href],[src]')) bad.push('imagen, enlace o recurso dentro');
    const ok = v => v === 'none' || v === 'currentColor' || /^var\(--[a-z0-9-]+\)$/.test(v);
    for (const e of f.querySelectorAll('*')) for (const a of ['fill', 'stroke', 'color', 'stop-color']) {
      const v = e.getAttribute(a); if (v !== null && !ok(v)) bad.push(`${a}="${v}"`);
    }
    if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\b(white|black)\b/i.test(f.querySelector('svg')?.getAttribute('style') || '')) bad.push('color fijo en style');
    const cap = f.querySelector('figcaption');
    if (f.querySelectorAll('figcaption').length > 1) bad.push('varios figcaption');
    if (cap && (cap.textContent.length > 160 || /\n/.test(cap.textContent.trim()) || cap.querySelector('br,p'))) bad.push('figcaption de más de una línea o > 160 caracteres');
    const words = (s?.textContent.match(/[\p{L}\p{N}]+/gu) || []).length;
    if (words > 4) bad.push(`${words} palabras dentro del SVG`);
    return { id: prev?.id, bytes: new Blob([f.outerHTML]).size, words, caption: cap?.textContent || '', bad };
  }));
  assert.ok(figs.length > 0, 'hay figuras');
  for (const f of figs) {
    if (f.bytes > 4096) f.bad.push(`${f.bytes} bytes (> 4 KB)`);  // límite orientativo: el peso no es crítico
    if (f.bad.length) failures.push(`${f.id}: ${f.bad.join('; ')}`);
  }
  const total = figs.reduce((s, f) => s + f.bytes, 0);
  if (total > 150 * 1024) failures.push(`peso total ${total} bytes (> 150 KB)`);
  report.figures = figs;

  // Altura, desbordamiento y capturas en los dos anchos y temas.
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ['light', 'dark']) {
      await page.evaluate(t => { if (document.documentElement.dataset.theme !== t) document.getElementById('tema').click(); }, theme);
      const sizes = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
      if (sizes.document > sizes.viewport || sizes.body > sizes.viewport) failures.push(`${width}/${theme}: desbordamiento horizontal ${JSON.stringify(sizes)}`);
      report.widths.push({ width, theme, ...sizes });
      const figures = page.locator('figure.ilustracion');
      for (let i = 0; i < figs.length; i++) {
        const f = figures.nth(i);
        const box = await f.evaluate(e => { e.scrollIntoView({ block: 'center' }); const s = e.querySelector('svg').getBoundingClientRect(), r = e.getBoundingClientRect(); return { h: s.height, right: r.right, vw: innerWidth }; });
        if (box.h > 140) failures.push(`${figs[i].id} ${width}/${theme}: altura ${box.h.toFixed(0)} px`);
        if (box.right > box.vw) failures.push(`${figs[i].id} ${width}/${theme}: se sale por la derecha`);
        await f.screenshot({ path: join(out, `${width}-${theme}-${figs[i].id}.png`) });
      }
    }
  }
  if (errors.length) failures.push('errores de consola: ' + errors.join(' / '));
  writeFileSync(join(out, 'ilustraciones.json'), JSON.stringify({ total, ...report, failures }, null, 2) + '\n');
  for (const f of figs) console.log(`${String(f.bytes).padStart(5)} B  ${f.id}`);
  assert.deepEqual(failures, [], 'ilustraciones');
  console.log(`OK: ${figs.length} figuras, ${(total / 1024).toFixed(1)} KB, ${figs.length * 4} capturas en ${out}`);
} finally {
  await browser.close();
}
