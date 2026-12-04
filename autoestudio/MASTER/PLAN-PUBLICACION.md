# Publicación y guía del MASTER · Plan de implementación

> **Para agentes:** SUB-SKILL OBLIGATORIA: superpowers:executing-plans (en línea; el MASTER no está en Git, así que sin worktree, scripts SDD ni commits). Pasos con casillas `- [ ]`. **Un bloque por sesión.** El estado vive en la tabla «Backlog» de este archivo y en ESTADO.md.

**Objetivo:** que cada día tenga un panel de guía flotante (enunciado, vídeos, qué hacer y lógica, documentación, criterios, ampliaciones), README con formato, modo día por defecto con botón de modo noche, interruptor de ampliaciones con efecto, y un sitio estático listo para Cloudflare Pages con los apuntes, prácticas y fuentes copiados.

**Arquitectura:** un script de Node (`herramientas/publicar.js`) convierte los Markdown a HTML y genera `guia.js` por día, las copias (`apuntes/`, `practicas/`, `fuentes/`) y la carpeta `sitio/`. El marco (`marco.js`/`marco.css`) añade el panel, el botón de tema y el interruptor mejorado, leyendo `window.MASTER_GUIA`. Las páginas siguen sin librerías.

**Tecnología:** Node ≥ 20 (`node:test`), `marked` (única dependencia de desarrollo, en `herramientas/package.json`), `playwright-core` + Chromium `/usr/bin/chromium` para las pruebas de página, `wrangler` (vía `npx`) para desplegar.

**Spec:** [DISEÑO-PUBLICACION.md](DISEÑO-PUBLICACION.md) (aprobado el 2026-12-04). Contrato del marco y reglas generales: [PLAN.md](PLAN.md) y [DISEÑO.md](DISEÑO.md).

## Cómo continuar (cualquier chat nuevo)

1. Lee DISEÑO-PUBLICACION.md, este plan (sobre todo «Backlog» y el bloque siguiente) y ESTADO.md («Última actualización» y el registro del último bloque).
2. Toma **el primer bloque con estado `pendiente`** del Backlog cuyas dependencias estén `hecho`. Ejecuta solo ese bloque.
3. Línea base antes de tocar nada (ver «Comandos»). Si no está en verde, para y anótalo.
4. Al cerrar: marca el bloque `hecho (fecha)` en el Backlog con una línea de resultado, añade su registro en ESTADO.md y actualiza «Siguiente bloque».
5. Responde en castellano. Sin commits, push ni publicaciones salvo B20 con confirmación expresa del alumno.

## Backlog

| Bloque | Qué | Depende de | Estado |
|---|---|---|---|
| B11b | Maqueta de estilos finales: 2–3 variantes visuales sobre la maqueta aprobada; el alumno elige y se anota en DISEÑO-PUBLICACION §7 | — | hecho (2026-12-04: estilo A; el modo noche se recuerda entre días) |
| B12 | Modo día por defecto y botón «Modo noche» en los 13 HTML | B11b | hecho (2026-12-04: `Marco.tema` + `button.marco-tema`, sin `matchMedia`, D01 con `alta.css`; `prueba-tema.js` 22/22, regresión 100/100 + ejemplo OK) |
| B13 | Interruptor de ampliaciones con efecto visible (cuenta, «Ampliaciones de hoy», marcas «amp.») | B11b | hecho (2026-12-04: estilo A, navegación y destello; 120/120 + ejemplo OK; 60 capturas revisadas; límite del detector en ESTADO.md) |
| B14 | `publicar.js` I: README/MAPA/DISEÑO → HTML, `guia.js`, comprobación de enlaces | — | hecho (2026-12-04: 10 documentos + 7 guías, 0 rotos internos; 18/18 nuevas, regresión 138/138 + ejemplo OK; sin copias/sitio) |
| B15 | `publicar.js` II: copia de bóveda, prácticas y `Fuentes/`; conversión Obsidian; carpeta `sitio/` | B14 | hecho (2026-12-04: 46 notas, 9 prácticas, 180 Fuentes —148 imágenes—; sitio limpio de 282 archivos; 0 rotos estáticos en MASTER/sitio; 145/145 + ejemplo OK) |
| B16 | Panel «Guía del día», «README del día» → `README.html` y franja compacta | B11b, B13, B14 | hecho (2026-12-04: 19/19 guía, 164/164 + ejemplo OK; 36 capturas, revisor ship; sitio regenerado, 13 HTML con enlaces dinámicos comprobados; panel adaptable aprobado) |
| B17 | Enunciado breve en los 7 README | B14 | hecho (2026-12-04: 7 enunciados de 386–470 caracteres; prueba B17 rojo → verde, 165/165 + ejemplo OK; sitio regenerado, 0 rotos; panel comprobado en los 13 HTML) |
| B18 | Ampliaciones de D01, D02 y D03 | B13 | hecho (2026-12-04: ReturnType/Completed, GoToState y SwipeView; fuentes verificadas; 170/170 + ejemplo OK; 0 rotos; 30 capturas) |
| B19 | Ampliaciones de D06 y D07 | B13, B18 | hecho (2026-12-04: D06 `INotifyPropertyChanged` en módulo y las dos fusiones; D07 `SwipeView` + `GoToState` opcionales; Learn verificado; 174/174 + ejemplo OK; 0 rotos; 24 capturas) |
| B20 | Sección «Publicar» del README, prueba del sitio servido, revisión final y despliegue (con confirmación) | B12–B19 | pendiente |

## Global Constraints

