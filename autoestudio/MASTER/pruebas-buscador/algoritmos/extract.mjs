// Extrae literalmente el C# de 7.7, 7.8 y 7.9 de la chuleta a gen/. node algoritmos/extract.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';
const html = readFileSync(new URL('../../Chuleta entregable/CHULETA.html', import.meta.url), 'utf8');
const d = new JSDOM(html).window.document;
function cs(id) {
  const h = d.getElementById(id);
  if (!h) throw new Error(`Falta #${id}`);
  const out = [];
  for (let n = h.nextElementSibling; n && !/^H[234]$/.test(n.tagName); n = n.nextElementSibling)
    if (n.matches('figure.snippet') && n.querySelector('.lang.cs')) out.push(n.querySelector('code').textContent);
  if (!out.length) throw new Error(`#${id} sin código C#`);
  return out[0];
}
const sinUsing = s => s.replace(/^using [^\n]*\n/gm, '');
const gen = new URL('gen/', import.meta.url);
mkdirSync(gen, { recursive: true });
writeFileSync(new URL('Calculadora.cs', gen), 'using System.Globalization;\npublic partial class MainPage {\n' + sinUsing(cs('estado-entre-eventos')) + '\n}\n');
writeFileSync(new URL('Trivial.cs', gen), 'public partial class CapitalesPage {\n' + cs('azar-sin-repeticion') + '\n}\n');
writeFileSync(new URL('Diccionario.cs', gen), 'public partial class ServicioClientes {\n' + cs('diccionarios-claves') + '\n}\n');
console.log('Extraídos 7.7, 7.8 y 7.9 en algoritmos/gen/');
