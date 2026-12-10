// Comprobaciones estáticas: sintaxis JS, IDs duplicados, anclas rotas, URLs externas. node static.mjs [html]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { JSDOM } from 'jsdom'; import { execFileSync } from 'node:child_process';
const f = process.argv[2] || new URL('../Chuleta entregable/CHULETA.html', import.meta.url), html = readFileSync(f, 'utf8');
const d = new JSDOM(html).window.document;
const scripts = [...d.querySelectorAll('script')].map(s => s.textContent);
const tmp = mkdtempSync(join(tmpdir(), 'chuleta-js-'));
scripts.forEach((s, i) => { const p = join(tmp, `s${i}.js`); writeFileSync(p, s); execFileSync(process.execPath, ['--check', p]); });
const ids = [...d.querySelectorAll('[id]')].map(e => e.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
const bad = [...d.querySelectorAll('a[href^="#"]')].map(a => decodeURIComponent(a.getAttribute('href').slice(1))).filter(id => id && !d.getElementById(id));
// Sin resaltar: ningún span hljs en un bloque de varias líneas, o XAML con etiquetas pero sin hljs-name
// (un único span que envuelve todo el bloque no cuenta como resaltado).
const plain = [...d.querySelectorAll('figure.snippet')].filter(f => {
  if (!f.querySelector('.lang.xaml,.lang.cs')) return false;
  const code = f.querySelector('code'), text = code.textContent.trim();
  if (f.querySelector('.lang.xaml') && /<[A-Za-z]/.test(text) && !code.querySelector('.hljs-name')) return true;
  return text.includes('\n') && code.querySelectorAll('[class^="hljs-"]').length < 2;
}).map(f => f.querySelector('.fname').textContent);
const net = (html.match(/\b(?:src|href)\s*=\s*["'](?:https?:)?\/\/[^"']+/gi) || []);
const fetches = scripts.join('\n').match(/\bfetch\(|XMLHttpRequest|import\(|WebSocket|sendBeacon/g) || [];
console.log({ scripts: scripts.length, syntaxOk: true, ids: ids.length, duplicateIds: dup, brokenAnchors: [...new Set(bad)], externalUrls: net.length, unhighlighted: plain, networkApis: fetches, crlfOnly: !/[^\r]\n/.test(html) });