- Sin dependencias en tiempo de ejecución: los HTML de talleres, apuntes y README generados usan solo JS/CSS propios. `marked` solo en el script.
- Contrato del marco intacto: `.m-*`, `Marco.ir`, `Marco.alerta`, `.m-error`, `DIAS`, `data-dia`/`data-tipo`, `data-ampliacion`/`data-ancla`. Solo se **añade** API.
- Todo funciona por `file://` y sin conexión; las pruebas abren Chromium con `offline: true` y fallan si hay errores de consola o peticiones que no sean `file:`/`data:`.
- Las 78 pruebas de días + `prueba-ejemplo.js` siguen en verde al cerrar cada bloque.
- Cada cambio de comportamiento: prueba en rojo primero, luego verde, luego regresión completa.
- Bloques que tocan lo visual del marco o de la ventana (B12, B13, B16, B18, B19): `impeccable context --target talleres/_marco/marco.js` y leer `craft-floor` **antes** de cambiar nada; capturas 1920, 1280 y 900 en claro y oscuro; `impeccable detect --json` una vez, explicando los avisos sin tocar ignores.
- No se modifican la bóveda (`/home/oliwheel/Documents/DAM2/DAM2/`), las prácticas (`dam2-2026-27-di-labs/practicas/`) ni el autoestudio anterior: solo se leen.
- Ni el panel ni los HTML añaden código de solución: el panel muestra exactamente el HTML de las secciones del README. El único código nuevo permitido es el **fragmento clave** de la sección 5 de cada ampliación (regla de DISEÑO.md).
- Maqueta aprobada de referencia: `/tmp/opencode/master-maqueta/` (puede no existir tras reiniciar; manda DISEÑO-PUBLICACION.md).
- Las páginas abren en **modo día** si no hay elección guardada; la elección de tema **se recuerda** entre páginas y días (`localStorage`, clave `master-maui-tema`; decisión B11b).
- Textos fijos: botón del marco «Modo noche» / «Modo día»; carril con el interruptor encendido «Ampliaciones de hoy» y marca «amp.»; botón del panel «Guía del día»; pestañas «Enunciado», «Vídeos», «Qué hacer y lógica», «Documentación», «Comprobar», «Ampliaciones»; pie «Abrir el README completo»; sin `guia.js`: «Genera la guía con `node herramientas/publicar.js`».
- Despliegue solo con confirmación del alumno; nombre del proyecto de Cloudflare lo elige él.

## Review Focus

1. **Nombres con espacios, tildes y `—`** en rutas de la bóveda («DI - RA2 5 — Eventos y controladores.md»): los `href` generados deben resolverse igual en `file://` y en un servidor (codificados con `encodeURI` por segmento). Prueba en B15 con una de esas notas, servida por HTTP en B20.
2. **Anclas de README hacia notas** (`#51-declaración-en-xaml`): el `id` del encabezado generado debe coincidir con el slug que usan los README. Prueba en B14 (README) y B15 (notas) mediante el comprobador de enlaces.
3. **Panel a 900×700**: debe poder leerse entero con su propio scroll y cerrarse sin que la página haga scroll. Prueba en B16.
4. **Volver a generar** sobre una salida previa: `sitio/` se rehace sin restos (un archivo borrado de la fuente no sobrevive). Prueba en B15.
5. **Wikilinks a notas no copiadas o inexistentes** y `%%comentarios%%`: texto plano, nunca enlace roto ni comentario visible. Prueba en B15.

## Comandos

- Dependencias (una vez por máquina): `npm install --prefix /tmp/opencode/master-b4 --no-audit --no-fund --save-exact playwright-core@1` y, desde `MASTER/`, `npm ci --prefix herramientas --no-audit --no-fund` (instala el `marked` exacto del lockfile: 15.0.12, CommonJS compatible con Node 20; no actualizarlo implícitamente).
- Línea base / regresión vigente tras B19: `NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-dia{1..7}.js herramientas/prueba-tema.js herramientas/prueba-interruptor.js herramientas/prueba-publicar.js herramientas/prueba-guia.js` → 174/174 (87 días + 22 + 20 + 26 + 19), y `NODE_PATH=/tmp/opencode/master-b4/node_modules node herramientas/prueba-ejemplo.js "$PWD/talleres/_marco/ejemplo.html" <carpeta_existente>` → `PRUEBAS OK`.
- Pruebas de publicación/guía: `NODE_PATH=/tmp/opencode/master-b4/node_modules node --test herramientas/prueba-tema.js herramientas/prueba-interruptor.js herramientas/prueba-publicar.js herramientas/prueba-guia.js`.
- Generación local B15–B16: `node herramientas/publicar.js` → 10 documentos, 7 guías, 46 notas, 9 prácticas y 180 Fuentes (148 imágenes); reconstruye `sitio/` (282 archivos) con el marco actual. Comprobación: `node -e 'const p=require("./herramientas/publicar.js"); for(const d of [".","sitio"]){const e=p.comprobarEnlaces(d); console.log(d,e); if(e.length)process.exitCode=1}'` → 0 rotos estáticos en ambos. `PUBLICAR_SALIDA` redirige solo salidas, incluidos recursos; las fixtures no los copian. B16 comprueba además en Chromium los enlaces dinámicos README.html y las pestañas de los 13 HTML del sitio; el comprobador del generador sigue siendo estático.
- Logs, sondas y capturas: `/tmp/opencode/master-b1N/`.

---

### B12 · Modo día por defecto y botón «Modo noche»

