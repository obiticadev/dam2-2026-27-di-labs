# MASTER de .NET MAUI · Plan por bloques

> **Para agentes:** ejecuta **un solo bloque por sesión** con superpowers:executing-plans y cierra con superpowers:verification-before-completion. Al terminar, marca el bloque en «Estado» con una línea: qué se hizo y qué quedó pendiente.

**Objetivo:** construir en `MASTER/` el curso de 7 mañanas descrito en [DISEÑO.md](DISEÑO.md): mapa de vídeos, README general y, por día, `README.md`, `modulo.html` y `fusion.html`.

**Arquitectura:** un marco HTML común (`talleres/_marco/marco.css` + `marco.js`) que da el menú de días y pantallas, el interruptor «Ver con ampliaciones» y los enlaces. Cada HTML de día solo aporta su ventana de app (pantallas en HTML, JS sin dependencias, datos ficticios en memoria) siguiendo el contrato del marco.

**Tecnología:** Markdown, HTML/CSS/JS sin dependencias, `yt-dlp` para subtítulos.

**Diseño:** [DISEÑO.md](DISEÑO.md) (manda sobre IDEA.md).

## Restricciones globales

- Todo en castellano.
- 2 h obligatorias por día: ~40 min de vídeo, ~65 min de construcción, ~15 min de comprobación. La fusión es opcional y no cuenta.
- Temario primero: por defecto los HTML muestran solo temario; las ampliaciones solo con el interruptor, cada una con la etiqueta `Ampliación: <concepto>` que enlaza a su sección del README.
- Nada de soluciones en código. Los README solo llevan los fragmentos clave de las ampliaciones (sección 5).
- Ventana de la app realista: aspecto de MAUI en Windows con controles por defecto o estilos XAML sencillos. Nada que el alumno no sepa hacer en MAUI. Impeccable solo para el marco.
- Temática: club deportivo (socios con VIP; registros de entrenamiento y bienestar con `SocioId`). El día 7 usa otra temática.
- Código de la app pensado como code-behind y eventos; sin MVVM con comandos.
- Vídeos: preferencia castellano, si no inglés. Minutos verificados con subtítulos `yt-dlp` en el scratchpad, que se borran al terminar. Lo no verificado se marca `pendiente`.
- Referencias al temario con rutas relativas a la raíz de la bóveda (`Asignaturas/DI - Desarrollo de Interfaces/...`).
- Criterios de comprobación escritos para Windows, indicando cuándo Android se ve distinto.
- No modificar la bóveda, `practicas/` ni el autoestudio anterior. Sin commits ni publicación salvo petición.
- Lecturas largas (transcripciones, notas extensas) se delegan en subagentes; la sesión se queda con sus conclusiones.

## Estructura de archivos

```
MASTER/
  MAPA-VIDEOS.md                 B1, B2
  README.md                      B3
  talleres/
    _marco/marco.css, marco.js   B3
    _marco/ejemplo.html          B3 (página de prueba del contrato)
    D01-alta-socios/             B4  README.md, modulo.html (sin fusion.html: coincide con el módulo)
    D02-ficha-estilo/            B5  README.md, modulo.html, fusion.html
    D03-lista-socios/            B6
    D04-navegacion/              B7
    D05-registro-bienestar/      B8
    D06-persistencia/            B9
    D07-simulacro/               B10 README.md, modulo.html (enunciado), fusion.html (app completa del club)
```

## Contrato del marco (lo produce B3, lo usan B4–B10)

