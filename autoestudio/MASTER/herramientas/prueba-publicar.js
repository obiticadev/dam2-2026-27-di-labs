// B14–B15 · NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-publicar.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const { slug, renderizar, reescribir, secciones, comprobarEnlaces, main, obsidian } = require('./publicar.js');
const raiz = path.resolve(__dirname, '..');
const dias = fs.readdirSync(path.join(raiz, 'talleres')).filter(d => /^D0[1-9]-/.test(d)).sort();
const origen = path.join(raiz, 'talleres', dias[3], 'README.md');
const opciones = { origen, destino: origen.replace(/\.md$/, '.html'), reescribir };

function temporal(t) {
  fs.mkdirSync('/tmp/opencode/master-b15', { recursive: true });
  const dir = fs.mkdtempSync('/tmp/opencode/master-b15/prueba-');
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function guardar(dir, nombre, texto) {
  const ruta = path.join(dir, nombre);
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, texto);
}
function generar(dir) {
  const previo = process.env.PUBLICAR_SALIDA;
  process.env.PUBLICAR_SALIDA = dir;
  try { return main(); }
  finally {
    if (previo === undefined) delete process.env.PUBLICAR_SALIDA;
    else process.env.PUBLICAR_SALIDA = previo;
  }
}

test('portada permite abrir la app completa y los nueve módulos sin escribir URLs', () => {
  const md = fs.readFileSync(path.join(raiz, 'README.md'), 'utf8');
  assert.match(md, /\[Abrir la app completa\]\(talleres\/D07-simulacro\/fusion\.html\)/);
  for (const dia of dias) {
    assert.ok(md.includes(`](talleres/${dia}/modulo.html)`), `falta acceso al módulo ${dia}`);
    assert.ok(md.includes(`](talleres/${dia}/README.md)`), `falta documentación de ${dia}`);
  }
});

test('slug conserva tildes y cifras y quita las marcas Markdown', () => {
  assert.equal(slug('5. Ampliación profesional'), '5-ampliación-profesional');
  assert.equal(slug('5.1 Declaración en XAML'), '51-declaración-en-xaml');
  assert.equal(slug('`Entry` y eventos'), 'entry-y-eventos');
  assert.equal(slug('**Ánimo** y [edición](otro.md)'), 'ánimo-y-edición');
  assert.equal(slug('Día 4 · Navegación'), 'día-4--navegación');
  assert.equal(slug('Texto &amp; más'), 'texto--más');
});

test('renderizar asigna ids únicos, incluso colisiones, y reinicia por documento', () => {
  const md = '# Uno\n\n## Uno\n\n## Uno-1\n\n## Uno\n\n## `Entry` y **eventos**';
  const html = renderizar(md, opciones);
  assert.deepEqual([...html.matchAll(/<h\d id="([^"]+)"/g)].map(m => m[1]),
    ['uno', 'uno-1', 'uno-1-1', 'uno-2', 'entry-y-eventos']);
  assert.match(renderizar('# Uno', opciones), /id="uno"/);
});

test('renderizar calcula el slug del texto visible de enlaces por referencia', () => {
  const html = renderizar('## [Guía][manual]\n\n[manual]: MAPA-VIDEOS.md\n\n## `<Entry>`', opciones);
  assert.match(html, /<h2 id="guía">/);
  assert.match(html, /<h2 id="entry">/);
});

test('slug trata igual entidades habituales y sus caracteres visibles', () => {
  assert.equal(slug('A &rarr; B'), slug('A → B'));
  assert.equal(slug('Caf&eacute; &copy;'), slug('Café ©'));
});

