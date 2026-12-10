// Evaluación del buscador de apartados.
//   node eval.mjs [html] [new|old] [--split=dev|holdout|sonda|contexto|all] [--show] [--set=SYN=0,W.anchor=0] [--nostem]
// html por defecto: la chuleta entregable. «old» sirve para medir la versión anterior (searchSections devolvía nodos).
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const pos = process.argv.slice(2).filter(a => !a.startsWith('--'));
const file = pos[0] || new URL('../Chuleta entregable/CHULETA.html', import.meta.url);
const ver = pos[1] || 'new';
const split = (process.argv.find(a => a.startsWith('--split=')) || '--split=all').slice(8);
const show = process.argv.includes('--show');
let html = readFileSync(file, 'utf8');

// Exponer la búsqueda sin cambiar el archivo real (solo en memoria).
const hook = ver === 'old'
  ? `window.__t = { search: q => searchSections(q).map(n => ({ id: n.id, tier: '?' })) };`
  : `window.__t = { search: q => searchSections(q).hits.map(r => ({ id: r.n.id, tier: r.tier })) };`;
const sets = (process.argv.find(a => a.startsWith('--set=')) || '--set=').slice(6).split(',').filter(Boolean);
if (process.argv.includes('--nostem')) html = html.replace('function stem(w) {', 'function stem(w) { return w;');
const hook2 = sets.map(kv => { const [k, v] = kv.split('='); return `RANK${k.split('.').map(x => '[' + JSON.stringify(x) + ']').join('')} = ${v};`; }).join('');
const end = html.search(/}\s*<\/script>\s*<\/body>/);
if (end < 0) throw new Error('no se encontró el final del script');
html = html.slice(0, end) + hook + hook2 + '\n' + html.slice(end);

const dom = new JSDOM(html, {
  runScripts: 'dangerously', pretendToBeVisual: true, url: 'file:///chuleta.html',
  beforeParse(w) {
    w.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
    w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {};
    w.CSS = { escape: s => String(s).replace(/["\\]/g, '\\$&') };
  }
});
const w = dom.window;
const t0 = performance.now(); w.__t.search('calentar'); const tBuild = performance.now() - t0;

const Q = JSON.parse(readFileSync(new URL((process.argv.find(a => a.startsWith('--file=')) || '--file=./consultas.json').slice(7), import.meta.url), 'utf8'))
  .filter(q => split === 'all' || q.split === split);
let n = 0, top1 = 0, top3 = 0, rr = 0, none = 0, noneOk = 0, directTop = 0;
const rows = [];
const lat = [];
for (const q of Q) {
  const a = performance.now(); const res = w.__t.search(q.q); lat.push(performance.now() - a);
  const ids = res.map(r => r.id);
  if (q.kind === 'none') {
    none++;
    const ok = !res.some(r => r.tier === 'direct' || r.tier === '?');
    if (ok) noneOk++;
    rows.push({ q: q.q, kind: q.kind, rank: ok ? 'OK (ninguno seguro)' : 'FALLO', got: res.slice(0, 3).map(r => r.id + ':' + r.tier).join(', ') });
    continue;
  }
  n++;
  const i = ids.findIndex(id => q.accept.includes(id));
  const rank = i < 0 ? 0 : i + 1;
  if (rank === 1) top1++;
  if (rank && rank <= 3) top3++;
  if (rank) rr += 1 / rank;
  if (rank === 1 && res[0].tier === 'direct') directTop++;
  rows.push({ q: q.q, kind: q.kind, rank: rank || '—', got: res.slice(0, 3).map(r => r.id + ':' + r.tier).join(', ') });
}
lat.sort((a, b) => a - b);
if (show) for (const r of rows) console.log(`${String(r.rank).padEnd(20)} ${r.q.padEnd(36)} ${r.got}`);
console.log(JSON.stringify({ ver, split, answerable: n, top1, top3, MRR: +(rr / n).toFixed(3),
  noAnswerQueries: none, abstainedCorrectly: noneOk, top1MarkedDirect: directTop,
  firstCallMs: +tBuild.toFixed(1), medianMs: +lat[lat.length >> 1].toFixed(2), maxMs: +lat[lat.length - 1].toFixed(2) }));
