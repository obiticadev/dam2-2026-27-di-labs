/* Referencia HTML del día 8 (TienDaApp), no solución MAUI. Datos: los tres clientes de datosClientes.txt del aula.
   El «disco» es localStorage con claves master-d08-modulo/…, separadas de las del marco. Recargar = reabrir la app:
   se vuelve a leer el archivo; lo que no se guardó con «Guardar clientes» se pierde (DT5 del README). */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const PREFIJO = 'master-d08-modulo/', ARCHIVO = 'datosClientes.txt', INSTALADA = '.instalada';
  const ORIGINAL = 'Luis#Fernandez Alcaraz#Madrid#lfa@pmail.com#Elegante#True\n' +
    'Maria#Huerta Perines#Ceuta#mhp@yaju.es#Simpatica y alta#False\n' +
    'Bermudo#Kilom Poope#Madrid#bkp@reko.ism#muy joven#True\n';
  const disco = {
    leer: n => { try { return localStorage.getItem(PREFIJO + n); } catch (_) { return null; } },
    escribir: (n, t) => { try { localStorage.setItem(PREFIJO + n, t); } catch (_) { /* sin almacenamiento */ } },
    borrar: n => { try { localStorage.removeItem(PREFIJO + n); } catch (_) { /* idem */ } },
  };
  const conAmpliaciones = () => document.body.classList.contains('con-ampliaciones');

  // ---------- Arranque: la primera vez se «copia» el archivo del paquete; después se lee ----------
  if (disco.leer(INSTALADA) === null) { disco.escribir(ARCHIVO, ORIGINAL); disco.escribir(INSTALADA, '1'); }
  function leerArchivo() {
    const texto = disco.leer(ARCHIVO);
    if (texto === null) return []; // archivo inexistente: sin clientes (DT6)
    return texto.split(/\r?\n/).map(l => l.split('#'))
      .filter(c => c.length === 6 && /^(true|false)$/i.test(c[5].trim())) // líneas mal formadas: se ignoran
      .map(([nombre, apellidos, ciudad, correo, comentarios, vip]) =>
        ({ nombre, apellidos, ciudad, correo, comentarios, vip: vip.trim().toLowerCase() === 'true' }));
  }
  const clientes = leerArchivo();
  const comparar = (a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' });
  const ordenados = lista => [...lista].sort((a, b) => comparar(a.apellidos, b.apellidos) || comparar(a.nombre, b.nombre));
  const mismoCorreo = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

  // ---------- Pestañas (TabBar): en Windows, bajo la barra de cada página ----------
  const PESTANAS = [['bienvenida', 'Bienvenida'], ['altas', 'Altas'], ['lista', 'Consulta Lista'], ['individual', 'Consulta individual con búsqueda']];
  document.querySelectorAll('[data-pestanas]').forEach(nav => PESTANAS.forEach(([id, texto]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'm-nav-item'; b.dataset.tab = id; b.textContent = texto;
    b.addEventListener('click', () => Marco.ir(id));
    nav.append(b);
  }));

  // ---------- Bienvenida: reloj en tiempo real mientras la página está visible ----------
  const dos = n => String(n).padStart(2, '0');
  const fechaHora = d => `${dos(d.getDate())}/${dos(d.getMonth() + 1)}/${d.getFullYear()} ${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`;
  let reloj = 0;
  const pintarReloj = () => { el('reloj').textContent = fechaHora(new Date()); };
  function relojActivo(activo) {
    clearInterval(reloj); reloj = 0;
    if (activo) { pintarReloj(); reloj = setInterval(pintarReloj, 1000); }
  }

  // ---------- Altas ----------
  const CAMPOS = ['nombre', 'apellidos', 'ciudad', 'correo', 'comentarios'];
  let seleccionado = null, ocupado = false;
  function pintarAltas() {
    const lista = ordenados(clientes);
    el('altas-lista').replaceChildren(...lista.map(c => {
      const fila = document.createElement('div');
      fila.className = 'm-item' + (c === seleccionado ? ' seleccionado' : '');
      fila.setAttribute('role', 'option'); fila.tabIndex = 0;
      fila.setAttribute('aria-selected', c === seleccionado);
      fila.textContent = `${c.apellidos} ${c.nombre}`;
      const elegir = () => { seleccionado = c; cargarFormulario(c); pintarAltas(); el('altas-lista').querySelector('.seleccionado')?.focus(); };
      fila.addEventListener('click', elegir);
      fila.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
      return fila;
    }));
    el('altas-vacio').hidden = lista.length > 0;
  }
  function cargarFormulario(c) {
    CAMPOS.forEach(k => { el(`alta-${k}`).value = c[k]; });
    el('alta-vip').checked = c.vip;
  }
  function limpiarFormulario() {
    CAMPOS.forEach(k => { el(`alta-${k}`).value = ''; });
    el('alta-vip').checked = false; seleccionado = null;
  }
  function leerFormulario() {
    const datos = Object.fromEntries(CAMPOS.map(k => [k, el(`alta-${k}`).value.trim()]));
    datos.vip = el('alta-vip').checked;
    return datos;
  }
  function validar(d) {
    if (CAMPOS.some(k => !d[k])) return 'Todos los campos deben estar llenos.';
    if (CAMPOS.some(k => d[k].includes('#'))) return 'Los campos no pueden contener el carácter #.';
    return '';
  }
  async function accion(fn) { // un solo diálogo aunque se pulse dos veces
    if (ocupado) return;
    ocupado = true;
    try { await fn(); } finally { ocupado = false; }
  }
  el('anadir').addEventListener('click', () => accion(async () => {
    const d = leerFormulario(), error = validar(d);
    if (error) return Marco.alerta('Error', error, 'OK');
    if (clientes.some(c => mismoCorreo(c.correo, d.correo))) return Marco.alerta('Error', 'El cliente ya existe.', 'OK');
    clientes.push(d); limpiarFormulario(); pintarAltas();
  }));
  el('modificar').addEventListener('click', () => accion(async () => {
    if (!seleccionado) return Marco.alerta('Error', 'Debe seleccionar un cliente para modificar.', 'OK');
    const d = leerFormulario(), error = validar(d);
    if (error) return Marco.alerta('Error', error, 'OK');
    if (clientes.some(c => c !== seleccionado && mismoCorreo(c.correo, d.correo))) return Marco.alerta('Error', 'El cliente ya existe.', 'OK');
    Object.assign(seleccionado, d); limpiarFormulario(); pintarAltas();
  }));
  el('borrar').addEventListener('click', () => accion(async () => {
    if (!seleccionado) return Marco.alerta('Error', 'Debe seleccionar un cliente para borrar.', 'OK');
    const cliente = seleccionado;
    // Ampliación: confirmar antes de borrar (DisplayAlert con dos botones).
    if (conAmpliaciones() && !await Marco.alerta('Confirmar', `¿Borrar a ${cliente.nombre} ${cliente.apellidos}?`, 'Sí, borrar', 'Cancelar')) return;
    clientes.splice(clientes.indexOf(cliente), 1);
    limpiarFormulario(); pintarAltas();
    await Marco.alerta('Éxito', 'Cliente borrado correctamente.', 'OK');
  }));
  el('limpiar').addEventListener('click', () => { limpiarFormulario(); pintarAltas(); });
  el('guardar').addEventListener('click', () => accion(async () => {
    const lineas = clientes.map(c => [c.nombre, c.apellidos, c.ciudad, c.correo, c.comentarios, c.vip ? 'True' : 'False'].join('#'));
    disco.escribir(ARCHIVO, lineas.map(l => l + '\n').join(''));
    pintarSimulador();
    await Marco.alerta('Éxito', 'Clientes guardados en datosClientes.txt.', 'OK');
  }));

  // ---------- Consulta Lista: dos Pickers combinables y columnas ordenadas ----------
  function pintarCiudades() {
    const picker = el('lista-ciudad'), elegida = picker.value;
    const ciudades = [...new Set(clientes.map(c => c.ciudad))]; // Distinct, en orden de aparición (DT7)
    picker.replaceChildren(...['Todas', ...ciudades].map(c => new Option(c, c)));
    picker.value = ciudades.includes(elegida) ? elegida : 'Todas';
  }
  function pintarLista() {
    const ciudad = el('lista-ciudad').value, tipo = el('lista-tipo').value;
    const lista = ordenados(clientes).filter(c => (ciudad === 'Todas' || c.ciudad === ciudad) &&
      (tipo === 'Todos' || (tipo === 'VIP') === c.vip));
    el('lista-filas').replaceChildren(...lista.map(c => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-columnas'; fila.setAttribute('role', 'row');
      [c.apellidos, c.nombre, c.ciudad, c.correo, c.comentarios, c.vip ? 'Sí' : 'No'].forEach(t => {
        const celda = document.createElement('span'); celda.setAttribute('role', 'cell'); celda.textContent = t; fila.append(celda);
      });
      return fila;
    }));
    el('lista-vacio').hidden = lista.length > 0;
    el('lista-vacio').textContent = clientes.length ? 'Ningún cliente coincide con los filtros.' : 'No hay clientes.';
  }
  el('lista-ciudad').addEventListener('change', pintarLista); // SelectedIndexChanged
  el('lista-tipo').addEventListener('change', pintarLista);

  // ---------- Consulta individual: búsqueda en tiempo real y Anterior/Siguiente ----------
  const SVG = 'http://www.w3.org/2000/svg';
  function estrella(vip) {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'm-estrella');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', vip ? 'Cliente VIP' : 'Cliente no VIP');
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', 'M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z');
    p.setAttribute('fill', vip ? 'var(--estrella)' : 'var(--estrella-no)');
    svg.append(p);
    return svg;
  }
  let encontrados = [], indice = -1;
  function buscar() {
    const texto = el('buscar').value.trim().toLowerCase();
    encontrados = ordenados(clientes).filter(c => !texto ||
      [c.nombre, c.apellidos, c.ciudad, c.correo].some(v => v.toLowerCase().includes(texto)));
    indice = encontrados.length ? 0 : -1; // al cargar o filtrar, el primero (R23)
    pintarIndividual();
  }
  function pintarIndividual() {
    el('individual-lista').replaceChildren(...encontrados.map((c, i) => {
      const tarjeta = document.createElement('div');
      tarjeta.className = 'm-item m-tarjeta' + (i === indice ? ' seleccionado' : '');
      tarjeta.setAttribute('role', 'option'); tarjeta.tabIndex = 0;
      tarjeta.setAttribute('aria-selected', i === indice);
      const linea = (texto, clase) => { const s = document.createElement('span'); s.textContent = texto; if (clase) s.className = clase; return s; };
      const nombre = document.createElement('strong'); nombre.textContent = c.nombre;
      tarjeta.append(estrella(c.vip), nombre, linea(c.apellidos, 'm-apellidos'), linea(c.ciudad), linea(c.correo));
      const elegir = () => { indice = i; pintarIndividual(); };
      tarjeta.addEventListener('click', elegir);
      tarjeta.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); } });
      return tarjeta;
    }));
    el('anterior').disabled = indice <= 0;
    el('siguiente').disabled = indice < 0 || indice >= encontrados.length - 1;
    el('individual-vacio').hidden = encontrados.length > 0;
    el('individual-vacio').textContent = clientes.length ? 'Ningún cliente coincide con la búsqueda.' : 'No hay clientes.';
  }
  el('buscar').addEventListener('input', buscar); // TextChanged
  el('anterior').addEventListener('click', () => { if (indice > 0) { indice--; pintarIndividual(); } });
  el('siguiente').addEventListener('click', () => { if (indice < encontrados.length - 1) { indice++; pintarIndividual(); } });

  // ---------- Simulador del archivo (solo HTML) ----------
  function pintarSimulador() {
    const texto = disco.leer(ARCHIVO);
    el('sim-archivo').value = texto === null ? '(el archivo no existe)' : texto;
  }
  el('sim-restaurar').addEventListener('click', () => {
    disco.escribir(ARCHIVO, ORIGINAL); pintarSimulador();
    el('sim-estado').textContent = 'Archivo restaurado con los tres clientes del aula. Recarga la página para que la app lo lea al arrancar.';
  });
  el('sim-borrar').addEventListener('click', () => {
    disco.borrar(ARCHIVO); pintarSimulador();
    el('sim-estado').textContent = 'Archivo borrado. Al recargar, la app arrancará sin clientes.';
  });

  // ---------- OnAppearing de cada página ----------
  document.addEventListener('marco:pantalla', e => {
    const id = e.detail.id;
    document.querySelectorAll('[data-tab]').forEach(b => {
      const on = b.dataset.tab === id;
      b.classList.toggle('seleccionado', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    relojActivo(id === 'bienvenida');
    if (id === 'altas') pintarAltas();
    if (id === 'lista') { pintarCiudades(); pintarLista(); }
    if (id === 'individual') buscar();
    if (id === 'simulador') { pintarSimulador(); el('sim-estado').textContent = ''; }
  });
  pintarAltas(); pintarCiudades(); pintarLista(); buscar(); pintarSimulador();
})();
