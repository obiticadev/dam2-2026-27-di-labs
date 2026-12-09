/* Referencia HTML, no solución MAUI. Socios ficticios y fotos solo en memoria.
   Simula Shell: flyout con el FlyoutItem «Club» (dos pestañas) y «Acerca del club», ruta de detalle
   con ?id=, pila de la pestaña principal (rutaId) y una página modal que tapa el Shell. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const fusion = document.body.dataset.tipo === 'fusion';
  const [RAIZ, SEGUNDA, DETALLE, MODAL] = fusion ? ['lista', 'alta', 'ficha', 'edicion'] : ['socios', 'horario', 'detalle', 'modal'];
  const socios = fusion ? [] : [
    { id: 1, nombre: 'Ana Ruiz', edad: 28, vip: false, foto: '' },
    { id: 2, nombre: 'Bruno Díaz', edad: 37, vip: true, foto: '' },
    { id: 3, nombre: 'Carla Gil', edad: 22, vip: false, foto: '' },
  ];
  let siguienteId = socios.length + 1, seleccionado = null, ultimoId = null;
  let rutaId = null, actual = null, origen = null, tabActual = RAIZ, pendienteEdicion = null;
  let editId = null, fotoBorrador = '', revisionFoto = 0, ocupado = false, visita = 0; // visita: cambia en cada navegación
  const buscar = id => socios.find(s => s.id === id);
  const error = (id, mensaje = '') => { el(id).textContent = mensaje; el(id).hidden = !mensaje; };
  function validar(nombre, edad, id) {
    if (!nombre) return 'Escribe el nombre del socio.';
    if (!/^[+-]?\d+$/.test(edad) || Number(edad) < 16 || Number(edad) > 99)
      return 'La edad debe ser un número entero entre 16 y 99 años.';
    if (socios.some(s => s.id !== id && s.nombre.toLowerCase() === nombre.toLowerCase()))
      return 'Ya existe un socio con ese nombre.';
    return '';
  }

  // ---------- Navegación del Shell ----------
  const irTab = tab => Marco.ir(tab === RAIZ && rutaId !== null ? DETALLE : tab); // cada pestaña conserva su pila
  const irRuta = id => { if (buscar(id)) { rutaId = id; Marco.ir(DETALLE); } };   // GoToAsync($"socio?id={id}")
  const abrirModal = id => { pendienteEdicion = id ?? null; Marco.ir(MODAL); };      // PushModalAsync
  const cerrarModal = () => Marco.ir(origen || RAIZ);                                  // PopModalAsync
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
    if (id === MODAL && actual !== MODAL) origen = actual;
    if (id === RAIZ) rutaId = null; // la raíz de la pestaña vacía su pila
    actual = id;
    const tab = id === SEGUNDA ? SEGUNDA : id === RAIZ || id === DETALLE ? RAIZ : null;
    if (tab) tabActual = tab;
    el('flyout').hidden = id === MODAL;
    document.querySelector('#pestanas > .m-nav').hidden = !tab;
    marcar('[data-tab]', b => b.dataset.tab === tab);
    marcar('[data-flyout]', b => b.dataset.flyout === (id === 'acerca' ? 'acerca' : tab && 'club'));
    cerrarMenu();
    if (id === DETALLE) pintarDetalle();
    if (id === MODAL) prepararModal();
    else { editId = null; fotoBorrador = ''; revisionFoto++; }
    if (fusion && id === DETALLE) {
      el('nombre-carne').value = buscar(rutaId)?.nombre || '';
      el('nombre-carne').disabled = el('aplicar').disabled = false;
      el('bloquear').textContent = 'Bloquear edición'; el('bloquear').setAttribute('aria-pressed', false);
      error('error-ficha');
    }
  });
  el('hamburguesa').addEventListener('click', () => {
    const plegado = el('shell').classList.toggle('plegado');
    el('hamburguesa').setAttribute('aria-expanded', !plegado);
  });
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => irTab(b.dataset.tab)));
  document.querySelectorAll('[data-flyout]').forEach(b => b.addEventListener('click', () =>
    b.dataset.flyout === 'club' ? irTab(tabActual) : Marco.ir('acerca')));
  const ayuda = () => Marco.alerta('Ayuda', 'Club agrupa las pestañas del club. Toca un socio para abrir su ficha; Atrás vuelve a la lista.', 'OK');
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
  document.querySelectorAll('.m-atras').forEach(b => b.addEventListener('click', () => Marco.ir(RAIZ))); // GoToAsync("..")
  el('nuevo-socio').addEventListener('click', () => (fusion ? Marco.ir(SEGUNDA) : abrirModal())); // fusión: GoToAsync("//club/alta")

  // ---------- Pintado ----------
  function pintarDetalle() {
    const socio = buscar(rutaId);
    const [sin, con, pre] = fusion ? ['sin-ficha', 'con-ficha', 'ficha'] : ['sin-detalle', 'con-detalle', 'detalle'];
    el(sin).hidden = !!socio; el(con).hidden = !socio;
    if (!socio) return;
    el(`${pre}-ruta`).textContent = `Parámetro recibido: id = ${socio.id}`;
    el(`${pre}-nombre`).textContent = socio.nombre;
    el(`${pre}-edad`).textContent = `${socio.edad} años`;
    el(`${pre}-tipo`).textContent = socio.vip ? 'Socio VIP' : 'Socio normal';
    el('tarjeta').classList.toggle('vip', socio.vip);
    if (!fusion) return;
    el('ficha-ventaja').textContent = socio.vip ? 'Acceso a la sala y reserva preferente de pista.' : 'Acceso a la sala de entrenamiento.';
    el('vip').textContent = socio.vip ? 'Quitar VIP' : 'Activar VIP';
    el('vip').setAttribute('aria-pressed', socio.vip);
    imagen('foto-ficha', 'sin-foto-ficha', socio.foto);
  }
  function imagen(id, vacio, fuente) {
    el(id).hidden = !fuente; el(vacio).hidden = !!fuente;
    if (fuente) el(id).src = fuente; else el(id).removeAttribute('src');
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
      fila.className = 'm-item m-fila'; fila.dataset.id = socio.id; fila.tabIndex = 0;
      fila.setAttribute('role', fusion ? 'option' : 'button');
      if (socio.foto) {
        const foto = document.createElement('img');
        foto.className = 'm-imagen m-miniatura'; foto.alt = ''; foto.src = socio.foto; fila.append(foto);
      }
      const label = document.createElement('p'); label.className = 'm-label';
      const nombre = document.createElement('strong'); nombre.textContent = socio.nombre;
      const detalle = document.createElement('span'); detalle.textContent = ` · ${socio.edad} años · ${socio.vip ? 'VIP' : 'Normal'}`;
      label.append(nombre, detalle); fila.append(label);
      // Módulo: un toque navega. Fusión (D03): un toque selecciona y dos abren la ficha.
      const accion = () => (fusion ? seleccionar(socio.id) : irRuta(socio.id));
      fila.addEventListener('click', accion);
      if (fusion) fila.addEventListener('dblclick', () => { seleccionar(socio.id); irRuta(socio.id); });
      fila.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); accion(); } });
      return fila;
    }));
    el('titleview-total').textContent = `${socios.length} ${socios.length === 1 ? 'socio' : 'socios'}`;
    pintarDetalle();
    if (!fusion) return;
    el('vacio').hidden = socios.length > 0;
    el('ejemplos').disabled = socios.length > 0;
    el('total').textContent = `Socios en esta sesión: ${socios.length}`;
    const ultimo = buscar(ultimoId);
    el('sin-altas').hidden = !!ultimo; el('resumen').hidden = !ultimo;
    if (ultimo) { el('resumen-nombre').textContent = ultimo.nombre; el('resumen-edad').textContent = `${ultimo.edad} años`; }
    seleccionar(seleccionado);
  }

  // ---------- Alta (módulo: página modal; fusión: pestaña Alta de D01) ----------
  el('edad').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); darDeAlta(); } });
  el('guardar').addEventListener('click', darDeAlta);
  async function darDeAlta() {
    if (el('guardar').disabled || ocupado) return;
    const nombre = el('nombre').value.trim(), edad = el('edad').value.trim();
    const mensaje = validar(nombre, edad); error('error', mensaje);
    if (mensaje) return;
    const foco = document.activeElement, abierta = visita; el('guardar').disabled = true; ocupado = true;
    try {
      if (!await Marco.alerta('Confirmar alta', `¿Dar de alta a ${nombre}, de ${Number(edad)} años?`, 'Sí, dar de alta', 'Cancelar')) return;
      if (!fusion && abierta !== visita) return; // la modal que pidió confirmar ya se cerró: su borrador se descarta
      const socio = { id: siguienteId++, nombre, edad: Number(edad), vip: false, foto: '' };
      socios.push(socio);
      if (fusion) seleccionado = ultimoId = socio.id;
      pintar();
      if (!fusion) { cerrarModal(); el('nuevo-socio').focus(); }
    } finally { ocupado = false; el('guardar').disabled = false; if (fusion || actual === MODAL) foco.focus(); }
  }
  function prepararModal() {
    if (!fusion) { el('nombre').value = el('edad').value = ''; error('error'); el('nombre').focus(); return; }
    const socio = buscar(pendienteEdicion ?? (origen === DETALLE ? rutaId : seleccionado)); pendienteEdicion = null;
    editId = socio?.id ?? null; fotoBorrador = socio?.foto || ''; revisionFoto++;
    el('sin-edicion').hidden = !!socio; el('con-edicion').hidden = !socio;
    el('guardar-edicion').disabled = !socio; el('archivo-foto').value = '';
    error('error-edicion'); error('error-foto');
    if (!socio) return;
    el('edit-nombre').value = socio.nombre; el('edit-edad').value = socio.edad;
    imagen('foto-borrador', 'sin-foto-borrador', fotoBorrador);
  }
  if (!fusion) { el('cancelar').addEventListener('click', cerrarModal); pintar(); return; }

  // ---------- Fusión: D01 alta, D03 lista/CRUD/foto, D02 ficha ----------
  el('ejemplos').addEventListener('click', () => {
    if (socios.length) return;
    socios.push({ id: siguienteId++, nombre: 'Ana Ruiz', edad: 28, vip: false, foto: '' },
      { id: siguienteId++, nombre: 'Bruno Díaz', edad: 37, vip: true, foto: '' });
    pintar();
  });
  el('abrir-ficha').addEventListener('click', () => irRuta(seleccionado));
  el('editar').addEventListener('click', () => abrirModal(seleccionado));
  el('editar-ficha').addEventListener('click', () => { if (buscar(rutaId)) abrirModal(rutaId); });
  el('nombre').addEventListener('input', () => { el('caracteres').textContent = `${el('nombre').value.length} / 40 caracteres`; });
  el('limpiar').addEventListener('click', () => {
    el('nombre').value = el('edad').value = '';
    el('caracteres').textContent = '0 / 40 caracteres'; error('error'); el('nombre').focus();
  });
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
      socios[socios.findIndex(s => s.id === anterior.id)] = actualizado;
      pintar(); cerrarModal();
    } finally { ocupado = false; el('guardar-edicion').disabled = !buscar(editId); }
  });
  el('borrar').addEventListener('click', async () => {
    const socio = buscar(seleccionado);
    if (!socio || ocupado) return;
    ocupado = true;
    try {
      if (!await Marco.alerta('Confirmar borrado', `¿Borrar a ${socio.nombre}? No se puede deshacer.`, 'Sí, borrar', 'Cancelar')) return;
      socios.splice(socios.findIndex(s => s.id === socio.id), 1);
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
