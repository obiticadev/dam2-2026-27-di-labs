/* B15 · Generación local, no despliegue. node herramientas/publicar.js
   Markdown propio, copias autorizadas de lectura y empaquetado explícito.
   marked se ejecuta aquí, nunca en el navegador. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { Marked } = require('marked');
const RAIZ = path.resolve(__dirname, '..');
const TRABAJO = new Set(['IDEA.md', 'PLAN.md', 'ESTADO.md', 'PROMPT-ARRANQUE.md',
  'PLAN-PUBLICACION.md', 'DISEÑO-PUBLICACION.md', 'PRODUCT.md', 'DESIGN.md']);
const externo = url => /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url);
const escapar = texto => String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const NOMBRADAS = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', uuml: 'ü',
  Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', Ntilde: 'Ñ', Uuml: 'Ü',
  rarr: '→', larr: '←', harr: '↔', ndash: '–', mdash: '—', hellip: '…',
  copy: '©', reg: '®', times: '×', divide: '÷', laquo: '«', raquo: '»' };
const entidades = texto => texto.replace(/&(#x[\da-f]+|#\d+|[a-z][a-z\d]*);/gi, (todo, valor) => {
  if (valor[0] === '#') {
    const n = valor[1].toLowerCase() === 'x' ? parseInt(valor.slice(2), 16) : Number(valor.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : todo;
  }
  return NOMBRADAS[valor] ?? todo;
});
const textoHTML = html => entidades(html.replace(/<[^>]*>/g, ''));
const dentro = (raiz, archivo) => {
  const relativa = path.relative(raiz, archivo);
  return relativa !== '..' && !relativa.startsWith('..' + path.sep) && !path.isAbsolute(relativa);
};
const urlRelativa = ruta => ruta.split(path.sep).map(encodeURIComponent).join('/');
const markdown = new Marked({ gfm: true });

const slugPlano = texto => texto.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
function slug(texto) { return slugPlano(textoHTML(markdown.parseInline(texto))); }

function reescribir(url, origen, contexto) {
  if (!url || externo(url) || url.startsWith('#')) return url;
  const [, ruta, resto] = url.match(/^([^?#]*)(.*)$/s);
  const archivo = path.resolve(path.dirname(origen), decodeURIComponent(ruta));
  if (contexto) {
    let relativa = contexto.indice.get(archivo);
    // Un enlace propio mal escrito debe fallar en el comprobador, no desaparecer.
    if (!relativa && dentro(RAIZ, archivo) && !documentoTrabajo(url, origen)) {
      relativa = path.relative(RAIZ, archivo);
      if (/\.md$/i.test(relativa)) relativa = relativa === 'README.md' ? 'index.html' : relativa.replace(/\.md$/i, '.html');
    }
    if (!relativa) return null; // Fuera del conjunto publicado: texto, no enlace.
    return urlRelativa(path.relative(path.dirname(contexto.destino), path.join(contexto.salida, relativa))) + resto;
  }
  // B14 conserva los enlaces de materiales tal cual, sin leer ni copiar su destino.
  if (!dentro(RAIZ, archivo) || !/\.md$/i.test(ruta)) return url;
  const nueva = archivo === path.join(RAIZ, 'README.md')
    ? path.join(path.dirname(decodeURIComponent(ruta)), 'index.html')
    : decodeURIComponent(ruta).replace(/\.md$/i, '.html');
  return urlRelativa(nueva) + resto;
}

// Los documentos de trabajo no forman parte de la publicación aprobada (§1).
function documentoTrabajo(url, origen) {
  if (externo(url) || url.startsWith('#')) return false;
  const archivo = path.resolve(path.dirname(origen), decodeURIComponent(url.split(/[?#]/)[0]));
  return path.dirname(archivo) === RAIZ && TRABAJO.has(path.basename(archivo));
}

// Recorre etiquetas, no textos escapados, comentarios ni contenido de script/style.
// Las comillas permiten que un atributo contenga «>» sin cortar la etiqueta.
const ETIQUETAS = /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<(?:[^"'<>]|"[^"]*"|'[^']*')+>/gi;
const ATRIBUTOS = /\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
function transformarEtiquetas(html, transformar) {
  return html.replace(ETIQUETAS, (tag, grupo, offset) => /^<!--|^<(?:script|style)\b/i.test(tag) ? tag : transformar(tag, offset));
}
function atributos(tag) {
  return [...tag.matchAll(ATRIBUTOS)].map(m => ({ nombre: m[1].toLowerCase(), valor: entidades(m[2] ?? m[3] ?? m[4]) }));
}

function renderizar(md, { origen, destino, reescribir: cambiar = reescribir }) {
  const usados = new Set();
  const motor = new Marked({ gfm: true, renderer: {
    heading({ tokens, depth }) {
      const contenido = this.parser.parseInline(tokens);
      const base = slugPlano(textoHTML(contenido)); let id = base, n = 0;
      while (usados.has(id)) id = `${base}-${++n}`;
      usados.add(id);
      return `<h${depth} id="${escapar(id)}">${contenido}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const contenido = this.parser.parseInline(tokens);
      if (documentoTrabajo(href, origen)) return contenido;
      const tramo = /^\d{2}:\d{2}–\d{2}:\d{2}$/.test(textoHTML(contenido));
      return `<a href="${escapar(href)}"${tramo ? ' class="doc-tramo"' : ''}${title ? ` title="${escapar(title)}"` : ''}>${contenido}</a>`;
    },
  } });
  // origen es el Markdown real; destino identifica la página, no cambia su base
  // relativa: B14 mantiene la misma estructura en PUBLICAR_SALIDA.
  if (!origen || !destino) throw new Error('renderizar requiere origen y destino');
  return transformarEtiquetas(motor.parse(md), tag => tag.replace(ATRIBUTOS, (todo, nombre, doble, simple, libre) => {
    if (!['href', 'src'].includes(nombre.toLowerCase())) return todo;
    const url = entidades(doble ?? simple ?? libre);
    if (externo(url) || url.startsWith('#')) return todo;
    const nueva = cambiar(url, origen);
    return nueva === null ? ' data-publicacion-sin-enlace=""' : ` ${nombre}="${escapar(nueva)}"`;
  })).replace(/<a\b[^>]*data-publicacion-sin-enlace=""[^>]*>([\s\S]*?)<\/a>/gi, '$1')
    .replace(/<img\b[^>]*data-publicacion-sin-enlace=""[^>]*>/gi, tag => escapar(atributos(tag).find(a => a.nombre === 'alt')?.valor || ''));
}

function secciones(html) {
  const limites = []; let abierto;
  transformarEtiquetas(html, (tag, offset) => {
    if (/^<h2\b/i.test(tag)) abierto = { inicio: offset, texto: offset + tag.length };
    if (/^<\/h2\s*>/i.test(tag) && abierto) {
      const titulo = textoHTML(html.slice(abierto.texto, offset));
      const n = Number(titulo.match(/^([1-7])\.\s/)?.[1]);
      if (n) limites.push({ n, titulo, inicio: abierto.inicio, cuerpo: offset + tag.length });
      abierto = undefined;
    }
    return tag;
  });
  return Object.fromEntries(limites.map((s, i) => [s.n, {
    titulo: s.titulo,
    html: html.slice(s.cuerpo, limites[i + 1]?.inicio ?? html.length).trim(),
  }]));
}

function archivosHTML(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(e => {
    const ruta = path.join(dir, e.name);
    if (e.isDirectory() && e.name !== 'node_modules') return archivosHTML(ruta);
    return e.isFile() && /\.html$/i.test(e.name) ? [ruta] : [];
  });
}

function comprobarEnlaces(dir) {
  dir = path.resolve(dir);
  const errores = [], cache = new Map();
  function ids(archivo) {
    if (!cache.has(archivo)) {
      const valores = new Set();
      transformarEtiquetas(fs.readFileSync(archivo, 'utf8'), tag => {
        atributos(tag).filter(a => a.nombre === 'id').forEach(a => valores.add(a.valor));
        return tag;
      });
      cache.set(archivo, valores);
    }
    return cache.get(archivo);
  }
  for (const archivo of archivosHTML(dir)) {
    transformarEtiquetas(fs.readFileSync(archivo, 'utf8'), tag => {
      for (const { nombre, valor: url } of atributos(tag)) {
        if (!['href', 'src'].includes(nombre) || externo(url)) continue;
        let destino, ancla;
        try {
          const enlace = new URL(url, pathToFileURL(archivo));
          ancla = decodeURIComponent(enlace.hash.slice(1));
          enlace.hash = ''; enlace.search = '';
          destino = fileURLToPath(enlace);
        } catch (_) {
          errores.push(`${path.relative(dir, archivo)} → ${url} (URL inválida)`); continue;
        }
        if (fs.existsSync(destino) && fs.statSync(destino).isDirectory()) destino = path.join(destino, 'index.html');
        if (!fs.existsSync(destino)) errores.push(`${path.relative(dir, archivo)} → ${url} (archivo inexistente)`);
        else if (ancla && /\.html$/i.test(destino) && !ids(destino).has(ancla)) {
          errores.push(`${path.relative(dir, archivo)} → ${url} (id inexistente)`);
        }
      }
      return tag;
    });
  }
  return errores;
}

function pagina(html, css, dia) {
  const titulo = textoHTML(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || 'MASTER .NET MAUI');
  const vuelta = dia ? `<nav class="doc-ruta" aria-label="Volver al taller"><a href="modulo.html">← Volver al día ${dia}</a></nav>\n` : '';
  return `<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escapar(titulo)}</title>\n<link rel="stylesheet" href="${escapar(css)}">\n</head>\n<body>\n${vuelta}<main class="documento">\n${html}</main>\n</body>\n</html>\n`;
}

// Los nombres ambiguos se indexan como null: nunca elegimos una nota al azar.
function obsidian(md, { indice, copiadas, registrar }) {
  const codigo = [];
  const restaurar = texto => texto.replace(/\u0000CODIGO(\d+)\u0000/g, (_, n) => codigo[n]);
  md = md.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '');
  md = md.replace(/^(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?^(?:`{3,}|~{3,})[^\n]*$|(`+)[^\n]*?\1/gm,
    texto => `\u0000CODIGO${codigo.push(texto) - 1}\u0000`);
  md = md.replace(/%%[\s\S]*?%%/g, '');
  md = md.replace(/(!?)\[\[([^\]\n]+)\]\]/g, (_, imagen, contenido) => {
    const [referencia, alias] = restaurar(contenido).replace(/\\\|/g, '|').split('|');
    const corte = referencia.indexOf('#');
    const nombre = corte < 0 ? referencia : referencia.slice(0, corte);
    const ancla = corte < 0 ? '' : referencia.slice(corte + 1);
    const archivo = indice.get(nombre) || indice.get(nombre.replace(/\.md$/i, ''));
    const visible = alias || nombre || ancla;
    if (!archivo) return visible;
    if (registrar) registrar(archivo);
    else if (imagen && !/\.md$/i.test(archivo)) copiadas.add(archivo);
    if (!copiadas.has(archivo)) return visible;
    const url = urlRelativa(archivo) + (ancla ? '#' + slug(ancla) : '');
    const etiqueta = imagen && /^\d+(?:x\d+)?$/.test(alias || '') ? path.basename(nombre) : visible;
    return `${imagen && !/\.md$/i.test(archivo) ? '!' : ''}[${etiqueta}](<${url}>)`;
  });
  md = md.replace(/^>\s*\[!([\w-]+)\][+-]?\s*([^\n]*)(?:\n>[^\n]*)*/gm, bloque => {
    const lineas = bloque.split('\n'), [, tipo, titulo] = lineas.shift().match(/^>\s*\[!([\w-]+)\][+-]?\s*(.*)$/);
    const cuerpo = restaurar(lineas.map(l => l.replace(/^> ?/, '')).join('\n'));
    return `<div class="callout callout-${tipo.toLowerCase()}"><p class="callout-titulo">${escapar(titulo || tipo)}</p>\n${markdown.parse(cuerpo)}</div>\n`;
  });
  return restaurar(md);
}

function listarArchivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(e => {
    const archivo = path.join(dir, e.name);
    if (e.isSymbolicLink()) throw new Error(`Origen simbólico no permitido: ${archivo}`);
    return e.isDirectory() ? listarArchivos(archivo) : e.isFile() ? [archivo] : [];
  });
}

// Inferidas del destino relativo del enlace, nunca de una ruta absoluta prefijada.
function material(archivo) {
  const partes = archivo.split(path.sep);
  for (const [segmentos, tipo] of [[['Asignaturas', 'DI - Desarrollo de Interfaces'], 'apuntes'], [['Fuentes'], 'fuentes'], [['practicas'], 'practicas']]) {
    for (let i = 0; i < partes.length - segmentos.length; i++) {
      if (!segmentos.every((s, j) => partes[i + j] === s)) continue;
      const raiz = partes.slice(0, i + segmentos.length).join(path.sep) || path.sep;
      const relativa = path.relative(raiz, archivo);
      return { tipo, raiz, relativa, boveda: tipo === 'apuntes' ? path.dirname(path.dirname(raiz)) : path.dirname(raiz) };
    }
  }
  return null;
}

function sinSimbolicos(archivo) {
  for (let actual = archivo; ; actual = path.dirname(actual)) {
    if (fs.existsSync(actual) && fs.lstatSync(actual).isSymbolicLink()) throw new Error(`Destino/origen simbólico inseguro: ${actual}`);
    if (path.dirname(actual) === actual) break;
  }
}

