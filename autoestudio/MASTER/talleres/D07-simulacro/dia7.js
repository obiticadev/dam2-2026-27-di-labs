/* Simulacro D07 · referencia HTML del enunciado, no solución MAUI. Datos ficticios.
   El «disco» es localStorage con claves master-d07-modulo/…, separadas de la del interruptor del marco.
   Recargar = cerrar y abrir la app. Al arrancar se carga; solo Guardar escribe los datos; las preferencias, al momento.
   Carga atómica (vacío o corrupto: no se aplica nada ni se toca el archivo), siguiente id desde el máximo
   y la práctica guarda solo alumnoId: borrar un alumno borra sus prácticas. Mismas reglas que D06. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const error = (id, mensaje = '') => { el(id).textContent = mensaje; el(id).hidden = !mensaje; };
  const dos = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const es = f => f.slice(0, 10).split('-').reverse().join('/');
  const decimal = n => n.toFixed(1).replace('.', ',');
  const plural = (n, una, varias) => `${n} ${n === 1 ? una : varias}`;
  const ahora = () => { const d = new Date(); return `${iso(d)}T${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`; };
  const media = lista => lista.reduce((s, p) => s + p.valoracion, 0) / lista.length; // solo con elementos
  const PASO = 0.5, HORAS_MIN = 0.5, HORAS_MAX = 4, HORAS = 1, VALORACION = 5, DIAS_ATRAS = 30;

  let alumnos = [], practicas = [], siguienteId = 1, siguientePractica = 1, guardada = '';
  let seleccionado = null, rutaId = null, actual = null, origen = null, tabActual = 'alumnos';
  let editId = null, pendienteEdicion = null, fotoBorrador = '', revisionFoto = 0, ocupado = false, visita = 0, horas = HORAS;
  const buscar = id => alumnos.find(a => a.id === id);
  const practicasDe = id => practicas.filter(p => p.alumnoId === id);
  const premiumAColor = premium => (premium ? '#B8860B' : '#808080');

  // ---------- Disco simulado ----------
  const PREFIJO = 'master-d07-modulo/';
  const disco = {
    leer: n => localStorage.getItem(PREFIJO + n),
    escribir: (n, t) => localStorage.setItem(PREFIJO + n, t),
    borrar: n => localStorage.removeItem(PREFIJO + n),
  };
  const preferencia = {
    get: (c, d) => disco.leer(`pref/${c}`) ?? d,
    set: (c, v) => disco.escribir(`pref/${c}`, String(v)),
    remove: c => disco.borrar(`pref/${c}`),
  };
  const pascal = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k[0].toUpperCase() + k.slice(1), v]));
  const camel = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k[0].toLowerCase() + k.slice(1), v]));
  function leerLista(nombre) { // null si el archivo no existe
    const texto = disco.leer(nombre);
    if (texto === null) return null;
    if (!texto.trim()) throw new Error(`${nombre} está vacío`);
    let lista;
    try { lista = JSON.parse(texto); } catch (_) { throw new Error(`${nombre} no es JSON válido`); }
    if (lista !== null && (!Array.isArray(lista) || lista.some(x => !x || typeof x !== 'object')))
      throw new Error(`${nombre} no es JSON válido para una lista`);
    return (lista ?? []).map(camel);
  }
  async function cargarArchivos() {
    await Promise.resolve(); // nada se aplica hasta leer los dos archivos
    const a = leerLista('alumnos.json'), p = leerLista('practicas.json');
    if (a === null && p === null) return null;
    const lista = a ?? [];
    return { alumnos: lista, practicas: (p ?? []).map(x => ({ ...x, fecha: String(x.fecha).slice(0, 10) })).filter(x => lista.some(al => al.id === x.alumnoId)) };
  }
  const siguiente = lista => (lista.length ? Math.max(...lista.map(x => x.id)) + 1 : 1);
  const instantanea = () => JSON.stringify([alumnos, practicas]);
  const resumenCarga = () => `${plural(alumnos.length, 'alumno', 'alumnos')} y ${plural(practicas.length, 'práctica', 'prácticas')}`;
  const mensajeCarga = e => `No se pudo cargar: ${e.message}. Se conservan los datos actuales y el archivo no se toca.`;
  function aplicar(datos) {
    alumnos = datos.alumnos; practicas = datos.practicas;
    siguienteId = siguiente(alumnos); siguientePractica = siguiente(practicas);
    if (!buscar(seleccionado)) seleccionado = null;
    if (!buscar(rutaId)) rutaId = null;
    guardada = instantanea();
  }

  // ---------- Shell: flyout (Escuela, Datos), pestañas, ruta de la ficha y modal ----------
  const PESTANA = { alumnos: 'alumnos', ficha: 'alumnos', registrar: 'registrar', practicas: 'practicas' };
  function marcar(selector, activo) {
    document.querySelectorAll(selector).forEach(b => {
      const on = activo(b); b.classList.toggle('seleccionado', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  document.addEventListener('marco:pantalla', e => {
    const id = e.detail.id;
    visita++;
    if (id === 'alumno' && actual !== 'alumno') origen = actual;
    if (id === 'alumnos') rutaId = null; // volver a la raíz vacía la pila
    actual = id;
    const tab = PESTANA[id];
    if (tab) tabActual = tab;
    el('flyout').hidden = id === 'alumno';
    document.querySelector('#pestanas > .m-nav').hidden = !tab;
    marcar('[data-tab]', b => b.dataset.tab === tab);
    marcar('[data-flyout]', b => b.dataset.flyout === (tab || id === 'alumno' ? 'escuela' : id));
    if (id === 'alumno') prepararModal(); else { editId = null; fotoBorrador = ''; revisionFoto++; }
    if (id === 'ficha') pintarFicha();
    if (id === 'registrar') rellenar(el('reg-alumno'));
    if (id === 'practicas') pintarPracticas();
    if (id === 'datos') pintarDatos();
    if (id === 'archivos') pintarArchivos();
  });
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.tab)));
  document.querySelectorAll('[data-flyout]').forEach(b => b.addEventListener('click', () =>
    Marco.ir(b.dataset.flyout === 'escuela' ? (tabActual === 'alumnos' && rutaId ? 'ficha' : tabActual) : b.dataset.flyout)));
  el('hamburguesa').addEventListener('click', () => {
    const plegado = el('shell').classList.toggle('plegado');
    el('hamburguesa').setAttribute('aria-expanded', !plegado);
  });
  el('menu-acerca').addEventListener('click', () =>
    Marco.alerta('Acerca de', 'Escuela de Música Allegro. Gestión de alumnos y de sus prácticas diarias.', 'OK'));
  document.querySelector('.m-atras').addEventListener('click', () => Marco.ir('alumnos'));
  const irRuta = id => { if (buscar(id)) { rutaId = id; Marco.ir('ficha'); } };
  const cerrarModal = () => Marco.ir(origen || 'alumnos');
  el('nuevo-alumno').addEventListener('click', () => { pendienteEdicion = null; Marco.ir('alumno'); });
  el('editar').addEventListener('click', () => { pendienteEdicion = seleccionado; Marco.ir('alumno'); });


  // ---------- Alumnos: lista, selección, doble toque, borrar ----------
  const ampliado = () => document.body.classList.contains('con-ampliaciones'); // versión profesional opcional (B19)
  function deslizar(fila, abrir) { // una sola fila abierta a la vez
    el('lista-alumnos').querySelectorAll('.m-item.abierta').forEach(f => f.classList.remove('abierta'));
    fila.classList.toggle('abierta', abrir);
  }
  function pintarAlumnos() {
    el('lista-alumnos').replaceChildren(...alumnos.map(a => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-socio'; fila.dataset.id = a.id; fila.tabIndex = 0; fila.setAttribute('role', 'option');
      fila.style.borderColor = premiumAColor(a.premium);
      if (a.foto) { const f = document.createElement('img'); f.className = 'm-imagen m-miniatura'; f.alt = ''; f.src = a.foto; fila.append(f); }
      const texto = document.createElement('div');
      const linea = document.createElement('p'); linea.className = 'm-label';
      const b = document.createElement('strong'); b.textContent = a.nombre;
      linea.append(b, ` · ${a.instrumento} · ${a.edad} años`);
      const premium = document.createElement('p'); premium.className = 'm-label vip-etiqueta'; premium.textContent = 'Premium'; premium.hidden = !a.premium;
      texto.append(linea, premium); fila.append(texto);
      fila.addEventListener('click', () => seleccionar(a.id));
      fila.addEventListener('dblclick', () => { seleccionar(a.id); irRuta(a.id); });
      // Ampliación: deslizar hacia la izquierda muestra Editar y Borrar, que pulsan los mismos botones de la página.
      const swipe = document.createElement('div'); swipe.className = 'm-swipe';
      [['Editar', 'editar'], ['Borrar', 'borrar']].forEach(([texto, id]) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = texto; b.className = `m-swipe-${id}`;
        b.addEventListener('click', e => { e.stopPropagation(); deslizar(fila, false); seleccionar(a.id); el(id).click(); });
        b.addEventListener('dblclick', e => e.stopPropagation());
        swipe.append(b);
      });
      fila.append(swipe);
      let x0 = null;
      fila.addEventListener('pointerdown', e => {
        x0 = e.clientX; // capturar: el arrastre puede terminar fuera de la fila
        if (ampliado() && !e.target.closest('button')) fila.setPointerCapture(e.pointerId);
      });
      fila.addEventListener('pointerup', e => {
        if (x0 !== null && ampliado() && Math.abs(e.clientX - x0) > 40) deslizar(fila, e.clientX < x0);
        x0 = null;
      });
      fila.addEventListener('keydown', e => {
        if (e.target === fila && e.key === ' ') { e.preventDefault(); seleccionar(a.id); }
        else if (e.target === fila && e.key === 'Enter') { e.preventDefault(); seleccionar(a.id); irRuta(a.id); }
        else if (e.target === fila && e.key === 'ArrowLeft' && ampliado()) { e.preventDefault(); deslizar(fila, true); swipe.firstChild.focus(); }
        else if (fila.classList.contains('abierta') && (e.key === 'ArrowRight' || e.key === 'Escape')) {
          e.preventDefault(); e.stopPropagation(); deslizar(fila, false); fila.focus();
        }
      });
      return fila;
    }));
    el('vacio-alumnos').hidden = alumnos.length > 0;
    seleccionar(seleccionado);
  }
  function seleccionar(id) {
    seleccionado = buscar(id)?.id ?? null;
    el('lista-alumnos').querySelectorAll('.m-item').forEach(f => {
      const on = Number(f.dataset.id) === seleccionado; f.classList.toggle('seleccionado', on); f.setAttribute('aria-selected', on);
    });
    el('seleccion').textContent = seleccionado ? `Seleccionado: ${buscar(seleccionado).nombre}.` : 'Ningún alumno seleccionado.';
    el('editar').disabled = el('borrar').disabled = !seleccionado;
  }
  el('borrar').addEventListener('click', async () => {
    const a = buscar(seleccionado);
    if (!a || ocupado) return;
    const n = practicasDe(a.id).length;
    ocupado = true;
    let ok;
    try {
      ok = await Marco.alerta('Borrar alumno', `¿Borrar a ${a.nombre}? ${n ? `También se borrarán sus ${plural(n, 'práctica', 'prácticas')}.` : 'No tiene prácticas.'}`, 'Sí, borrar', 'Cancelar');
    } finally { ocupado = false; }
    if (!ok || !buscar(a.id)) return;
    alumnos = alumnos.filter(x => x.id !== a.id); practicas = practicas.filter(p => p.alumnoId !== a.id);
    if (preferencia.get('filtroAlumno', null) === String(a.id)) preferencia.remove('filtroAlumno');
    if (rutaId === a.id) rutaId = null;
    seleccionado = null;
    el('alumnos-estado').textContent = `Alumno borrado: ${a.nombre}.`;
    repintar();
  });

  // ---------- Modal Alumno: alta y edición ----------
  const estadoNombre = () => { // ampliación: estados propios Valido/Invalido con GoToState desde TextChanged
    const campo = el('nombre'), n = campo.value.trim().length;
    if (ampliado()) { campo.dataset.estado = n > 0 && n <= 40 ? 'valido' : 'invalido'; campo.setAttribute('aria-invalid', n === 0 || n > 40); }
    else { delete campo.dataset.estado; campo.removeAttribute('aria-invalid'); }
  };
  el('nombre').addEventListener('input', estadoNombre);
  new MutationObserver(estadoNombre).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  function validar(nombre, edad, instrumento, id) {
    if (!nombre) return 'Escribe el nombre del alumno.';
    if (!/^[+-]?\d+$/.test(edad) || Number(edad) < 6 || Number(edad) > 90) return 'La edad debe ser un número entero entre 6 y 90 años.';
    if (!instrumento) return 'Elige un instrumento.';
    if (alumnos.some(a => a.id !== id && a.nombre.toLowerCase() === nombre.toLowerCase())) return 'Ya existe un alumno con ese nombre.';
    return '';
  }
  function pintarFotoPrevia() {
    el('foto-previa').hidden = !fotoBorrador; el('sin-foto').hidden = !!fotoBorrador;
    if (fotoBorrador) el('foto-previa').src = fotoBorrador; else el('foto-previa').removeAttribute('src');
  }
  function prepararModal() {
    editId = buscar(pendienteEdicion)?.id ?? null; pendienteEdicion = null;
    const a = buscar(editId);
    el('modal-titulo').textContent = a ? 'Editar alumno' : 'Nuevo alumno';
    el('nombre').value = a?.nombre ?? ''; el('edad').value = a ? String(a.edad) : '';
    el('instrumento').value = a?.instrumento ?? ''; el('premium').checked = !!a?.premium;
    fotoBorrador = a?.foto ?? ''; revisionFoto++; pintarFotoPrevia(); estadoNombre();
    error('error'); el('guardar').disabled = false;
  }
  el('guardar').addEventListener('click', async () => {
    if (ocupado) return;
    const nombre = el('nombre').value.trim(), edad = el('edad').value.trim(), instrumento = el('instrumento').value;
    const fallo = validar(nombre, edad, instrumento, editId);
    error('error', fallo);
    if (fallo) return;
    const premium = el('premium').checked, foto = fotoBorrador, id = editId, vez = visita;
    ocupado = true; el('guardar').disabled = true;
    let ok;
    try {
      ok = await Marco.alerta(id ? 'Guardar cambios' : 'Confirmar alta',
        id ? `¿Guardar los cambios de ${nombre}?` : `¿Dar de alta a ${nombre} (${Number(edad)} años, ${instrumento}${premium ? ', Premium' : ''})?`,
        'Sí, guardar', 'Cancelar');
    } finally { ocupado = false; el('guardar').disabled = false; }
    if (!ok || vez !== visita || (id && !buscar(id))) return; // la modal que pidió confirmar ya se cerró
    const alumno = { id: id ?? siguienteId++, nombre, edad: Number(edad), instrumento, premium, foto };
    if (id) alumnos = alumnos.map(a => (a.id === id ? alumno : a)); else alumnos.push(alumno);
    el('alumnos-estado').textContent = `Alumno guardado: ${nombre}.`;
    repintar(); cerrarModal();
  });
  el('cancelar').addEventListener('click', cerrarModal);
  el('elegir-foto').addEventListener('click', () => el('archivo-foto').click());
  el('archivo-foto').addEventListener('change', async () => {
    const archivo = el('archivo-foto').files[0];
    el('archivo-foto').value = '';
    if (!archivo) return; // selector cancelado: resultado nulo
    if (!['image/png', 'image/jpeg'].includes(archivo.type)) { error('error', 'Elige una imagen PNG o JPEG. Se conserva la foto anterior.'); return; }
    const revision = ++revisionFoto;
    try {
      const fuente = await new Promise((ok, mal) => {
        const lector = new FileReader(); lector.onload = () => ok(lector.result); lector.onerror = mal; lector.readAsDataURL(archivo);
      });
      const prueba = new Image(); prueba.src = fuente; await prueba.decode();
      if (revision !== revisionFoto) return; // se salió de la modal o se eligió otra
      fotoBorrador = fuente; pintarFotoPrevia(); error('error');
    } catch (_) {
      if (revision === revisionFoto) error('error', 'No se pudo leer la imagen. Se conserva la foto anterior.');
    }
  });

  // ---------- Ficha por ruta ----------
  function pintarFicha() {
    const a = buscar(rutaId);
    el('sin-ficha').hidden = !!a; el('con-ficha').hidden = !a;
    if (!a) return;
    el('ficha-nombre').textContent = a.nombre;
    el('ficha-numero').textContent = `N.º de matrícula: ${a.id}`;
    el('ficha-datos').textContent = `${a.edad} años · ${a.instrumento}`;
    el('ficha-matricula').textContent = a.premium ? 'Matrícula Premium' : 'Matrícula normal';
    el('tarjeta').classList.toggle('premium', a.premium);
    const ps = practicasDe(a.id);
    el('ficha-practicas').textContent = ps.length ? `${plural(ps.length, 'práctica', 'prácticas')} · valoración media ${decimal(media(ps))} / 10` : 'Sin prácticas todavía.';
    el('foto-ficha').hidden = !a.foto; el('sin-foto-ficha').hidden = !!a.foto;
    if (a.foto) el('foto-ficha').src = a.foto; else el('foto-ficha').removeAttribute('src');
  }

  // ---------- Registrar práctica ----------
  function rellenar(select) { // reasigna las opciones y vuelve a elegir por id
    const antes = select.value;
    select.replaceChildren(select.options[0], ...alumnos.map(a => new Option(a.nombre, a.id)));
    select.value = buscar(Number(antes)) ? antes : '';
  }
  const pintarHoras = () => { el('reg-horas-texto').textContent = `Horas: ${decimal(horas)} h`; };
  const pintarValoracion = () => { el('reg-valoracion-texto').textContent = `Valoración: ${el('reg-valoracion').value} / 10`; };
  const pintarCuenta = () => { el('reg-notas-cuenta').textContent = `${el('reg-notas').value.length} / 200`; };
  el('reg-valoracion').addEventListener('input', pintarValoracion);
  el('reg-notas').addEventListener('input', pintarCuenta);
  el('horas-menos').addEventListener('click', () => { horas = Math.max(HORAS_MIN, horas - PASO); pintarHoras(); });
  el('horas-mas').addEventListener('click', () => { horas = Math.min(HORAS_MAX, horas + PASO); pintarHoras(); });
  el('reg-fecha').min = dia(-DIAS_ATRAS); el('reg-fecha').max = el('reg-fecha').value = dia(0);
  el('reg-registrar').addEventListener('click', () => {
    const alumnoId = Number(el('reg-alumno').value), fecha = el('reg-fecha').value, min = dia(-DIAS_ATRAS), max = dia(0);
    const a = buscar(alumnoId);
    let fallo = '';
    if (!a) fallo = 'Elige un alumno.';
    else if (!fecha || fecha < min || fecha > max) fallo = `La fecha debe estar entre el ${es(min)} y hoy (${es(max)}).`;
    else if (practicas.some(p => p.alumnoId === alumnoId && p.fecha === fecha)) fallo = `${a.nombre} ya tiene una práctica el ${es(fecha)}.`;
    error('reg-error', fallo);
    if (fallo) { el('reg-estado').textContent = ''; return; }
    practicas.push({ id: siguientePractica++, alumnoId, fecha, valoracion: Number(el('reg-valoracion').value), horas, notas: el('reg-notas').value.trim() });
    el('reg-estado').textContent = `Práctica registrada: ${a.nombre}, ${es(fecha)}.`;
    el('reg-notas').value = ''; pintarCuenta();
  });

  // ---------- Prácticas: filtros y media de lo filtrado ----------
  function pintarPracticas() {
    rellenar(el('filtro-alumno'));
    const id = Number(el('filtro-alumno').value) || null, busca = el('buscar').value.trim().toLowerCase();
    const lista = practicas.filter(p => (!id || p.alumnoId === id) && p.notas.toLowerCase().includes(busca))
      .sort((x, y) => y.fecha.localeCompare(x.fecha) || y.id - x.id);
    const linea = t => { const p = document.createElement('p'); p.className = 'm-label'; p.textContent = t; return p; };
    el('lista-practicas').replaceChildren(...lista.map(p => {
      const fila = document.createElement('div'); fila.className = 'm-item m-registro'; fila.dataset.fecha = p.fecha;
      const cab = document.createElement('p'); cab.className = 'm-label';
      const f = document.createElement('strong'); f.textContent = es(p.fecha); cab.append(f, ` · ${buscar(p.alumnoId).nombre}`);
      fila.append(cab, linea(`Valoración ${p.valoracion} / 10 · ${decimal(p.horas)} h`), linea(p.notas || 'Sin notas'));
      return fila;
    }));
    el('vacio-practicas').hidden = lista.length > 0;
    el('vacio-practicas').textContent = practicas.length ? 'Ninguna práctica coincide con los filtros.' : 'Todavía no hay prácticas.';
    el('media-texto').textContent = lista.length
      ? `Media de valoración: ${decimal(media(lista))} / 10 (${plural(lista.length, 'práctica', 'prácticas')})` : 'Media de valoración: sin datos';
    el('media-barra').value = lista.length ? media(lista) / 10 : 0;
  }
  el('filtro-alumno').addEventListener('change', () => { preferencia.set('filtroAlumno', el('filtro-alumno').value); pintarPracticas(); });
  el('buscar').addEventListener('input', pintarPracticas);
  el('limpiar').addEventListener('click', () => {
    el('buscar').value = ''; el('filtro-alumno').value = ''; preferencia.remove('filtroAlumno'); pintarPracticas();
  });

  // ---------- Datos: JSON y texto ----------
  function pintarDatos() {
    const ultimo = preferencia.get('ultimoGuardado', null);
    el('ultimo-guardado').textContent = `Último guardado: ${ultimo ? `${es(ultimo)} ${ultimo.slice(11, 16)}` : 'nunca'}`;
    el('cambios').textContent = instantanea() === guardada ? 'Sin cambios pendientes.' : 'Hay cambios sin guardar.';
  }
  const estado = t => { el('datos-estado').textContent = t; error('datos-error'); };
  el('guardar-json').addEventListener('click', async () => {
    if (ocupado) return;
    if (guardada === null) { // hubo un fallo de carga: los archivos pueden tener datos que no se ven
      ocupado = true;
      try {
        if (!await Marco.alerta('Guardar datos', 'Los archivos no se pudieron cargar. Guardar los sustituye por lo que ves ahora.', 'Sí, guardar', 'Cancelar')) return;
      } finally { ocupado = false; }
    }
    try {
      await Promise.resolve();
      disco.escribir('alumnos.json', JSON.stringify(alumnos.map(pascal), null, 2));
      disco.escribir('practicas.json', JSON.stringify(practicas.map(p => pascal({ ...p, fecha: `${p.fecha}T00:00:00` })), null, 2));
      preferencia.set('ultimoGuardado', ahora());
    } catch (_) { error('datos-error', 'No se pudo guardar. Los datos siguen en pantalla; inténtalo de nuevo.'); return; }
    guardada = instantanea();
    estado(`Guardado: ${resumenCarga()} en alumnos.json y practicas.json.`); pintarDatos();
  });
  el('cargar-json').addEventListener('click', async () => {
    if (ocupado) return;
    if (instantanea() !== guardada) {
      ocupado = true;
      try {
        if (!await Marco.alerta('Cargar datos', 'Hay cambios sin guardar. Cargar los sustituye por lo guardado en los archivos.', 'Sí, cargar', 'Cancelar')) return;
      } finally { ocupado = false; }
    }
    let datos;
    try { datos = await cargarArchivos(); } catch (e) { el('datos-estado').textContent = ''; error('datos-error', mensajeCarga(e)); return; }
    if (!datos) { estado('No hay datos guardados todavía: no se ha cambiado nada.'); return; }
    aplicar(datos); restaurarFiltro(); repintar();
    estado(`Datos cargados: ${resumenCarga()}.`); pintarDatos();
  });
  el('exportar-txt').addEventListener('click', async () => {
    const todas = practicas.length ? `${decimal(media(practicas))} / 10` : 'sin datos';
    const lineas = [`Resumen de la escuela · ${es(ahora())} ${ahora().slice(11, 16)}`,
      ...alumnos.map(a => { const ps = practicasDe(a.id); return `${a.nombre} · ${a.instrumento} · ${plural(ps.length, 'práctica', 'prácticas')} · ${ps.length ? `media ${decimal(media(ps))}` : 'sin datos'}`; }),
      `Media general: ${todas}`];
    try { await Promise.resolve(); disco.escribir('resumen.txt', lineas.join('\n')); }
    catch (_) { error('datos-error', 'No se pudo exportar el resumen.'); return; }
    estado(`Resumen exportado en resumen.txt (${plural(lineas.length, 'línea', 'líneas')}).`);
  });
  el('leer-txt').addEventListener('click', async () => {
    await Promise.resolve(); const texto = disco.leer('resumen.txt');
    el('resumen-txt').hidden = texto === null; el('resumen-txt').textContent = texto ?? '';
    estado(texto === null ? 'Todavía no has exportado el resumen: no existe resumen.txt.' : 'Resumen leído de resumen.txt.');
  });

  // ---------- Simulador de archivos (solo HTML) ----------
  function pintarArchivos() {
    const ver = (id, n) => { const t = disco.leer(n); el(id).textContent = t === null ? '(no existe)' : t || '(vacío)'; };
    ver('archivo-alumnos', 'alumnos.json'); ver('archivo-practicas', 'practicas.json'); ver('archivo-resumen', 'resumen.txt');
    const prefs = Object.keys(localStorage).filter(k => k.startsWith(`${PREFIJO}pref/`)).map(k => `${k.slice(PREFIJO.length + 5)} = ${localStorage.getItem(k)}`);
    el('archivo-prefs').textContent = prefs.join('\n') || '(sin preferencias)';
  }
  el('sim-ejemplos').addEventListener('click', async () => {
    const a = (id, nombre, edad, instrumento, premium) => ({ Id: id, Nombre: nombre, Edad: edad, Instrumento: instrumento, Premium: premium, Foto: '' });
    const p = (id, alumnoId, n, valoracion, h, notas) => ({ Id: id, AlumnoId: alumnoId, Fecha: `${dia(n)}T00:00:00`, Valoracion: valoracion, Horas: h, Notas: notas });
    disco.escribir('alumnos.json', JSON.stringify([a(1, 'Lucía Torres', 14, 'Piano', true), a(2, 'Marcos Vidal', 35, 'Guitarra', false), a(3, 'Sara Núñez', 9, 'Violín', false)], null, 2));
    disco.escribir('practicas.json', JSON.stringify([p(1, 1, -1, 8, 1.5, 'Escalas y arpegios'), p(2, 1, -3, 6, 1, 'Sonatina: compases difíciles'), p(3, 2, -2, 9, 2, 'Acordes con cejilla')], null, 2));
    aplicar(await cargarArchivos()); restaurarFiltro(); repintar();
    estado(`Datos cargados: ${resumenCarga()}.`);
    Marco.ir('alumnos');
  });
  el('sim-borrar').addEventListener('click', () => { Object.keys(localStorage).filter(k => k.startsWith(PREFIJO)).forEach(k => localStorage.removeItem(k)); pintarArchivos(); });
  el('sim-vaciar').addEventListener('click', () => { disco.escribir('practicas.json', ''); pintarArchivos(); });
  el('sim-corromper').addEventListener('click', () => { disco.escribir('practicas.json', '{roto'); pintarArchivos(); });

  // ---------- Arranque ----------
  function restaurarFiltro() { // la preferencia solo vale si su alumno existe en lo cargado
    const id = preferencia.get('filtroAlumno', '');
    rellenar(el('filtro-alumno'));
    if (buscar(Number(id))) el('filtro-alumno').value = id; else if (id) preferencia.remove('filtroAlumno');
  }
  function repintar() {
    pintarAlumnos(); rellenar(el('reg-alumno')); pintarPracticas();
    if (actual === 'ficha') pintarFicha();
    if (actual === 'datos') pintarDatos();
    if (actual === 'archivos') pintarArchivos();
  }
  (async () => {
    let fallo = null, datos = null;
    try { datos = await cargarArchivos(); } catch (e) { fallo = mensajeCarga(e); }
    if (datos) { aplicar(datos); el('datos-estado').textContent = `Datos cargados: ${resumenCarga()}.`; }
    else if (!fallo) el('datos-estado').textContent = 'Primera ejecución: no hay archivos guardados. Se empieza sin alumnos ni prácticas.';
    else error('datos-error', fallo);
    guardada = fallo ? null : instantanea(); // tras un fallo, Guardar sustituiría archivos válidos: queda como cambio pendiente
    if (fallo) rellenar(el('filtro-alumno')); else restaurarFiltro();
    pintarCuenta(); pintarHoras(); pintarValoracion(); repintar();
    if (fallo) await Marco.alerta('Datos no cargados', fallo, 'OK');
  })();
})();
