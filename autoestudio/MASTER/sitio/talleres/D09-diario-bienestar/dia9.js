/* Referencia HTML del día 9 (Mi Diario de Bienestar), no solución MAUI. Datos ficticios.
   Las «preferencias» viven en localStorage con claves master-d09-modulo/…, separadas de las del marco:
   pref/registrosDiarios guarda el JSON de la lista (como Preferences.Set) y usuario, el nombre del Simulador.
   Recargar = cerrar y abrir la app: lo guardado sigue ahí. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const PREFIJO = 'master-d09-modulo/', CLAVE = 'pref/registrosDiarios', USUARIO = 'usuario';
  const almacen = {
    leer: n => { try { return localStorage.getItem(PREFIJO + n); } catch (_) { return null; } },
    escribir: (n, t) => { try { localStorage.setItem(PREFIJO + n, t); } catch (_) { /* sin almacenamiento */ } },
    borrar: n => { try { localStorage.removeItem(PREFIJO + n); } catch (_) { /* idem */ } },
  };
  const conAmpliaciones = () => document.body.classList.contains('con-ampliaciones');
  const dos = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); }; // DateTime.Today.AddDays(n)
  const es = fecha => fecha.slice(0, 10).split('-').reverse().join('/');                  // ToString("dd/MM/yyyy")
  const decimal = n => n.toFixed(1).replace('.', ',');                                    // ToString("F1") en es-ES

  // ---------- Almacén: una clave, una lista (JSON + Preferences) ----------
  function cargar() {
    try {
      const lista = JSON.parse(almacen.leer(CLAVE) || '[]');
      return Array.isArray(lista) ? lista.filter(r => r && typeof r.Fecha === 'string') : [];
    } catch (_) { return []; }
  }
  const guardar = lista => almacen.escribir(CLAVE, JSON.stringify(lista));
  const registro = (fecha, nota, actividad, energia) =>
    ({ Fecha: `${fecha}T00:00:00`, Nota: nota, NivelActividad: actividad, NivelEnergia: energia });

  // ---------- Flyout de Shell ----------
  const shell = el('shell');
  el('hamburguesa').addEventListener('click', () => {
    const plegado = shell.classList.toggle('plegado');
    el('hamburguesa').setAttribute('aria-expanded', !plegado);
  });
  document.querySelectorAll('[data-flyout]').forEach(b => b.addEventListener('click', () => Marco.ir(b.dataset.flyout)));

  // ---------- Inicio: saludo con el usuario del sistema ----------
  const usuario = () => (almacen.leer(USUARIO) || '').trim() || 'María';
  const pintarSaludo = () => { el('saludo').textContent = `¡Bienvenido, ${usuario()}!`; };

  // ---------- Registro diario ----------
  let energia = 1, ocupado = false;
  const pintarActividad = () => {
    const v = Number(el('reg-actividad').value);
    el('reg-actividad-texto').textContent = `Actividad física: ${v} / 10`;
    el('reg-barra').value = v / 10; // Progress = valor / 10, en tiempo real
  };
  const pintarEnergia = () => { el('reg-energia-texto').textContent = `Nivel de energía: ${energia}`; };
  el('reg-actividad').addEventListener('input', pintarActividad); // ValueChanged
  el('energia-menos').addEventListener('click', () => { energia = Math.max(1, energia - 1); pintarEnergia(); });
  el('energia-mas').addEventListener('click', () => { energia = Math.min(5, energia + 1); pintarEnergia(); });
  function reiniciarRegistro() {
    el('reg-fecha').value = dia(0); el('reg-nota').value = ''; el('reg-actividad').value = 0; energia = 1;
    el('reg-error').hidden = true; pintarActividad(); pintarEnergia();
  }
  el('reg-guardar').addEventListener('click', async () => {
    if (ocupado) return;
    const fecha = el('reg-fecha').value;
    if (!fecha) { el('reg-error').textContent = 'Elige una fecha.'; el('reg-error').hidden = false; return; } // solo HTML
    el('reg-error').hidden = true;
    ocupado = true;
    try {
      const lista = cargar();
      lista.push(registro(fecha, el('reg-nota').value, Math.round(Number(el('reg-actividad').value)), energia));
      guardar(lista);
      await Marco.alerta('Registro guardado', `Registro del ${es(fecha)} guardado.`, 'OK');
      reiniciarRegistro();
    } finally { ocupado = false; }
  });

  // ---------- Estadísticas: Where por rango y Average, con el caso vacío ----------
  let registrosEstadisticas = [];
  function mostrar(actividad, energiaMedia) {
    const texto = (id, etiqueta, valor) => {
      const b = document.createElement('strong');
      b.textContent = `${etiqueta}: ${valor === null ? 'Sin datos' : decimal(valor)}`;
      el(id).replaceChildren(b);
    };
    texto('est-actividad', 'Promedio actividad física', actividad);
    texto('est-energia', 'Promedio energía', energiaMedia);
    el('est-barra-actividad').value = actividad === null ? 0 : actividad / 10;
    el('est-barra-energia').value = energiaMedia === null ? 0 : energiaMedia / 5;
  }
  function calcular() {
    const desde = el('est-desde').value, hasta = el('est-hasta').value;
    el('est-error').hidden = true;
    // Ampliación: rango de fechas válido. Sin ella, el rango al revés da «Sin datos» (DT7).
    if (conAmpliaciones() && desde && hasta && desde > hasta) {
      el('est-error').textContent = 'La fecha Desde no puede ser posterior a Hasta.'; el('est-error').hidden = false; return;
    }
    const filtrados = registrosEstadisticas.filter(r => desde && hasta && r.Fecha.slice(0, 10) >= desde && r.Fecha.slice(0, 10) <= hasta);
    if (!filtrados.length) { mostrar(null, null); return; } // Average sobre una lista vacía lanza una excepción
    const media = clave => filtrados.reduce((s, r) => s + r[clave], 0) / filtrados.length;
    mostrar(media('NivelActividad'), media('NivelEnergia'));
  }
  el('est-calcular').addEventListener('click', calcular);
  function alAparecerEstadisticas() { // OnAppearing
    registrosEstadisticas = cargar();
    el('est-desde').value = dia(-7); el('est-hasta').value = dia(0);
    calcular();
  }

  // ---------- Registros: OrderByDescending(Fecha) y Eliminar con confirmación ----------
  let registrosLista = [];
  function pintarRegistros() {
    const ordenados = registrosLista.map((r, i) => [r, i])
      .sort((a, b) => b[0].Fecha.localeCompare(a[0].Fecha) || a[1] - b[1]).map(([r]) => r); // orden estable
    el('lista-registros').replaceChildren(...ordenados.map(r => {
      const fila = document.createElement('div');
      fila.className = 'm-item m-registro'; fila.dataset.fecha = r.Fecha.slice(0, 10);
      const datos = document.createElement('div'); datos.className = 'm-datos';
      const linea = (texto, fuerte) => {
        const p = document.createElement('p'); p.className = 'm-label';
        if (fuerte) { const b = document.createElement('strong'); b.textContent = texto; p.append(b); } else p.textContent = texto;
        return p;
      };
      datos.append(linea(`Fecha: ${es(r.Fecha)}`, true), linea(r.Nota ? r.Nota : 'Sin nota'),
        linea(`Actividad física: ${r.NivelActividad} · Nivel de energía: ${r.NivelEnergia}`));
      const boton = document.createElement('button');
      boton.type = 'button'; boton.className = 'm-button'; boton.textContent = 'Eliminar';
      boton.setAttribute('aria-label', `Eliminar el registro del ${es(r.Fecha)}`);
      boton.addEventListener('click', async () => {
        if (ocupado) return;
        ocupado = true;
        try {
          if (!await Marco.alerta('Confirmar eliminación', `¿Seguro que quieres eliminar el registro del ${es(r.Fecha)}?`, 'Sí', 'No')) return;
          const i = registrosLista.indexOf(r); // el mismo objeto de la lista mostrada
          if (i >= 0) { registrosLista.splice(i, 1); guardar(registrosLista); }
          pintarRegistros();
        } finally { ocupado = false; }
      });
      fila.append(datos, boton);
      return fila;
    }));
    el('registros-vacio').hidden = registrosLista.length > 0;
  }

  // ---------- Simulador de Preferences (solo HTML) ----------
  function pintarSimulador() {
    el('sim-usuario').value = usuario();
    const json = almacen.leer(CLAVE);
    let texto = '(la clave no existe)';
    if (json !== null) { try { texto = JSON.stringify(JSON.parse(json), null, 2); } catch (_) { texto = json; } }
    el('sim-json').value = texto;
  }
  el('sim-usuario').addEventListener('input', () => { almacen.escribir(USUARIO, el('sim-usuario').value); pintarSaludo(); });
  el('sim-ejemplos').addEventListener('click', () => {
    guardar([
      registro(dia(-20), 'Semana dura, poco movimiento.', 2, 1),
      registro(dia(-9), 'Excursión al monte con amigos.', 9, 5),
      registro(dia(-5), 'Algo cansado después del trabajo.', 3, 2),
      registro(dia(-2), 'Clase de natación, muy bien.', 8, 5),
      registro(dia(0), 'Paseo largo al salir de clase.', 6, 4),
    ]);
    pintarSimulador(); el('sim-estado').textContent = 'Cinco registros de ejemplo guardados.';
  });
  el('sim-borrar').addEventListener('click', () => {
    try { Object.keys(localStorage).filter(k => k.startsWith(PREFIJO + 'pref/')).forEach(k => localStorage.removeItem(k)); } catch (_) { /* idem */ }
    pintarSimulador(); el('sim-estado').textContent = 'Preferencias borradas.';
  });

  // ---------- OnAppearing de cada página ----------
  document.addEventListener('marco:pantalla', e => {
    const id = e.detail.id;
    document.querySelectorAll('[data-flyout]').forEach(b => {
      const on = b.dataset.flyout === id;
      b.classList.toggle('seleccionado', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (id === 'inicio') pintarSaludo();
    if (id === 'estadisticas') alAparecerEstadisticas();
    if (id === 'registros') { registrosLista = cargar(); pintarRegistros(); }
    if (id === 'simulador') { pintarSimulador(); el('sim-estado').textContent = ''; }
  });
  pintarSaludo(); reiniciarRegistro();
})();
