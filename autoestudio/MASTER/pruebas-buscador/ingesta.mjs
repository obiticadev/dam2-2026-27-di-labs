// node ingesta.mjs [--task=1|2|3] [--browser]. No modifica el HTML ni el ranking.
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const file = fileURLToPath(new URL('../Chuleta entregable/CHULETA.html', import.meta.url));
const baseline = process.env.INGESTA_BASE || 'C:/Users/oliwheel/AppData/Local/Temp/opencode/chuleta-ingesta-2026-12-10/baseline.html';
const out = process.env.INGESTA_OUT || 'C:/Users/oliwheel/AppData/Local/Temp/opencode/chuleta-ingesta-2026-12-10';
const html = readFileSync(file, 'utf8');
const dom = new JSDOM(html);
const d = dom.window.document;
const old = new JSDOM(readFileSync(baseline, 'utf8')).window.document;
const groups = {
  1: ['binding-contextos', 'binding-tipado', 'binding-direcciones', 'binding-notificar', 'listas-dependientes'],
  2: ['estado-entre-eventos', 'azar-sin-repeticion', 'diccionarios-claves'],
  3: ['bienestar-flujo-datos']
};
const task = process.argv.find(a => a.startsWith('--task='))?.split('=')[1];
assert(!task || groups[task], 'task debe ser 1, 2 o 3');
const targets = task ? groups[task] : Object.values(groups).flat();
const checks = [];
const AMPLIADOS = new Set(['seleccion-socio', 'crud-modificar']);
function check(name, run) {
  try { run(); checks.push({ name, ok: true }); }
  catch (error) { checks.push({ name, ok: false, error: error.message }); }
}
function section(id) {
  const heading = d.getElementById(id);
  assert(heading, `Falta #${id}`);
  const root = d.createElement('div');
  for (let n = heading.nextElementSibling; n; n = n.nextElementSibling) {
    if (/^H[234]$/.test(n.tagName) && Number(n.tagName[1]) <= Number(heading.tagName[1])) break;
    root.append(n.cloneNode(true));
  }
  return root;
}
for (const id of targets) {
  check(`destino ${id}`, () => {
    const h = d.getElementById(id);
    assert(h && /^H[34]$/.test(h.tagName), `Falta encabezado #${id}`);
    assert(h.dataset.k?.trim(), `Falta data-k mínimo en ${id}`);
    assert(!/[áéíóúñ]/i.test(h.dataset.k), `data-k sin normalizar en ${id}`);
    assert(section(id).textContent.trim().length > 350, `Contenido insuficiente en ${id}`);
  });
}
const requirements = {
  'binding-contextos': [/BindingContext/, /ItemsSource/, /Source/, /Path/],
  'binding-tipado': [/x:DataType/, /DataTemplate/],
  'binding-direcciones': [/OneWay/, /TwoWay/, /SelectedItem/],
  'binding-notificar': [/INotifyPropertyChanged/, /OnPropertyChanged/, /ObservableCollection/],
  'listas-dependientes': [/ItemSelected/, /CurrentSelection/, /ItemTapped/, /TotalMilliseconds/],
  'estado-entre-eventos': [/memoria/i, /operador/i, /campo/i],
  'azar-sin-repeticion': [/Random/, /Next\(/, /RemoveAt/, /Count/],
  'diccionarios-claves': [/SortedDictionary/, /ContainsKey/, /TryGetValue/, /Values/],
  'bienestar-flujo-datos': [/ServicioRegistros\.Cargar\(/, /ServicioRegistros\.Guardar\(/, /OnAppearing/, /ItemsSource/, /NivelActividad/, /Calcular\(/]
};
for (const id of targets) check(`conceptos ${id}`, () => {
  const text = section(id).textContent;
  for (const re of requirements[id]) assert(re.test(text), `${id}: falta ${re}`);
});
check('preservación del motor, estilos y mapas', () => {
  for (const selector of ['script', 'style', 'table[data-busqueda="mapa"]', '.readme-template']) {
    assert.deepEqual([...d.querySelectorAll(selector)].map(n => n.outerHTML),
      [...old.querySelectorAll(selector)].map(n => n.outerHTML), `Cambió ${selector}`);
  }
  const ids = [...d.querySelectorAll('[id]')].map(n => n.id);
  assert.equal(new Set(ids).size, ids.length, 'IDs duplicados');
  for (const n of old.querySelectorAll('[id]')) assert(d.getElementById(n.id), `Se perdió ${n.id}`);
  for (const h of old.querySelectorAll('h2,h3,h4')) {
    if (!h.id) continue;
    const now = d.getElementById(h.id).getAttribute('data-k'), before = h.getAttribute('data-k');
    // Ajuste de búsqueda del 2026-12-10: solo se añaden palabras al final de estos data-k.
    if (AMPLIADOS.has(h.id)) assert(now.startsWith(before + ' '), `Metadatos alterados ${h.id}: solo se admite añadir al final`);
    else assert.equal(now, before, `Metadatos alterados ${h.id}`);
  }
  for (const h of old.querySelectorAll('article h2')) {
    if (['colecciones-datos', 'logica', 'persistencia'].includes(h.id)) continue;
    // El resaltado del código puede corregirse (2026-12-10); su texto y el resto del bloque, no.
    const plano = s => { const c = s.cloneNode(true); for (const k of c.querySelectorAll('pre code')) k.textContent = k.textContent; return c.outerHTML; };
    assert.equal(plano(d.getElementById(h.id).closest('section')), plano(h.closest('section')),
      `Cambió un bloque fuera de alcance: ${h.id}`);
  }
  for (const a of d.querySelectorAll('a[href^="#"]')) {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    if (id) assert(d.getElementById(id), `Ancla rota #${id}`);
  }
  assert.equal(d.querySelectorAll('article h2').length, old.querySelectorAll('article h2').length, 'Cambió el número de bloques');
});
check('XAML nuevo bien formado', () => {
  for (const id of targets) for (const f of section(id).querySelectorAll('figure.snippet')) {
    assert(f.querySelector('.fname') && f.querySelector('.kind'), `${id}: falta archivo o tipo del fragmento`);
    const source = f.querySelector('code');
    assert(source && source.textContent.trim(), `${id}: código vacío`);
    if (f.querySelector('.lang.cs,.lang.xaml')) {
      assert(source.querySelector('[class^="hljs-"]'), `${id}: código sin resaltar`);
    }
    if (!f.querySelector('.lang.xaml')) continue;
    const code = source.textContent;
    if (!code.trim().startsWith('<')) continue; // atributos sueltos identificados como fragmento
    const xml = `<Root xmlns="urn:maui" xmlns:x="urn:x" xmlns:models="urn:models" xmlns:local="urn:local" xmlns:pages="urn:pages">${code}</Root>`;
    const parsed = new dom.window.DOMParser().parseFromString(xml, 'application/xml');
    assert(!parsed.querySelector('parsererror'), `${id}: ${parsed.querySelector('parsererror')?.textContent}`);
  }
});

if (process.argv.includes('--browser')) {
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true
  });
  mkdirSync(out, { recursive: true });
  try {
    for (const width of [390, 768, 1366]) for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route(/^https?:/, r => r.abort());
      await page.addInitScript(theme => {
        localStorage.setItem('chuleta-maui-tema', theme);
        window.copied = [];
        Object.defineProperty(navigator, 'clipboard', { value: {
          writeText: async text => window.copied.push(text),
          write: async items => window.copied.push(items)
        } });
      }, theme);
      await page.goto(pathToFileURL(file).href);
      for (const id of targets) {
        await page.evaluate(id => {
          const a = document.createElement('a');
          a.href = '#' + id; document.body.append(a); a.click(); a.remove();
        }, id);
        // El índice solo materializa los hijos de la rama abierta por la navegación,
        // y lo redibuja tras el desplazamiento: esperar a que aparezca antes de contar.
        await page.waitForSelector(`.p-body a[data-id="${id}"]`, { state: 'attached', timeout: 3000 }).catch(() => {});
        const found = await page.locator(`.p-body a[data-id="${id}"]`).count();
        check(`índice ${id} ${width}/${theme}`, () => assert.equal(found, 1, `Índice no contiene ${id}`));
        const visible = await page.locator(`#${id}`).isVisible();
        check(`navegación ${id} ${width}/${theme}`, () => assert(visible, 'Destino oculto'));
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
        check(`ancho ${id} ${width}/${theme}`, () => assert(!overflow, 'Desbordamiento horizontal de página'));
        if (['binding-contextos', 'estado-entre-eventos', 'bienestar-flujo-datos'].includes(id)) {
          await page.screenshot({ path: join(out, `${id}-${width}-${theme}.png`) });
        }
      }
      const snippet = page.locator('#bienestar-flujo-datos ~ figure.snippet').first();
      if (await snippet.count()) {
        const expected = (await snippet.locator('pre').innerText()).replace(/\n$/, '');
        await snippet.locator('button.copy').click();
        const copied = await page.evaluate(expected => window.copied.includes(expected), expected);
        check(`copia código ${width}/${theme}`, () => assert(copied, 'No se copió el código exacto'));
      }
      check(`JavaScript ${width}/${theme}`, () => assert.deepEqual(errors, []));
      await page.close();
    }
  } finally { await browser.close(); }
}
console.log(JSON.stringify({ task: task || 'all', checks }, null, 2));
if (process.argv.includes('--browser')) writeFileSync(resolve(out, 'ingesta-resultados.json'), JSON.stringify(checks, null, 2));
if (checks.some(c => !c.ok)) process.exitCode = 1;
