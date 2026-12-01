// Guía interactiva del autoestudio: navegación por hash, vistas, temporizador, taller y progreso.
(function () {
  "use strict";
  const B = GUIA.bloques;
  const $ = (s, el = document) => el.querySelector(s);
  const h = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const app = $("#app");

  // ---------- almacenamiento local (comodidad; la guía funciona sin él) ----------
  const mem = {};
  const leer = (k, def) => { try { const v = localStorage.getItem("guia-di." + k); return v === null ? (k in mem ? mem[k] : def) : JSON.parse(v); } catch { return k in mem ? mem[k] : def; } };
  const guardar = (k, v) => { mem[k] = v; try { localStorage.setItem("guia-di." + k, JSON.stringify(v)); } catch { /* sin almacenamiento: queda en memoria */ } };

  // ---------- resaltado de código C# / XAML ----------
  const KW = new Set("abstract as async await base bool break case catch class const continue decimal default delegate do double else enum event false finally for foreach get if in int interface internal is new not null object out override private protected public readonly record return sealed set static string switch this throw true try typeof using var void when where while".split(" "));
  function resaltarCs(src) {
    const re = /(\/\/[^\n]*)|(\$?@?"(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += h(src.slice(last, m.index));
      const [t, com, str, chr, num, id] = m;
      if (com) out += `<span class="t-com">${h(com)}</span>`;
      else if (str || chr) out += `<span class="t-str">${h(t)}</span>`;
      else if (num) out += `<span class="t-num">${h(num)}</span>`;
      else if (KW.has(id)) out += `<span class="t-kw">${h(id)}</span>`;
      else if (/^[A-Z]/.test(id)) out += `<span class="t-type">${h(id)}</span>`;
      else out += h(id);
      last = re.lastIndex;
    }
    return out + h(src.slice(last));
  }
  function resaltarXml(src) {
    const re = /(<!--[\s\S]*?-->)|(<\/?)([\w:.]+)|([\w:.]+)(=)("[^"]*")|(\/?>)|(\/\/[^\n]*)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += h(src.slice(last, m.index));
      if (m[1]) out += `<span class="t-com">${h(m[1])}</span>`;
      else if (m[3]) out += `<span class="t-punct">${h(m[2])}</span><span class="t-tag">${h(m[3])}</span>`;
      else if (m[4]) {
        const val = h(m[6]).replace(/\{[^}]*\}/g, (x) => `<span class="t-ext">${x}</span>`);
        out += `<span class="t-attr">${h(m[4])}</span>=<span class="t-str">${val}</span>`;
      } else if (m[7]) out += `<span class="t-punct">${h(m[7])}</span>`;
      else if (m[8]) out += `<span class="t-com">${h(m[8])}</span>`;
      last = re.lastIndex;
    }
    return out + h(src.slice(last));
  }
  const esXml = (code, lang) => lang === "xml" || (!lang && /^\s*</.test(code));
  function bloqueCodigo(code, lang, titulo) {
    const html = esXml(code, lang) ? resaltarXml(code) : resaltarCs(code);
    return `<figure class="code">${titulo ? `<figcaption>${h(titulo)}</figcaption>` : ""}<button class="copiar" type="button" data-copiar>Copiar</button><pre><code>${html}</code></pre></figure>`;
  }
  const lineaCodigo = (code) => `<div class="primera"><code>${esXml(code) ? resaltarXml(code) : resaltarCs(code)}</code><button class="copiar" type="button" data-copiar-texto="${h(code)}">Copiar</button></div>`;
  const chipRuta = (p) => `<button type="button" class="ruta" data-copiar-texto="autoestudio/${h(p.replace(/ \(.*\)$/, ""))}" title="Copiar la ruta">${h(p)}</button>`;

  // ---------- temporizador ----------
  const reloj = { fin: 0, restante: 0, total: 0, etiqueta: "", activo: false, id: 0 };
  const chip = $("#reloj");
  function pintarReloj() {
    if (!reloj.total) { chip.hidden = true; return; }
    chip.hidden = false;
    const s = Math.max(0, Math.round((reloj.activo ? reloj.fin - Date.now() : reloj.restante) / 1000));
    $("#reloj-tiempo").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    $("#reloj-etiqueta").textContent = reloj.etiqueta;
    $("#reloj-pausa").textContent = reloj.activo ? "Pausa" : "Seguir";
    $("#reloj-barra").style.width = `${100 - (s * 1000 / reloj.total) * 100}%`;
    chip.classList.toggle("agotado", s === 0);
    if (s === 0 && reloj.activo) { reloj.activo = false; reloj.restante = 0; aviso(); }
  }
  function aviso() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 660; g.gain.value = 0.06; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.35);
    } catch { /* sin audio: el cambio de color basta */ }
  }
  function iniciarReloj(min, etiqueta) {
    reloj.total = min * 60000; reloj.restante = reloj.total; reloj.fin = Date.now() + reloj.total; reloj.etiqueta = etiqueta; reloj.activo = true;
    clearInterval(reloj.id); reloj.id = setInterval(pintarReloj, 500); pintarReloj();
  }
  $("#reloj-pausa").addEventListener("click", () => {
    if (reloj.activo) { reloj.restante = reloj.fin - Date.now(); reloj.activo = false; }
    else if (reloj.restante > 0) { reloj.fin = Date.now() + reloj.restante; reloj.activo = true; }
    pintarReloj();
  });
  $("#reloj-cerrar").addEventListener("click", () => { reloj.total = 0; reloj.activo = false; clearInterval(reloj.id); pintarReloj(); });

  // ---------- progreso ----------
  const hechos = () => leer("hechos", {});
  const marcarHecho = (id, v) => { const x = hechos(); x[id] = v; guardar("hechos", x); };
  const ordenBloques = GUIA.sesiones.flatMap((s) => s.items.filter((i) => i.tipo === "bloque").map((i) => i.id));
  const siguiente = () => ordenBloques.find((id) => !hechos()[id]) || ordenBloques[0];

  // ---------- navegación lateral ----------
  function pintarLateral(actual) {
    const hx = hechos();
    $("#lateral").innerHTML = GUIA.sesiones.map((s) => {
      let t = 0;
      const items = s.items.map((it) => {
        const ini = t; t += it.min;
        const rango = `${ini}–${t}`;
        if (it.tipo === "bloque") {
          const b = B[it.id];
          return `<a class="nav-item${actual === it.id ? " actual" : ""}${hx[it.id] ? " hecho" : ""}" href="#${it.id}"><span class="nav-cod">${h(b.cod)}</span><span class="nav-tit">${h(b.titulo)}</span><span class="nav-min">${rango}</span></a>`;
        }
        if (it.tipo === "taller") return `<a class="nav-item nav-taller" href="#serie-${s.id}"><span class="nav-cod">TL</span><span class="nav-tit">${h(it.titulo)}</span><span class="nav-min">${rango}</span></a>`;
        return `<div class="nav-item pasivo"><span class="nav-cod">·</span><span class="nav-tit">${h(it.titulo)}</span><span class="nav-min">${rango}</span></div>`;
      }).join("");
      return `<section class="nav-sesion"><h2>${h(s.titulo)} <small>${t} min</small></h2>${items}</section>`;
    }).join("") + `<section class="nav-sesion"><h2>Herramientas</h2>
      <a class="nav-item${actual === "taller" ? " actual" : ""}" href="#taller"><span class="nav-cod">TL</span><span class="nav-tit">Taller de repetición</span></a>
      <a class="nav-item${actual === "chuleta" ? " actual" : ""}" href="#chuleta"><span class="nav-cod">≡</span><span class="nav-tit">Chuleta</span></a>
      <a class="nav-item${actual === "metodo" ? " actual" : ""}" href="#metodo"><span class="nav-cod">?</span><span class="nav-tit">Cómo arrancar</span></a></section>`;
  }

  // ---------- vista: inicio ----------
  function vistaInicio() {
    const hx = hechos();
    const total = ordenBloques.length, n = ordenBloques.filter((id) => hx[id]).length;
    const sig = B[siguiente()];
    const sesiones = GUIA.sesiones.map((s) => {
      let t = 0;
      const seg = s.items.map((it) => {
        const ini = t; t += it.min;
        const b = it.tipo === "bloque" ? B[it.id] : null;
        const nombre = b ? `${b.cod} · ${b.titulo}` : it.titulo;
        const href = b ? `#${it.id}` : it.tipo === "taller" ? `#serie-${s.id}` : "";
        const clase = `seg seg-${it.tipo}${b && hx[it.id] ? " hecho" : ""}`;
        const cont = `<span class="seg-cod">${b ? h(b.cod) : it.tipo === "pausa" ? "—" : "TL"}</span>`;
        return href ? `<a class="${clase}" style="flex:${it.min}" href="${href}" title="${h(nombre)} · ${ini}–${t} min">${cont}</a>`
                    : `<span class="${clase}" style="flex:${it.min}" title="${h(nombre)} · ${ini}–${t} min">${cont}</span>`;
      }).join("");
      t = 0;
      const filas = s.items.map((it) => {
        const ini = t; t += it.min;
        const b = it.tipo === "bloque" ? B[it.id] : null;
        const titulo = b ? `<a href="#${it.id}">${h(b.cod)} · ${h(b.titulo)}</a>` : it.tipo === "taller" ? `<a href="#serie-${s.id}">${h(it.titulo)}</a>` : h(it.titulo);
        const desc = b ? h(b.objetivo) : h(it.texto || "");
        return `<li class="${b && hx[it.id] ? "hecho" : ""}"><span class="t-min">${ini}–${t}</span><div><b>${titulo}</b><p>${desc}</p></div></li>`;
      }).join("");
      return `<section class="sesion"><header><h2>${h(s.titulo)}</h2><p>${h(s.sub)} · 240 min</p></header><div class="barra-sesion">${seg}</div><ol class="agenda">${filas}</ol></section>`;
    }).join("");
    app.innerHTML = `
      <section class="portada">
        <p class="antetitulo">Desarrollo de Interfaces · .NET MAUI 9 · Windows</p>
        <h1>Ocho horas para dominar los patrones de las actividades 4 y 5</h1>
        <p class="lead">Cada bloque sigue el mismo ciclo: <b>entender</b> cómo funciona, <b>arrancar</b> con cuatro preguntas, <b>construir</b> con pasos y pistas, <b>comprobar</b> con pruebas y autoevaluación, y <b>repetir</b> en el taller con variantes nuevas.</p>
        <div class="acciones">
          <a class="boton" href="#${sig ? siguiente() : "t0"}">${n ? "Seguir" : "Empezar"}: ${h(sig.cod)} · ${h(sig.titulo)}</a>
          <a class="boton secundario" href="#metodo">Cómo arrancar un ejercicio</a>
          <span class="progreso"><span class="progreso-barra"><span style="width:${(n / total) * 100}%"></span></span>${n} de ${total} bloques terminados</span>
        </div>
      </section>
      <section class="ciclo">
        ${[["Entender", "Qué es, cómo funciona por dentro, para qué sirve, ventajas frente a alternativas y errores típicos."], ["Arrancar", "Cuatro preguntas y tu primera línea: nunca empiezas en blanco."], ["Construir", "Pasos numerados (también en el código de inicio), pistas graduadas y un ejemplo hermano."], ["Comprobar", "Tabla de pruebas y autoevaluación con explicación de cada respuesta."], ["Repetir", "Mini-ejercicios del taller con variantes aleatorias hasta que salgan sin pensar."]]
          .map(([t, d], i) => `<div class="ciclo-paso"><span class="ciclo-n">${i + 1}</span><b>${t}</b><p>${d}</p></div>`).join("")}
      </section>
      ${sesiones}
      <section class="nota-inicio"><h2>Dónde está cada cosa</h2>
        <p>Abre <code>Autoestudio.Inicio.sln</code> en Visual Studio (Windows Machine). Escribes en <code>laboratorio/inicio/</code> y después en <code>proyecto-integrador/inicio/</code>. Las soluciones están en <code>Autoestudio.Soluciones.sln</code>: consúltalas método a método, nunca la página entera. Los enunciados en Markdown (<code>ejercicios/</code>) contienen lo mismo que esta guía, para consultarlos dentro de Visual Studio.</p>
        <button type="button" class="boton secundario" id="reiniciar">Borrar mi progreso guardado</button></section>`;
    $("#reiniciar").addEventListener("click", (e) => {
      const b = e.currentTarget;
      if (b.dataset.confirmar) { try { Object.keys(localStorage).filter((k) => k.startsWith("guia-di.")).forEach((k) => localStorage.removeItem(k)); } catch { /* nada */ } Object.keys(mem).forEach((k) => delete mem[k]); render(); }
      else { b.dataset.confirmar = "1"; b.textContent = "Pulsa otra vez para confirmar"; }
    });
  }

  // ---------- vista: método ----------
  function vistaMetodo() {
    app.innerHTML = `
      <section class="cabecera-bloque"><p class="antetitulo">Método</p><h1>Cómo arrancar un ejercicio sin quedarte en blanco</h1>
      <p class="lead">Quedarse en blanco casi nunca es falta de conocimiento: es no saber cuál es la primera línea. Este método te la da siempre.</p></section>
      <section class="panel"><h2>1 · Las cuatro preguntas (2 minutos)</h2>
        <div class="tabla-scroll"><table class="tabla"><thead><tr><th>Pregunta</th><th>Qué buscas</th><th>Dónde mirar</th></tr></thead><tbody>
        <tr><td><b>¿Qué lo dispara?</b></td><td>El evento: Clicked, SelectionChanged, TextChanged, OnAppearing…</td><td>El XAML: atributo con el nombre del método</td></tr>
        <tr><td><b>¿Qué leo?</b></td><td>Controles con x:Name y su tipo (Entry.Text → string?, CheckBox.IsChecked → bool, Slider.Value → double)</td><td>El XAML</td></tr>
        <tr><td><b>¿Qué produzco?</b></td><td>Un objeto, una lista nueva, un texto, un archivo</td><td>El resultado esperado</td></tr>
        <tr><td><b>¿Dónde lo dejo?</b></td><td>Una colección (Add, [i] =, Remove), un ItemsSource, un Label, un archivo</td><td>La tabla de pruebas</td></tr></tbody></table></div>
        <p>Si no sabes contestar una, esa es tu duda real: búscala en la teoría del bloque, no en la solución.</p></section>
      <section class="panel"><h2>2 · La plantilla universal de un manejador</h2>
        ${bloqueCodigo(String.raw`private void Accion(object sender, EventArgs e)
{
    // 1 · LEER       → valores de los controles (Trim, ?? "")
    // 2 · VALIDAR    → si algo falla: mensaje en Estado + return
    // 3 · CONSTRUIR  → new Objeto { ... } o una lista nueva
    // 4 · APLICAR    → Add / sustituir / Remove / ItemsSource / guardar
    // 5 · INFORMAR   → Estado.Text = "qué ha pasado"; limpiar si toca
}`, "cs")}
        <div class="tabla-scroll"><table class="tabla"><thead><tr><th>Tipo de método</th><th>Qué cambia</th></tr></thead><tbody>
        <tr><td>Alta / modificación</td><td>Los cinco pasos</td></tr>
        <tr><td>Selección en lista</td><td>LEER = <code>e.CurrentSelection.FirstOrDefault() as T</code>; APLICAR = rellenar controles</td></tr>
        <tr><td>Borrado</td><td>VALIDAR incluye <code>await DisplayAlert</code>; el método pasa a <code>async void</code></td></tr>
        <tr><td>Filtro</td><td>CONSTRUIR = lista nueva con Where; APLICAR = ItemsSource (nunca tocar el origen)</td></tr>
        <tr><td>Guardar</td><td>CONSTRUIR = líneas o JSON; APLICAR = escribir, dentro de try/catch</td></tr>
        <tr><td>Cargar</td><td>LEER = archivo a una lista temporal; APLICAR = Clear + Add solo si fue bien</td></tr>
        <tr><td>OnAppearing</td><td>LEER el estado compartido; APLICAR = refrescar. Sin sembrar datos</td></tr></tbody></table></div></section>
      <section class="panel"><h2>3 · Construir por incrementos</h2><ol class="pasos-lista">
        <li>Escribe los cinco comentarios.</li><li>Rellena solo LEER y muestra lo leído en <code>Estado.Text</code>. Ejecuta.</li>
        <li>Añade VALIDAR. Ejecuta con un campo vacío.</li><li>Añade CONSTRUIR y APLICAR. Ejecuta.</li><li>INFORMAR y limpieza. Pasa la tabla de pruebas.</li></ol>
        <p>Cada ejecución comprueba <b>una</b> conexión: si falla, sabes qué línea la ha roto.</p></section>
      <section class="panel"><h2>4 · Escalera de ayuda</h2><p>Sube un peldaño solo tras 5 minutos sin avanzar en el anterior.</p><ol class="escalera">
        <li>Releer las cuatro preguntas: ¿cuál no sabes contestar?</li><li>Pista 1 (modelo mental).</li><li>Ejemplo hermano (mismo patrón con libros). Míralo, ciérralo y escribe el tuyo.</li>
        <li>Pistas 2 y 3 (API y patrón mínimo).</li><li>Solución <b>del método concreto</b>: léela, ciérrala y reescríbela de memoria.</li><li>Al final del bloque, la variante sin mirar nada.</li></ol></section>`;
  }

  // ---------- vista: bloque ----------
  const PESTANAS = [["entender", "Entender"], ["arrancar", "Arrancar"], ["construir", "Construir"], ["comprobar", "Comprobar"], ["repetir", "Repetir"]];
  function vistaBloque(id) {
    const b = B[id];
    const disponibles = PESTANAS.filter(([k]) => ({ entender: b.teoria, arrancar: b.arranque, construir: b.pasos, comprobar: b.pruebas || b.quiz, repetir: b.repetir })[k]);
    let tab = leer("tab." + id, disponibles[0][0]);
    if (!disponibles.some(([k]) => k === tab)) tab = disponibles[0][0];
    const idx = ordenBloques.indexOf(id);
    const prev = ordenBloques[idx - 1], next = ordenBloques[idx + 1];
    const hecho = !!hechos()[id];
    const totalRep = b.reparto.reduce((a, x) => a + x[1], 0);
    app.innerHTML = `
      <section class="cabecera-bloque">
        <p class="antetitulo">${h(b.cod)} · ${b.min} minutos${b.enunciado ? ` · enunciado: <button type="button" class="ruta" data-copiar-texto="autoestudio/${h(b.enunciado)}">${h(b.enunciado)}</button>` : ""}</p>
        <h1>${h(b.titulo)}</h1>
        <p class="lead">${b.objetivo}</p>
        <div class="reparto" role="group" aria-label="Reparto del tiempo; pulsa una fase para cronometrarla">
          ${b.reparto.map(([n, m]) => `<button type="button" class="fase" style="flex:${m}" data-fase="${h(n)}" data-min="${m}"><b>${h(n)}</b><span>${m} min</span></button>`).join("")}
        </div>
        <p class="ayuda-reparto">Pulsa una fase para poner en marcha su temporizador. Total: ${totalRep} min.</p>
      </section>
      <nav class="pestanas" role="tablist">${disponibles.map(([k, n], i) => `<button type="button" role="tab" class="pestana${k === tab ? " activa" : ""}" data-tab="${k}" aria-selected="${k === tab}"><span>${i + 1}</span>${n}</button>`).join("")}</nav>
      <div id="contenido-tab"></div>
      <footer class="pie-bloque">
        ${prev ? `<a class="boton secundario" href="#${prev}">← ${h(B[prev].cod)} · ${h(B[prev].titulo)}</a>` : "<span></span>"}
        <button type="button" class="boton${hecho ? " secundario" : ""}" id="hecho">${hecho ? "Marcado como terminado ✓" : "Marcar bloque como terminado"}</button>
        ${next ? `<a class="boton secundario" href="#${next}">${h(B[next].cod)} · ${h(B[next].titulo)} →</a>` : `<a class="boton secundario" href="#inicio">Volver al mapa</a>`}
      </footer>`;
    const pintarTab = (k) => {
      guardar("tab." + id, k);
      app.querySelectorAll(".pestana").forEach((p) => { p.classList.toggle("activa", p.dataset.tab === k); p.setAttribute("aria-selected", p.dataset.tab === k); });
      $("#contenido-tab").innerHTML = TABS[k](b, id);
      enlazarTab(k, b, id);
    };
    app.querySelectorAll(".pestana").forEach((p) => p.addEventListener("click", () => pintarTab(p.dataset.tab)));
    app.querySelectorAll(".fase").forEach((f) => f.addEventListener("click", () => iniciarReloj(+f.dataset.min, `${b.cod} · ${f.dataset.fase}`)));
    $("#hecho").addEventListener("click", () => { marcarHecho(id, !hechos()[id]); vistaBloque(id); pintarLateral(id); });
    pintarTab(tab);
  }

  const tabla = (cab, filas) => `<div class="tabla-scroll"><table class="tabla"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c, i) => `<td>${i === 0 ? `<b>${c}</b>` : c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  const TABS = {
    entender(b) {
      const t = b.teoria;
      return `
        <section class="panel frase"><p class="antetitulo">En una frase</p><p class="frase-texto">${t.frase}</p></section>
        <section class="panel"><h2>Para qué sirve</h2><p>${t.problema}</p></section>
        <section class="panel"><h2>Cómo funciona por dentro</h2>
          <p class="ayuda">Avanza paso a paso y explica cada uno en voz alta antes de pasar al siguiente.</p>
          <ol class="recorrido" id="recorrido">${t.recorrido.map(([n, d], i) => `<li class="${i === 0 ? "visto actual" : ""}"><span class="rec-n">${i + 1}</span><div><b>${n}</b><p>${d}</p></div></li>`).join("")}</ol>
          <div class="acciones-recorrido"><button type="button" class="boton" id="rec-sig">Siguiente paso</button><button type="button" class="boton secundario" id="rec-todo">Ver todo</button><button type="button" class="boton secundario" id="rec-reset">Desde el principio</button></div>
        </section>
        <section class="panel"><h2>Las piezas</h2>${tabla(["Pieza", "Qué hace", "Lo que debes recordar"], t.piezas)}</section>
        <section class="panel"><h2>${h(t.ventajasTitulo || "Ventajas y alternativas")}</h2>${tabla(["Situación", "Usa", "Por qué"], t.ventajas)}</section>
        <section class="panel"><h2>Utilidades que conviene conocer</h2><ul class="lista-extra">${t.extra.map((x) => `<li>${x}</li>`).join("")}</ul></section>
        <section class="panel"><h2>Errores típicos</h2>${tabla(["Síntoma", "Causa", "Arreglo"], t.errores)}</section>
        <section class="panel experimento"><h2>Mini-experimento (2 min)</h2><p>${t.experimento}</p></section>`;
    },
    arrancar(b) {
      const a = b.arranque;
      return `
        <section class="panel"><h2>Las cuatro preguntas</h2><p class="ayuda">Contesta mentalmente cada una antes de mostrar la respuesta.</p>
          <div class="preguntas">${a.preguntas.map(([q, r]) => `<div class="pregunta"><b>${q}</b><button type="button" class="revelar">Mostrar respuesta</button><p class="respuesta" hidden>${r}</p></div>`).join("")}</div>
          <button type="button" class="boton secundario" id="revelar-todas">Mostrar todas</button></section>
        <section class="panel"><h2>Tu primera línea</h2><p>Escríbela ya, aunque sea provisional. Después compila: el error del compilador también es una pista.</p>${lineaCodigo(a.primera)}</section>
        ${b.archivos ? `<section class="panel"><h2>Archivos</h2><p class="ayuda">Pulsa una ruta para copiarla.</p><div class="rutas">${b.archivos.map(chipRuta).join("")}</div>
          <p>Los archivos de <code>inicio/</code> ya traen los pasos numerados en comentarios: escribe debajo de cada uno.</p></section>` : ""}`;
    },
    construir(b, id) {
      const marcados = leer("pasos." + id, {});
      const escalera = [];
      (b.pistas || []).forEach((p, i) => {
        if (i === 1 && b.ejemplo) escalera.push({ t: "Ejemplo hermano", ejemplo: true });
        escalera.push(p);
      });
      if (b.pistas && b.pistas.length < 2 && b.ejemplo) escalera.push({ t: "Ejemplo hermano", ejemplo: true });
      if (b.solucion) escalera.push({ t: "Solución del método", h: `Abre <button type="button" class="ruta" data-copiar-texto="autoestudio/${h(b.solucion)}">${h(b.solucion)}</button> (en <code>Autoestudio.Soluciones.sln</code>). Mira solo el método en el que estás, ciérralo y reescríbelo de memoria.` });
      const ej = b.ejemplo;
      const ejemploHtml = ej ? `<p>Mismo patrón con libros (<button type="button" class="ruta" data-copiar-texto="autoestudio/${h(ej.archivo)}">${h(ej.archivo)}</button>). Míralo, <b>ciérralo</b> y escribe tu versión.</p>
          ${bloqueCodigo(ej.code, ej.lang, ej.titulo)}${ej.code2 ? bloqueCodigo(ej.code2, "cs", "Code-behind") : ""}
          ${ej.mapa ? tabla(["En el ejemplo", "En tu ejercicio"], ej.mapa) : ""}` : "";
      return `
        <section class="panel"><h2>Pasos</h2><p class="ayuda">Marca cada paso al terminarlo. Ejecuta después de cada uno.</p>
          <ol class="pasos-lista marcable">${b.pasos.map((p, i) => `<li><label><input type="checkbox" id="paso-${id}-${i}" data-paso="${i}"${marcados[i] ? " checked" : ""}><span>${p}</span></label></li>`).join("")}</ol></section>
        ${escalera.length ? `<section class="panel"><h2>Escalera de ayuda</h2><p class="ayuda">Abre un peldaño solo si llevas 5 minutos atascado en el anterior.</p>
          <div class="escalera-pistas">${escalera.map((p, i) => `<details class="peldano"${i ? " data-bloqueado" : ""}><summary><span class="peldano-n">${i + 1}</span>${h(p.t)}</summary><div class="peldano-cuerpo">${p.ejemplo ? ejemploHtml : (p.h ? `<p>${p.h}</p>` : "") + (p.code ? bloqueCodigo(p.code, p.lang) : "")}</div></details>`).join("")}</div></section>` : ""}`;
    },
    comprobar(b, id) {
      const ok = leer("pruebas." + id, {});
      return `
        ${b.pruebas ? `<section class="panel"><h2>Pruebas</h2><p class="ayuda">Haz cada acción en la app y marca la fila solo si ocurre exactamente lo esperado.</p>
          <div class="tabla-scroll"><table class="tabla pruebas"><thead><tr><th></th><th>Acción</th><th>Debe ocurrir</th></tr></thead><tbody>
          ${b.pruebas.map(([a, e], i) => `<tr><td><input type="checkbox" id="prueba-${id}-${i}" data-prueba="${i}"${ok[i] ? " checked" : ""} aria-label="Prueba superada"></td><td>${a}</td><td>${e}</td></tr>`).join("")}</tbody></table></div>
          <p class="contador-pruebas" id="contador-pruebas"></p></section>` : ""}
        ${b.quiz ? `<section class="panel"><h2>Autoevaluación</h2><div class="quiz">${b.quiz.map((q, i) => `<fieldset class="pregunta-quiz" data-q="${i}"><legend>${i + 1}. ${q.q}</legend>
          ${q.ops.map((o, j) => `<label class="opcion"><input type="radio" name="q-${id}-${i}" value="${j}"><span>${o}</span></label>`).join("")}
          <p class="explicacion" hidden></p></fieldset>`).join("")}</div></section>` : ""}`;
    },
    repetir(b) {
      const r = b.repetir;
      return `
        <section class="panel"><h2>Repetición sin copiar</h2><p>${r.texto}</p></section>
        <section class="panel"><h2>Mini-ejercicios del taller</h2><p class="ayuda">Cada vez que abres uno se genera una variante distinta (otro modelo, otras páginas, otros nombres). Repite hasta que salga sin mirar.</p>
          <div class="tarjetas-drill">${r.drills.map((d) => `<a class="tarjeta-drill" href="#taller-${d}"><span class="tema">${h(TALLER.META[d])}</span><b>${h(TALLER.TITULOS[d])}</b><span class="reps">${leer("reps." + d, 0)} completados</span></a>`).join("")}</div>
          ${r.drills.length > 1 ? `<a class="boton" href="#serie-${b.cod.toLowerCase()}">Hacer la serie completa (${r.drills.length})</a>` : ""}</section>`;
    }
  };

  function enlazarTab(k, b, id) {
    const raiz = $("#contenido-tab");
    if (k === "entender") {
      const pasos = [...raiz.querySelectorAll("#recorrido li")];
      let i = 0;
      const pinta = () => pasos.forEach((p, j) => { p.classList.toggle("visto", j <= i); p.classList.toggle("actual", j === i); });
      $("#rec-sig").addEventListener("click", () => { i = Math.min(i + 1, pasos.length - 1); pinta(); });
      $("#rec-todo").addEventListener("click", () => { i = pasos.length - 1; pasos.forEach((p) => p.classList.add("visto")); pinta(); });
      $("#rec-reset").addEventListener("click", () => { i = 0; pinta(); });
    }
    if (k === "arrancar") {
      raiz.querySelectorAll(".revelar").forEach((bt) => bt.addEventListener("click", () => { bt.nextElementSibling.hidden = false; bt.hidden = true; }));
      $("#revelar-todas").addEventListener("click", () => raiz.querySelectorAll(".revelar").forEach((bt) => bt.click()));
    }
    if (k === "construir") {
      raiz.querySelectorAll("[data-paso]").forEach((cb) => cb.addEventListener("change", () => { const m = leer("pasos." + id, {}); m[cb.dataset.paso] = cb.checked; guardar("pasos." + id, m); }));
      const peldanos = [...raiz.querySelectorAll(".peldano")];
      peldanos.forEach((d, i) => d.addEventListener("toggle", () => { if (d.open && peldanos[i + 1]) peldanos[i + 1].removeAttribute("data-bloqueado"); }));
      peldanos.forEach((d) => d.querySelector("summary").addEventListener("click", (e) => { if (d.hasAttribute("data-bloqueado")) { e.preventDefault(); d.classList.add("aviso"); setTimeout(() => d.classList.remove("aviso"), 900); } }));
    }
    if (k === "comprobar") {
      const contar = () => { const c = $("#contador-pruebas"); if (c) { const m = leer("pruebas." + id, {}); const n = Object.values(m).filter(Boolean).length; c.textContent = `${n} de ${b.pruebas.length} pruebas superadas${n === b.pruebas.length ? ". Bloque comprobado." : ""}`; } };
      raiz.querySelectorAll("[data-prueba]").forEach((cb) => cb.addEventListener("change", () => { const m = leer("pruebas." + id, {}); m[cb.dataset.prueba] = cb.checked; guardar("pruebas." + id, m); contar(); }));
      contar();
      raiz.querySelectorAll(".pregunta-quiz").forEach((fs) => {
        const q = b.quiz[+fs.dataset.q];
        fs.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
          const bien = +inp.value === q.ok;
          fs.querySelectorAll(".opcion").forEach((l, j) => { l.classList.toggle("correcta", j === q.ok); l.classList.toggle("incorrecta", j === +inp.value && !bien); });
          const p = fs.querySelector(".explicacion"); p.hidden = false; p.innerHTML = `<b>${bien ? "Correcto." : "No."}</b> ${q.exp}`; p.className = "explicacion " + (bien ? "ok" : "mal");
        }));
      });
    }
  }

  // ---------- vista: taller ----------
  let serie = null; // { titulo, ids, i }
  function idsSerie(clave) {
    const s = GUIA.sesiones.find((x) => x.id === clave);
    if (s) { const it = s.items.find((x) => x.tipo === "taller"); return it ? { titulo: it.titulo, ids: it.drills, texto: it.texto } : null; }
    const b = Object.values(B).find((x) => x.cod.toLowerCase() === clave);
    return b ? { titulo: `Repetición de ${b.cod} · ${b.titulo}`, ids: b.repetir.drills, texto: b.repetir.texto } : null;
  }
  function vistaTaller(drillId) {
    const temas = {};
    Object.keys(TALLER.G).forEach((d) => (temas[TALLER.META[d]] = temas[TALLER.META[d]] || []).push(d));
    const lista = Object.entries(temas).map(([t, ids]) => `<div class="grupo-drill"><h3>${h(t)}</h3>${ids.map((d) => `<a class="item-drill${d === drillId ? " actual" : ""}" href="#taller-${d}"><span>${h(TALLER.TITULOS[d])}</span><span class="reps">${leer("reps." + d, 0)}</span></a>`).join("")}</div>`).join("");
    const enSerie = serie && drillId && serie.ids.includes(drillId);
    if (enSerie) serie.i = serie.ids.indexOf(drillId);
    else if (drillId) serie = null;
    app.innerHTML = `
      <section class="cabecera-bloque"><p class="antetitulo">Taller de repetición</p><h1>${enSerie ? h(serie.titulo) : "Mini-ejercicios con variantes"}</h1>
        <p class="lead">${enSerie && serie.texto ? h(serie.texto) : "Escribe la respuesta en el recuadro y pulsa Comprobar. La corrección busca las piezas clave del patrón; no sustituye al compilador, pero detecta lo que falta. «Otra variante» cambia modelo y nombres para que repitas sin memorizar."}</p>
        ${enSerie ? `<div class="serie">${serie.ids.map((d, i) => `<a class="serie-paso${i === serie.i ? " actual" : ""}${i < serie.i ? " hecho" : ""}" href="#taller-${d}">${i + 1}. ${h(TALLER.TITULOS[d])}</a>`).join("")}</div>` : ""}
      </section>
      <div class="taller">
        <aside class="taller-lista" aria-label="Mini-ejercicios">${lista}</aside>
        <section class="taller-zona" id="zona-drill">${drillId ? "" : `<div class="panel vacio"><h2>Elige un mini-ejercicio</h2><p>Empieza por los de <b>Navegación y menús</b> si quieres practicar AppShell, TabBar, ToolbarItems y la barra de menús. Cada uno lleva entre 1 y 3 minutos.</p></div>`}</section>
      </div>`;
    if (drillId) pintarDrill(drillId);
  }
  function pintarDrill(id) {
    const d = TALLER.generar(id);
    const zona = $("#zona-drill");
    const sig = serie && serie.ids[serie.i + 1];
    zona.innerHTML = `
      <div class="panel drill">
        <p class="antetitulo">${h(d.tema)} · ${d.lang === "xml" ? "XAML" : "C#"} · ${leer("reps." + id, 0)} completados</p>
        <h2>${h(d.titulo)}</h2>
        <p class="enunciado">${d.enunciado}</p>
        <label class="etiqueta-editor" for="editor">Tu respuesta</label>
        <textarea id="editor" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${d.lang === "xml" ? "<!-- escribe aquí el XAML -->" : "// escribe aquí el C#"}"></textarea>
        <div class="acciones-drill">
          <button type="button" class="boton" id="comprobar">Comprobar</button>
          <button type="button" class="boton secundario" id="otra">Otra variante</button>
          <button type="button" class="boton secundario" id="ver">Ver solución</button>
          ${sig ? `<a class="boton secundario" href="#taller-${sig}">Siguiente de la serie →</a>` : ""}
        </div>
        <ul class="criterios" id="criterios"></ul>
        <div id="solucion" hidden></div>
      </div>`;
    const ed = $("#editor");
    ed.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); const s = ed.selectionStart; ed.setRangeText("    ", s, ed.selectionEnd, "end"); }
    });
    let contado = false;
    $("#comprobar").addEventListener("click", () => {
      const codigo = ed.value;
      const ul = $("#criterios");
      if (!codigo.trim()) { ul.innerHTML = `<li class="mal">Escribe tu respuesta antes de comprobar.</li>`; return; }
      const res = TALLER.comprobar(d, codigo);
      const n = res.filter((x) => x.ok).length;
      ul.innerHTML = `<li class="resumen ${n === res.length ? "ok" : ""}">${n} de ${res.length} criterios${n === res.length ? ": todo correcto." : "."}</li>` + res.map((x) => `<li class="${x.ok ? "ok" : "mal"}"><span aria-hidden="true">${x.ok ? "✓" : "✗"}</span> ${h(x.txt)}</li>`).join("");
      if (n === res.length && !contado) { contado = true; guardar("reps." + id, leer("reps." + id, 0) + 1); }
    });
    $("#otra").addEventListener("click", () => pintarDrill(id));
    $("#ver").addEventListener("click", () => { const s = $("#solucion"); s.hidden = !s.hidden; s.innerHTML = bloqueCodigo(d.solucion, d.lang, "Una solución posible"); $("#ver").textContent = s.hidden ? "Ver solución" : "Ocultar solución"; });
  }

  // ---------- vista: chuleta ----------
  function vistaChuleta() {
    app.innerHTML = `
      <section class="cabecera-bloque"><p class="antetitulo">Referencia rápida</p><h1>Chuleta de patrones</h1>
        <p class="lead">Los fragmentos que más vas a escribir. Escribe para filtrar (por ejemplo «menu», «json», «selección»).</p>
        <label class="filtro"><span>Filtrar</span><input type="search" id="filtro" autocomplete="off" placeholder="toolbar, linq, estilos…"></label></section>
      <div class="chuleta" id="chuleta">${GUIA.chuleta.map((x, i) => `<div class="ficha" data-i="${i}">${bloqueCodigo(x.code, x.lang, x.t)}</div>`).join("")}</div>`;
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    $("#filtro").addEventListener("input", (e) => {
      const q = norm(e.target.value.trim());
      app.querySelectorAll(".ficha").forEach((f) => { const x = GUIA.chuleta[+f.dataset.i]; f.hidden = q.length > 0 && !norm(x.t + " " + x.tags + " " + x.code).includes(q); });
    });
  }

  // ---------- copiar ----------
  document.addEventListener("click", (e) => {
    const bt = e.target.closest("[data-copiar], [data-copiar-texto]");
    if (!bt) return;
    const texto = bt.hasAttribute("data-copiar") ? bt.parentElement.querySelector("pre").innerText : bt.dataset.copiarTexto;
    const ok = () => { const t = bt.textContent; bt.textContent = "Copiado"; bt.classList.add("copiado"); setTimeout(() => { bt.textContent = t; bt.classList.remove("copiado"); }, 1200); };
    const fallo = () => { const sel = getSelection(); const r = document.createRange(); r.selectNodeContents(bt.hasAttribute("data-copiar") ? bt.parentElement.querySelector("pre") : bt); sel.removeAllRanges(); sel.addRange(r); };
    try { navigator.clipboard.writeText(texto).then(ok, fallo); } catch { fallo(); }
  });

  // ---------- router ----------
  function render() {
    const hash = (location.hash || "#inicio").slice(1);
    let actual = hash;
    if (B[hash]) vistaBloque(hash);
    else if (hash === "taller") vistaTaller(null);
    else if (hash.startsWith("taller-") && TALLER.G[hash.slice(7)]) { actual = "taller"; vistaTaller(hash.slice(7)); }
    else if (hash.startsWith("serie-")) {
      const s = idsSerie(hash.slice(6));
      if (s) { serie = { ...s, i: 0 }; actual = "taller"; history.replaceState(null, "", "#taller-" + s.ids[0]); vistaTaller(s.ids[0]); }
      else { actual = "inicio"; vistaInicio(); }
    }
    else if (hash === "chuleta") vistaChuleta();
    else if (hash === "metodo") vistaMetodo();
    else { actual = "inicio"; vistaInicio(); }
    pintarLateral(actual);
    $("#menu-movil").value = actual;
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  // selector para pantallas estrechas
  $("#menu-movil").innerHTML = `<option value="inicio">Mapa de las 8 horas</option>` + GUIA.sesiones.map((s) => `<optgroup label="${h(s.titulo)}">${s.items.filter((i) => i.tipo === "bloque").map((i) => `<option value="${i.id}">${h(B[i.id].cod)} · ${h(B[i.id].titulo)}</option>`).join("")}</optgroup>`).join("") + `<option value="taller">Taller de repetición</option><option value="chuleta">Chuleta</option><option value="metodo">Cómo arrancar</option>`;
  $("#menu-movil").addEventListener("change", (e) => { location.hash = e.target.value; });
  window.addEventListener("hashchange", render);
  render();
})();