- Cada HTML enlaza `../_marco/marco.css` y `../_marco/marco.js` con rutas relativas (funciona con `file://`, sin conexión).
- `<body data-dia="3" data-tipo="modulo|fusion">`.
- La ventana de la app va dentro de `<div class="app-ventana" data-titulo="Club Deportivo">`.
- Cada pantalla: `<section class="pantalla" data-pantalla="lista" data-nombre="Lista de socios">`. El marco construye el menú de pantallas a partir de ellas y expone `Marco.ir(id)` para que la app navegue.
- Elemento ampliado: atributo `data-ampliacion="Concepto"` y opcional `data-ancla="#5-..."` (sección del README). Oculto por defecto; el interruptor lo muestra y el marco le añade la etiqueta `Ampliación: Concepto`. Si una pantalla tiene versión temario y versión ampliada, la de temario lleva `data-solo-temario`.
- El estado del interruptor se recuerda entre páginas (`localStorage`).
- El menú de días enlaza `modulo.html` y `fusion.html` de cada día existente (D01 solo módulo). La lista está en `DIAS` de `marco.js`: cada bloque de día pone `listo: true` (y `fusion: true` desde D02) al terminar.
- Controles de la ventana: clases `.m-*` de `marco.css` (galería en `_marco/ejemplo.html`). Alertas con `Marco.alerta`; la app puede escuchar el evento `marco:pantalla`. Los errores de validación van en un Label rojo (`.m-error`): el Entry de MAUI no tiene color de borde.

## Foco de revisión

1. Abrir un HTML con `file://` sin conexión: ni recursos externos ni errores en consola.
2. Interruptor apagado: no se ve ningún elemento con `data-ampliacion`; encendido, todos llevan su etiqueta.
3. Validaciones de la app: campo vacío, número fuera de rango y duplicado muestran el error como lo haría la app (Label en rojo o `DisplayAlert`), sin perder lo escrito.
4. Lista vacía: se ve el `EmptyView`, no un hueco.
5. Minutos de vídeo: cada tramo `mm:ss–mm:ss` existe en el vídeo y corresponde a lo que dice; si no se pudo verificar, pone `pendiente`.

---

## B1 · Mapa de vídeos de la lista

**Archivos:** crear `MAPA-VIDEOS.md`.

- [ ] Descargar con `yt-dlp --flat-playlist` la lista `PLA6V-IrRGAMjpeCI8aKxD8zO4d_yubG_j` (título, id, duración) en el scratchpad.
- [ ] Bajar subtítulos (`--write-auto-subs --sub-langs es --skip-download`) de los candidatos de DISEÑO.md: 4, 5, 6, 7, 8, 10, 12, 15, 18, 24, 28, 31, 32, 33, 36, 37, 39, 42, 49, 50, 51, 52, 59, 83, 84, 86, 87, 89, 90, 91–96.
- [ ] Delegar en subagentes (por lotes de días) la lectura de transcripciones: por vídeo, qué demuestra, tramos `mm:ss–mm:ss` útiles y si encaja.
- [ ] Escribir `MAPA-VIDEOS.md`: tabla con título y enlace (`&t=` en segundos), concepto, nota de la bóveda, qué demuestra, tramos, decisión (encaje directo / ampliación / fuera de alcance / pendiente) y día. Una sección «Huecos» con lo que la lista no cubre.
- [ ] Borrar los subtítulos del scratchpad.

**Verificación:**
- Cada candidato de DISEÑO.md tiene fila con decisión.
- 3 tramos elegidos al azar se comprueban contra su `.vtt` antes de borrarlo.
- Suma de tramos «encaje directo» por día ≤ ~40 min (a 1×), o se anota el ajuste.
- Las notas de la bóveda citadas existen (`ls` de cada ruta).

## B2 · Vídeos externos para los huecos

**Archivos:** modificar `MAPA-VIDEOS.md` (sección de externos).

- [ ] Buscar, para cada hueco: Shell (TabBar, Flyout, rutas, `Shell.TitleView`), FilePicker, doble toque (`TapGestureRecognizer NumberOfTapsRequired=2`), archivos de texto, JSON (`System.Text.Json`), `Preferences`, async/await, LINQ, converters/binding si faltan. Castellano primero.
- [ ] Verificar cada candidato con subtítulos (subagente), elegir tramos y añadir filas como en B1 con columna «idioma».
- [ ] Borrar los subtítulos.