test('reescribir convierte rutas internas y el README general, con ancla y query intactas', () => {
  assert.equal(reescribir('../../README.md#la-semana', origen), '../../index.html#la-semana');
  assert.equal(reescribir('../../MAPA-VIDEOS.md#día-4--navegación', origen), '../../MAPA-VIDEOS.html#día-4--navegación');
  assert.equal(reescribir('../D01-alta-socios/README.md?v=1#6-criterios', origen), '../D01-alta-socios/README.html?v=1#6-criterios');
  assert.equal(reescribir('DISEÑO.md', path.join(raiz, 'README.md')), 'DISE%C3%91O.html');
});

test('reescribir sin manifiesto conserva la API B14; main usa el manifiesto B15', () => {
  const urls = ['https://ejemplo.org/a.md#b', '//ejemplo.org/a.md', '#5-ampliación-profesional',
    'mailto:alumno@example.org', 'data:image/png;base64,AAAA',
    '../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Nota.md',
    '../../../../practicas/05-diario-bienestar/README.md'];
  for (const url of urls) assert.equal(reescribir(url, origen), url);
});

test('reescribir con manifiesto no oculta un destino interno roto ni duplica codificación', () => {
  const destino = path.join(raiz, 'talleres', dias[3], 'README.html');
  const archivo = path.resolve(raiz, '../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Nota á — copia.md');
  const contexto = { salida: raiz, destino, indice: new Map([[archivo, 'apuntes/RA2/Nota á — copia.html']]) };
  assert.equal(reescribir('no-existe.html', origen, contexto), 'no-existe.html');
  const url = reescribir(archivo + '?v=1#sección', origen, contexto);
  assert.equal(url, '../../apuntes/RA2/Nota%20%C3%A1%20%E2%80%94%20copia.html?v=1#sección');
  assert.equal(reescribir(archivo.replaceAll(' ', '%20') + '?v=1#sección', origen, contexto), url);
});

test('renderizar pasa href/src relativos de Markdown y HTML por el reescritor sin duplicar escapes', () => {
  const llamadas = [];
  const html = renderizar('[nota](otra.md?a=1&b=2) ![foto](foto.png)\n\n' +
    '<a href="raw.md">HTML</a><img src=raw.png><a href="#local">Local</a>' +
    '<a href="https://ejemplo.org">Fuera</a>', {
    ...opciones,
    reescribir: (url, desde) => { llamadas.push([url, desde]); return `nuevo/${url}`; },
  });
  assert.deepEqual(llamadas.map(c => c[0]), ['otra.md?a=1&b=2', 'foto.png', 'raw.md', 'raw.png']);
  assert.ok(llamadas.every(c => c[1] === origen));
  assert.match(html, /href="nuevo\/otra.md\?a=1&amp;b=2"/);
  assert.doesNotMatch(html, /&amp;amp;/);
  assert.match(html, /href="#local"/);
});

test('secciones devuelve las siete claves, título numerado y cuerpo sin duplicar el h2', () => {
  const md = '# Título\n\nIntroducción\n\n' + [...'ABCDEFG'].map((letra, i) =>
    `## ${i + 1}. ${letra}\n\nTexto ${letra}\n\n### Detalle ${letra}\n\nMás ${letra}`).join('\n\n');
  const partes = secciones(renderizar(md, opciones));
  assert.deepEqual(Object.keys(partes), ['1', '2', '3', '4', '5', '6', '7']);
  for (const [i, letra] of [...'ABCDEFG'].entries()) {
    assert.equal(partes[i + 1].titulo, `${i + 1}. ${letra}`);
    assert.match(partes[i + 1].html, new RegExp(`<p>Texto ${letra}</p>`));
    assert.doesNotMatch(partes[i + 1].html, /<h2|Introducción/);
  }
});

test('secciones ignora h2 comentados y de scripts, sin sobrescribir ni truncar secciones', () => {
  const md = [...'ABCDEFG'].map((letra, i) => `## ${i + 1}. ${letra}\n\nTexto ${letra}`).join('\n\n');
  const html = renderizar(md, opciones) + '<!-- <h2>3. Ejemplo comentado</h2> -->' +
    '<script>const s = "<h2>4. Ejemplo</h2>";</script>';
  const partes = secciones(html);
  assert.equal(partes[3].titulo, '3. C');
  assert.equal(partes[4].titulo, '4. D');
  assert.ok(partes[7].html.endsWith('</script>'));
});

