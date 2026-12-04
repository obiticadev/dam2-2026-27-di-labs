/* Referencia de comportamiento, no solución MAUI. Datos ficticios en memoria. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const fusion = document.body.dataset.tipo === 'fusion';
  const socios = fusion ? [] : [{ nombre: 'Ana Ruiz', edad: 28, vip: false }];
  let actual = socios[0] || null;
  const ventana = document.querySelector('.app-ventana');
  const campo = el('nombre-carne');
  const estadoNombre = () => { // ampliación: estados propios Valido/Invalido con GoToState desde TextChanged
    const n = campo.value.trim().length, valido = n > 0 && n <= 40;
    if (document.body.classList.contains('con-ampliaciones')) {
      campo.dataset.estado = valido ? 'valido' : 'invalido';
      campo.setAttribute('aria-invalid', !valido);
    } else {
      delete campo.dataset.estado;
      campo.removeAttribute('aria-invalid');
    }
  };
  campo.addEventListener('input', estadoNombre);
  new MutationObserver(estadoNombre).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const tema = oscuro => { // el botón «Modo noche» del marco y #tema comparten estado
    el('tema').textContent = `Simular Windows ${oscuro ? 'claro' : 'oscuro'}`;
    el('tema-actual').textContent = `Tema del sistema simulado: ${oscuro ? 'oscuro' : 'claro'}.`;
  };
  tema(Marco.tema() === 'oscuro'); document.addEventListener('marco-tema', e => tema(e.detail === 'oscuro'));
  el('tema').addEventListener('click', () => Marco.tema(Marco.tema() === 'oscuro' ? 'claro' : 'oscuro'));
  el('color').addEventListener('click', () => {
    ventana.style.setProperty('--club', ventana.style.getPropertyValue('--club') === '#006b5e' ? '#512bd4' : '#006b5e');
  });

  function pintarFicha() {
    el('sin-ficha').hidden = !!actual;
    el('con-ficha').hidden = !actual;
    if (!actual) return;
    el('ficha-nombre').textContent = actual.nombre;
    el('ficha-edad').textContent = `${actual.edad} años`;
    el('ficha-tipo').textContent = actual.vip ? 'Socio VIP' : 'Socio normal';
    el('ficha-ventaja').textContent = actual.vip ? 'Acceso a la sala y reserva preferente de pista.' : 'Acceso a la sala de entrenamiento.';
    el('tarjeta').classList.toggle('vip', actual.vip);
    el('vip').textContent = actual.vip ? 'Quitar VIP' : 'Activar VIP';
    el('vip').setAttribute('aria-pressed', actual.vip);
    if (fusion) el('resumen-nombre').textContent = actual.nombre;
    estadoNombre();
  }
  el('vip').addEventListener('click', () => {
    if (!actual) return;
    actual.vip = !actual.vip;
    pintarFicha();
  });
  el('bloquear').addEventListener('click', () => {
    campo.disabled = !campo.disabled;
    el('aplicar').disabled = campo.disabled;
    el('bloquear').textContent = campo.disabled ? 'Habilitar edición' : 'Bloquear edición';
    el('bloquear').setAttribute('aria-pressed', campo.disabled);
  });
  el('aplicar').addEventListener('click', () => {
    if (!actual || campo.disabled) return;
    const nombre = campo.value.trim();
    let mensaje = '';
    if (!nombre) mensaje = 'Escribe el nombre del carné.';
    else if (socios.some(s => s !== actual && s.nombre.toLowerCase() === nombre.toLowerCase())) mensaje = 'Ya existe un socio con ese nombre.';
    el('error-ficha').textContent = mensaje;
    el('error-ficha').hidden = !mensaje;
    if (mensaje) return;
    actual.nombre = nombre;
    campo.value = nombre;
    pintarFicha();
  });
  pintarFicha();

  if (!fusion) return;
  document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.ir)));
  const nombre = el('nombre');
  const edad = el('edad');
  const guardar = el('guardar');
  nombre.addEventListener('input', () => { el('caracteres').textContent = `${nombre.value.length} / 40 caracteres`; });
  edad.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); darDeAlta(); }
  });
  guardar.addEventListener('click', darDeAlta);
  el('limpiar').addEventListener('click', () => {
    nombre.value = edad.value = '';
    el('caracteres').textContent = '0 / 40 caracteres';
    el('error').textContent = '';
    el('error').hidden = true;
    nombre.focus();
  });
  async function darDeAlta() {
    if (guardar.disabled) return;
    const textoNombre = nombre.value.trim();
    const textoEdad = edad.value.trim();
    const numeroEdad = Number(textoEdad);
    let mensaje = '';
    if (!textoNombre) mensaje = 'Escribe el nombre del socio.';
    else if (!/^[+-]?\d+$/.test(textoEdad) || !Number.isInteger(numeroEdad) || numeroEdad < 16 || numeroEdad > 99) mensaje = 'La edad debe ser un número entero entre 16 y 99 años.';
    else if (socios.some(s => s.nombre.toLowerCase() === textoNombre.toLowerCase())) mensaje = 'Ya existe un socio con ese nombre.';
    el('error').textContent = mensaje;
    el('error').hidden = !mensaje;
    if (mensaje) return;
    const focoPrevio = document.activeElement;
    guardar.disabled = true;
    try {
      if (!await Marco.alerta('Confirmar alta', `¿Dar de alta a ${textoNombre}, de ${numeroEdad} años?`, 'Sí, dar de alta', 'Cancelar')) return;
      actual = { nombre: textoNombre, edad: numeroEdad, vip: false };
      socios.push(actual);
      campo.value = actual.nombre;
      campo.disabled = el('aplicar').disabled = false;
      el('bloquear').textContent = 'Bloquear edición';
      el('bloquear').setAttribute('aria-pressed', 'false');
      el('error-ficha').hidden = true;
      pintarFicha();
      el('resumen-edad').textContent = `${actual.edad} años`;
      el('total').textContent = `Altas de esta sesión: ${socios.length}`;
      el('sin-altas').hidden = true;
      el('resumen').hidden = false;
    } finally {
      guardar.disabled = false;
      focoPrevio.focus();
    }
  }
})();