**Archivos:**
- Modificar: `talleres/_marco/marco.js` (API de tema y botón), `talleres/_marco/marco.css` (estilo del botón).
- Modificar: `talleres/D02-ficha-estilo/dia2.js:10-19`, `D03-lista-socios/dia3.js:195`, `D04-navegacion/dia4.js:249`, `D05-registro-bienestar/dia5.js:380`, `D06-persistencia/dia6.js:178,581`, `D07-simulacro/dia7.js:112`: quitar `matchMedia('(prefers-color-scheme: dark)')` y usar la API del marco.
- Modificar: CSS de D01 (estilo oscuro mínimo de la ventana, con los colores de `D03-lista-socios/lista.css:45-77`) en un `<style>` de `D01-alta-socios/modulo.html` o en un CSS local nuevo `D01-alta-socios/alta.css`.
- Modificar: criterios de README que dicen que el HTML sigue el tema del sistema (D02–D07; buscar «tema» y «sistema» en la sección 6). Solo la parte del HTML: «en el HTML, con el botón Modo noche».
- Crear: `herramientas/prueba-tema.js`. Modificar pruebas que emulan el tema del sistema: `prueba-dia2.js:101-113`, `prueba-dia3.js:237-241`, `prueba-dia6.js:201-202`.

**Interfaces:**
- Produce: `Marco.tema()` → `'claro' | 'oscuro'`; `Marco.tema(valor)` pone `data-tema` en `.app-ventana`, actualiza el botón del marco y lanza `document.dispatchEvent(new CustomEvent('marco-tema', { detail: valor }))`. Botón del marco: `button.marco-tema`, texto «Modo noche» en claro y «Modo día» en oscuro, `aria-pressed` = oscuro.
- Los `#tema` de los días llaman a `Marco.tema(...)` y actualizan su propio texto («Simular Windows oscuro/claro», `#tema-actual`) escuchando `marco-tema`.

- [x] **Paso 1: prueba en rojo** `prueba-tema.js`, con `colorScheme: 'dark'` en el contexto (sistema oscuro), para cada uno de los 13 HTML:
  - al abrir, `.app-ventana[data-tema]` es `'claro'` y existe `button.marco-tema` con texto «Modo noche»;
  - pulsarlo → `'oscuro'`, texto «Modo día», `aria-pressed="true"`; pulsarlo otra vez → `'claro'`;
  - `page.emulateMedia({ colorScheme: 'light' })` y luego `'dark'` no cambian `data-tema`;
  - recargar conserva el tema elegido; abrir otro día (p. ej. D04 → D01) también; con `localStorage` vacío abre en `'claro'`;
  - en las páginas con `#tema` (D02 módulo y fusiones D02–D07): pulsar `#tema` cambia también el texto del botón del marco y viceversa.
- [x] **Paso 2:** ejecutar; esperado: FALLA (no existe `button.marco-tema`; en sistema oscuro arrancan en `'oscuro'`).
- [x] **Paso 3:** implementar `Marco.tema` y el botón en `marco.js` (en `.marco-mandos`, tras el interruptor); arrancar con el tema guardado en `master-maui-tema` (o `'claro'` si no hay) y guardarlo al cambiar; sustituir los `matchMedia` de los 7 scripts.
- [x] **Paso 4:** estilos oscuros de D01.
- [x] **Paso 5:** ajustar las pruebas antiguas que esperan «sigue al sistema» a la regla nueva (el nombre del test de `prueba-dia2.js:101` cambia a «tema arranca en claro y se simula con el botón…»). Verde: `prueba-tema.js` y regresión completa.
- [x] **Paso 6:** criterios de los README (solo la frase del HTML) y nota en `README.md` general («Las páginas abren en modo día; el botón Modo noche cambia la ventana de la app y la elección se mantiene al cambiar de día»).
- [x] **Paso 7:** Impeccable (contexto, craft-floor antes del Paso 3), capturas y `detect --json`.
- [x] **Paso 8:** cerrar el bloque (Backlog + ESTADO).

### B13 · Interruptor de ampliaciones con efecto visible

**Archivos:** Modificar `talleres/_marco/marco.js` (bloques «Etiquetas de ampliación», «Carril de pantallas» e «Interruptor»), `talleres/_marco/marco.css`. Crear `herramientas/prueba-interruptor.js`. Revisar `prueba-ejemplo.js` (ejemplo.html tiene ampliaciones).

**Interfaces:**
- Produce: `span.marco-amp-cuenta` dentro de `.marco-interruptor` con el número de `[data-ampliacion]` de la ventana; `section.marco-amps` («Ampliaciones de hoy») al final de `.marco-carril`, con un `button` por ampliación (nombre + «en «<data-nombre de su pantalla>»») que hace `Marco.ir(pantalla)` y añade la clase `marco-destello` al elemento; `.marco-amp-marca` («amp.») en la tecla de toda pantalla que **contenga** un `[data-ampliacion]`. Todo eso oculto sin `body.con-ampliaciones` (salvo la cuenta). B16 usa `body.con-ampliaciones` para la pestaña Ampliaciones.
- Referencia visual: `maqueta.js`/`maqueta.css` de la maqueta (`.mq-amps`, `.mq-cuenta`).

- [x] **Paso 1: prueba en rojo** `prueba-interruptor.js`, en D04 y D05 (módulo y fusión) y `ejemplo.html`:
  - `.marco-amp-cuenta` muestra `1` en D04/D05;
  - apagado: `.marco-amps` no visible y ninguna `.marco-amp-marca` visible;
  - encendido: `.marco-amps` visible con un botón «Shell.TitleView» (D04); la tecla «Pestaña Socios · ToolbarItem» tiene «amp.»; pulsar el botón estando en «Pestaña Horario» activa la pantalla `socios` y el elemento `#titleview` es visible;
  - el estado se recuerda al pasar de D04 a D05 (clave `master-maui-ampliaciones`).