test('comprobarEnlaces: control negativo archivo y ancla local devuelve exactamente dos errores', t => {
  const dir = temporal(t);
  guardar(dir, 'index.html', '<a href="no.html">No</a><a href="#nada">Nada</a>');
  const errores = comprobarEnlaces(dir);
  assert.equal(errores.length, 2);
  assert.ok(errores.some(e => e.includes('index.html → no.html')));
  assert.ok(errores.some(e => e.includes('index.html → #nada')));
});

test('comprobarEnlaces comprueba src, anclas de otro archivo, query y rutas con tildes/espacios', t => {
  const dir = temporal(t);
  guardar(dir, 'index.html', '<a href="nota%20con%20tilde%20%C3%A1.html?v=1#secci%C3%B3n">Bien</a>' +
    '<a href="nota%20con%20tilde%20%C3%A1.html#ausente">Mal</a><img src="no.png">');
  guardar(dir, 'nota con tilde á.html', '<h1 id="sección">Nota</h1>');
  assert.equal(comprobarEnlaces(dir).length, 2);
});

test('comprobarEnlaces no inventa enlaces dentro de comentarios, scripts o código escapado', t => {
  const dir = temporal(t);
  guardar(dir, 'index.html', '<!-- <a href="no.html"> -->' +
    '<script>const s = \'<a href="no.html">\';</script>' +
    '<pre>&lt;a href="no.html"&gt;</pre>' +
    '<h2 id="a&amp;b">Ancla</h2><a href="#a&amp;b">Sí</a>' +
    '<a href="https://ejemplo.org/no.html">Fuera</a><img src="data:image/png;base64,AAAA">');
  assert.deepEqual(comprobarEnlaces(dir), []);
});

test('comprobarEnlaces no aplaza bóveda/prácticas fuera de la raíz', t => {
  const dir = temporal(t);
  guardar(dir, 'index.html', '<a href="../DAM2/Asignaturas/nota.md">Bóveda</a>' +
    '<a href="../practicas/ejercicio/README.md">Práctica</a>' +
    '<a href="../otro/no.html">Otro</a><a href="practicas/no.html">Interno roto</a>');
  const errores = comprobarEnlaces(dir);
  assert.equal(errores.length, 4);
  assert.ok(errores.some(e => e.includes('../otro/no.html')));
  assert.ok(errores.some(e => e.includes('practicas/no.html')));
});

test('importar publicar.js no genera nada ni ejecuta main', t => {
  const dir = temporal(t);
  const resultado = spawnSync(process.execPath, ['-e', `require(${JSON.stringify(path.join(__dirname, 'publicar.js'))})`],
    { env: { ...process.env, PUBLICAR_SALIDA: dir }, encoding: 'utf8' });
  assert.equal(resultado.status, 0, resultado.stderr);
  assert.deepEqual(fs.readdirSync(dir), []);
});