function validarSalida(salida, raices = []) {
  salida = path.resolve(salida);
  if ((salida !== RAIZ && (dentro(salida, RAIZ) || dentro(RAIZ, salida))) ||
      raices.some(r => dentro(r, salida) || dentro(salida, r))) throw new Error('Destino de salida inseguro');
  sinSimbolicos(salida);
  sinSimbolicos(path.join(salida, 'sitio'));
  return salida;
}

function leerCodigo(archivo) {
  const bytes = fs.readFileSync(archivo);
  try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
  catch (_) { return new TextDecoder('windows-1252').decode(bytes); }
}

function main() {
  const salida = validarSalida(process.env.PUBLICAR_SALIDA || RAIZ);
  // D01–D07: la semana del club; D08–D09: prácticas completas de clase (tienda y diario).
  const dias = fs.readdirSync(path.join(RAIZ, 'talleres')).filter(d => /^D0[1-9]-/.test(d)).sort();
  if (dias.length !== 9) throw new Error('Se esperaban nueve directorios de días (D01–D09)');
  const documentos = [['README.md', 'index.html'], ['MAPA-VIDEOS.md', 'MAPA-VIDEOS.html'], ['DISEÑO.md', 'DISEÑO.html'],
    ...dias.map(d => [`talleres/${d}/README.md`, `talleres/${d}/README.html`])];
  const indice = new Map(documentos.map(([f, d]) => [path.join(RAIZ, f), d]));
  const recursos = listarArchivos(path.join(RAIZ, 'talleres')).filter(f => /\.(?:html|css|js|png|jpe?g|svg|webp|gif|ico|woff2?)$/i.test(f) &&
    !['README.html', 'guia.js'].includes(path.basename(f)));
  recursos.forEach(f => indice.set(f, path.relative(RAIZ, f)));
  const materiales = new Map(), raices = new Set(), indices = new Map();
  function agregar(archivo, tipos = ['apuntes', 'practicas', 'fuentes']) {
    const m = material(archivo);
    if (!m || !tipos.includes(m.tipo) || !fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) return;
    sinSimbolicos(archivo);
    raices.add(m.tipo === 'apuntes' ? m.boveda : m.raiz);
    const extension = /\.md$/i.test(archivo) ? m.relativa.replace(/\.md$/i, '.html') : m.tipo === 'practicas' ? m.relativa + '.html' : m.relativa;
    indice.set(archivo, path.join(m.tipo, extension));
    materiales.set(archivo, m);
  }
  function referencias(md, origen, visitar) {
    renderizar(md, { origen, destino: origen, reescribir: url => {
      if (!externo(url) && !url.startsWith('#')) visitar(path.resolve(path.dirname(origen), decodeURIComponent(url.split(/[?#]/)[0])));
      return url;
    } });
  }
  // Solo las referencias directas de los Markdown públicos autorizan notas/prácticas.
  for (const [fuente] of documentos) {
    const origen = path.join(RAIZ, fuente);
    referencias(fs.readFileSync(origen, 'utf8'), origen, agregar);
  }
  function indiceBoveda(boveda) {
    if (!indices.has(boveda)) {
      const resultado = new Map();
      const poner = (nombre, archivo) => resultado.set(nombre, resultado.has(nombre) && resultado.get(nombre) !== archivo ? null : archivo);
      for (const dir of ['Asignaturas/DI - Desarrollo de Interfaces', 'Fuentes']) {
        const base = path.join(boveda, dir);
        if (!fs.existsSync(base)) continue;
        for (const archivo of listarArchivos(base)) {
          poner(path.relative(boveda, archivo).split(path.sep).join('/'), archivo);
          poner(path.relative(boveda, archivo).split(path.sep).join('/').replace(/\.md$/i, ''), archivo);
          poner(path.basename(archivo), archivo);
          poner(path.basename(archivo, '.md'), archivo);
        }
      }
      indices.set(boveda, resultado);
    }
    return indices.get(boveda);
  }
  // Snapshot: solo Asignaturas añade Fuentes; las copias de Fuentes no se recorren.
  for (const [archivo, m] of [...materiales]) {
    if (m.tipo !== 'apuntes') continue;
    const md = fs.readFileSync(archivo, 'utf8');
    referencias(md, archivo, f => agregar(f, ['fuentes']));
    obsidian(md, { indice: indiceBoveda(m.boveda), copiadas: new Set(indice.keys()),
      registrar: f => agregar(f, ['fuentes']) });
  }
  validarSalida(salida, [...raices]);
  const copiadas = new Set(indice.keys());
  // Preflight de todas las rutas escritas. No seguir enlaces simbólicos al copiar.
  for (const relativa of [...indice.values(), ...dias.map(d => `talleres/${d}/guia.js`)]) sinSimbolicos(path.join(salida, relativa));
  function escribir(relativa, contenido) {
    const archivo = path.join(salida, relativa);
    fs.mkdirSync(path.dirname(archivo), { recursive: true });
    fs.writeFileSync(archivo, contenido);
  }
  const anclasOmitidas = [];
  function convertir(md, origen, relativa) {
    const destino = path.join(salida, relativa);
    let html = renderizar(md, { origen, destino, reescribir: (url, desde) => reescribir(url, desde, { indice, destino, salida }) });
    if (materiales.has(origen)) {
      const ids = new Set();
      transformarEtiquetas(html, tag => { atributos(tag).filter(a => a.nombre === 'id').forEach(a => ids.add(a.valor)); return tag; });
      html = html.replace(/<a\b[^>]*href="#[^"]*"[^>]*>([\s\S]*?)<\/a>/gi, (enlace, texto) => {
        const url = atributos(enlace.slice(0, enlace.indexOf('>') + 1)).find(a => a.nombre === 'href').valor;
        const ancla = decodeURIComponent(url.slice(1));
        if (!ancla || ids.has(ancla)) return enlace;
        const normalizada = slug(ancla);
        if (ids.has(normalizada)) return enlace.replace(/href="[^"]*"/, `href="#${escapar(normalizada)}"`);
        anclasOmitidas.push(`${relativa} → ${url}`);
        return texto;
      });
    }
    return html;
  }
  function envolver(html, relativa, dia) {
    const css = urlRelativa(path.relative(path.dirname(path.join(salida, relativa)), path.join(salida, 'talleres/_marco/documento.css')));
    return pagina(html, css, dia);
  }
  // PUBLICAR_SALIDA recibe también los recursos; las pruebas ya no los simulan.
  for (const origen of recursos) {
    const relativa = indice.get(origen);
    if (path.join(salida, relativa) !== origen) escribir(relativa, fs.readFileSync(origen));
  }
  for (const [fuente, relativa] of documentos) {
    const origen = path.join(RAIZ, fuente);
    const html = convertir(fs.readFileSync(origen, 'utf8'), origen, relativa);
    const dia = fuente.match(/talleres\/D0([1-9])-/)?.[1];
    escribir(relativa, envolver(html, relativa, dia));
    if (dia) {
      const partes = secciones(html);
      if (Object.keys(partes).length !== 7) throw new Error(`${fuente}: faltan secciones 1–7`);
      const guia = { dia: Number(dia), readme: 'README.html', secciones: partes };
      escribir(path.join(path.dirname(relativa), 'guia.js'), `// Generado por herramientas/publicar.js; no editar a mano.\nwindow.MASTER_GUIA = ${JSON.stringify(guia, null, 2)};\n`);
    }
  }
  for (const [origen, m] of materiales) {
    const relativa = indice.get(origen);
    if (/\.md$/i.test(origen)) {
      let md = fs.readFileSync(origen, 'utf8');
      if (m.tipo !== 'practicas') md = obsidian(md, { indice: indiceBoveda(m.boveda), copiadas, registrar: () => {} });
      escribir(relativa, envolver(convertir(md, origen, relativa), relativa));
    } else if (m.tipo === 'practicas') {
      const html = `<h1>${escapar(path.basename(origen))}</h1>\n<pre><code>${escapar(leerCodigo(origen))}</code></pre>\n`;
      escribir(relativa, envolver(html, relativa));
    } else escribir(relativa, fs.readFileSync(origen));
  }
  // El único rm recursivo: hijo literal sitio de una salida validada, nunca fuentes.
  const sitio = path.join(salida, 'sitio');
  validarSalida(salida, [...raices]);
  fs.rmSync(sitio, { recursive: true, force: true });
  const publicados = new Set([...indice.values(), ...dias.map(d => `talleres/${d}/guia.js`)]);
  for (const relativa of publicados) {
    const destino = path.join(sitio, relativa);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(path.join(salida, relativa), destino);
  }
  // Cloudflare Pages sin 404.html responde a cualquier ruta con la portada y un 200; se sirve en
  // cualquier carpeta, así que no lleva enlaces relativos.
  fs.writeFileSync(path.join(sitio, '404.html'), '<!DOCTYPE html>\n<html lang="es">\n<head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>Página no encontrada</title></head>\n' +
    '<body><h1>Página no encontrada</h1><p>Esta dirección no existe en el sitio del MASTER de .NET MAUI. ' +
    'Vuelve a la portada del sitio y entra desde allí.</p></body>\n</html>\n');
  const errores = comprobarEnlaces(salida);
  if (errores.length) throw new Error(`Enlaces rotos (${errores.length}):\n${errores.join('\n')}`);
  return { salida, documentos: documentos.length, guias: dias.length, anclasOmitidas,
    notas: [...materiales.values()].filter(m => m.tipo === 'apuntes').length,
    practicas: [...materiales.values()].filter(m => m.tipo === 'practicas').length,
    fuentes: [...materiales.values()].filter(m => m.tipo === 'fuentes').length,
    imagenes: [...materiales].filter(([f, m]) => m.tipo === 'fuentes' && /\.(png|jpe?g|gif|webp|svg)$/i.test(f)).length };
}

module.exports = { slug, renderizar, reescribir, secciones, comprobarEnlaces, obsidian, validarSalida, main };
if (require.main === module) {
  try {
    const resultado = main();
    console.log(JSON.stringify(resultado, null, 2));
    console.log('MASTER y sitio: 0 enlaces rotos; generación local, sin despliegue.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