- [x] **Paso 2:** ejecutar; esperado: FALLA (no existen `.marco-amp-cuenta` ni `.marco-amps`; la tecla de Socios no lleva «amp.»).
- [x] **Paso 3:** implementar en `marco.js`/`marco.css` (Impeccable: contexto y craft-floor antes).
- [x] **Paso 4:** verde + regresión; actualizar el README general («Ver con ampliaciones»: cuenta, «Ampliaciones de hoy», marcas).
- [x] **Paso 5:** capturas 1920/1280/900 claro y oscuro, `detect --json`. Cerrar el bloque.

**Resultado B13 (2026-12-04):** rojo observado (17 casos), implementación verde y ajuste visual a 900 px con otros 3 casos en rojo → verde; regresión 120/120 (78 días + 22 tema + 20 interruptor) y ejemplo OK. Cuenta oculta solo por debajo de 1400 px, franja compacta completa aplazada a B16. Capturas de D04/D05 módulo/fusión y ejemplo, apagado/encendido en los tres tamaños y ambos temas (60). `detect --json` ejecutado una vez, salida `[]`; sin rutas explícitas no acredita una auditoría completa del marco. Sin cambios en ignores. Detalle y límites en ESTADO.md. Siguiente: B14, no iniciado.

### B14 · `publicar.js` I: Markdown del máster → HTML y `guia.js`

**Archivos:**
- Crear: `herramientas/package.json` (solo `marked`, versión exacta), `herramientas/publicar.js`, `talleres/_marco/documento.css`, `herramientas/prueba-publicar.js`.
- Generados (no editar a mano): `index.html`, `MAPA-VIDEOS.html`, `DISEÑO.html` en `MASTER/`; `talleres/DXX/README.html` y `talleres/DXX/guia.js`.