test('main genera los doce documentos y las nueve guías reales; enlaces internos sin rotos', t => {
  const dir = temporal(t);
  const resultado = generar(dir);
  assert.equal(resultado.documentos, 12);
  assert.equal(resultado.guias, 9);
  for (const nombre of ['index.html', 'MAPA-VIDEOS.html', 'DISEÑO.html', ...dias.map(d => `talleres/${d}/README.html`)]) {
    const html = fs.readFileSync(path.join(dir, nombre), 'utf8');
    assert.match(html, /^<!DOCTYPE html>/i);
    assert.match(html, /<html lang="es">/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<main class="documento">/);
    assert.match(html, /href="(?:\.\.\/_marco|talleres\/_marco)\/documento.css"/);
    assert.doesNotMatch(html, /<script\b|<link[^>]+https?:/i, 'sin librerías en las páginas');
  }
  for (const [i, d] of dias.entries()) {
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(dir, 'talleres', d, 'guia.js'), 'utf8'), ctx);
    const guia = ctx.window.MASTER_GUIA;
    assert.equal(guia.dia, i + 1);
    assert.equal(guia.readme, 'README.html');
    assert.deepEqual(Object.keys(guia.secciones), ['1', '2', '3', '4', '5', '6', '7']);
    assert.doesNotMatch(guia.secciones[1].html, /\.\.\/\.\.\/README\.md/);
    if (i === 3) assert.match(guia.secciones[5].html, /TitleView/);
    assert.match(fs.readFileSync(path.join(dir, 'talleres', d, 'README.html'), 'utf8'), new RegExp(`← Volver al día ${i + 1}`));
  }
  assert.deepEqual(comprobarEnlaces(dir), []);
  const diseno = fs.readFileSync(path.join(dir, 'DISEÑO.html'), 'utf8');
  assert.match(diseno, /IDEA.md/);
  assert.doesNotMatch(diseno, /href="IDEA\.(?:md|html)"/);
  assert.equal(fs.existsSync(path.join(dir, 'IDEA.html')), false, 'no adelanta documentos de trabajo');
  assert.equal(fs.existsSync(path.join(dir, 'sitio')), true);
  assert.equal(fs.existsSync(path.join(dir, 'apuntes')), true);
  const antes = fs.readFileSync(path.join(dir, 'talleres', dias[3], 'README.html'), 'utf8');
  generar(dir);
  assert.equal(fs.readFileSync(path.join(dir, 'talleres', dias[3], 'README.html'), 'utf8'), antes, 'generación determinista');
});

test('main falla enumerando enlaces rotos, también desde CLI', t => {
  const dir = temporal(t);
  guardar(dir, 'roto.html', '<a href="no.html">Roto</a>');
  assert.throws(() => generar(dir), /roto.html → no.html/);
  const resultado = spawnSync(process.execPath, [path.join(__dirname, 'publicar.js')], {
    env: { ...process.env, PUBLICAR_SALIDA: dir }, encoding: 'utf8',
  });
  assert.notEqual(resultado.status, 0);
  assert.match(resultado.stderr, /roto.html → no.html/);
});

test('portada y dos README se leen por file:// offline, sin librerías, con estilo A y tablas sin scroll horizontal', async t => {
  const { chromium } = require('playwright-core');
  const { pathToFileURL } = require('node:url');
  const dir = temporal(t); generar(dir);
  const browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  t.after(() => browser.close());
  const ctx = await browser.newContext({ viewport: { width: 900, height: 700 }, offline: true, colorScheme: 'dark' });
  const page = await ctx.newPage();
  const errores = [], red = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
  for (const nombre of ['index.html', `talleres/${dias[3]}/README.html`, `talleres/${dias[5]}/README.html`]) {
    await page.goto(pathToFileURL(path.join(dir, nombre)).href);
    assert.equal(await page.title(), await page.locator('h1').first().textContent());
    const estilos = await page.evaluate(() => {
      const estilo = s => getComputedStyle(document.querySelector(s));
      return { fuente: estilo('.documento').fontSize, alto: estilo('.documento').lineHeight,
        h1: estilo('h1').fontSize, h2: estilo('h2').fontSize,
        papel: estilo('.documento').backgroundColor, enlace: estilo('.documento a').color,
        tabla: estilo('table').overflowX, bordeVertical: estilo('td').borderRightWidth,
        desborde: document.documentElement.scrollWidth > innerWidth };
    });
    assert.deepEqual(estilos, { fuente: '14px', alto: '22.4px', h1: '24px', h2: '18px',
      papel: 'rgb(251, 252, 251)', enlace: 'rgb(31, 90, 120)', tabla: 'visible', bordeVertical: '0px', desborde: false });
    if (nombre !== 'index.html') {
      const enlace = page.getByRole('link', { name: /← Volver al día/ });
      assert.equal(await enlace.getAttribute('href'), 'modulo.html');
    }
  }
  assert.deepEqual(errores, []);
  assert.deepEqual(red, []);
});

