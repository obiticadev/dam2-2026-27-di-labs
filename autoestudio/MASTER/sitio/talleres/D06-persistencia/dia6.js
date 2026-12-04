/* Referencia HTML, no solución MAUI. Datos ficticios; el «disco» es localStorage, con claves propias del día
   (master-d06-modulo/… y master-d06-fusion/…), separadas de la del interruptor del marco.
   Recargar la página = cerrar y volver a abrir la app. Al arrancar se carga; solo el botón Guardar escribe los datos.
   Las preferencias (Preferences) se escriben al momento. Carga atómica: si un archivo falla, no se carga nada
   y no se toca ningún archivo. El siguiente id sale del máximo cargado. Regla de identidad de D05: el registro
   guarda solo socioId; borrar un socio borra sus registros. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const fusion = document.body.dataset.tipo === 'fusion';
  const error = (id, mensaje = '') => { el(id).textContent = mensaje; el(id).hidden = !mensaje; };
  const dos = n => String(n).padStart(2, '0');
  const es = iso => iso.slice(0, 10).split('-').reverse().join('/');   // ToString("dd/MM/yyyy")
  const decimal = n => n.toFixed(1).replace('.', ',');                  // {0:F1} en es-ES
  const plural = (n, una, varias) => `${n} ${n === 1 ? una : varias}`;
  const ahora = () => { const d = new Date(); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}T${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`; };
  const fechaHora = iso => `${es(iso)} ${iso.slice(11, 16)}`;           // {0:dd/MM/yyyy HH:mm}
  const socios = fusion ? [] : [
    { id: 1, nombre: 'Ana Ruiz', edad: 28, vip: false },
    { id: 2, nombre: 'Bruno Díaz', edad: 37, vip: true },
    { id: 3, nombre: 'Carla Gil', edad: 22, vip: false },
  ];
  let registros = [], siguienteId = socios.length + 1, siguienteRegistro = 1, ocupado = false, guardada = '';
  let repintar = () => {};
  const buscar = id => socios.find(s => s.id === id);
  const vipAColor = vip => (vip === true ? '#B8860B' : '#808080'); // VipAColorConverter.Convert (value is true); OneWay: sin ConvertBack
  // Ampliación INotifyPropertyChanged: con el interruptor, Vip cambia en el mismo objeto y PropertyChanged("Vip") refresca
  // solo los bindings de su fila; sin él, el objeto se sustituye por id (temario) y la lista se repinta.
  const notifica = () => document.body.classList.contains('con-ampliaciones');

  // ---------- Disco simulado: archivos en AppDataDirectory y Preferences ----------
  const PREFIJO = `master-d06-${fusion ? 'fusion' : 'modulo'}/`;
  const disco = {
    leer: nombre => localStorage.getItem(PREFIJO + nombre),            // null = File.Exists false
    escribir: (nombre, texto) => localStorage.setItem(PREFIJO + nombre, texto),
    borrar: nombre => localStorage.removeItem(PREFIJO + nombre),
  };
  const preferencia = {
    get: (clave, defecto) => disco.leer(`pref/${clave}`) ?? defecto,    // Preferences.Default.Get(clave, defecto)
    set: (clave, valor) => disco.escribir(`pref/${clave}`, String(valor)),
    remove: clave => disco.borrar(`pref/${clave}`),
  };

  // ---------- JSON: propiedades en PascalCase como System.Text.Json; Fecha como DateTime ----------
  const pascal = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k[0].toUpperCase() + k.slice(1), v]));
  const camel = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k[0].toLowerCase() + k.slice(1), v]));
  const aDisco = r => pascal(fusion ? { ...r, fecha: `${r.fecha}T00:00:00` } : r);
  const deDisco = r => { const x = camel(r); if (fusion) x.fecha = String(x.fecha).slice(0, 10); return x; };
  function leerLista(nombre) { // ReadAllTextAsync + Deserialize<List<T>>; null si el archivo no existe
    const texto = disco.leer(nombre);
    if (texto === null) return null;
    if (!texto.trim()) throw new Error(`${nombre} está vacío`);
    let lista;
    try { lista = JSON.parse(texto); } catch (_) { throw new Error(`${nombre} no es JSON válido`); } // JsonException
    if (lista !== null && !Array.isArray(lista)) throw new Error(`${nombre} no es JSON válido para una lista`);
    return (lista ?? []).map(camel);                                     // ?? new List<T>()
  }
  async function cargarArchivos() {
    await Promise.resolve(); // la lectura es asíncrona en MAUI: nada se aplica hasta leer los dos archivos
    const s = leerLista('socios.json'), r = leerLista('registros.json');
    if (s === null && r === null) return null;
    const lista = s ?? [];
    return { socios: lista, registros: (r ?? []).map(deDisco).filter(x => lista.some(so => so.id === x.socioId)) }; // sin huérfanos
  }
  const mensajeCarga = e => `No se pudo cargar: ${e.message}. Se conservan los datos actuales y el archivo no se toca.`;
  const resumenCarga = () => `${plural(socios.length, 'socio', 'socios')} y ${plural(registros.length, 'registro', 'registros')}`;
  const instantanea = () => JSON.stringify([socios, registros]);
  const siguiente = lista => (lista.length ? Math.max(...lista.map(x => x.id)) + 1 : 1); // Max() sin elementos lanza
  function aplicar(datos) {
    socios.splice(0, socios.length, ...datos.socios); registros = datos.registros;
    siguienteId = siguiente(socios); siguienteRegistro = siguiente(registros);
  }

  // ---------- Pantalla Datos: Guardar / Cargar (JSON) y Exportar / Leer (texto) ----------
  function pintarDatos() {
    const ultimo = preferencia.get('ultimoGuardado', null);
    el('ultimo-guardado').textContent = `Último guardado: ${ultimo ? fechaHora(ultimo) : 'nunca'}`;
    el('cambios').textContent = instantanea() === guardada ? 'Sin cambios pendientes.' : 'Hay cambios sin guardar.';
  }
  const estado = texto => { el('datos-estado').textContent = texto; error('datos-error'); };
  el('guardar-json').addEventListener('click', async () => {
    if (ocupado) return;
    if (guardada === null) { // hubo un fallo de carga: los archivos pueden tener datos que no se ven
      ocupado = true;
      try {
        if (!await Marco.alerta('Guardar datos', 'Los archivos no se pudieron cargar. Guardar los sustituye por lo que ves ahora.', 'Sí, guardar', 'Cancelar')) return;
      } finally { ocupado = false; }
    }
    try {
      await Promise.resolve(); // WriteAllTextAsync
      disco.escribir('socios.json', JSON.stringify(socios.map(pascal), null, 2));        // WriteIndented = true
      disco.escribir('registros.json', JSON.stringify(registros.map(aDisco), null, 2));
      preferencia.set('ultimoGuardado', ahora());
    } catch (_) { error('datos-error', 'No se pudo guardar. Los datos siguen en pantalla; inténtalo de nuevo.'); return; }
    guardada = instantanea();
    estado(`Guardado: ${resumenCarga()} en socios.json y registros.json.`); pintarDatos();
  });
  el('cargar-json').addEventListener('click', async () => {
    if (ocupado) return;
    if (instantanea() !== guardada) {
      ocupado = true;
      try {
        if (!await Marco.alerta('Cargar datos', 'Hay cambios sin guardar. Cargar los sustituye por lo guardado en el archivo.', 'Sí, cargar', 'Cancelar')) return;
      } finally { ocupado = false; }
    }
    let datos;
    try { datos = await cargarArchivos(); } catch (e) { el('datos-estado').textContent = ''; error('datos-error', mensajeCarga(e)); return; }
    if (!datos) { estado('No hay datos guardados todavía: no se ha cambiado nada.'); return; }
    aplicar(datos); guardada = instantanea(); repintar();
    estado(`Datos cargados: ${resumenCarga()}.`); pintarDatos();
  });
  el('exportar-txt').addEventListener('click', async () => {
    const lineas = [`Resumen del club · ${fechaHora(ahora())}`,
      ...registros.map(r => [es(r.fecha), buscar(r.socioId).nombre, `ánimo ${r.animo}`, r.notas].filter(Boolean).join(' · ')),
      `Media general: ${textoMedia(registros)}`];
    try { await Promise.resolve(); disco.escribir('resumen.txt', lineas.join('\n')); } // File.WriteAllTextAsync
    catch (_) { error('datos-error', 'No se pudo exportar el resumen.'); return; }
    estado(`Resumen exportado en resumen.txt (${plural(lineas.length, 'línea', 'líneas')}).`);
  });
  el('leer-txt').addEventListener('click', async () => {
    await Promise.resolve(); const texto = disco.leer('resumen.txt'); // File.Exists + ReadAllTextAsync
    el('resumen-txt').hidden = texto === null; el('resumen-txt').textContent = texto ?? '';
    estado(texto === null ? 'Todavía no has exportado el resumen: no existe resumen.txt.' : 'Resumen leído de resumen.txt.');
  });

  // ---------- Simulador de archivos (solo HTML) ----------
  function pintarArchivos() {
    const ver = (id, nombre) => { const t = disco.leer(nombre); el(id).textContent = t === null ? '(no existe)' : t || '(vacío)'; };
    ver('archivo-socios', 'socios.json'); ver('archivo-registros', 'registros.json'); ver('archivo-resumen', 'resumen.txt');
    const prefs = Object.keys(localStorage).filter(k => k.startsWith(`${PREFIJO}pref/`))
      .map(k => `${k.slice(PREFIJO.length + 5)} = ${localStorage.getItem(k)}`);
    el('archivo-prefs').textContent = prefs.join('\n') || '(sin preferencias)';
  }
  el('sim-borrar').addEventListener('click', () => {
    Object.keys(localStorage).filter(k => k.startsWith(PREFIJO)).forEach(k => localStorage.removeItem(k)); pintarArchivos();
  });
  el('sim-vaciar').addEventListener('click', () => { disco.escribir('registros.json', ''); pintarArchivos(); });
  el('sim-corromper').addEventListener('click', () => { disco.escribir('registros.json', '{roto'); pintarArchivos(); });

  // ---------- Medias con LINQ: Where por socio y Average solo si hay elementos ----------
  function textoMedia(lista) {
    if (!lista.length) return 'sin datos'; // Average sobre una secuencia vacía lanza InvalidOperationException
    return `${decimal(lista.reduce((suma, r) => suma + r.animo, 0) / lista.length)} / 10 (${plural(lista.length, 'registro', 'registros')})`;
  }
  function pintarMedias() {
    el('media-general').textContent = `Media general: ${textoMedia(registros)}`;
    const linea = texto => { const p = document.createElement('p'); p.className = 'm-label'; p.textContent = texto; return p; };
    el('medias-socio').replaceChildren(...(socios.length
      ? socios.map(s => linea(`${s.nombre}: ${textoMedia(registros.filter(r => r.socioId === s.id))}`))
      : [linea('Todavía no hay socios.')]));
  }

  // ---------- Arranque: cargar al abrir (async), sin archivo = primera ejecución ----------
  async function arrancar(restaurar) {
    let fallo = null, datos = null;
    try { datos = await cargarArchivos(); } catch (e) { fallo = mensajeCarga(e); }
    if (datos) { aplicar(datos); el('datos-estado').textContent = `Datos cargados: ${resumenCarga()}.`; }
    else if (!fallo) el('datos-estado').textContent = `Primera ejecución: no hay archivos guardados. ${fusion ? 'Se empieza sin socios ni registros.' : 'Se empieza con los tres socios iniciales y sin registros.'}`;
    else error('datos-error', fallo);
    guardada = fallo ? null : instantanea(); // tras un fallo, lo que se ve no es lo guardado: Guardar lo sustituiría
    repintar(); restaurar(!fallo);
    if (fallo) await Marco.alerta('Datos no cargados', fallo, 'OK');
  }
  const alEntrar = id => {
    if (id === 'datos') pintarDatos();
    if (id === 'archivos') pintarArchivos();
    if (id === 'medias') pintarMedias();
  };

  if (!fusion) {
    // ---------- Módulo: TabBar Socios / Registros / Medias / Datos ----------
    document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.tab)));
    document.addEventListener('marco:pantalla', e => {
      document.querySelectorAll('[data-tab]').forEach(b => {
        const on = b.dataset.tab === e.detail.id;
        b.classList.toggle('seleccionado', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      alEntrar(e.detail.id);
    });

    let seleccionado = null;
    function pintarSocios() { // DataTemplate: Nombre, Edad con StringFormat, IsVisible="{Binding Vip}" y Stroke con converter
      el('lista-socios').replaceChildren(...socios.map(s => {
        const fila = document.createElement('div');
        fila.className = 'm-item m-socio'; fila.dataset.id = s.id; fila.tabIndex = 0; fila.setAttribute('role', 'option');
        fila.style.borderColor = vipAColor(s.vip);
        const nombre = document.createElement('p'); nombre.className = 'm-label';
        const b = document.createElement('strong'); b.textContent = s.nombre; nombre.append(b, ` · ${s.edad} años`);
        const vip = document.createElement('p'); vip.className = 'm-label vip-etiqueta'; vip.textContent = 'Socio VIP'; vip.hidden = !s.vip;
        fila.append(nombre, vip);
        fila.addEventListener('click', () => seleccionar(s.id));
        fila.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); seleccionar(s.id); } });
        return fila;
      }));
      seleccionar(seleccionado);
    }
    function seleccionar(id) {
      seleccionado = buscar(id)?.id ?? null;
      el('lista-socios').querySelectorAll('.m-item').forEach(f => {
        const on = Number(f.dataset.id) === seleccionado; f.classList.toggle('seleccionado', on); f.setAttribute('aria-selected', on);
      });
      el('seleccion-socio').textContent = seleccionado ? `Seleccionado: ${buscar(seleccionado).nombre}.` : 'Ningún socio seleccionado.';
      el('cambiar-vip').disabled = !seleccionado;
    }
    el('cambiar-vip').addEventListener('click', () => { // temario: se sustituye el objeto y la fila se repinta
      const s = buscar(seleccionado); if (!s) return;
      if (!notifica()) { socios[socios.indexOf(s)] = { ...s, vip: !s.vip }; pintarSocios(); return; }
      s.vip = !s.vip; // PropertyChanged("Vip"): Stroke (converter) e IsVisible de la misma fila
      const fila = el('lista-socios').querySelector(`[data-id="${s.id}"]`);
      fila.style.borderColor = vipAColor(s.vip); fila.querySelector('.vip-etiqueta').hidden = !s.vip;
    });

    const sinSocio = el('reg-socio').options[0];
    function pintarPicker() {
      const elegido = el('reg-socio').value;
      el('reg-socio').replaceChildren(sinSocio, ...socios.map(s => new Option(s.nombre, s.id)));
      el('reg-socio').value = buscar(Number(elegido)) ? elegido : '';
    }
    const pintarAnimo = () => { el('reg-animo-texto').textContent = `Ánimo: ${el('reg-animo').value} / 10`; };   // x:Reference + StringFormat
    const pintarCuenta = () => { el('reg-notas-cuenta').textContent = `${el('reg-notas').value.length} / 200`; }; // Path=Text.Length
    el('reg-animo').addEventListener('input', pintarAnimo);
    el('reg-notas').addEventListener('input', pintarCuenta);
    el('reg-socio').addEventListener('change', () => preferencia.set('ultimoSocio', el('reg-socio').value)); // Preferences.Set
    function pintarRegistros() {
      el('lista-registros').replaceChildren(...registros.map(r => {
        const fila = document.createElement('div'); fila.className = 'm-item m-fila m-registro'; fila.dataset.id = r.id;
        const linea = (texto, fuerte) => {
          const p = document.createElement('p'); p.className = 'm-label';
          if (fuerte) { const b = document.createElement('strong'); b.textContent = texto; p.append(b); } else p.textContent = texto;
          return p;
        };
        fila.append(linea(`${fechaHora(r.fecha)} · ${buscar(r.socioId).nombre}`, true), linea(`Ánimo ${r.animo} / 10`), linea(r.notas || 'Sin notas'));
        return fila;
      }));
      el('vacio-registros').hidden = registros.length > 0;
    }
    el('reg-anadir').addEventListener('click', () => {
      const socio = buscar(Number(el('reg-socio').value));
      error('reg-error', socio ? '' : 'Elige el socio del registro.'); el('reg-estado').textContent = '';
      if (!socio) return;
      registros.push({ id: siguienteRegistro++, socioId: socio.id, fecha: ahora(), animo: Number(el('reg-animo').value), notas: el('reg-notas').value.trim() });
      el('reg-animo').value = 5; el('reg-notas').value = ''; pintarAnimo(); pintarCuenta(); pintarRegistros();
      el('reg-estado').textContent = `Registro añadido: ${socio.nombre}. Pulsa Guardar en Datos para conservarlo.`;
    });

    repintar = () => { pintarSocios(); pintarPicker(); pintarRegistros(); pintarMedias(); };
    arrancar(() => { // Preferences.Default.Get("ultimoSocio", 0): si ese socio ya no está, sin selección
      const id = Number(preferencia.get('ultimoSocio', 0));
      el('reg-socio').value = buscar(id) ? id : '';
    });
    return;
  }

  // ---------- Fusión: Shell de D05 (Club, Bienestar) + FlyoutItem Datos y pestaña Medias ----------
  let visita = 0, actual = null; // visita: cambia en cada navegación
  const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
  const DIAS_ATRAS = 30, ANIMO = 5, HORAS = 1, HORAS_MAX = 6, PASO = 0.5;

  // ---------- Formulario de registro (D05) ----------
  let horas = HORAS;
  const pintarHoras = () => { el('reg-horas-texto').textContent = `Horas de entrenamiento: ${decimal(horas)} h`; };
  const pintarAnimo = () => { el('reg-animo-texto').textContent = `Ánimo: ${el('reg-animo').value} / 10`; };
  const pintarCuenta = () => { el('reg-notas-cuenta').textContent = `${el('reg-notas').value.length} / 200`; };
  el('reg-animo').addEventListener('input', pintarAnimo);
  el('horas-menos').addEventListener('click', () => { horas = Math.max(0, horas - PASO); pintarHoras(); });
  el('horas-mas').addEventListener('click', () => { horas = Math.min(HORAS_MAX, horas + PASO); pintarHoras(); });
  el('reg-notas').addEventListener('input', pintarCuenta);
  function reiniciarFormulario() {
    el('reg-socio').value = ''; el('reg-fecha').min = dia(-DIAS_ATRAS); el('reg-fecha').max = el('reg-fecha').value = dia(0);
    el('reg-animo').value = ANIMO; horas = HORAS; el('reg-notas').value = '';
    pintarAnimo(); pintarHoras(); pintarCuenta(); error('reg-error');
  }
  function validarRegistro(socioId, fecha) {
    const socio = buscar(socioId);
    if (!socio) return 'Elige el socio del registro.';
    const min = dia(-DIAS_ATRAS), max = dia(0);
    if (!fecha || fecha < min || fecha > max) return `La fecha debe estar entre el ${es(min)} y hoy (${es(max)}).`;
    if (registros.some(r => r.socioId === socio.id && r.fecha === fecha)) return `${socio.nombre} ya tiene un registro el ${es(fecha)}.`;
    return '';
  }
  el('reg-guardar').addEventListener('click', async () => {
    if (ocupado) return;
    const socioId = Number(el('reg-socio').value), fecha = el('reg-fecha').value;
    const mensaje = validarRegistro(socioId, fecha);
    error('reg-error', mensaje); el('reg-estado').textContent = '';
    if (mensaje) return;
    const nuevo = { id: 0, socioId, fecha, animo: Number(el('reg-animo').value), horas, notas: el('reg-notas').value.trim() };
    const abierta = visita;
    ocupado = true; el('reg-guardar').disabled = true;
    try {
      const texto = `¿Guardar el registro de ${buscar(socioId).nombre} del ${es(fecha)} (ánimo ${nuevo.animo}, ${decimal(horas)} h)?`;
      if (!await Marco.alerta('Confirmar registro', texto, 'Sí, guardar', 'Cancelar')) return;
      if (abierta !== visita || validarRegistro(socioId, fecha)) return; // salió de la página o el socio ya no está
      nuevo.id = siguienteRegistro++; registros.push(nuevo);
      reiniciarFormulario(); pintarRegistros();
      el('reg-estado').textContent = `Registro guardado: ${buscar(socioId).nombre}, ${es(fecha)}.`;
    } finally { ocupado = false; el('reg-guardar').disabled = false; }
  });

  // ---------- Pickers: ItemsSource = socios, se reasigna al cambiar la colección ----------
  const sinSocio = el('reg-socio').options[0], todos = el('filtro-socio').options[0];
  function pintarPickers() {
    [[el('reg-socio'), sinSocio], [el('filtro-socio'), todos]].forEach(([picker, primera]) => {
      const elegido = picker.value;
      picker.replaceChildren(primera, ...socios.map(s => new Option(s.nombre, s.id)));
      picker.value = buscar(Number(elegido)) ? elegido : '';
    });
    el('reg-sin-socios').hidden = socios.length > 0;
  }

  // ---------- Lista, filtros y media de lo filtrado (D05) ----------
  function filtrados() {
    const texto = el('filtro-texto').value.trim().toLowerCase(), socioId = Number(el('filtro-socio').value);
    return registros
      .filter(r => (!socioId || r.socioId === socioId) && (!texto || r.notas.toLowerCase().includes(texto)))
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
  }
  function filaRegistro(r) {
    const fila = document.createElement('div');
    fila.className = 'm-item m-fila m-registro'; fila.dataset.id = r.id; fila.dataset.fecha = r.fecha;
    const linea = (texto, fuerte) => {
      const p = document.createElement('p'); p.className = 'm-label';
      if (fuerte) { const b = document.createElement('strong'); b.textContent = texto; p.append(b); } else p.textContent = texto;
      return p;
    };
    fila.append(linea(`${es(r.fecha)} · ${buscar(r.socioId).nombre}`, true),
      linea(`Ánimo ${r.animo} / 10 · ${decimal(r.horas)} h`), linea(r.notas || 'Sin notas'));
    return fila;
  }
  function pintarRegistros() {
    const lista = filtrados();
    el('lista-registros').replaceChildren(...lista.map(filaRegistro));
    el('vacio-registros').hidden = lista.length > 0;
    el('vacio-registros').textContent = registros.length ? 'Ningún registro coincide con los filtros.' : 'Todavía no hay registros.';
    el('cuenta-registros').textContent = `${lista.length} de ${registros.length} registros`;
    const media = lista.length ? lista.reduce((suma, r) => suma + r.animo, 0) / lista.length : null;
    el('media-texto').textContent = media === null ? 'Media de ánimo: sin datos'
      : `Media de ánimo: ${decimal(media)} / 10 (${plural(lista.length, 'registro', 'registros')})`;
    el('media-barra').value = media === null ? 0 : media / 10;
  }
  el('filtro-texto').addEventListener('input', pintarRegistros);
  el('filtro-socio').addEventListener('change', () => { preferencia.set('filtroSocio', el('filtro-socio').value); pintarRegistros(); });
  el('limpiar-filtros').addEventListener('click', () => {
    el('filtro-texto').value = ''; el('filtro-socio').value = ''; preferencia.remove('filtroSocio'); pintarRegistros();
  });
  const cargarRegistros = filas => filas.forEach(([socioId, n, animo, h, notas]) =>
    registros.push({ id: siguienteRegistro++, socioId, fecha: dia(n), animo, horas: h, notas }));
  reiniciarFormulario();

  // ---------- Shell (D04) ----------
  const SECCION = { lista: 'club', ficha: 'club', alta: 'club', registrar: 'bienestar', registros: 'bienestar', medias: 'bienestar' };
  const ultimaTab = { club: 'lista', bienestar: 'registrar' };
  let seleccionado = null, ultimoId = null, rutaId = null, origen = null, pendienteEdicion = null;
  let editId = null, fotoBorrador = '', revisionFoto = 0;
  function validar(nombre, edad, id) {
    if (!nombre) return 'Escribe el nombre del socio.';
    if (!/^[+-]?\d+$/.test(edad) || Number(edad) < 16 || Number(edad) > 99)
      return 'La edad debe ser un número entero entre 16 y 99 años.';
    if (socios.some(s => s.id !== id && s.nombre.toLowerCase() === nombre.toLowerCase()))
      return 'Ya existe un socio con ese nombre.';
    return '';
  }
  const irTab = tab => Marco.ir(tab === 'lista' && rutaId !== null ? 'ficha' : tab); // cada pestaña conserva su pila
  const irRuta = id => { if (buscar(id)) { rutaId = id; Marco.ir('ficha'); } };       // GoToAsync($"socio?id={id}")
  const abrirModal = id => { pendienteEdicion = id ?? null; Marco.ir('edicion'); };     // PushModalAsync
  const cerrarModal = () => Marco.ir(origen || 'lista');                                 // PopModalAsync
  function marcar(selector, activo) {
    document.querySelectorAll(selector).forEach(b => {
      const on = activo(b);
      b.classList.toggle('seleccionado', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  function cerrarMenu() { el('menu-secundario').hidden = true; el('mas-opciones').setAttribute('aria-expanded', false); }
  document.addEventListener('marco:pantalla', e => {
    const id = e.detail.id;
    visita++;
    if (id === 'edicion' && actual !== 'edicion') origen = actual;
    if (id === 'lista') rutaId = null; // la raíz de la pestaña vacía su pila
    actual = id;
    const seccion = SECCION[id] || null, tab = id === 'ficha' ? 'lista' : seccion && id;
    if (tab) ultimaTab[seccion] = tab;
    el('flyout').hidden = id === 'edicion';
    document.querySelector('#pestanas > .m-nav').hidden = !seccion;
    document.querySelectorAll('[data-tab]').forEach(b => { b.hidden = SECCION[b.dataset.tab] !== seccion; });
    marcar('[data-tab]', b => b.dataset.tab === tab);
    marcar('[data-flyout]', b => b.dataset.flyout === (id === 'acerca' || id === 'datos' ? id : seccion));
    cerrarMenu();
    if (id === 'ficha') {
      pintarDetalle();
      el('nombre-carne').value = buscar(rutaId)?.nombre || '';
      el('nombre-carne').disabled = el('aplicar').disabled = false;
      el('bloquear').textContent = 'Bloquear edición'; el('bloquear').setAttribute('aria-pressed', false);
      error('error-ficha');
    }
    if (id === 'edicion') prepararModal();
    else { editId = null; fotoBorrador = ''; revisionFoto++; }
    alEntrar(id);
  });
  el('hamburguesa').addEventListener('click', () => {
    const plegado = el('shell').classList.toggle('plegado');
    el('hamburguesa').setAttribute('aria-expanded', !plegado);
  });
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => irTab(b.dataset.tab)));
  document.querySelectorAll('[data-flyout]').forEach(b => b.addEventListener('click', () =>
    ultimaTab[b.dataset.flyout] ? irTab(ultimaTab[b.dataset.flyout]) : Marco.ir(b.dataset.flyout)));
  const ayuda = () => Marco.alerta('Ayuda', 'Club agrupa socios y altas; Bienestar, los registros diarios; Datos guarda y carga. Toca un socio para abrir su ficha; Atrás vuelve a la lista.', 'OK');
  el('menu-ayuda').addEventListener('click', ayuda);
  el('mas-opciones').addEventListener('click', () => {
    const abrir = el('menu-secundario').hidden;
    el('menu-secundario').hidden = !abrir; el('mas-opciones').setAttribute('aria-expanded', abrir);
    if (abrir) el('menu-secundario').querySelector('button').focus();
  });
  el('menu-secundario').querySelector('button').addEventListener('click', () => { cerrarMenu(); ayuda(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !el('menu-secundario').hidden) { cerrarMenu(); el('mas-opciones').focus(); }
  });
  document.querySelectorAll('.m-atras').forEach(b => b.addEventListener('click', () => Marco.ir('lista'))); // GoToAsync("..")
  el('nuevo-socio').addEventListener('click', () => Marco.ir('alta')); // GoToAsync("//club/alta")

  // ---------- Pintado de socios (D02–D04) con el borde VIP del converter ----------
  function imagen(id, vacio, fuente) {
    el(id).hidden = !fuente; el(vacio).hidden = !!fuente;
    if (fuente) el(id).src = fuente; else el(id).removeAttribute('src');
  }
  function pintarDetalle() {
    const socio = buscar(rutaId);
    el('sin-ficha').hidden = !!socio; el('con-ficha').hidden = !socio;
    if (!socio) return;
    el('ficha-ruta').textContent = `Parámetro recibido: id = ${socio.id}`;
    el('ficha-nombre').textContent = socio.nombre;
    el('ficha-edad').textContent = `${socio.edad} años`;
    el('ficha-tipo').textContent = socio.vip ? 'Socio VIP' : 'Socio normal';
    el('ficha-ventaja').textContent = socio.vip ? 'Acceso a la sala y reserva preferente de pista.' : 'Acceso a la sala de entrenamiento.';
    el('tarjeta').classList.toggle('vip', socio.vip);
    el('vip').textContent = socio.vip ? 'Quitar VIP' : 'Activar VIP';
    el('vip').setAttribute('aria-pressed', socio.vip);
    imagen('foto-ficha', 'sin-foto-ficha', socio.foto);
  }
  function seleccionar(id) {
    seleccionado = buscar(id)?.id ?? null;
    el('lista').querySelectorAll('.m-item').forEach(fila => {
      const activa = Number(fila.dataset.id) === seleccionado;
      fila.classList.toggle('seleccionado', activa); fila.setAttribute('aria-selected', activa);
    });
    const socio = buscar(seleccionado);
    el('seleccion').textContent = socio ? `Seleccionado: ${socio.nombre}.` : 'Ningún socio seleccionado.';
    ['abrir-ficha', 'editar', 'borrar'].forEach(b => { el(b).disabled = !socio; });
  }
  const detalleFila = socio => ` · ${socio.edad} años · ${socio.vip ? 'VIP' : 'Normal'}`;
  function pintar() {
    el('lista').replaceChildren(...socios.map(socio => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-fila m-socio'; fila.dataset.id = socio.id; fila.tabIndex = 0; fila.setAttribute('role', 'option');
      fila.style.borderColor = vipAColor(socio.vip);
      if (socio.foto) {
        const foto = document.createElement('img');
        foto.className = 'm-imagen m-miniatura'; foto.alt = ''; foto.src = socio.foto; fila.append(foto);
      }
      const label = document.createElement('p'); label.className = 'm-label';
      const nombre = document.createElement('strong'); nombre.textContent = socio.nombre;
      const detalle = document.createElement('span'); detalle.className = 'detalle'; detalle.textContent = detalleFila(socio);
      label.append(nombre, detalle); fila.append(label);
      fila.addEventListener('click', () => seleccionar(socio.id));
      fila.addEventListener('dblclick', () => { seleccionar(socio.id); irRuta(socio.id); });
      fila.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); seleccionar(socio.id); } });
      return fila;
    }));
    pintarDetalle();
    el('vacio').hidden = socios.length > 0;
    el('ejemplos').disabled = socios.length > 0;
    el('total').textContent = `Socios en el club: ${socios.length}`;
    const ultimo = buscar(ultimoId);
    el('sin-altas').hidden = !!ultimo; el('resumen').hidden = !ultimo;
    if (ultimo) { el('resumen-nombre').textContent = ultimo.nombre; el('resumen-edad').textContent = `${ultimo.edad} años`; }
    seleccionar(seleccionado);
    pintarPickers(); pintarRegistros(); pintarMedias();
    error('reg-error'); el('reg-estado').textContent = ''; // sus mensajes podían nombrar a un socio que ya no es así
  }

  // ---------- Alta (D01) ----------
  el('edad').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); darDeAlta(); } });
  el('guardar').addEventListener('click', darDeAlta);
  async function darDeAlta() {
    if (el('guardar').disabled || ocupado) return;
    const nombre = el('nombre').value.trim(), edad = el('edad').value.trim();
    const mensaje = validar(nombre, edad); error('error', mensaje);
    if (mensaje) return;
    const foco = document.activeElement; el('guardar').disabled = true; ocupado = true;
    try {
      if (!await Marco.alerta('Confirmar alta', `¿Dar de alta a ${nombre}, de ${Number(edad)} años?`, 'Sí, dar de alta', 'Cancelar')) return;
      const socio = { id: siguienteId++, nombre, edad: Number(edad), vip: false, foto: '' };
      socios.push(socio); seleccionado = ultimoId = socio.id;
      pintar();
    } finally { ocupado = false; el('guardar').disabled = false; foco.focus(); }
  }
  el('nombre').addEventListener('input', () => { el('caracteres').textContent = `${el('nombre').value.length} / 40 caracteres`; });
  el('limpiar').addEventListener('click', () => {
    el('nombre').value = el('edad').value = '';
    el('caracteres').textContent = '0 / 40 caracteres'; error('error'); el('nombre').focus();
  });

  // ---------- Lista, edición modal, borrado y foto (D03 + D04) ----------
  el('ejemplos').addEventListener('click', () => {
    if (socios.length) return;
    const ana = siguienteId++, bruno = siguienteId++;
    socios.push({ id: ana, nombre: 'Ana Ruiz', edad: 28, vip: false, foto: '' }, { id: bruno, nombre: 'Bruno Díaz', edad: 37, vip: true, foto: '' });
    cargarRegistros([[ana, 0, 8, 1.5, 'Rodaje suave y estiramientos'], [bruno, -1, 6, 2, 'Pesas; algo cansado'], [ana, -2, 5, 0.5, 'Día de descanso activo']]);
    pintar();
  });
  el('abrir-ficha').addEventListener('click', () => irRuta(seleccionado));
  el('editar').addEventListener('click', () => abrirModal(seleccionado));
  el('editar-ficha').addEventListener('click', () => { if (buscar(rutaId)) abrirModal(rutaId); });
  function prepararModal() {
    const socio = buscar(pendienteEdicion ?? (origen === 'ficha' ? rutaId : seleccionado)); pendienteEdicion = null;
    editId = socio?.id ?? null; fotoBorrador = socio?.foto || ''; revisionFoto++;
    el('sin-edicion').hidden = !!socio; el('con-edicion').hidden = !socio;
    el('guardar-edicion').disabled = !socio; el('archivo-foto').value = '';
    error('error-edicion'); error('error-foto');
    if (!socio) return;
    el('edit-nombre').value = socio.nombre; el('edit-edad').value = socio.edad;
    imagen('foto-borrador', 'sin-foto-borrador', fotoBorrador);
  }
  el('cancelar-edicion').addEventListener('click', cerrarModal);
  el('guardar-edicion').addEventListener('click', async () => {
    if (ocupado || el('guardar-edicion').disabled) return;
    const anterior = buscar(editId);
    if (!anterior) return;
    const nombre = el('edit-nombre').value.trim(), edad = el('edit-edad').value.trim();
    const mensaje = validar(nombre, edad, anterior.id); error('error-edicion', mensaje);
    if (mensaje) return;
    const actualizado = { ...anterior, nombre, edad: Number(edad), foto: fotoBorrador };
    const revision = revisionFoto;
    ocupado = true; el('guardar-edicion').disabled = true;
    try {
      if (!await Marco.alerta('Confirmar cambios', `¿Guardar los cambios de ${anterior.nombre}?`, 'Sí, guardar', 'Cancelar')) return;
      if (editId !== anterior.id || revision !== revisionFoto || !buscar(anterior.id)) return; // salió del modal o cambió la foto
      socios[socios.findIndex(s => s.id === anterior.id)] = actualizado; // mismo id: sus registros siguen siendo suyos
      pintar(); cerrarModal();
    } finally { ocupado = false; el('guardar-edicion').disabled = !buscar(editId); }
  });
  el('borrar').addEventListener('click', async () => {
    const socio = buscar(seleccionado);
    if (!socio || ocupado) return;
    const suyos = registros.filter(r => r.socioId === socio.id).length;
    const aviso = suyos === 0 ? '' : suyos === 1 ? ' También se borrará su registro de bienestar.' : ` También se borrarán sus ${suyos} registros de bienestar.`;
    ocupado = true;
    try {
      if (!await Marco.alerta('Confirmar borrado', `¿Borrar a ${socio.nombre}?${aviso} No se puede deshacer.`, 'Sí, borrar', 'Cancelar')) return;
      socios.splice(socios.findIndex(s => s.id === socio.id), 1);
      registros = registros.filter(r => r.socioId !== socio.id); // sin registros huérfanos ni reasignados
      if (Number(preferencia.get('filtroSocio', 0)) === socio.id) preferencia.remove('filtroSocio'); // la preferencia tampoco lo apunta
      if (seleccionado === socio.id) seleccionado = null;
      if (rutaId === socio.id) rutaId = null;
      if (ultimoId === socio.id) { ultimoId = null; el('sin-altas').textContent = 'El último socio dado de alta ha sido eliminado.'; }
      pintar();
    } finally { ocupado = false; }
  });
  el('elegir-foto').addEventListener('click', () => el('archivo-foto').click());
  el('archivo-foto').addEventListener('change', async () => {
    const archivo = el('archivo-foto').files[0];
    if (!archivo || !buscar(editId)) return;
    const revision = ++revisionFoto;
    el('archivo-foto').value = ''; error('error-foto'); el('guardar-edicion').disabled = false;
    if (!['image/png', 'image/jpeg'].includes(archivo.type)) { error('error-foto', 'Elige una imagen PNG o JPEG.'); return; }
    el('guardar-edicion').disabled = true;
    try {
      const fuente = await new Promise((resolver, rechazar) => {
        const lector = new FileReader();
        lector.onload = () => resolver(lector.result);
        lector.onerror = () => rechazar(lector.error);
        lector.readAsDataURL(archivo);
      });
      const imagenLocal = new Image(); imagenLocal.src = fuente; await imagenLocal.decode();
      if (revision !== revisionFoto) return;
      fotoBorrador = fuente; imagen('foto-borrador', 'sin-foto-borrador', fuente);
    } catch (_) {
      if (revision === revisionFoto) error('error-foto', 'No se pudo leer la imagen. Elige otro PNG o JPEG; se conserva la foto anterior.');
    } finally { if (revision === revisionFoto) el('guardar-edicion').disabled = false; }
  });

  // ---------- Ficha: VIP, bloqueo, recursos y tema (D02) ----------
  const ventana = document.querySelector('.app-ventana');
  const tema = oscuro => { // el botón «Modo noche» del marco y #tema comparten estado
    el('tema').textContent = `Simular Windows ${oscuro ? 'claro' : 'oscuro'}`;
    el('tema-actual').textContent = `Tema del sistema simulado: ${oscuro ? 'oscuro' : 'claro'}.`;
  };
  tema(Marco.tema() === 'oscuro'); document.addEventListener('marco-tema', e => tema(e.detail === 'oscuro'));
  el('tema').addEventListener('click', () => Marco.tema(Marco.tema() === 'oscuro' ? 'claro' : 'oscuro'));
  el('color').addEventListener('click', () => {
    ventana.style.setProperty('--club', ventana.style.getPropertyValue('--club') === '#006b5e' ? '#512bd4' : '#006b5e');
  });
  el('vip').addEventListener('click', () => {
    const socio = buscar(rutaId);
    if (!socio || ocupado) return;
    if (!notifica()) { socios[socios.indexOf(socio)] = { ...socio, vip: !socio.vip }; pintar(); return; }
    socio.vip = !socio.vip; // PropertyChanged("Vip"): solo cambian los bindings de su fila y de la ficha
    const fila = el('lista').querySelector(`[data-id="${socio.id}"]`);
    fila.style.borderColor = vipAColor(socio.vip); fila.querySelector('.detalle').textContent = detalleFila(socio);
    pintarDetalle();
  });
  el('bloquear').addEventListener('click', () => {
    const bloqueado = !el('nombre-carne').disabled;
    el('nombre-carne').disabled = el('aplicar').disabled = bloqueado;
    el('bloquear').textContent = bloqueado ? 'Habilitar edición' : 'Bloquear edición';
    el('bloquear').setAttribute('aria-pressed', bloqueado);
  });
  el('aplicar').addEventListener('click', () => {
    const socio = buscar(rutaId);
    if (!socio || el('aplicar').disabled || ocupado) return;
    const nombre = el('nombre-carne').value.trim();
    const mensaje = validar(nombre, String(socio.edad), socio.id); error('error-ficha', mensaje);
    if (mensaje) return;
    socios[socios.indexOf(socio)] = { ...socio, nombre }; el('nombre-carne').value = nombre; pintar();
  });

  repintar = () => {
    if (!buscar(seleccionado)) seleccionado = null;
    if (!buscar(rutaId)) rutaId = null;
    pintar();
  };
  arrancar(cargado => { // Preferences.Default.Get("filtroSocio", 0): solo si ese socio existe
    const id = Number(preferencia.get('filtroSocio', 0));
    if (buscar(id)) { el('filtro-socio').value = id; pintarRegistros(); }
    else if (cargado) preferencia.remove('filtroSocio'); // si no, la heredaría el próximo socio con ese id
  });
})();
