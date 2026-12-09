/* MASTER .NET MAUI · marco común. Sin dependencias; funciona con file://.
   Contrato de cada página (ver PLAN.md):
   <body data-dia="N" data-tipo="modulo|fusion" [data-readme="README.html"]>
     <div class="app-ventana" data-titulo="Club Deportivo">
       <section class="pantalla" data-pantalla="id" data-nombre="Nombre">…</section>
     </div>
   Elemento ampliado: data-ampliacion="Concepto" [data-ancla="#seccion-del-readme"].
   Versión solo temario de algo que tiene versión ampliada: data-solo-temario.
   API: Marco.ir(id), Marco.alerta(titulo, mensaje, aceptar, cancelar?) → Promise<bool>,
        evento "marco:pantalla" (detail.id) al entrar en una pantalla,
        Marco.tema() → 'claro'|'oscuro', Marco.tema(valor) con evento "marco-tema" (detail = valor). */
(() => {
  'use strict';

  // Una fila por día. listo/fusion: se ponen a true cuando el bloque del día termina.
  // Minutos: v vídeo (MAPA-VIDEOS.md), c construcción, k comprobación.
  // sesiones: los días 8 y 9 son prácticas completas que no caben en una mañana; su barra
  // se mide contra sesiones × 120 min y el texto dice cuántas sesiones son.
  const DIAS = [
    { n: 1, carpeta: 'D01-alta-socios', nombre: 'Alta de socios', v: 39.5, c: 65, k: 15, listo: true, fusion: false },
    { n: 2, carpeta: 'D02-ficha-estilo', nombre: 'Ficha con estilo', v: 35.5, c: 65, k: 15, listo: true, fusion: true },
    { n: 3, carpeta: 'D03-lista-socios', nombre: 'Lista de socios', v: 37.5, c: 65, k: 15, listo: true, fusion: true },
    { n: 4, carpeta: 'D04-navegacion', nombre: 'Navegación', v: 39, c: 65, k: 15, listo: true, fusion: true },
    { n: 5, carpeta: 'D05-registro-bienestar', nombre: 'Registro y filtros', v: 36, c: 65, k: 15, listo: true, fusion: true },
    { n: 6, carpeta: 'D06-persistencia', nombre: 'Persistencia', v: 40, c: 65, k: 15, listo: true, fusion: true },
    { n: 7, carpeta: 'D07-simulacro', nombre: 'Simulacro', v: 0, c: 105, k: 15, listo: true, fusion: true },
    { n: 8, carpeta: 'D08-tienda', nombre: 'TienDaApp', v: 43, c: 170, k: 25, sesiones: 2, listo: true, fusion: false },
    { n: 9, carpeta: 'D09-diario-bienestar', nombre: 'Diario de Bienestar', v: 41, c: 135, k: 20, sesiones: 2, listo: true, fusion: false },
  ];
  const CLAVE = 'master-maui-ampliaciones';
  const CLAVE_TEMA = 'master-maui-tema';
  const MAX_MIN = 120;

  const body = document.body;
  const diaActual = Number(body.dataset.dia) || 0;
  const tipoActual = body.dataset.tipo || 'modulo';
  const readme = body.dataset.readme || 'README.html';
  const ventana = document.querySelector('.app-ventana');
  if (!ventana) throw new Error('marco.js: falta .app-ventana');

  const el = (tag, props = {}, ...hijos) => {
    const e = Object.assign(document.createElement(tag), props);
    hijos.forEach(h => e.append(h));
    return e;
  };
  const fmt = m => String(m).replace('.', ',');

  // ---------- Franja del microciclo ----------
  const semana = el('nav', { className: 'marco-semana', ariaLabel: 'Días del máster' });
  DIAS.forEach(d => {
    const total = d.v + d.c + d.k;
    const sesiones = d.sesiones || 1;
    const carga = el('span', { className: 'marco-carga' });
    [['v', d.v], ['c', d.c], ['k', d.k]].forEach(([cl, m]) => {
      if (m) carga.append(el('span', { className: cl, style: `width:${(m / (MAX_MIN * sesiones)) * 100}%` }));
    });
    const enSesiones = sesiones > 1 ? ` · ${sesiones} sesiones` : '';
    const contenido = [
      el('span', { className: 'marco-dia-cab' },
        el('span', { className: 'marco-dia-num', textContent: `Día ${d.n}` }),
        el('span', { className: 'marco-dia-nombre', textContent: d.nombre })),
      el('span', { className: 'marco-dia-min', textContent: (d.v ? `${fmt(d.v)} + ${d.c} + ${d.k} min` : `${d.c} + ${d.k} min`) + enSesiones }),
      carga,
    ];
    const titulo = `Día ${d.n}: ${fmt(d.v)} min de vídeo, ${d.c} de construcción, ${d.k} de comprobación (${fmt(total)} min` +
      (sesiones > 1 ? `, en ${sesiones} sesiones de hasta 2 h)` : ')');
    // El día que se está viendo existe aunque su bandera aún no esté puesta.
    const cel = d.listo && d.n !== diaActual
      ? el('a', { className: 'marco-dia', href: `../${d.carpeta}/${tipoActual === 'fusion' && d.fusion ? 'fusion' : 'modulo'}.html`, title: titulo })
      : d.n === diaActual
        ? el('span', { className: 'marco-dia', title: titulo })
        : el('span', { className: 'marco-dia pendiente', title: `${titulo}. Aún no construido` });
    if (d.n === diaActual) cel.setAttribute('aria-current', 'page');
    cel.style.setProperty('--c', `var(--s${d.n})`); // colores de sesión: marco.css
    cel.append(...contenido);
    semana.append(cel);
  });

  // A/B: módulo y fusión del día actual
  const dia = DIAS.find(d => d.n === diaActual);
  const ab = el('div', { className: 'marco-ab', role: 'group', ariaLabel: 'Módulo o fusión' });
  [['modulo', 'A · Módulo'], ['fusion', 'B · Fusión']].forEach(([tipo, texto]) => {
    // El día 1 no tiene fusión: coincide con el módulo. Los días 8 y 9 son prácticas independientes.
    const existe = tipo === 'modulo' || (dia && dia.fusion);
    if (tipo === tipoActual) ab.append(el('span', { textContent: texto, ariaCurrent: 'page' }));
    else if (existe) ab.append(el('a', { href: `${tipo}.html`, textContent: texto }));
    else ab.append(el('span', { className: 'no-existe', textContent: texto,
      title: dia && dia.sesiones ? 'Práctica completa e independiente: no tiene fusión' : 'Este día no tiene fusión' }));
  });

  const casilla = el('input', { type: 'checkbox', role: 'switch' });
  const ampliaciones = [...ventana.querySelectorAll('[data-ampliacion]')];
  const cuenta = el('span', { className: 'marco-amp-cuenta', textContent: String(ampliaciones.length) });
  const interruptor = el('label', { className: 'marco-interruptor' }, casilla, 'Ver con ampliaciones', cuenta);
  const botonTema = el('button', { type: 'button', className: 'marco-tema' });
  const botonGuia = el('button', { type: 'button', className: 'marco-guia', textContent: 'Guía del día' });
  botonGuia.setAttribute('aria-expanded', 'false');
  botonGuia.setAttribute('aria-controls', 'marco-guia');
  const enlaceReadme = el('a', { className: 'marco-enlace', href: readme, textContent: 'README del día' });

  const franja = el('header', { className: 'marco-franja' }, semana,
    el('div', { className: 'marco-mandos' }, ab, interruptor, botonTema, botonGuia, enlaceReadme));

  // ---------- Ventana: barra de título de Windows y cuerpo ----------
  const cuerpo = el('div', { className: 'm-cuerpo' });
  cuerpo.append(...ventana.childNodes);
  const barra = el('div', { className: 'm-barra-ventana', ariaHidden: 'true' },
    el('span', { className: 'icono' }),
    el('span', { className: 'titulo', textContent: ventana.dataset.titulo || 'App' }),
    el('span', { className: 'botones' }, el('i', { className: 'min' }), el('i', { className: 'max' }), el('i', { className: 'cerrar' })));
  ventana.append(barra, cuerpo);

  // ---------- Etiquetas de ampliación ----------
  ampliaciones.forEach(e => {
    const ancla = e.dataset.ancla || '';
    const etiqueta = el('a', {
      className: 'marco-amp',
      href: readme + ancla,
      textContent: `Ampliación: ${e.dataset.ampliacion}`,
    });
    if (e.classList.contains('pantalla')) e.prepend(etiqueta);
    else e.before(etiqueta);
  });

  // ---------- Carril de pantallas ----------
  const pantallas = [...ventana.querySelectorAll('.pantalla')];
  const lista = el('ol');
  const botones = new Map();
  pantallas.forEach(p => {
    const b = el('button', { type: 'button', textContent: p.dataset.nombre || p.dataset.pantalla });
    const li = el('li', {}, b);
    if (p.hasAttribute('data-ampliacion')) {
      li.dataset.ampliacion = p.dataset.ampliacion;
    }
    if (p.hasAttribute('data-ampliacion') || p.querySelector('[data-ampliacion]')) {
      b.append(el('span', { className: 'marco-amp-marca', textContent: 'amp.' }));
    }
    if (p.hasAttribute('data-solo-temario')) li.dataset.soloTemario = '';
    b.addEventListener('click', () => ir(p.dataset.pantalla));
    botones.set(p.dataset.pantalla, b);
    lista.append(li);
  });
  const carril = el('nav', { className: 'marco-carril', ariaLabel: 'Pantallas' },
    el('h2', { textContent: tipoActual === 'fusion' ? 'Pantallas · fusión' : 'Pantallas' }), lista);

  // Solo inventaría las ampliaciones de esta ventana, nunca las de otros días.
  const entradas = el('ol');
  const destellos = new WeakMap();
  ampliaciones.forEach(e => {
    const pantalla = e.closest('.pantalla');
    const nombre = el('strong');
    // Cortes naturales de identificadores: Shell. / TitleView, Stroke / Shape.
    const corte = e.dataset.ampliacion.includes('.') ? /(?<=\.)/ : /(?<=[a-z])(?=[A-Z])/;
    e.dataset.ampliacion.split(corte).forEach((parte, i) => {
      if (i) nombre.append(el('wbr'));
      nombre.append(parte);
    });
    const b = el('button', { type: 'button' },
      nombre,
      ' ', el('span', { textContent: `en «${pantalla.dataset.nombre || pantalla.dataset.pantalla}»` }));
    b.addEventListener('click', () => {
      window.Marco.ir(pantalla.dataset.pantalla);
      e.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      clearTimeout(destellos.get(e));
      e.classList.remove('marco-destello');
      void e.offsetWidth; // Reinicia la señal si se vuelve a pulsar antes de que termine.
      e.classList.add('marco-destello');
      destellos.set(e, setTimeout(() => e.classList.remove('marco-destello'), 1200));
    });
    entradas.append(el('li', {}, b));
  });
  if (ampliaciones.length) carril.append(el('section', { className: 'marco-amps', ariaLabel: 'Ampliaciones de hoy' },
    el('h2', { textContent: 'Ampliaciones de hoy' }), entradas));

  const campo = el('main', { className: 'marco-campo' });
  ventana.before(franja);
  franja.after(carril);
  carril.after(campo);
  campo.append(ventana);

  // ---------- Guía del día: contenido generado, nunca una solución adicional ----------
  const cerrarGuia = el('button', { type: 'button', className: 'marco-guia-cerrar', textContent: 'Cerrar' });
  const cabeceraGuia = el('header', { className: 'marco-guia-cabecera' },
    el('h2', { textContent: `Día ${diaActual} · ${tipoActual === 'fusion' ? 'fusión' : 'módulo'}` }), cerrarGuia);
  const pestanasGuia = el('div', { className: 'marco-guia-pestanas', role: 'tablist', ariaLabel: 'Secciones de la guía', hidden: true });
  const contenidoGuia = el('div', { className: 'marco-guia-contenido', id: 'marco-guia-contenido', tabIndex: 0 });
  const pieGuia = el('footer', { className: 'marco-guia-pie' },
    el('a', { href: readme, textContent: 'Abrir el README completo', target: '_blank', rel: 'noopener' }));
  const panelGuia = el('aside', { id: 'marco-guia', role: 'dialog', ariaModal: 'false', ariaLabel: 'Guía del día', hidden: true },
    cabeceraGuia, pestanasGuia, contenidoGuia, pieGuia);
  body.append(panelGuia);
  const tabs = new Map();
  let guia, cargaGuia, activaGuia = 'enunciado';
  const seccionesGuia = [
    ['enunciado', 'Enunciado', tipoActual === 'fusion' ? [1, 7] : [1]],
    ['videos', 'Vídeos', [2]], ['tarea', 'Qué hacer y lógica', [4]],
    ['documentacion', 'Documentación', [3]], ['comprobar', 'Comprobar', [6]], ['ampliaciones', 'Ampliaciones', [5]],
  ];
  function seleccionarGuia(id, foco = false) {
    activaGuia = id;
    tabs.forEach((b, clave) => { b.setAttribute('aria-selected', clave === id); b.tabIndex = clave === id ? 0 : -1; });
    contenidoGuia.setAttribute('role', 'tabpanel');
    contenidoGuia.setAttribute('aria-labelledby', `guia-tab-${id}`);
    contenidoGuia.innerHTML = seccionesGuia.find(s => s[0] === id)[2].map(n => guia.secciones[n].html).join('\n');
    contenidoGuia.querySelectorAll('a[href]').forEach(a => {
      if (/^https?:/i.test(a.href)) { a.target = '_blank'; a.rel = 'noopener'; }
    });
    contenidoGuia.scrollTop = 0;
    if (foco) tabs.get(id).focus();
  }
  function actualizarGuia() {
    if (!guia) return;
    const b = tabs.get('ampliaciones');
    b.hidden = !casilla.checked;
    if (b.hidden && activaGuia === 'ampliaciones') seleccionarGuia('enunciado', document.activeElement === b);
  }
  function recibirGuia() {
    const candidata = window.MASTER_GUIA;
    if (!candidata || candidata.dia !== diaActual || !seccionesGuia.every(s => s[2].every(n => typeof candidata.secciones?.[n]?.html === 'string'))) {
      contenidoGuia.replaceChildren(el('p', {}, 'Genera la guía con ', el('code', { textContent: 'node herramientas/publicar.js' })));
      return;
    }
    guia = candidata;
    for (const [id, nombre] of seccionesGuia) {
      const b = el('button', { type: 'button', role: 'tab', id: `guia-tab-${id}`, textContent: nombre });
      b.setAttribute('aria-controls', contenidoGuia.id);
      b.addEventListener('click', () => seleccionarGuia(id));
      b.addEventListener('keydown', e => {
        const visibles = [...tabs.values()].filter(t => !t.hidden), i = visibles.indexOf(b);
        const indice = e.key === 'Home' ? 0 : e.key === 'End' ? visibles.length - 1 :
          e.key === 'ArrowRight' ? (i + 1) % visibles.length : e.key === 'ArrowLeft' ? (i + visibles.length - 1) % visibles.length : -1;
        if (indice >= 0) { e.preventDefault(); visibles[indice].click(); visibles[indice].focus(); }
      });
      tabs.set(id, b); pestanasGuia.append(b);
    }
    pestanasGuia.hidden = false;
    seleccionarGuia('enunciado', !panelGuia.hidden && document.activeElement === botonGuia);
    actualizarGuia();
  }
  function cargarGuia() {
    if (cargaGuia) return;
    cargaGuia = true;
    if (window.MASTER_GUIA) { recibirGuia(); return; }
    contenidoGuia.textContent = 'Cargando la guía…';
    // Un script file:// ausente genera consola roja incluso con onerror. El objeto
    // text/plain comprueba existencia sin ejecutarlo; solo después se inyecta el JS.
    // Carga diferida: el ejemplo y las páginas sin abrir guía no solicitan archivos.
    const prueba = el('object', { type: 'text/plain', data: new URL('guia.js', location.href).href,
      className: 'marco-guia-sonda', tabIndex: -1, ariaHidden: 'true' });
    prueba.addEventListener('error', () => { prueba.remove(); recibirGuia(); }, { once: true });
    prueba.addEventListener('load', () => {
      prueba.remove();
      const script = el('script', { src: 'guia.js' });
      script.addEventListener('load', recibirGuia, { once: true });
      script.addEventListener('error', recibirGuia, { once: true });
      document.head.append(script);
    }, { once: true });
    body.append(prueba);
  }
  function mostrarGuia(abrir) {
    panelGuia.hidden = !abrir;
    body.classList.toggle('con-guia', abrir);
    botonGuia.setAttribute('aria-expanded', abrir);
    if (abrir) { cargarGuia(); if (guia) tabs.get(activaGuia).focus(); }
    else botonGuia.focus();
  }
  botonGuia.addEventListener('click', () => mostrarGuia(panelGuia.hidden));
  cerrarGuia.addEventListener('click', () => mostrarGuia(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.defaultPrevented && !panelGuia.hidden && !ventana.querySelector('.m-alerta')) {
      e.preventDefault(); mostrarGuia(false);
    }
  });

  // ---------- Navegación entre pantallas ----------
  const visible = p => p && getComputedStyle(botones.get(p.dataset.pantalla).parentElement).display !== 'none';
  function ir(id) {
    const destino = pantallas.find(p => p.dataset.pantalla === id);
    if (!destino) return;
    pantallas.forEach(p => {
      const activa = p === destino;
      p.classList.toggle('activa', activa);
      botones.get(p.dataset.pantalla).setAttribute('aria-current', activa);
    });
    history.replaceState(null, '', '#' + id);
    document.dispatchEvent(new CustomEvent('marco:pantalla', { detail: { id } }));
  }
  function primeraVisible() {
    const actual = pantallas.find(p => p.classList.contains('activa'));
    if (!visible(actual)) {
      const p = pantallas.find(visible);
      if (p) ir(p.dataset.pantalla);
    }
  }

  // ---------- Interruptor de ampliaciones (se recuerda entre páginas) ----------
  function aplicar(on) {
    body.classList.toggle('con-ampliaciones', on);
    casilla.checked = on;
    primeraVisible();
    actualizarGuia();
  }
  casilla.addEventListener('change', () => {
    try { localStorage.setItem(CLAVE, casilla.checked ? '1' : '0'); } catch (_) { /* file:// sin almacenamiento */ }
    aplicar(casilla.checked);
  });
  let guardado = false;
  try { guardado = localStorage.getItem(CLAVE) === '1'; } catch (_) { /* idem */ }
  body.classList.toggle('con-ampliaciones', guardado);
  casilla.checked = guardado;

  // ---------- Modo día / noche: solo la ventana; abre en claro y se recuerda entre días ----------
  function tema(valor) {
    if (valor === undefined) return ventana.dataset.tema === 'oscuro' ? 'oscuro' : 'claro';
    ventana.dataset.tema = valor;
    botonTema.textContent = valor === 'oscuro' ? 'Modo día' : 'Modo noche';
    botonTema.setAttribute('aria-pressed', valor === 'oscuro');
    try { localStorage.setItem(CLAVE_TEMA, valor); } catch (_) { /* file:// sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent('marco-tema', { detail: valor }));
  }
  botonTema.addEventListener('click', () => tema(tema() === 'oscuro' ? 'claro' : 'oscuro'));
  let temaGuardado = 'claro';
  try { if (localStorage.getItem(CLAVE_TEMA) === 'oscuro') temaGuardado = 'oscuro'; } catch (_) { /* idem */ }
  tema(temaGuardado);

  // ---------- DisplayAlert (ContentDialog de Windows) ----------
  function alerta(titulo, mensaje, aceptar = 'OK', cancelar) {
    return new Promise(resolver => {
      const fin = valor => { fondo.remove(); previo?.focus(); resolver(valor); };
      const previo = document.activeElement;
      const botonesAlerta = el('div', { className: 'm-alerta-botones' });
      const bAceptar = el('button', { type: 'button', textContent: aceptar });
      bAceptar.addEventListener('click', () => fin(true));
      botonesAlerta.append(bAceptar);
      if (cancelar) {
        const bCancelar = el('button', { type: 'button', textContent: cancelar });
        bCancelar.addEventListener('click', () => fin(false));
        botonesAlerta.append(bCancelar);
      }
      const caja = el('div', { className: 'm-alerta', role: 'alertdialog', ariaModal: 'true' },
        el('div', { className: 'm-alerta-texto' }, el('h3', { textContent: titulo }), el('p', { textContent: mensaje })),
        botonesAlerta);
      const fondo = el('div', { className: 'm-alerta-fondo' }, caja);
      fondo.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fin(false); }
        if (e.key === 'Tab') { // el foco no sale del diálogo
          const bs = [...botonesAlerta.querySelectorAll('button')];
          const i = bs.indexOf(document.activeElement);
          e.preventDefault();
          bs[(i + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
        }
      });
      ventana.append(fondo);
      bAceptar.focus();
    });
  }

  window.Marco = { ir, alerta, tema, dias: DIAS };

  const inicial = decodeURIComponent(location.hash.slice(1));
  const desdeHash = pantallas.find(p => p.dataset.pantalla === inicial);
  // Tras cargar la página, para que el script de la app ya escuche "marco:pantalla".
  document.addEventListener('DOMContentLoaded', () =>
    ir((visible(desdeHash) ? desdeHash : pantallas.find(visible) || pantallas[0])?.dataset.pantalla));
})();