**Interfaces (exportadas por `publicar.js` con `module.exports`, y `if (require.main === module) main()`):**
- `slug(texto: string): string` — ancla estilo GitHub: minúsculas, quita marcas Markdown (`` ` ``, `*`, enlaces → su texto), conserva letras con tilde y dígitos, espacios → `-`, quita el resto de puntuación; repetidos → `-1`, `-2` (gestionado por quien llama, por documento).
- `renderizar(md: string, { origen: string, destino: string, reescribir: (url, origen) => string }): string` — HTML de `marked` con `id` en cada encabezado (`slug`) y cada `href`/`src` relativo pasado por `reescribir`.
- `reescribir(url, origen)` (B14): enlaces `.md` del máster → `.html` (`README.md` general → `index.html`), conservando el ancla; externos y `#ancla` sin tocar. B15 lo amplía para bóveda/prácticas/Fuentes.
- `secciones(html: string): { [n: number]: { titulo: string, html: string } }` — trocea por los `<h2>` cuyo texto empieza por `N.` (1–7).
- `comprobarEnlaces(dir: string): string[]` — lista de «archivo → enlace» rotos (archivo inexistente o `id` inexistente), para `href`/`src` relativos de todos los `.html` bajo `dir`.
- Página HTML generada: `<!DOCTYPE html>`, `<html lang="es">`, `<title>` = primer `h1`, `<link rel="stylesheet" href="…/talleres/_marco/documento.css">` con ruta relativa, `<main class="documento">`.
- `guia.js`: `window.MASTER_GUIA = { dia: N, readme: 'README.html', secciones: { 1: {titulo, html}, … } };` (JSON dentro del JS, para que funcione en `file://`).

- [x] **Paso 1: pruebas en rojo** en `prueba-publicar.js` (`node:test`):
  - `slug('5. Ampliación profesional') === '5-ampliación-profesional'`; `slug('5.1 Declaración en XAML') === '51-declaración-en-xaml'`; `` slug('`Entry` y eventos') === 'entry-y-eventos' ``;
  - `secciones` de un README de prueba con `## 1. A` … `## 7. G` devuelve 7 claves con sus títulos;
  - tras `main()` (salida a una carpeta temporal mediante `PUBLICAR_SALIDA`, ver Paso 3): existen `index.html` y los 7 `talleres/D0N-*/README.html` y `guia.js`; `comprobarEnlaces` devuelve `[]` para los enlaces internos del máster; `guia.js` de D04 evalúa a un objeto con `secciones[5].html` que contiene «TitleView»;
  - control negativo: `comprobarEnlaces` sobre una carpeta con `<a href="no.html">` y `<a href="#nada">` devuelve 2.
- [x] **Paso 2:** ejecutar; esperado: FALLA (`Cannot find module './publicar.js'`).
- [x] **Paso 3:** implementar. Salida por defecto en el propio `MASTER/` (junto a cada fuente); la variable `PUBLICAR_SALIDA` solo la usan las pruebas. En B14 los enlaces a bóveda/prácticas se dejan como están (el comprobador de B14 los ignora; B15 los resuelve).
- [x] **Paso 4:** `documento.css`: tipografía y colores del marco, ancho de lectura ~72ch, tablas con borde y scroll horizontal propio, `pre`/`code`, modo día.
- [x] **Paso 5:** verde + regresión (los HTML de talleres no cambian en B14). Abrir 2 README.html y la portada por `file://` y capturar.
- [x] **Paso 6:** cerrar el bloque.

**Resultado B14 (2026-12-04):** rojo inicial observado por falta de `publicar.js`; 18 pruebas nuevas en verde, incluidas correcciones de revisión y de tablas con rojo previo. Generación real: portada, MAPA, DISEÑO, siete README y siete guías; comprobador 0 rotos internos (bóveda/prácticas aplazadas expresamente). `secciones`: título numerado, cuerpo sin el h2 delimitador. `IDEA.md` y otros documentos de trabajo excluidos de publicación se presentan sin enlace, no se inventa `IDEA.html`. CSS de 76ch por la decisión final de §7 (prevalece sobre ~72ch); tablas sin cortes de letras y tramos de vídeo indivisibles. 138/138 + ejemplo OK; 13 capturas leídas en `/tmp/opencode/master-b14/capturas/`. Detector sobre `documento.css`: 6 avisos advisory por valores aprobados en §7 que no constan en DESIGN.md; sin ignores nuevos. Sin cambios en HTML interactivos, sin copias, `sitio/`, panel ni despliegue. Siguiente: B15, no iniciado.

### B15 · `publicar.js` II: copias de bóveda, prácticas y `Fuentes/`; carpeta `sitio/`

**Archivos:** Modificar `herramientas/publicar.js`, `herramientas/prueba-publicar.js`. Generados: `MASTER/apuntes/`, `MASTER/practicas/`, `MASTER/fuentes/`, `MASTER/sitio/`.

**Interfaces:**
- Raíces: bóveda `B = /home/oliwheel/Documents/DAM2/DAM2` (resuelta desde los enlaces relativos, no fija en código: `path.resolve` del enlace); notas en `B/Asignaturas/DI - Desarrollo de Interfaces/` → `apuntes/<misma ruta relativa>.html`; `B/Fuentes/` → `fuentes/<ruta relativa>` (`.md` → `.html`, el resto copiado tal cual); `dam2-2026-27-di-labs/practicas/` → `practicas/<ruta relativa>` (`.md` → `.html`; `.cs`, `.xaml`, otros textos → `<nombre>.html` con `<pre><code>` escapado y el nombre del archivo como título).
- `obsidian(md: string, { indice: Map<nombreBase, rutaAbsoluta>, copiadas: Set<rutaAbsoluta> }): string` — antes de `marked`: quita frontmatter YAML y `%%…%%`; `![[img|alt]]`/`![[img|300]]` → `![alt](ruta)` (y registra la imagen para copiarla); `[[Nota]]`, `[[Nota|alias]]`, `[[Nota#Sección]]` → enlace si la nota está en `copiadas`, si no texto (`alias` o nombre); `> [!tipo] Título` → `<div class="callout callout-tipo"><p class="callout-titulo">Título</p>…</div>`.
- Alcance de la copia: las notas y archivos enlazados por los Markdown del máster + lo que esas notas de `Asignaturas/` incrustan o enlazan dentro de `Fuentes/` (**un nivel**); lo que enlazan las copias de `Fuentes/` no se sigue copiando (texto).
- `sitio/`: se borra y se rehace: `index.html`, `MAPA-VIDEOS.html`, `DISEÑO.html`, `talleres/` (sin `README.md`, sin `.md`), `apuntes/`, `practicas/`, `fuentes/`. Nada de `herramientas/`, `.impeccable/` ni los `.md` de trabajo.

- [x] **Paso 1: pruebas en rojo**:
  - `obsidian` con una nota de prueba: `[[Copiada|ver]]` → enlace; `[[NoCopiada]]` → texto «NoCopiada»; `%%oculto%%` desaparece; `![[Fuentes/a.png|Título]]` → imagen; `> [!note] Ojo` → `callout-note`;
  - tras `main()` en carpeta temporal: `comprobarEnlaces(sitio)` devuelve `[]`; existe `sitio/apuntes/RA2/DI - RA2 5 — Eventos y controladores.html` con un `id="51-declaración-en-xaml"`; existe `sitio/practicas/05-diario-bienestar/solucion-profesor/RegistroPage.xaml.cs.html`; existe al menos una imagen bajo `sitio/fuentes/`; en `sitio/` no hay ningún `.md` ni `herramientas/`;
  - **regeneración limpia**: crear `sitio/sobra.txt`, volver a ejecutar `main()`, ya no existe.
- [x] **Paso 2:** ejecutar; esperado: FALLA.
- [x] **Paso 3:** implementar.
- [x] **Paso 4:** verde; ejecutar el script real (`node herramientas/publicar.js`), `comprobarEnlaces` 0 rotos sobre `MASTER/` y `sitio/`; contar notas, prácticas e imágenes copiadas y anotarlo. Comprobar que la bóveda y las prácticas no han cambiado: `touch /tmp/opencode/master-b15/marca` antes de ejecutar y, después, `find /home/oliwheel/Documents/DAM2/DAM2 /home/oliwheel/Documents/DAM2/dam2-2026-27-di-labs/practicas -newer /tmp/opencode/master-b15/marca` no devuelve nada.
- [x] **Paso 5:** regresión completa; cerrar el bloque.

**Resultado B15 (2026-12-04):** rojo inicial observado (8/22 fallos), más casos reales de anclas/rutas/codificación en rojo → verde; publicación 25/25 y regresión **145/145 + ejemplo OK**. Generación real: **46 notas, 9 prácticas (3 README + 6 códigos), 180 Fuentes (26 Markdown + 154 recursos, incluidas 148 imágenes)**; `sitio/` con **282 archivos / 105 HTML**, sin Markdown ni herramientas/documentos de trabajo. Copias de un nivel; 48 destinos de segundo salto no incorporados. Sin bypass en el comprobador; anclas humanas normalizadas cuando existe el encabezado y 15 referencias locales defectuosas del original quedan como texto y se enumeran en el resultado. Código escapado y Windows-1252 del aula conservado. Regeneración elimina `sitio/sobra.txt`, conserva archivos fuera del sitio y rechaza raíces amplias/simbólicas antes de escribir. 81 HTML de materiales recorridos por Chromium `file://` offline, sin errores ni red; capturas de Eventos/código leídas. Marca previa a la generación, `find -newer` vacío e inventario de originales idéntico (3455 entradas); 37 hashes de talleres/README fuente idénticos y 154 recursos idénticos byte a byte. Incidencia del primer control de raíz, decisiones y límites en **Registro de B15 de ESTADO.md**. Sin cambios de estilos/marco ni despliegue. Los enlaces README.md creados por JS siguen pendientes de B16, no cubiertos por el cero estático. **Siguiente: B16, no iniciado.**

### B16 · Panel «Guía del día» y README con formato

**Archivos:** Modificar `talleres/_marco/marco.js` (panel, enlace `README.html`), `talleres/_marco/marco.css`. Crear `herramientas/prueba-guia.js`. Ajustar las pruebas que esperan `href="README.md"` (buscar `README.md` en `herramientas/prueba-*.js`).

**Interfaces:**
- Consume: `window.MASTER_GUIA` (B14), cargado por `marco.js` inyectando `<script src="guia.js">` (mismo directorio que la página); `body.con-ampliaciones` (B13).
- Produce: `button.marco-guia` («Guía del día», `aria-expanded`, `aria-controls="marco-guia"`); `aside#marco-guia[role="dialog"][aria-modal="false"][aria-label="Guía del día"]` con `[role="tablist"]` y pestañas `[role="tab"]` en el orden fijado; contenido con scroll interior; pie con enlace «Abrir el README completo» (`README.html`). El enlace «README del día» pasa a `README.html` (y `data-readme` sigue mandando si existe). Las etiquetas `Ampliación: …` de `data-ancla` apuntan a `README.html#…`.
- En `fusion.html`, la pestaña «Enunciado» muestra la sección 1 seguida de la 7.

- [x] **Paso 1: prueba en rojo** `prueba-guia.js` (tras ejecutar `publicar.js`), en los 13 HTML:
  - existe `button.marco-guia`; pulsarlo muestra `#marco-guia` con 5 pestañas (6 en D04/D05 con el interruptor encendido); «Vídeos» contiene enlaces `youtube.com` con `target="_blank"` y `rel="noopener"` (salvo D07, que dice que no hay vídeos);
  - Escape lo cierra y el foco vuelve a `button.marco-guia`; con el panel abierto, la ventana de la app sigue respondiendo (pulsar un botón de la app funciona);
  - a 900×700: `document.scrollingElement.scrollHeight <= innerHeight` con el panel abierto, el último elemento de la pestaña más larga es alcanzable desplazando el contenido del panel, y el botón de cerrar está visible;
  - sin `guia.js` (copiar una página a una carpeta temporal sin él): el botón muestra el aviso «Genera la guía con `node herramientas/publicar.js`», sin errores de consola;
  - «README del día» tiene `href` terminado en `README.html` y el archivo existe.
- [x] **Paso 2:** ejecutar; esperado: FALLA.
- [x] **Paso 3:** implementar (Impeccable: contexto y craft-floor antes). Escape cierra primero el panel si está abierto y la alerta de `Marco.alerta` no está abierta.
- [x] **Paso 4:** verde + regresión completa + `prueba-ejemplo.js`.
- [x] **Paso 4b: franja compacta** (DISEÑO-PUBLICACION §6): prueba en rojo en `prueba-guia.js`: a 900×700 cada `.marco-dia` tiene ancho visible ≥ 60 px y su texto «Día N» no está recortado (`scrollWidth <= clientWidth` en `.marco-dia-num`); a 1920 se siguen viendo los nombres de los días. Implementar con `@media (max-width: 1400px)`.
- [x] **Paso 4c: panel a ≥ 1600 px**: con el panel abierto, el rectángulo de `.app-ventana` no se solapa con `#marco-guia` y su ancho no cambia; a 1280 puede solaparse.
- [x] **Paso 5:** capturas del panel abierto (cada pestaña en un día) a 1920, 1280 y 900, claro y oscuro; `detect --json` una vez. Volver a ejecutar `publicar.js` para que `sitio/` lleve el marco nuevo. Cerrar el bloque.

**Resultado B16 (2026-12-04):** rojo 0/19 → verde 19/19; regresión final **164/164 + ejemplo OK**. Panel no modal con contenido exacto 1/2/4/3/6/5 del README, fusión añade 7; ampliaciones según interruptor; carga JS local diferida, aviso si falta guía; teclado/foco/Escape con alerta prioritaria. README.html por defecto y override `data-readme` conservado. Franja compacta en dos filas a ≤1100, siete días ≥60 px a 900. **Decisión confirmada del alumno:** panel adaptable 340–480px desde 1600 para mantener la app de 1024 sin solape (360px a 1600), actualizada en DISEÑO-PUBLICACION §2/7. 36 capturas de las seis pestañas D04, tres tamaños/ambos temas, seis montajes leídos; revisor independiente **ship** al alcance inspeccionado. Detector una vez sobre ambos targets: 76 advisory por valores aprobados o previos, sin ignores nuevos. Sitio real regenerado, 0 rotos estáticos MASTER/sitio y los 13 HTML con enlaces locales dinámicos resueltos, offline sin errores/red externa. Originales intactos: find vacío, 3455 entradas iguales y 35 hashes protegidos iguales. El ejemplo conserva su override demostrativo README.md; no se presenta como un taller publicado. Detalles, límites y comandos en Registro de B16. Sin contenido nuevo, HTTP ni despliegue. **Siguiente: B17, no iniciado.**

### B17 · Enunciado breve en los 7 README

**Archivos:** Modificar `talleres/D0N-*/README.md` (los 7). Modificar `herramientas/prueba-publicar.js`. Regenerar con `publicar.js`.

**Interfaces:** al principio de la sección 1, un párrafo que empieza por `**Enunciado.**`; `secciones()` no cambia (sigue dentro de la sección 1). El panel lo muestra el primero en la pestaña Enunciado.

- [x] **Paso 1: prueba en rojo** en `prueba-publicar.js`: para cada README, la sección 1 empieza por un párrafo `**Enunciado.**` de 250 a 600 caracteres, sin acentos graves (`` ` ``), sin `<`, y sin ninguno de estos términos: `XAML`, `Shell`, `Entry`, `Picker`, `CollectionView`, `Binding`, `async`, `LINQ`, `Preferences`, `JSON`, `Async(`.
- [x] **Paso 2:** ejecutar; esperado: FALLA (no hay enunciados).
- [x] **Paso 3:** escribir los 7 enunciados (lenguaje normal: qué se construye hoy y qué puede hacer el usuario). D07: el del examen de la Escuela de Música. Que no contradigan los criterios.
- [x] **Paso 4:** verde; `publicar.js`; comprobación de enlaces 0 rotos; regresión. Cerrar el bloque.

**Resultado B17 (2026-12-04):** prueba nueva en `prueba-publicar.js` en rojo (D01 sin enunciado) → verde; regresión **165/165 + ejemplo OK**. Siete párrafos `**Enunciado.**` al principio de la sección 1, sin tocar el resto. `publicar.js` regenerado (10 documentos, 7 guías, 46 notas, 9 prácticas, 180 Fuentes con 148 imágenes; `sitio/` 282 archivos) y 0 enlaces rotos en MASTER y `sitio/`. Detalle en ESTADO.md.

### B18 · Ampliaciones de D01, D02 y D03

**Archivos (por día):** `talleres/D0N-*/README.md` (sección 5), `modulo.html` y `fusion.html` del día (D01 solo módulo), su JS/CSS local; `herramientas/prueba-dia1.js`, `prueba-dia2.js`, `prueba-dia3.js`; `MAPA-VIDEOS.md` (decisión A) si se añade un tramo. Logs en `/tmp/opencode/master-b18/`.

**Interfaces:** cada elemento nuevo lleva `data-ampliacion="<concepto>"` y `data-ancla="#5-ampliación-profesional"` (u otra ancla existente de la sección 5); los elementos que solo existen sin ampliación llevan `data-solo-temario`. Comportamiento solo con `body.con-ampliaciones`. B13 los lista solo.

Para cada día, en este orden:
- [x] **Fuente verificada:** D01 Learn Entry (`#customize-the-keyboard`, `ReturnType`, `Completed`) descargada y anclas comprobadas como `id`; D02 tramo A del vídeo 090 tal como está en `MAPA-VIDEOS.md` (oEmbed 200 y enlace `&t=` igual al inicio del tramo); D03 Learn SwipeView descargada y anclas comprobadas. Si algo no se puede verificar, se dice en el README como no verificado (antiobjetivo de DISEÑO.md).
- [x] **Prueba en rojo** en `prueba-diaN.js`:
  - D01: con el interruptor encendido, Intro en Nombre pone el foco en Edad, y Edad tiene `inputmode="numeric"`; apagado, Intro en Nombre se comporta como hoy.
  - D02: encendido, el borde del nombre de la ficha cambia a un color «válido» o «inválido» al escribir (vacío o más de 40 caracteres → inválido), y vuelve al normal al apagar; apagado, no cambia.
  - D03: encendido, cada fila muestra sus acciones Editar y Borrar al deslizarla (arrastre del puntero hacia la izquierda) y también con el teclado (tecla de acceso documentada en la prueba); Borrar pide la misma confirmación que el botón; apagado, la fila no se desliza.
  - En los tres: el carril de B13 lista la ampliación y no hay errores de consola.
- [x] **Ejecutar:** esperado FALLA por comportamiento ausente.
- [x] **Implementar** en el JS/CSS local del día (sin tocar el marco). Lo que hace el HTML tiene que poder hacerse en MAUI.
- [x] **README sección 5**: qué es, dónde se usa, por qué es mejor, cada propiedad o atributo, fragmento clave y enlace al minuto o a la sección de Learn; y una fila de criterio en la sección 6 marcada como ampliación.
- [x] **Verde + regresión completa**; capturas con el interruptor encendido (1920/1280/900, claro y oscuro); `detect --json` una vez para los tres días. Cerrar el bloque.

**Resultado B18 (2026-12-04):** línea base 165/165 + ejemplo OK. Fuentes verificadas antes de escribir: Learn Entry (`create-an-entry`, `customize-the-keyboard`, `customize-the-return-key`), API `VisualElement.Focus`, Learn SwipeView (seis anclas) y CollectionView `context-menus`; vídeo 090 tramo A con oEmbed 200, subtítulos y `&t=89s`/`&t=728s`. Rojo observado en los tres días (cuenta 0) → verde: D01 `ReturnType y Completed` (Intro en Nombre → Edad, solo encendido), D02 `VisualStateManager.GoToState` (fondo Válido/Inválido del Entry en módulo y fusión, `aria-invalid`), D03 `SwipeView` (arrastre a la izquierda o Flecha izquierda; Editar/Borrar llaman a los mismos métodos; módulo y fusión). Ganchos: un `data-solo-temario` + su copia `data-ampliacion` de un texto existente. 5 pruebas nuevas y 3 antiguas ajustadas (cuenta 0 → 1, selectores `.marco-carril > ol button`); regresión **170/170 + ejemplo OK**. README §5/§6 y MAPA (decisión A). `publicar.js`: 0 rotos MASTER/sitio; panel Ampliaciones con la sección nueva en los 5 HTML. 30 combinaciones de capturas/sonda sin fallos; detector 61 avisos explicados, sin ignores. Rulings y límites en el Registro de B18 de ESTADO.md. Siguiente: B19, no iniciado.

### B19 · Ampliaciones de D06 y D07

**Archivos:** como B18, para `D06-persistencia` y `D07-simulacro` (`dia6.js` lo comparten D06 y la fusión de D07: la ampliación de D06 aparece en las dos; el módulo de D07 lleva la suya en `dia7.js`).

- [x] **Fuente verificada:** D06 Learn `binding-mode#viewmodels-and-property-change-notifications` (ya citado en ESTADO B9) descargada y ancla comprobada; D07 reutiliza las fuentes de B18 (D02 y D03).
- [x] **Prueba en rojo**:
  - D06: encendido, en Socios, «Cambiar VIP» actualiza la fila **sin perder la selección** ni la posición de la lista (o la diferencia observable que fije el README), y la etiqueta «Ampliación: INotifyPropertyChanged» aparece junto a la fila; apagado, se comporta como hoy.
  - D07 (módulo): encendido, las filas de Alumnos se deslizan para Editar/Borrar y el nombre del formulario muestra el estado Válido/Inválido; apagado, el enunciado del examen no cambia (la prueba de términos prohibidos de `prueba-dia7.js` sigue pasando con el interruptor apagado).
- [x] **Ejecutar** (FALLA), **implementar**, **README sección 5** (D07: «opcional, después de las 2 h; no cuenta para el núcleo»), **verde + regresión**, capturas y `detect --json`. Cerrar el bloque.

**Resultado B19 (2026-12-04):** línea base 170/170 + ejemplo OK. Fuente D06 verificada antes de escribir: Learn `binding-mode` (es-es, 200, `id="viewmodels-and-property-change-notifications"`) y API `INotifyPropertyChanged` (200); D07 cita las fuentes de B18 como verificadas en B18, sin volver a descargarlas. Rojo observado (cuenta 0) en 4 pruebas de D06 (interruptor ajustado + módulo, fusión D06 y fusión D07) y 2 de D07 → verde; además, con la ampliación desactivada a mano, las 3 de D06 fallan en «la misma fila, no una nueva». D06 (`dia6.js`): encendido, Cambiar VIP / Activar VIP cambia `vip` del mismo objeto y actualiza borde y etiqueta de su fila sin recrearla (sigue seleccionada; Datos ve el cambio); apagado, como antes. D07 (`dia7.js`, `simulacro.css`): `SwipeView` en Alumnos (arrastre o Flecha izquierda; Editar/Borrar pulsan los mismos botones) y Válido/Inválido en el nombre de la modal. Ganchos: texto duplicado `data-solo-temario` / `data-ampliacion`. Regresión **174/174** (87 días + 22 + 20 + 26 + 19) + ejemplo OK. README §5/§6 de D06 y D07; MAPA-VIDEOS sin cambios (sin tramos nuevos). `publicar.js`: 0 rotos MASTER/sitio; panel Ampliaciones con la sección nueva en los 4 HTML. 24 combinaciones de capturas/sonda sin fallos; detector 36 avisos explicados, sin ignores. Rulings y límites en el Registro de B19 de ESTADO.md. Siguiente: B20, no iniciado.

### B20 · Publicar, revisión final y despliegue

**Archivos:** Modificar `README.md` general (sección «Publicar»: editar → `node herramientas/publicar.js` → `npx wrangler pages deploy sitio --project-name <nombre>`; dependencias). ESTADO.md, este plan.

- [ ] **Paso 1:** sección «Publicar» del README general; regenerar.
- [ ] **Paso 2:** servir `sitio/` por HTTP (`python3 -m http.server -d sitio 8790`) y repetir con Playwright contra `http://localhost:8790/` (permitiendo solo peticiones a `localhost`): portada, un README con ancla, una nota con espacios/tildes/`—` y su ancla, una práctica `.cs`, una imagen de `fuentes/`, un día con panel y tema. Esperado: todo 200 y sin errores.
- [ ] **Paso 3:** revisor independiente (subagente de solo lectura) contra DISEÑO-PUBLICACION.md: antiobjetivos, Review Focus, que el panel no añada solución, que nada dependa de la red. Regraduar por efecto; importantes con prueba en rojo y arreglo; menores anotados.
- [ ] **Paso 4:** **pedir confirmación al alumno** con el nombre del proyecto. Él ejecuta `! npx wrangler login`; después `npx wrangler pages deploy sitio --project-name <nombre>`. Comprobar la URL devuelta (portada, un día, una nota) y anotarla en ESTADO.md y en el README general.
- [ ] **Paso 5:** cerrar: Backlog, PLAN.md (tabla Estado) y ESTADO.md («publicación terminada», pendientes con motivo).