**Verificación:**
- Ningún hueco de la sección «Huecos» queda sin vídeo o sin marca `pendiente` explicada.
- Enlaces comprobados con `yt-dlp --simulate` (existen y no son privados).
- Repaso de presupuesto: los días 4 y 6 siguen en ≤ ~40 min de vídeo.

## B3 · Marco HTML común y README general

**Archivos:** crear `talleres/_marco/marco.css`, `marco.js`, `ejemplo.html`, `README.md`.

- [ ] Cargar la skill impeccable y diseñar solo el marco: barra con selector de día y tipo (módulo/fusión), menú de pantallas, interruptor «Ver con ampliaciones», enlace al README del día. Paleta por día mediante `data-dia`.
- [ ] Estilo base de la ventana de la app: barra de título de ventana de Windows y controles con aspecto MAUI por defecto en Windows (Entry, Button, Label, Picker, CheckBox, Switch, Slider, Stepper, DatePicker, Editor, SearchBar, ProgressBar, CollectionView, Border, TabBar y Flyout de Shell, ToolbarItem, `DisplayAlert`), como clases reutilizables.
- [ ] Implementar `marco.js` según el contrato: menú de pantallas, `Marco.ir(id)`, interruptor con `localStorage`, etiquetas de ampliación, `Marco.alerta(titulo, mensaje, aceptar, cancelar?)` que imita `DisplayAlert`.
- [ ] `ejemplo.html`: dos pantallas, una ampliación y una alerta, para probar el contrato.
- [ ] `README.md`: cómo usar el máster (vídeos → construir → comprobar → fusión opcional), tabla de la semana con enlace a cada día, cómo usar el interruptor y cómo trabajar con la IA sin pedirle la solución.

**Verificación (en Chrome con `file://`):**
- Menú de pantallas cambia de pantalla; `Marco.ir` funciona.
- Interruptor oculta/muestra ampliaciones con etiqueta y se recuerda al recargar.
- `Marco.alerta` aparece y se cierra con sus botones.
- Consola sin errores; ninguna petición de red.
- Ventana de prueba comparada con una captura o la documentación de controles MAUI en Windows: nada que MAUI no haga por defecto o con estilos sencillos.

## B4–B9 · Días 1 a 6

Mismo procedimiento para cada día. Cada bloque es una sesión.

| Bloque | Carpeta | Módulo (DISEÑO.md) | Pantallas mínimas del módulo |
|---|---|---|---|
| B4 | `D01-alta-socios` | Formulario de alta → objeto; eventos en XAML y con `+=` | alta (vacío, error de validación, alta correcta con resumen) |
| B5 | `D02-ficha-estilo` | Ficha visual con estilo propio | ficha normal, ficha VIP (estilo distinto), estado visual de foco/deshabilitado, tema claro/oscuro |
| B6 | `D03-lista-socios` | Lista con `Label`/`Span`, selección, CRUD, foto con FilePicker | lista vacía (EmptyView), lista con datos, seleccionado, edición, ficha abierta por doble toque |
| B7 | `D04-navegacion` | Navegación: Shell TabBar y Flyout, rutas, ToolbarItem, barra personalizada, modal | pestañas, flyout abierto, página con ToolbarItem, página modal, detalle por ruta con parámetro |
| B8 | `D05-registro-bienestar` | Registro de bienestar con filtros | formulario de registro (Picker de socio, DatePicker, Slider, Stepper, Editor), lista de registros, filtro por SearchBar/Picker, ProgressBar de media |
| B9 | `D06-persistencia` | Persistencia y lógica | guardar/cargar (texto y JSON), preferencias recordadas, medias generales y por socio, VIP por binding y converter |

