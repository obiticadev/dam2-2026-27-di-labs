/* Referencia HTML, no solución MAUI. Socios y registros ficticios, solo en memoria.
   Módulo: TabBar con Registrar (Picker, DatePicker, Slider, Stepper, Editor) y Registros (SearchBar,
   Picker de socio, lista, media con ProgressBar). Fusión: el Shell de D04 con un FlyoutItem más, «Bienestar».
   Regla de identidad: un registro guarda solo socioId; el nombre se busca al pintar. Borrar un socio
   borra sus registros (lo avisa la confirmación) y deja sin socio el filtro y el borrador que lo apuntaban. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const fusion = document.body.dataset.tipo === 'fusion';
  const socios = fusion ? [] : [
    { id: 1, nombre: 'Ana Ruiz', edad: 28, vip: false, foto: '' },
    { id: 2, nombre: 'Bruno Díaz', edad: 37, vip: true, foto: '' },
    { id: 3, nombre: 'Carla Gil', edad: 22, vip: false, foto: '' },
  ];
  let registros = [], siguienteRegistro = 1, siguienteId = socios.length + 1;
  let ocupado = false, visita = 0, actual = null; // visita: cambia en cada navegación
  const buscar = id => socios.find(s => s.id === id);
  const error = (id, mensaje = '') => { el(id).textContent = mensaje; el(id).hidden = !mensaje; };
  const dos = n => String(n).padStart(2, '0');
  const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
  const es = iso => iso.split('-').reverse().join('/');          // ToString("dd/MM/yyyy")
  const decimal = n => n.toFixed(1).replace('.', ',');            // ToString("0.0") en es-ES
  const DIAS_ATRAS = 30, ANIMO = 5, HORAS = 1, HORAS_MAX = 6, PASO = 0.5;

  // ---------- Formulario de registro ----------
  let horas = HORAS;
  const pintarHoras = () => { el('reg-horas-texto').textContent = `Horas de entrenamiento: ${decimal(horas)} h`; };
  const pintarAnimo = () => { el('reg-animo-texto').textContent = `Ánimo: ${el('reg-animo').value} / 10`; };
  const pintarCuenta = () => { el('reg-notas-cuenta').textContent = `${el('reg-notas').value.length} / 200`; };
  el('reg-animo').addEventListener('input', pintarAnimo);                                         // ValueChanged
  el('horas-menos').addEventListener('click', () => { horas = Math.max(0, horas - PASO); pintarHoras(); });
  el('horas-mas').addEventListener('click', () => { horas = Math.min(HORAS_MAX, horas + PASO); pintarHoras(); });
  el('reg-notas').addEventListener('input', pintarCuenta);                                        // TextChanged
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
    if (registros.some(r => r.socioId === socio.id && r.fecha === fecha)) return `${socio.nombre} ya tiene un registro el ${es(fecha)}.`; // Any
    return '';
  }
  el('reg-guardar').addEventListener('click', async () => {
    if (ocupado) return;
    const socioId = Number(el('reg-socio').value), fecha = el('reg-fecha').value;
    const mensaje = validarRegistro(socioId, fecha);
    error('reg-error', mensaje); el('reg-estado').textContent = '';
    if (mensaje) return;
    const nuevo = { id: siguienteRegistro, socioId, fecha, animo: Number(el('reg-animo').value), horas, notas: el('reg-notas').value.trim() };
    const abierta = visita;
    ocupado = true; el('reg-guardar').disabled = true;
    try {
      const texto = `¿Guardar el registro de ${buscar(socioId).nombre} del ${es(fecha)} (ánimo ${nuevo.animo}, ${decimal(horas)} h)?`;
      if (!await Marco.alerta('Confirmar registro', texto, 'Sí, guardar', 'Cancelar')) return;
      if (abierta !== visita || validarRegistro(socioId, fecha)) return; // salió de la página o el socio ya no está
      siguienteRegistro++; registros.push(nuevo);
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
      picker.value = buscar(Number(elegido)) ? elegido : ''; // un socio borrado no queda elegido
    });
    el('reg-sin-socios').hidden = socios.length > 0;
  }

  // ---------- Lista, filtros y media ----------
  function filtrados() { // Where + OrderByDescending(Fecha)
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
  let animacion = 0;
  function progressTo(destino) { // Ampliación: ProgressTo(destino, 500, Easing.Linear)
    const barra = el('media-barra-animada'), desde = barra.value, inicio = performance.now(), id = ++animacion;
    const paso = t => {
      if (id !== animacion) return;
      const k = Math.min(1, (t - inicio) / 500);
      barra.value = k < 1 ? desde + (destino - desde) * k : destino;
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  function pintarRegistros() {
    const lista = filtrados();
    el('lista-registros').replaceChildren(...lista.map(filaRegistro));
    el('vacio-registros').hidden = lista.length > 0;
    el('vacio-registros').textContent = registros.length ? 'Ningún registro coincide con los filtros.' : 'Todavía no hay registros.';
    el('cuenta-registros').textContent = `${lista.length} de ${registros.length} registros`;
    // Average solo si hay elementos: sobre una secuencia vacía lanza InvalidOperationException.
    const media = lista.length ? lista.reduce((suma, r) => suma + r.animo, 0) / lista.length : null;
    el('media-texto').textContent = media === null ? 'Media de ánimo: sin datos'
      : `Media de ánimo: ${decimal(media)} / 10 (${lista.length} ${lista.length === 1 ? 'registro' : 'registros'})`;
    el('media-barra').value = media === null ? 0 : media / 10; // Progress va de 0 a 1
    progressTo(media === null ? 0 : media / 10);
    if (!fusion) el('ejemplos').disabled = registros.length > 0;
  }
  el('filtro-texto').addEventListener('input', pintarRegistros);   // SearchBar.TextChanged
  el('filtro-socio').addEventListener('change', pintarRegistros);  // Picker.SelectedIndexChanged
  el('limpiar-filtros').addEventListener('click', () => { el('filtro-texto').value = ''; el('filtro-socio').value = ''; pintarRegistros(); });
  const cargarRegistros = filas => filas.forEach(([socioId, n, animo, h, notas]) =>
    registros.push({ id: siguienteRegistro++, socioId, fecha: dia(n), animo, horas: h, notas }));

  reiniciarFormulario(); pintarPickers();

  if (!fusion) {
    // ---------- Módulo: TabBar con dos ShellContent ----------
    document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.tab)));
    document.addEventListener('marco:pantalla', e => {
      visita++;
      document.querySelectorAll('[data-tab]').forEach(b => {
        const on = b.dataset.tab === e.detail.id;
        b.classList.toggle('seleccionado', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
    });
    el('ejemplos').addEventListener('click', () => {
      if (registros.length) return;
      cargarRegistros([[1, 0, 8, 1.5, 'Rodaje suave y estiramientos'], [2, -1, 6, 2, 'Pesas; algo cansado'],
        [1, -2, 5, 0.5, 'Día de descanso activo'], [3, -3, 9, 1, 'Natación, muy bien']]);
      pintarRegistros();
    });
    pintarRegistros();
    return;
  }

  // ---------- Fusión: Shell de D04 (Club con Socios/Alta) + Bienestar (Registrar/Registros) ----------
  const SECCION = { lista: 'club', ficha: 'club', alta: 'club', registrar: 'bienestar', registros: 'bienestar' };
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
    marcar('[data-flyout]', b => b.dataset.flyout === (id === 'acerca' ? 'acerca' : seccion));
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
  });
  el('hamburguesa').addEventListener('click', () => {
    const plegado = el('shell').classList.toggle('plegado');
    el('hamburguesa').setAttribute('aria-expanded', !plegado);
  });
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => irTab(b.dataset.tab)));
  document.querySelectorAll('[data-flyout]').forEach(b => b.addEventListener('click', () =>
    b.dataset.flyout === 'acerca' ? Marco.ir('acerca') : irTab(ultimaTab[b.dataset.flyout])));
  const ayuda = () => Marco.alerta('Ayuda', 'Club agrupa socios y altas; Bienestar, los registros diarios. Toca un socio para abrir su ficha; Atrás vuelve a la lista.', 'OK');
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

  // ---------- Pintado de socios (D02–D04) ----------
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
  function pintar() {
    el('lista').replaceChildren(...socios.map(socio => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-fila'; fila.dataset.id = socio.id; fila.tabIndex = 0; fila.setAttribute('role', 'option');
      if (socio.foto) {
        const foto = document.createElement('img');
        foto.className = 'm-imagen m-miniatura'; foto.alt = ''; foto.src = socio.foto; fila.append(foto);
      }
      const label = document.createElement('p'); label.className = 'm-label';
      const nombre = document.createElement('strong'); nombre.textContent = socio.nombre;
      const detalle = document.createElement('span'); detalle.textContent = ` · ${socio.edad} años · ${socio.vip ? 'VIP' : 'Normal'}`;
      label.append(nombre, detalle); fila.append(label);
      fila.addEventListener('click', () => seleccionar(socio.id));                                  // un toque selecciona
      fila.addEventListener('dblclick', () => { seleccionar(socio.id); irRuta(socio.id); });       // dos abren la ficha
      fila.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); seleccionar(socio.id); } });
      return fila;
    }));
    pintarDetalle();
    el('vacio').hidden = socios.length > 0;
    el('ejemplos').disabled = socios.length > 0;
    el('total').textContent = `Socios en esta sesión: ${socios.length}`;
    const ultimo = buscar(ultimoId);
    el('sin-altas').hidden = !!ultimo; el('resumen').hidden = !ultimo;
    if (ultimo) { el('resumen-nombre').textContent = ultimo.nombre; el('resumen-edad').textContent = `${ultimo.edad} años`; }
    seleccionar(seleccionado);
    pintarPickers(); pintarRegistros(); // nombres nuevos y socios borrados llegan a Bienestar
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
      if (seleccionado === socio.id) seleccionado = null;
      if (rutaId === socio.id) rutaId = null; // sin ficha huérfana en la pila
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
    socios[socios.indexOf(socio)] = { ...socio, vip: !socio.vip }; pintar();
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
  pintar();
})();