test('lectura: README amplio, tablas y código completos sin desplazamiento horizontal', async t => {
  const { chromium } = require('playwright-core');
  const { pathToFileURL } = require('node:url');
  const dir = temporal(t); generar(dir);
  const browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('requestfailed', r => errores.push(r.url()));
  const nombres = ['index.html', 'MAPA-VIDEOS.html',
    ...dias.map(dia => `talleres/${dia}/README.html`),
    'apuntes/RA2/DI - RA2 5 — Eventos y controladores.html',
    'apuntes/Tema 1/Controles/DI - Picker.html',
    'practicas/05-diario-bienestar/solucion-profesor/RegistroPage.xaml.cs.html'];
  for (const width of [1920, 1280, 900, 375]) {
    await page.setViewportSize({ width, height: 900 });
    for (const nombre of nombres) {
      await page.goto(pathToFileURL(path.join(dir, 'sitio', nombre)).href);
      const medidas = await page.evaluate(() => {
        const doc = document.querySelector('.documento');
        const ruta = document.querySelector('.doc-ruta');
        return { ancho: doc.getBoundingClientRect().width,
          ruta: ruta?.getBoundingClientRect().width,
          pagina: document.documentElement.scrollWidth > innerWidth,
          desbordes: [...doc.querySelectorAll('pre, table')]
            .filter(e => e.scrollWidth > e.clientWidth + 1)
            .map(e => `${e.tagName}: ${e.scrollWidth} > ${e.clientWidth}`),
          ocultos: [...doc.querySelectorAll('pre, table')]
            .filter(e => ['hidden', 'clip', 'scroll', 'auto'].includes(getComputedStyle(e).overflowX))
            .map(e => e.tagName) };
      });
      const contexto = `${width}px · ${nombre}`;
      if (width >= 1280) assert.ok(medidas.ancho >= 1100 && medidas.ancho <= 1280, contexto);
      if (width === 900) assert.ok(medidas.ancho >= 800, contexto);
      if (medidas.ruta) assert.equal(medidas.ruta, medidas.ancho, contexto);
      assert.equal(medidas.pagina, false, contexto);
      assert.deepEqual(medidas.desbordes, [], contexto);
      assert.deepEqual(medidas.ocultos, [], contexto);
      if (nombre === `talleres/${dias[0]}/README.html` && width >= 900) {
        const columnas = await page.locator('table').first().locator('th').evaluateAll(celdas =>
          celdas.map(e => e.getBoundingClientRect().width));
        assert.ok(columnas[0] >= (width === 900 ? 180 : 280), `columna de vídeo estrecha: ${contexto}`);
      }
    }
    // Un identificador sin espacios también debe ajustarse sin alterar el código copiable.
    const literal = 'IdentificadorLargo'.repeat(30);
    const antes = await page.locator('pre').first().textContent();
    await page.locator('pre code').first().evaluate((e, literal) => { e.textContent += '\n' + literal; }, literal);
    assert.equal(await page.locator('pre').first().textContent(), antes + '\n' + literal);
    assert.equal(await page.locator('pre').first().evaluate(e => e.scrollWidth <= e.clientWidth + 1), true);
  }
  assert.deepEqual(errores, []);
});