**Pasos de cada día:**
- [ ] Leer solo lo necesario: filas del día en `MAPA-VIDEOS.md`, notas de la bóveda del tema y la práctica de clase que lo usa (03/04/05). Delegar en subagente si es largo.
- [ ] `README.md` con las 7 secciones de DISEÑO.md: objetivo; vídeos con tramos y qué mirar; temario con enlaces a la bóveda y a la **documentación oficial** del día (tabla «Documentación oficial» de `MAPA-VIDEOS.md`: página, sección con ancla y las propiedades, eventos o métodos que usa el taller); tarea (qué construir, en qué difiere del vídeo, lógica C# que escribir, sin código); ampliación profesional (concepto, por qué, cada propiedad, fragmento clave, minuto del vídeo); criterios acción → resultado (Windows, notas de Android); fusión (qué módulos incluye).
- [ ] `modulo.html` según el contrato, con las pantallas mínimas de la tabla, interactivo y con datos ficticios.
- [ ] `fusion.html` (desde D02): módulos 1..N juntos en una sola app navegable. Reutiliza las ideas de los días previos, no los archivos.
- [ ] Ampliaciones marcadas con `data-ampliacion` y su ancla en la sección 5 del README.

**Verificación de cada día:**
- Suma de tramos de vídeo ≤ ~40 min; construcción estimada ≤ ~65 min.
- Cada criterio de comprobación del README se puede reproducir en `modulo.html` (probado en Chrome).
- Interruptor apagado: solo temario. Encendido: cada ampliación con etiqueta que lleva a su sección del README.
- Validaciones, EmptyView y filtros funcionan; consola sin errores; sin red.
- `grep` en el README: no hay bloques de código fuera de la sección 5.
- Todos los enlaces relativos (bóveda, vídeos del mapa, `_marco`) resuelven.
- La tarea difiere del vídeo en datos, textos o contexto.

## B10 · Día 7, el simulacro

**Archivos:** `talleres/D07-simulacro/README.md`, `modulo.html`, `fusion.html`.

- [ ] Elegir otra temática (ni club ni tienda) que mezcle clientes y registros, con elementos de Biblioteca (foto con FilePicker, doble toque).
- [ ] `modulo.html` como enunciado de examen: pantallas con estados claros, sin texto de solución, interruptor sin efecto salvo que haya ampliaciones explícitas.
- [ ] `README.md`: reglas del simulacro (2 h, desde cero), lista de requisitos derivada de las pantallas, criterios de comprobación y guion para revisar con la IA después.
- [ ] `fusion.html`: app completa del club (días 1–6), opcional.

**Verificación:**
- Cada tema de los días 1–6 aparece en el enunciado al menos una vez (tabla tema → pantalla en el README).
- Cabe en 2 h según estimación por pantalla.
- Mismas comprobaciones de HTML que B4–B9.

## B11 · Revisión final

- [x] Recorrer los 7 días con un subagente revisor contra DISEÑO.md (objetivos, antiobjetivos, restricciones).
- [x] Comprobar todos los enlaces del máster (relativos y de YouTube) y que no queda nada `pendiente` sin explicar.
- [x] Comprobar el menú de días de todos los HTML (todos enlazan y existen).
- [x] Corregir lo que salga y anotar lo que no se corrija.

**Verificación:**
- Informe del revisor sin fallos bloqueantes.
- 0 enlaces rotos.
- Scratchpad sin subtítulos.

## B12–B20 · Publicación, guía y ampliaciones (después del máster)

Diseño: [DISEÑO-PUBLICACION.md](DISEÑO-PUBLICACION.md). Plan detallado y **backlog**: [PLAN-PUBLICACION.md](PLAN-PUBLICACION.md) (un bloque por sesión; el estado de cada bloque se lleva allí y en la tabla de abajo).

---

## Estado

| Bloque | Estado | Qué se hizo / qué queda |
|---|---|---|
| B1 | hecho (2026-12-03) | `MAPA-VIDEOS.md` con 38 vídeos analizados (subtítulos en castellano), tramos con frase de inicio, notas de la bóveda comprobadas (48) y 7 frases verificadas contra su minuto. Se añadieron 013, 016 y 058. El tramo de BindingContext del 007 pasa al día 3. Pendiente: 040/041 ListView, 030, 034 y 022 sin analizar; el modo que muestra el 093 en pantalla; los huecos, para B2. |
| B2 | hecho (2026-12-03) | 22 vídeos externos analizados con subtítulos (8 principales, 6 complementarios, 8 descartados) y 6 frases comprobadas. A petición del alumno se añadió en `MAPA-VIDEOS.md` la sección «Documentación oficial» por día: 168 enlaces de Microsoft Learn con ancla, todos comprobados (página, ancla y miembros citados). Ajustes: el 008 (TabbedPage) pasa a complementario y el JSON de BitByStep también; días entre 35,5 y 40 min. Pendiente: sin vídeo para `NumberOfTapsRequired="2"`, `ImageSource.FromFile(FullPath)`, `<TabBar>` y TitleView en castellano, `PopModalAsync` y `async void` en manejadores (cubiertos por la documentación); ningún vídeo de Shell se prueba en Windows. |
| B3 | hecho (2026-12-03) | Marco con impeccable: `PRODUCT.md`, dirección «Pizarra de microciclo» (franja de 7 días con su color y su carga real, A·Módulo/B·Fusión, carril de pantallas, interruptor recordado), `marco.css` (marco + clases `.m-*` que imitan la plantilla MAUI en Windows), `marco.js` (contrato, `Marco.ir`, `Marco.alerta`), `ejemplo.html` y `README.md`. Pruebas en Chromium con `file://` superadas (navegación, validaciones, alerta con foco/Escape, EmptyView, interruptor y hash tras recargar, sin errores ni red). Revisión final de impeccable: 5 arreglos aplicados. `DESIGN.md` escrito por el documentador; colores de sesión en un solo sitio (`--s1..--s7` en `marco.css`) y contraste del día 4 corregido (5,05:1). Herramienta de prueba reutilizable: `playwright-core` + `prueba.js` en el scratchpad (se pierde si se limpia). Pendiente: los enlaces del README a los talleres se resuelven en B4–B10; la fuente Open Sans de la plantilla no se incluye (sin conexión cae en Segoe UI/sistema). |
| B4 | hecho (2026-12-03) | `D01-alta-socios/README.md` (7 secciones, 20 tramos heredados de B1: 39 min 25 s, temario y Learn) y `modulo.html` (alta, validación de nombre/edad, duplicados, confirmación, resumen independiente del borrador y limpieza). D01 habilitado en el marco, sin fusión duplicada ni ampliaciones artificiales. `herramientas/prueba-dia1.js`: 8/8 pruebas en Chromium con `file://` y sin conexión, sin errores ni red; regresión del marco superada. 24 enlaces relativos/anclas y 18 de Learn comprobados. Capturas revisadas a 1920, 1280 y 900 px; revisión general independiente: ship, sin fallos bloqueantes. Impeccable: 3 avisos deliberados del diseño existente (blanco/borde de ventana MAUI y trama de días pendientes), sin rediseño. Pendiente: construcción MAUI del alumno (no se entrega solución C# ni se ha probado una app nativa); 65 min de construcción estimados. Siguiente: B5. |
| B5 | hecho (2026-12-03) | `D02-ficha-estilo/README.md` (7 secciones; 9 tramos, 35 min 26 s), `modulo.html` (normal/VIP, edición validada, foco/deshabilitado, recursos estático/dinámico y tema del sistema simulado) y `fusion.html` (alta D01 y ficha del último objeto confirmado, navegación y duplicados tras renombrar). `ficha.css`/`dia2.js` locales compartidos por ambos HTML; marco reutilizado sin rediseño, solo D02 habilitado con módulo y fusión. `prueba-dia2.js`: 7/7; regresión D01: 8/8 y marco superadas, Chromium `file://` offline, cero errores/red. 23 enlaces relativos/anclas, 16 Learn/anclas, 6 vídeos por oEmbed y presupuesto comprobados; capturas a 1920, 1280 y 900 px; revisión independiente apta, Impeccable sin defectos bloqueantes. Sin ampliaciones artificiales ni solución MAUI; 65 min estimados, no ejecución nativa ni nueva verificación audiovisual. Siguiente: B6. |
| B6 | hecho (2026-12-04) | `D03-lista-socios/`: README de 7 secciones (13 tramos, 36 min 54 s; total estimado 1 h 56 min 54 s), módulo con vacío/datos/selección/CRUD/foto local/doble toque y fusión D01–D03 con borradores aislados, identidad por ID y ficha normal/VIP. `lista.css`/`dia3.js` locales; marco sin rediseño, solo D03 habilitado con fusión. TDD observado rojo→verde; D03 11/11 y regresiones D01 8/8, D02 7/7: 26/26, más marco, Chromium file:// offline sin errores/red. 17 enlaces relativos/anclas, 18 Learn/anclas y 9 vídeos por oEmbed comprobados; capturas de ambos HTML a 1920, 1280 y 900 px. Revisión independiente apta; corregida incoherencia de nombres en un criterio. Impeccable: avisos intencionales de la imitación MAUI e imágenes ocultas pendientes de selección, sin defectos bloqueantes. Sin ejecución nativa ni nueva comprobación audiovisual; 65 min estimados. Siguiente: B7. |
| B7 | hecho (2026-12-04) | `D04-navegacion/`: README de 7 secciones (13 tramos, 28 min 49 s; total 1 h 48 min 49 s), módulo Shell con Flyout (cabecera, FlyoutItem Club con pestañas Socios/Horario, Acerca, MenuItem Ayuda, hamburguesa), detalle por ruta `socio?id=` con pila por pestaña, ToolbarItem Primary/Secondary («⋯»), modal Nuevo socio validada/confirmada y `Shell.TitleView` como única ampliación. Fusión D01–D04: pestañas Socios (D03) y Alta (D01), ficha D02 por id de ruta, edición D03 como modal. `nav.css`/`dia4.js` locales; marco sin rediseño, solo D04 habilitado. TDD rojo 0/9 → verde; revisión independiente: 1 importante (confirmación tardía de una modal abandonada) y 1 menor (edición desde el carril sobre otro socio) reproducidos en rojo y corregidos; conjunto D01–D04 **37/37** (8+7+11+11) y marco OK, Chromium file:// offline sin errores/red. 21 enlaces relativos, 25 Learn/anclas (9 páginas 200) y 11 vídeos por oEmbed; capturas 1920/1280/900. Learn no dice dónde van las pestañas en Windows: el README lo deja como comprobación del alumno. Sin ejecución nativa ni nueva revisión audiovisual. Siguiente: B8. |
| B8 | hecho (2026-12-04) | `D05-registro-bienestar/`: README de 7 secciones (16 tramos, 34 min 32 s; total 1 h 54 min 32 s), módulo TabBar Registrar (Picker de socio, DatePicker hoy−30…hoy, Slider ánimo 1–10, Stepper horas 0–6 de 0,5, Editor 200) y Registros (SearchBar en notas + Picker de socio combinables, Limpiar, EmptyView, media de lo filtrado con ProgressBar media/10 y «sin datos» sin Average). Duplicado socio+día con `Any`, confirmación y confirmación tardía descartada. Fusión D01–D05: Shell de D04 + FlyoutItem Bienestar; regla de identidad: registro con `SocioId`, renombrar se refleja, borrar socio borra sus registros con aviso y limpia filtro/borrador. Única ampliación `ProgressTo` (039, A del mapa); tramo `x:Reference` del 032 a complementario (binding, D06). `bienestar.css`/`dia5.js` locales; marco sin rediseño, solo D05 habilitado. TDD rojo 0/10 → verde; revisión independiente sin críticos/importantes: 1 menor regraduado a importante (mensajes con nombre de socio borrado/renombrado) reproducido en rojo y corregido, tabla de integración corregida. Conjunto **48/48** (8+7+11+11+11) y marco OK, Chromium file:// offline sin errores/red. 14 relativos/anclas, 16 Learn/anclas (9 páginas 200), 9 vídeos por oEmbed; capturas 1920/1280/900. Sin ejecución nativa ni nueva revisión audiovisual. Siguiente: B9. |
| B9 | hecho (2026-12-04) | `D06-persistencia/`: README de 7 secciones (16 tramos, 39 min 39 s; total 1 h 59 min 39 s), módulo TabBar Socios (VIP por converter `bool→Color`, StringFormat, IsVisible) · Registros (x:Reference y `Path=Text.Length`, Preferences `ultimoSocio`) · Medias (general y por socio con caso vacío) · Datos (Guardar/Cargar JSON, Exportar/Leer texto, `ultimoGuardado`) y Simulador de archivos (solo HTML). Fusión D01–D06: Shell de D05 + FlyoutItem Datos y pestaña Medias; filtro recordado. Persistencia simulada con localStorage (claves del día), carga al abrir, guardado solo con botón, carga atómica (sin archivo / vacío / corrupto), siguiente id desde el máximo, identidad por SocioId tras recargar. Sin ampliaciones. TDD rojo 0/14 → verde; revisión independiente: 2 importantes (preferencia de filtro heredable, indicador «Sin cambios» tras fallo de carga) reproducidos en rojo y corregidos, 3 incoherencias del README corregidas, 1 menor aplazado. Conjunto **64/64** (8+7+11+11+11+16) y marco OK, Chromium file:// offline sin errores/red. 14 relativos, 31 Learn con ancla por `id`, 10 vídeos por oEmbed; capturas 1920/1280/900. Sin ejecución nativa ni revisión audiovisual (093 sigue pendiente). Siguiente: B10. |
| B10 | hecho (2026-12-04) | `D07-simulacro/`: enunciado «Escuela de Música Allegro» (alumnos con matrícula Premium, foto y ficha; prácticas con alumnoId), 7 pantallas en el carril con sus estados (vacío, datos, validación, confirmación, fallo de carga) y Simulador de archivos (solo HTML) con claves `master-d07-modulo/`. README con reglas, 19 requisitos, tabla tema → día → pantalla (todos los temas D01–D06), estimación 105 min por pantalla, núcleo y orden de recorte, 28 criterios (9 imprescindibles ★) y guion de revisión con la IA; sin bloques de código ni ampliaciones. Fusión = la de D06 sin cambios de comportamiento (comparte `master-d06-fusion/`). `dia7.js`, `simulacro.css` (sobre `persistencia.css` de D06). D07 `listo/fusion` en `marco.js`; expectativas de días pendientes → 0 en `prueba-ejemplo.js` y `prueba-dia3/4/5/6.js`. TDD: D07 rojo 0/14 y regresiones rojas 4 → verde; revisión independiente: 3 importantes (Guardar tras fallo de carga sin aviso, 105 min ajustados, 15 min de revisión) con prueba en rojo y arreglo; 1 incoherencia README corregida, 6 menores aplazados. Conjunto **78/78** (64 + 14) y marco OK, Chromium file:// offline, sin errores ni red. Capturas claro/oscuro a 1920/1280/900. Sin ejecución nativa. Siguiente: B11. |
| B11 | hecho (2026-12-04) | Revisión final. Revisor independiente (solo lectura, con sondas): **apto**, sin críticos; su único importante (comentarios con llamadas C# en `dia4/5/6.js`) se regradúa a menor porque esas API ya están en la Tarea del README del día y no se ven en la ventana. Enlaces: 604 relativos/anclas con 0 rotos (comprobador con control negativo), 60 vídeos y la lista por oEmbed (200), muestra de 20 Learn con ancla presente. Menú de días: 13 HTML, 7 días, 6 enlaces + A/B existentes, ninguno tachado, sin errores. Sin subtítulos en el scratchpad ni en `/tmp/opencode`. Corregido: D06 pide confirmación al Guardar tras un fallo de carga, como D07 (prueba en rojo → verde; README regla y criterio); criterios «días pendientes» de D03–D06; README general (días tachados, minutos «reales», datos que persisten en D06/D07, Open Sans); referencias a bloques internos en D02/D03; filas «P» del mapa. Conjunto **78/78** y marco OK. Menores anotados en ESTADO. Sin ejecución nativa. **Máster terminado.** |
| B12 | hecho (2026-12-04) | Botón «Modo noche» en el marco; abre en claro y recuerda la elección (`master-maui-tema`); 100/100 pruebas (ver ESTADO.md) |
| B13 | hecho (2026-12-04) | Cuenta, «Ampliaciones de hoy», marcas «amp.», navegación y destello con estilo A; 120/120 + ejemplo OK; 60 capturas revisadas. Detector ejecutado una vez sin rutas: `[]`, no auditoría completa (ver ESTADO.md). Siguiente: B14. |
| B14 | hecho (2026-12-04) | Generador CommonJS con marked 15.0.12: 10 documentos HTML, 7 guías, secciones/anclas/reescritura y comprobador con controles negativos. 138/138 + ejemplo OK; 13 capturas revisadas. Bóveda/prácticas y `sitio/` pendientes de B15; marco y talleres interactivos intactos. |
| B15 | hecho (2026-12-04) | `publicar.js` II: Obsidian, 46 notas, 9 prácticas, 180 Fuentes (148 imágenes), un nivel; sitio limpio de 282 archivos / 105 HTML. 145/145 + ejemplo OK; 0 rotos estáticos en MASTER/sitio; 81 HTML de materiales offline sin errores/red. Originales intactos en la verificación; 15 anclas defectuosas originales como texto registrado. Código escapado con codificación preservada; seguridad de salida y regeneración probadas. Incidencia de prueba y límites en ESTADO.md. Marco/estilos intactos; enlaces dinámicos README.md y panel pendientes de B16. Sin HTTP/despliegue. |
| B16 | hecho (2026-12-04) | Panel no modal con guía generada, pestañas/fusión/foco/Escape, enlaces README.html y franja compacta; panel adaptable aprobado para mantener app1024 desde1600. 19/19 nuevas, 164/164 + ejemplo OK; 36 capturas, revisor ship y detector76 advisory explicados. Sitio regenerado: 0 rotos estáticos y enlaces dinámicos de los13 HTML resueltos offline sin errores/red. Sin cambios en contenido/días/originales, sin HTTP/despliegue. Siguiente: B17. |
| B17 | hecho (2026-12-04) | Enunciado breve en lenguaje normal al principio de la sección 1 de los 7 README; el panel lo muestra primero (fusión: + sección 7). 165/165 + ejemplo OK; sitio regenerado, 0 rotos. Siguiente: B18. |
| B18 | hecho (2026-12-04) | Ampliaciones D01 `ReturnType`+`Completed` (Intro en Nombre → Edad), D02 estados Válido/Inválido con `GoToState` (fondo del Entry, como el vídeo 090) y D03 `SwipeView` (puntero y Flecha izquierda); fuentes Learn y 090 verificadas. 5 pruebas nuevas rojo → verde, 170/170 + ejemplo OK; sitio regenerado, 0 rotos; 30 capturas/sondas; detector 61 avisos explicados. Siguiente: B19. |
| B19 | hecho (2026-12-04) | Ampliaciones D06 `INotifyPropertyChanged` (Cambiar VIP cambia la misma fila; módulo y fusiones de D06 y D07) y D07 opcional fuera de las 2 h: `SwipeView` en Alumnos y Válido/Inválido con `GoToState` en el nombre; Learn verificado. 6 pruebas rojo → verde (4 nuevas), 174/174 + ejemplo OK; sitio regenerado, 0 rotos; 24 capturas/sondas; detector 36 avisos explicados. Siguiente: B20. |
| B20 | pendiente | Publicar, revisión final y despliegue (con confirmación) |
| B21 | hecho (2026-12-09) | Ampliación pedida por el alumno: días 8 (TienDaApp, práctica 4) y 9 (Mi Diario de Bienestar, práctica 5) completos e independientes del club, sin fusión, en dos sesiones cada uno. README de 7 secciones con R/DT/simulador/ampliación, módulo interactivo, marco y pruebas a nueve días. Ver ESTADO.md «Registro de B21» |
