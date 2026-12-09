/* Referencia HTML, no solución MAUI. Socios ficticios y fotos solo en memoria. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const socios = [];
  let siguienteId = 1, seleccionado = null, ultimoId = null;
  let editId = null, fotoBorrador = '', revisionFoto = 0, ocupado = false;
  const buscar = id => socios.find(s => s.id === id);
  const error = (id, mensaje = '') => { el(id).textContent = mensaje; el(id).hidden = !mensaje; };
  function validar(nombre, edad, id) {
    if (!nombre) return 'Escribe el nombre del socio.';
    if (!/^[+-]?\d+$/.test(edad) || !Number.isInteger(Number(edad)) || Number(edad) < 16 || Number(edad) > 99)
      return 'La edad debe ser un número entero entre 16 y 99 años.';
    if (socios.some(s => s.id !== id && s.nombre.toLowerCase() === nombre.toLowerCase()))
      return 'Ya existe un socio con ese nombre.';
    return '';
  }
  function imagen(id, vacio, fuente) {
    el(id).hidden = !fuente;
    el(vacio).hidden = !!fuente;
    if (fuente) el(id).src = fuente;
    else el(id).removeAttribute('src');
  }
  function pintarFicha() {
    const socio = buscar(seleccionado);
    el('sin-ficha').hidden = !!socio;
    el('con-ficha').hidden = !socio;
    if (!socio) return;
    el('ficha-nombre').textContent = socio.nombre;
    el('ficha-edad').textContent = `${socio.edad} años`;
    el('ficha-tipo').textContent = socio.vip ? 'Socio VIP' : 'Socio normal';
    el('ficha-ventaja').textContent = socio.vip ? 'Acceso a la sala y reserva preferente de pista.' : 'Acceso a la sala de entrenamiento.';
    el('tarjeta').classList.toggle('vip', socio.vip);
    if (el('vip')) {
      el('vip').textContent = socio.vip ? 'Quitar VIP' : 'Activar VIP';
      el('vip').setAttribute('aria-pressed', socio.vip);
    }
    imagen('foto-ficha', 'sin-foto-ficha', socio.foto);
  }
  function seleccionar(id) {
    seleccionado = buscar(id)?.id ?? null;
    el('lista').querySelectorAll('.m-item').forEach(fila => {
      const activa = Number(fila.dataset.id) === seleccionado;
      fila.classList.toggle('seleccionado', activa);
      fila.setAttribute('aria-selected', activa);
    });
    const socio = buscar(seleccionado);
    el('seleccion').textContent = socio ? `Seleccionado: ${socio.nombre}.` : 'Ningún socio seleccionado.';
    ['abrir-ficha', 'editar', 'borrar'].forEach(id => { el(id).disabled = !socio; });
    pintarFicha();
  }
  const deslizable = () => document.body.classList.contains('con-ampliaciones');
  function deslizar(fila, abrir) { // una sola fila abierta a la vez
    el('lista').querySelectorAll('.m-item.abierta').forEach(f => f.classList.remove('abierta'));
    fila.classList.toggle('abierta', abrir);
  }
  function pintar() {
    el('lista').replaceChildren(...socios.map(socio => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-fila'; fila.dataset.id = socio.id; fila.tabIndex = 0;
      fila.setAttribute('role', 'option');
      if (socio.foto) {
        const foto = document.createElement('img');
        foto.className = 'm-imagen m-miniatura'; foto.alt = ''; foto.src = socio.foto; fila.append(foto);
      }
      const label = document.createElement('p'); label.className = 'm-label';
      const nombre = document.createElement('strong'); nombre.textContent = socio.nombre;
      const detalle = document.createElement('span'); detalle.textContent = ` · ${socio.edad} años · ${socio.vip ? 'VIP' : 'Normal'}`;
      label.append(nombre, detalle); fila.append(label);
      fila.addEventListener('click', () => seleccionar(socio.id));
      fila.addEventListener('dblclick', () => { seleccionar(socio.id); Marco.ir('ficha'); });
      // Ampliación SwipeView: RightItems Editar/Borrar con los mismos métodos que los botones.
      const swipe = document.createElement('div'); swipe.className = 'm-swipe';
      [['Editar', () => Marco.ir('edicion')], ['Borrar', () => el('borrar').click()]].forEach(([texto, accion]) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = texto;
        b.className = `m-swipe-${texto.toLowerCase()}`;
        b.addEventListener('click', e => { e.stopPropagation(); deslizar(fila, false); seleccionar(socio.id); accion(); });
        swipe.append(b);
      });
      fila.append(swipe);
      let x0 = null;
      fila.addEventListener('pointerdown', e => {
        x0 = e.clientX; // capturar: el arrastre puede terminar fuera de la fila
        if (deslizable() && !e.target.closest('button')) fila.setPointerCapture(e.pointerId);
      });
      fila.addEventListener('pointerup', e => {
        if (x0 !== null && deslizable() && Math.abs(e.clientX - x0) > 40) deslizar(fila, e.clientX < x0);
        x0 = null;
      });
      fila.addEventListener('keydown', e => {
        if (e.target === fila && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); seleccionar(socio.id); }
        else if (e.target === fila && e.key === 'ArrowLeft' && deslizable()) { // swipeView.Open(OpenSwipeItem.RightItems)
          e.preventDefault(); deslizar(fila, true); swipe.firstChild.focus();
        } else if (fila.classList.contains('abierta') && (e.key === 'ArrowRight' || e.key === 'Escape')) {
          e.preventDefault(); e.stopPropagation(); deslizar(fila, false); fila.focus();
        }
      });
      return fila;
    }));
    el('vacio').hidden = socios.length > 0;
    el('ejemplos').disabled = socios.length > 0;
    el('total').textContent = `Socios en esta sesión: ${socios.length}`;
    const ultimo = buscar(ultimoId);
    el('sin-altas').hidden = !!ultimo;
    el('resumen').hidden = !ultimo;
    if (ultimo) {
      el('resumen-nombre').textContent = ultimo.nombre;
      el('resumen-edad').textContent = `${ultimo.edad} años`;
    }
    seleccionar(seleccionado);
  }
  document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.ir)));
  el('ejemplos').addEventListener('click', () => {
    if (socios.length) return;
    socios.push({ id: siguienteId++, nombre: 'Ana Ruiz', edad: 28, vip: false, foto: '' },
      { id: siguienteId++, nombre: 'Bruno Díaz', edad: 37, vip: true, foto: '' });
    pintar();
  });
  el('abrir-ficha').addEventListener('click', () => Marco.ir('ficha'));
  el('editar').addEventListener('click', () => Marco.ir('edicion'));
  el('editar-ficha').addEventListener('click', () => Marco.ir('edicion'));
  el('nombre').addEventListener('input', () => { el('caracteres').textContent = `${el('nombre').value.length} / 40 caracteres`; });
  el('limpiar').addEventListener('click', () => {
    el('nombre').value = el('edad').value = '';
    el('caracteres').textContent = '0 / 40 caracteres'; error('error'); el('nombre').focus();
  });
  el('edad').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); darDeAlta(); }
  });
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
      socios.push(socio); seleccionado = ultimoId = socio.id; pintar();
    } finally { ocupado = false; el('guardar').disabled = false; foco.focus(); }
  }
  function prepararEdicion() {
    const socio = buscar(seleccionado);
    editId = socio?.id ?? null; fotoBorrador = socio?.foto || ''; revisionFoto++;
    el('sin-edicion').hidden = !!socio; el('con-edicion').hidden = !socio;
    el('guardar-edicion').disabled = false; el('archivo-foto').value = '';
    error('error-edicion'); error('error-foto');
    if (!socio) return;
    el('edit-nombre').value = socio.nombre; el('edit-edad').value = socio.edad;
    imagen('foto-borrador', 'sin-foto-borrador', fotoBorrador);
  }
  document.addEventListener('marco:pantalla', e => {
    if (e.detail.id === 'edicion') prepararEdicion();
    else { editId = null; fotoBorrador = ''; revisionFoto++; }
    if (e.detail.id === 'ficha') {
      pintarFicha();
      if (el('nombre-carne')) {
        el('nombre-carne').value = buscar(seleccionado)?.nombre || '';
        el('nombre-carne').disabled = el('aplicar').disabled = false;
        el('bloquear').textContent = 'Bloquear edición'; el('bloquear').setAttribute('aria-pressed', false);
        error('error-ficha');
      }
    }
  });
  el('cancelar-edicion').addEventListener('click', () => Marco.ir('lista'));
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
      if (editId !== anterior.id || revision !== revisionFoto) return;
      socios[socios.findIndex(s => s.id === anterior.id)] = actualizado;
      pintar(); Marco.ir('lista');
    } finally { ocupado = false; el('guardar-edicion').disabled = false; }
  });
  el('borrar').addEventListener('click', async () => {
    const socio = buscar(seleccionado);
    if (!socio || ocupado) return;
    ocupado = true;
    try {
      if (!await Marco.alerta('Confirmar borrado', `¿Borrar a ${socio.nombre}? No se puede deshacer.`, 'Sí, borrar', 'Cancelar')) return;
      socios.splice(socios.findIndex(s => s.id === socio.id), 1);
      seleccionado = null;
      if (ultimoId === socio.id) {
        ultimoId = null; el('sin-altas').textContent = 'El último socio dado de alta ha sido eliminado.';
      }
      pintar();
    } finally { ocupado = false; }
  });
  el('elegir-foto').addEventListener('click', () => el('archivo-foto').click());
  el('archivo-foto').addEventListener('change', async () => {
    const archivo = el('archivo-foto').files[0];
    if (!archivo || !buscar(editId)) return;
    const revision = ++revisionFoto;
    el('archivo-foto').value = ''; error('error-foto');
    el('guardar-edicion').disabled = false;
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
  if (document.body.dataset.tipo === 'fusion') {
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
      const socio = buscar(seleccionado);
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
      const socio = buscar(seleccionado);
      if (!socio || el('aplicar').disabled || ocupado) return;
      const nombre = el('nombre-carne').value.trim();
      const mensaje = validar(nombre, String(socio.edad), socio.id); error('error-ficha', mensaje);
      if (mensaje) return;
      socios[socios.indexOf(socio)] = { ...socio, nombre }; el('nombre-carne').value = nombre; pintar();
    });
  }
  pintar();
})();