test('tablas: Día, Tramo y los intervalos mm:ss–mm:ss no se parten en letras sueltas', async t => {
  const { chromium } = require('playwright-core');
  const { pathToFileURL } = require('node:url');
  const dir = temporal(t); generar(dir);
  const browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 900, height: 700 }, offline: true });
  for (const nombre of ['index.html', `talleres/${dias[3]}/README.html`, `talleres/${dias[5]}/README.html`]) {
    await page.goto(pathToFileURL(path.join(dir, nombre)).href);
    const partidos = await page.locator('table').evaluateAll(tablas => tablas.flatMap(tabla =>
      [...tabla.querySelectorAll('th, a')].filter(e => /^(?:Día|Tramo|\d\d:\d\d–\d\d:\d\d)$/.test(e.textContent.trim()))
        .filter(e => {
          const rango = document.createRange(); rango.selectNodeContents(e);
          return new Set([...rango.getClientRects()].filter(r => r.width > 0).map(r => r.y)).size > 1;
        }).map(e => e.textContent)));
    assert.deepEqual(partidos, [], nombre);
  }
});

test('obsidian: copia, alias, ancla; destinos no copiados o inexistentes son texto', () => {
  const nota = '/notas/Nota á — copia.md';
  const indice = new Map([['Copiada', nota], ['NoCopiada', '/notas/otra.md']]);
  const md = obsidian('[[Copiada|ver]] [[Copiada#5.1 Declaración en XAML]] [[NoCopiada]] [[Ausente|visible]]',
    { indice, copiadas: new Set([nota]) });
  assert.match(md, /\[ver\]\(/);
  assert.match(md, /#51-declaración-en-xaml/);
  assert.match(md, /NoCopiada/);
  assert.match(md, /visible/);
  assert.doesNotMatch(md, /\[\[|\[NoCopiada\]\(|\[visible\]\(|%25/);
});

test('obsidian: frontmatter, comentarios, imágenes registradas, callouts y código literal', () => {
  const imagen = '/boveda/Fuentes/imagen á — una.png';
  const indice = new Map([['Fuentes/a.png', imagen]]), copiadas = new Set();
  const md = obsidian('---\nprivado: oculto\n---\n# Nota\n%%oculto%%\n' +
    '![[Fuentes/a.png|Título]]\n![[Fuentes/a.png|300]]\n\n> [!note] Ojo\n> Texto **importante**\n\n' +
    '```text\n[[literal]] %%visible%%\n```\n`[[inline]]`', { indice, copiadas });
  assert.doesNotMatch(md, /privado|oculto|\[\[Fuentes/);
  assert.match(md, /!\[Título\]\(/);
  assert.doesNotMatch(md, /!\[300\]/);
  assert.ok(copiadas.has(imagen), 'el recurso se registra para la copia');
  const html = renderizar(md, opciones);
  assert.match(html, /class="callout callout-note"/);
  assert.match(html, /class="callout-titulo">Ojo/);
  assert.match(html, /<strong>importante<\/strong>/);
  assert.match(md, /\[\[literal\]\] %%visible%%/);
  assert.match(md, /`\[\[inline\]\]`/);
});

test('obsidian: rutas sin extensión, separador escapado, C# y transclusión no copiada', () => {
  const archivo = '/boveda/Asignaturas/Nota.md';
  const indice = new Map([['Asignaturas/Nota', archivo], ['Otra', '/boveda/otra.md']]);
  const md = obsidian('[[Asignaturas/Nota#Suscripción en C#\\|`ver`]] ![[Otra#Completo]]',
    { indice, copiadas: new Set([archivo]), registrar: () => {} });
  assert.match(md, /\[`ver`\]\(/);
  assert.match(md, /#suscripción-en-c/);
  assert.doesNotMatch(md, /!\[|\[\[/);
});

function listar(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory()
    ? listar(path.join(dir, e.name)).map(p => `${e.name}/${p}`) : [e.name]);
}

test('B15 integración: materiales reales, sitio autorizado, rutas y regeneración limpia', t => {
  const dir = temporal(t), resultado = generar(dir), sitio = path.join(dir, 'sitio');
  assert.deepEqual(comprobarEnlaces(sitio), []);
  const nota = 'apuntes/RA2/DI - RA2 5 — Eventos y controladores.html';
  assert.match(fs.readFileSync(path.join(sitio, nota), 'utf8'), /id="51-declaración-en-xaml"/);
  const codigo = fs.readFileSync(path.join(sitio,
    'practicas/05-diario-bienestar/solucion-profesor/RegistroPage.xaml.cs.html'), 'utf8');
  assert.match(codigo, /<title>RegistroPage.xaml.cs<\/title>/);
  assert.match(codigo, /<pre><code>/);
  assert.match(codigo, /&lt;|&gt;/);
  assert.doesNotMatch(codigo, /\uFFFD/, 'el código del aula en Windows-1252 conserva sus acentos');
  assert.doesNotMatch(codigo, /<script\b|<ContentPage\b/);
  const archivos = listar(sitio);
  assert.ok(archivos.some(p => /^fuentes\/.*\.(png|jpe?g|webp|svg)$/i.test(p)));
  assert.ok(!archivos.some(p => /\.md$|(^|\/)(herramientas|node_modules|\.impeccable)\//i.test(p)));
  for (const n of ['PLAN.html', 'ESTADO.html', 'IDEA.html', 'DISEÑO-PUBLICACION.html']) assert.ok(!archivos.includes(n));
  // B20: sin 404.html, Cloudflare Pages respondería con la portada y un 200 a cualquier URL rota.
  const noEncontrada = fs.readFileSync(path.join(sitio, '404.html'), 'utf8');
  assert.match(noEncontrada, /<html lang="es">[\s\S]*Página no encontrada/);
  assert.doesNotMatch(noEncontrada, /\b(?:href|src)=/, 'se sirve en cualquier ruta: sin enlaces relativos');
  const portada = fs.readFileSync(path.join(sitio, 'index.html'), 'utf8');
  assert.doesNotMatch(portada, /%25(?:20|C3|E2)/i);
  assert.ok(resultado.notas > 0 && resultado.practicas > 0 && resultado.imagenes > 0);
  assert.equal(resultado.notas, 46);
  assert.equal(resultado.practicas, 9);
  assert.equal(resultado.fuentes, 180, 'solo recursos directos, sin segundo salto');
  assert.equal(resultado.imagenes, 148);
  const json = fs.readFileSync(path.join(sitio, 'apuntes/RA2/Persistencia/DI - Paso a paso JSON.html'), 'utf8');
  assert.match(json, /href="#paso-1-prepara-el-terreno-el-json-y-el-proyecto"/);
  const navegacion = fs.readFileSync(path.join(sitio, 'apuntes/Tema 1/Navegación y asincronía/DI - Resumen de navegación.html'), 'utf8');
  assert.doesNotMatch(navegacion, /href="#decision"/);
  assert.match(navegacion, /árbol de decisión/);
  assert.ok(resultado.anclasOmitidas.length > 0, 'los defectos originales se registran, no se ignoran en el comprobador');
  guardar(sitio, 'sobra.txt', 'eliminar solo aquí');
  guardar(dir, 'conservar.txt', 'no borrar fuera de sitio');
  generar(dir);
  assert.ok(!fs.existsSync(path.join(sitio, 'sobra.txt')));
  assert.equal(fs.readFileSync(path.join(dir, 'conservar.txt'), 'utf8'), 'no borrar fuera de sitio');
});

test('B15 limpieza rechaza raíces amplias y sitio simbólico sin borrar destinos', t => {
  const { validarSalida } = require('./publicar.js');
  // Validación pura: incluso el rojo no debe escribir en una raíz no autorizada.
  assert.equal(typeof validarSalida, 'function');
  assert.throws(() => validarSalida(path.dirname(raiz)), /salida|destino|segur/i);
  assert.throws(() => validarSalida('/'), /salida|destino|segur/i);
  const dir = temporal(t), ajeno = temporal(t);
  guardar(ajeno, 'marca', 'intacto');
  fs.symlinkSync(ajeno, path.join(dir, 'sitio'));
  assert.throws(() => generar(dir), /simbólico|segur|destino/i);
  assert.equal(fs.readFileSync(path.join(ajeno, 'marca'), 'utf8'), 'intacto');
});

test('B15 navegador: notas, fuentes e imágenes y código inerte por file:// offline', async t => {
  const { chromium } = require('playwright-core');
  const { pathToFileURL } = require('node:url');
  const dir = temporal(t); generar(dir);
  const sitio = path.join(dir, 'sitio');
  const browser = await chromium.launch({ executablePath: process.env.MASTER_CHROMIUM || '/usr/bin/chromium' });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, viewport: { width: 900, height: 700 } });
  const errores = [], red = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('requestfailed', r => errores.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) red.push(r.url()); });
  const archivos = listar(sitio).filter(p => /^(apuntes|fuentes|practicas)\/.*\.html$/.test(p));
  for (const archivo of archivos) {
    await page.goto(pathToFileURL(path.join(sitio, archivo)).href);
    assert.equal(await page.locator('script').count(), 0, archivo);
    assert.deepEqual(await page.locator('img').evaluateAll(imgs => imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)), [], archivo);
    if (archivo.endsWith('RegistroPage.xaml.cs.html')) {
      const original = path.resolve(raiz, '../../practicas/05-diario-bienestar/solucion-profesor/RegistroPage.xaml.cs');
      assert.equal(await page.locator('pre code').textContent(), new TextDecoder('windows-1252').decode(fs.readFileSync(original)));
      await page.screenshot({ path: '/tmp/opencode/master-b15/capturas/codigo.png' });
    }
    if (archivo.endsWith('DI - RA2 5 — Eventos y controladores.html')) {
      await page.locator('[id="51-declaración-en-xaml"]').scrollIntoViewIfNeeded();
      await page.screenshot({ path: '/tmp/opencode/master-b15/capturas/eventos.png' });
    }
  }
  assert.deepEqual(errores, []);
  assert.deepEqual(red, []);
});

// B17 · Falla si un README no abre su sección 1 con un enunciado breve en lenguaje normal.
test('B17: cada README abre la sección 1 con un «Enunciado.» de 250–600 caracteres, sin API ni código', () => {
  const prohibidos = ['XAML', 'Shell', 'Entry', 'Picker', 'CollectionView', 'Binding', 'async', 'LINQ', 'Preferences', 'JSON', 'Async('];
  for (const d of dias) {
    const ruta = path.join(raiz, 'talleres', d, 'README.md');
    const md = fs.readFileSync(ruta, 'utf8');
    const s1 = md.split(/^## 1\. .*$/m)[1].split(/^## 2\. /m)[0];
    const parrafo = s1.trim().split(/\n\s*\n/)[0].replace(/\s*\n\s*/g, ' ');
    assert.match(parrafo, /^\*\*Enunciado\.\*\* /, `${d}: falta el enunciado al principio de la sección 1`);
    const texto = parrafo.replace(/\*\*/g, '');
    assert.ok(texto.length >= 250 && texto.length <= 600, `${d}: ${texto.length} caracteres`);
    assert.doesNotMatch(parrafo, /[`<]/, `${d}: acento grave o «<»`);
    for (const p of prohibidos) assert.ok(!parrafo.includes(p), `${d}: contiene ${p}`);
    // Es lo primero que muestra la pestaña Enunciado (guia.js usa secciones()).
    const html = secciones(renderizar(md, { origen: ruta, destino: ruta.replace(/\.md$/, '.html'), reescribir }))[1].html;
    assert.match(html.trim(), /^<p><strong>Enunciado\.<\/strong>/, `${d}: el panel no lo muestra primero`);
  }
});
