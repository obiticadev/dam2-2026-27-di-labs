# MASTER · Diseño de la publicación y del panel de guía

Diseño del 2026-12-04, posterior al cierre de B11. Completa [DISEÑO.md](DISEÑO.md); donde difiera, manda este para lo que trata.

## Intención

El alumno usa cada día `modulo.html` / `fusion.html` en un segundo monitor. Hoy, para saber **qué tiene que hacer** debe abrir el README, que el navegador muestra como **texto plano**. Quiere:

- Leer, **sin salir de la página y sin scroll en la página**, un enunciado breve, los vídeos (como enlaces), lo que se pide y la lógica a programar, y la documentación (sus apuntes y Microsoft Learn).
- Que la ventana de la app siga **fija e inamovible**, como ahora: le gusta.
- Abrir el README del día **con formato**.
- Que el interruptor «Ver con ampliaciones» **haga algo visible** (hoy, en 5 de 7 días, no cambia nada).
- Que las páginas abran en **modo día** y que en **todos los días** haya un botón para pasar a noche y volver; la elección **se mantiene al cambiar de día** (decisión del 2026-12-04, B11b).
- **Publicarlo en Cloudflare Pages** como documentación guiada que pueda seguir un compañero: páginas estáticas, sin base de datos ni cuentas.

## Objetivos

1. **Panel de guía flotante** en todos los HTML de los talleres, abierto con un botón del marco.
2. **README con formato**: cada `README.md` tiene su `README.html` generado; el marco enlaza a este.
3. **Apuntes y prácticas copiados**: las notas de la bóveda y los archivos de prácticas que enlazan los README se copian al sitio y se convierten a HTML; los enlaces apuntan a esas copias.
4. **Modo día por defecto y botón de modo noche** en todos los días.
5. **Interruptor de ampliaciones con efecto** en todos los días.
6. **Carpeta lista para Cloudflare Pages** y la orden para desplegarla.

## No objetivos

- Reescribir tareas o criterios: el panel muestra los README tal cual. **Excepciones aprobadas (2026-12-04, tras la maqueta):** un enunciado breve por día (§5) y una ampliación en cada día (§3).
- Rediseñar la ventana de la app, los estados o la lógica de los talleres.
- Editor, comentarios, cuentas, buscador o base de datos en la web.
- Sincronizar automáticamente con la bóveda: se regenera lanzando el script.
- Dominio propio o configuración DNS.

## Antiobjetivos (fracaso aunque funcione)

- Que la página haga scroll para leer la guía, o que el panel mueva o tape de forma fija la ventana de la app.
- Texto del panel escrito a mano que se desincronice del README.
- Que algo deje de funcionar abierto desde el explorador de archivos (`file://`, sin conexión).
- Enlaces rotos en el sitio publicado (a la bóveda, a prácticas o entre días).
- Código de solución nuevo en el panel: muestra lo mismo que el README, nada más.
- Modificar la bóveda, las prácticas o el autoestudio anterior: solo se **leen** para copiarlos.
- Desplegar sin que el alumno lo confirme.

## Restricciones

- **Sin dependencias en tiempo de ejecución**: los HTML siguen siendo JS sin librerías. El script de generación puede usar una dependencia de desarrollo (`marked` para Markdown), instalada fuera de las páginas.
- **Contrato del marco** (PLAN.md) intacto: `.m-*`, `Marco.ir`, `Marco.alerta`, `.m-error`, `DIAS`, `data-dia`/`data-tipo`, `data-ampliacion`/`data-ancla`. Se **añade** el panel y el botón de tema; no se cambia lo existente.
- **Las 78 pruebas y la del marco siguen en verde**; las que comprueban el tema del sistema (D02) o el interruptor se actualizan a la nueva regla, con prueba en rojo antes de cada cambio de comportamiento.
- **Impeccable** para el panel y el botón (son marco): `impeccable context --target talleres/_marco/marco.js` y `craft-floor` antes de cambiar nada; capturas 1920/1280/900 en claro y oscuro; `detect --json` una vez.
- El sitio es **público** para quien tenga la URL. El alumno ha decidido publicar también los archivos de prácticas enlazados, incluidos los de `solucion-profesor/` y `mi-solucion/`. También el material de `Fuentes/` (aula virtual) que usan las notas copiadas.

## Enfoques considerados

| Enfoque | Qué es | Decisión |
|---|---|---|
| **A · Script de generación (elegido)** | `herramientas/publicar.js` convierte README → HTML, copia y convierte apuntes y prácticas, genera los datos del panel y la carpeta del sitio. | Funciona igual en `file://` y en la web; un solo origen del texto (los README). Coste: hay que relanzar el script tras cambiar un README o una nota. |
| B · Renderizar el `.md` en el navegador | `marco.js` lee el README y lo formatea al abrir. | Descartado: el navegador bloquea leer archivos en `file://` y los apuntes de la bóveda no estarían en la web. |
| C · Texto del panel escrito a mano en cada HTML | Copiar a mano partes de cada README. | Descartado: duplica los README y se desincroniza. |

## Diseño

### 1. Script `herramientas/publicar.js`

Una orden, desde `MASTER/`: `node herramientas/publicar.js` (con `marked` resuelto por `NODE_PATH`, como `playwright-core`). Hace, en este orden:

1. **Recoger enlaces externos** de todos los `README.md` (general y de días) y `MAPA-VIDEOS.md`: los que salen de `MASTER/` hacia la bóveda (`…/DAM2/Asignaturas/…`) o hacia `…/practicas/…`.
2. **Copiar y convertir**:
   - Notas de la bóveda → `MASTER/apuntes/<ruta relativa a Asignaturas/DI - Desarrollo de Interfaces/>.html`, con las imágenes que incrustan (`![[…png|…]]`) copiadas junto a ellas.
   - Archivos de prácticas → `MASTER/practicas/<ruta relativa a practicas/>`: los `.md` a HTML; el código (`.cs`, `.xaml`) a una página HTML con el código en bloque y el nombre del archivo.
   - Material de `Fuentes/` de la bóveda que usan las notas copiadas (imágenes `![[Fuentes/…]]` y enlaces Markdown `../../Fuentes/…`) → `MASTER/fuentes/<ruta relativa a Fuentes/>`, los `.md` convertidos a HTML. Solo un nivel: lo que enlazan esas copias de `Fuentes/` no se sigue copiando (queda como texto). El alumno autorizó publicarlo (2026-12-04).
   - Cualquier otro destino fuera de lo copiado → texto sin enlace, para que no quede roto.
   - En las notas copiadas: `[[enlace]]` a otra nota copiada → enlace; a una no copiada → texto normal (sin enlace roto). Callouts de Obsidian (`> [!tipo]`) → bloque con su título. Encabezados con `id` compatibles con las anclas que usan los README.
3. **README → HTML**: cada `talleres/DXX/README.md` → `README.html` al lado; `README.md` general → `index.html` (portada del sitio); `MAPA-VIDEOS.md` → `MAPA-VIDEOS.html`. Los enlaces se reescriben: `.md` del máster → `.html`; bóveda/prácticas → sus copias; el resto igual. Mismas anclas que hoy (las de `data-ancla` siguen funcionando).
4. **Datos del panel**: por día, `talleres/DXX/guia.js` con `window.MASTER_GUIA = { … }`, el HTML ya convertido de cada sección del README, troceado por los `## N.` de las 7 secciones.
5. **Carpeta del sitio** `MASTER/sitio/` (se borra y se rehace en cada ejecución): `index.html`, `MAPA-VIDEOS.html`, `talleres/` (sin `README.md` fuente), `apuntes/`, `practicas/`, `fuentes/`, `DISEÑO.html`. `DISEÑO.md` entra convertido (`DISEÑO.html`) porque el README general lo enlaza. No entran `herramientas/`, los demás `.md` de trabajo (PLAN, ESTADO, IDEA, PROMPT, DISEÑO-PUBLICACION, PRODUCT, DESIGN) ni `.impeccable/`.
6. **Comprobación final** dentro del script: todos los `href`/`src` relativos de `sitio/` existen y sus anclas también; si hay alguno roto, el script falla con la lista.

Los HTML generados (README, apuntes, prácticas, portada) comparten una hoja `talleres/_marco/documento.css`: tipografía y colores del marco, tablas legibles, código en bloque, ancho de lectura cómodo, modo día.

### 2. Panel de guía (marco)

- **Botón «Guía del día»** en la barra del marco, junto a «README del día» (que pasa a enlazar `README.html`).
- **Posición**: anclado a la derecha, bajo la franja, hasta 480 px de ancho (mínimo 340 px). Con la pantalla de **1600 px o más**, al abrirlo la ventana de la app se recoloca en el hueco libre **sin cambiar de tamaño**; por debajo, el panel la tapa en parte mientras está abierto. **Decisión del alumno en B16 (2026-12-04): panel adaptable entre 340–480 px según espacio libre**, para conservar la app de 1024 px incluso a 1600 px, donde un panel fijo de 480 no cabría junto al carril. Basta con poder cerrarlo; **no se arrastra ni se redimensiona**.
- Al pulsarlo se abre un **panel flotante** sobre la página (diálogo no modal, con su propio scroll interior); la página no hace scroll. Se cierra con su botón, con Escape o con el mismo botón del marco; el foco vuelve al botón.
- **Pestañas** del panel, en este orden, cada una con el HTML de su sección del README:
  1. **Enunciado** — el enunciado breve del día (§5) y, debajo, el resto de la sección 1 (objetivo y qué aprenderás; en D07, objetivo y reglas).
  2. **Vídeos** — sección 2: enlaces a cada tramo (abren en pestaña nueva).
  3. **Qué hacer y lógica** — sección 4 (tarea y lógica en C#).
  4. **Documentación** — sección 3: tus apuntes (copias) y Microsoft Learn.
  5. **Comprobar** — sección 6 (criterios).
  6. **Ampliaciones** — sección 5; solo visible con el interruptor encendido.
  7. En `fusion.html`, la pestaña Enunciado muestra además la sección 7 (Fusión).
- Pie del panel: enlace «Abrir el README completo».
- Si falta `guia.js` (no se ha lanzado el script), el botón muestra «Genera la guía con `node herramientas/publicar.js`» en lugar de fallar.

### 3. Interruptor de ampliaciones

- **Todos los días tienen al menos una ampliación** (decisión del alumno tras la maqueta). D04 y D05 ya la tienen; el resto se construye:

| Día | Ampliación | Fuente |
|---|---|---|
| 1 | Teclado y flujo del formulario: edad con teclado numérico (`Keyboard="Numeric"`); `ReturnType="Next"` y `Completed` pasan el foco al campo siguiente con Intro | Learn: Entry |
| 2 | Estados visuales propios Válido / Inválido en el nombre (`VisualStateManager.GoToState` desde `TextChanged`) | Vídeo 090, tramo A (ya en el mapa) |
| 3 | `SwipeView`: deslizar una fila para Editar o Borrar, con los mismos métodos que los botones | Learn: SwipeView (ya marcado como ampliación en el mapa) |
| 4 | `Shell.TitleView` | Ya existe |
| 5 | `ProgressTo` | Ya existe |
| 6 | `INotifyPropertyChanged`: Cambiar VIP modifica la propiedad y la fila se refresca sin sustituir el objeto | Learn: binding-mode, ViewModels y notificaciones |
| 7 | Versión profesional opcional, fuera de las 2 h: `SwipeView` en Alumnos y estados Válido / Inválido en el formulario | Repaso de D02 y D03; sin temas nuevos |

- Cada ampliación nueva sigue la regla de DISEÑO.md: elemento en la ventana con `data-ampliacion` + `data-ancla`, visible solo con el interruptor; sección 5 del README con qué es, dónde se usa, por qué es mejor, cada propiedad, el fragmento clave y el enlace al minuto del vídeo o a la sección de Learn **verificados**. Lo que hace en el HTML tiene que poder hacerse en MAUI. Si en el HTML no se ve diferencia (D06), la ampliación se ve en un criterio de comprobación con resultado observable y en la etiqueta del marco junto al elemento.
- **Fusiones:** cada `fusion.html` muestra solo la ampliación de su propio día (como hoy D04/D05).
- **Efecto visible del interruptor** (maqueta aprobada):
  - junto al interruptor, la cuenta de ampliaciones del día;
  - con el interruptor encendido, al pie del carril aparece «Ampliaciones de hoy»: una entrada por ampliación con su nombre y su pantalla; pulsarla va a esa pantalla y resalta el elemento;
  - las pantallas del carril que **contienen** una ampliación (no solo las que lo son enteras) llevan la marca «amp.»;
  - la pestaña Ampliaciones del panel (sección 5 del README).
- Se sigue recordando entre páginas (clave `master-maui-ampliaciones`).

### 4. Modo día / modo noche

- **Botón «Modo noche» / «Modo día»** en el marco de todos los días; cambia `data-tema` de la `.app-ventana` (los estilos oscuros de cada día ya existen).
- **Abre en modo día la primera vez**; no se sigue el tema del sistema. **La elección se recuerda** entre páginas y días (`localStorage`, clave `master-maui-tema`, valores `claro`/`oscuro`): si pasas a noche y cambias de día, sigue en noche (decisión del alumno en B11b, 2026-12-04).
- **Alcance: todos los HTML** (los 13). Hoy siguen el tema del sistema `dia2.js` (D02 y la ficha de las fusiones D03–D07) y `dia6.js`/`dia7.js` también en sus módulos; todos pasan a arrancar en claro y a obedecer el botón del marco.
- **Botones existentes**: el «Simular Windows oscuro/claro» de la ficha y el del marco comparten estado (pulsar uno actualiza el texto del otro). El README de D02 sigue enseñando `AppThemeBinding` igual; solo cambia que el HTML arranca en claro en vez de seguir al sistema. Se ajustan sus pruebas.
- **Criterios de los README**: el requisito MAUI no cambia (la app sigue el tema de Windows con `AppThemeBinding`; R19 en D07). Solo se corrige la parte que describe el **HTML**: donde un criterio dice que el HTML sigue el tema del sistema (D02–D07, p. ej. D07 «Tema oscuro de Windows (en el HTML, el del sistema)»), pasa a decir que en el HTML se simula con el botón «Modo noche». Es la única excepción al no objetivo de no reescribir criterios.
- Días cuyo CSS no tenga estilos oscuros (D01): se añaden los mínimos para la ventana, con los colores oscuros que ya usan D03–D07.

### 5. Enunciado breve por día

- Al principio de la sección 1 de cada README, un párrafo **«Enunciado»** de 3 a 4 líneas en lenguaje normal: qué app (o qué parte) se construye hoy y qué tiene que poder hacer el usuario. **Sin nombres de API, XAML ni código**, para quien solo mire las pantallas. En D07, el enunciado del examen.
- Es lo primero que muestra la pestaña Enunciado del panel.

### 6. Franja compacta

- Por debajo de **1400 px** de ancho, los mandos de la franja se compactan (menos separación, botones más estrechos, sin la cuenta de ampliaciones) y cada día muestra solo «Día N» y su barra de carga, para que los nuevos botones no aplasten los días. A 900 px los siete días siguen legibles.

### 7. Maqueta de referencia

Aprobada por el alumno el 2026-12-04: `/tmp/opencode/master-maqueta/` (desechable; `talleres/_marco/maqueta.js`, `maqueta.css`, `documento.css` y `gen.mjs`). Sirve de referencia visual y de comportamiento para B12–B16; puede perderse al reiniciar, y lo que manda es este documento.

#### Estilo final elegido (B11b, 2026-12-04): **A · Hoja de microciclo**

Maqueta de estilos: `/tmp/opencode/master-estilos/` (desechable). Archivos: `talleres/_marco/estilos.css` (bloques comunes + `[data-estilo="a"]`; los de B y C eran alternativas descartadas), `talleres/_marco/estilos.js` (solo el conmutador de la maqueta, no se construye), `talleres/_marco/maqueta.js` (con el tema recordado), `capturas.js` y `capturas/a-*.png` (1920/1280/900, claro y oscuro). Se abre con `talleres/D04-navegacion/modulo.html?estilo=a`.

Fiel a DESIGN.md: sin tokens nuevos, sin sombras, radio cero, filetes de 1 px, pila de sistema con cifras tabulares, un solo color de sesión vivo.

- **Colores:** los de `marco.css` (`--tiza #eef0ee`, `--tiza-2 #e3e6e3`, `--grafito #1d2125`, `--grafito-2 #4a5056`, `--linea #c8ccc9`, `--campo #dcdfdc`) y `--sesion` del día. Fondo de lectura del panel y del README `#fbfcfb`; enlaces del documento `#1f5a78`.
- **Tipografía:** marco y panel a 13 px (botones 600; título del panel 700). Contenido del panel y README 14 px / 1,6; README `h1` 24 px, `h2` 18 px con filete superior de 1 px en grafito, `h3` 15 px; código `ui-monospace, "Cascadia Mono", Consolas` a 0,92 em sobre `--tiza-2`; bloques `pre` en grafito con texto tiza.
- **Botones «Modo noche» / «Guía del día» (y «Cerrar»):** caja de 1 px en grafito, radio 0, padding 5 px 10 px, 600; hover `--tiza-2`; activos (`aria-pressed` / `aria-expanded` = true) rellenos de `--sesion` con texto blanco.
- **Panel:** fijo a la derecha bajo la franja, `min(480px, 44vw)`, mínimo 340 px; filete de 1 px en grafito a la izquierda y arriba. Cabecera con cuadro de 10 × 10 px en `--sesion` antes de «Día N · módulo/fusión». Pestañas en rejilla de 3 columnas (dos filas), texto a la izquierda, padding 7 px 12 px, filetes de 1 px en `--linea`; la activa rellena de `--sesion`, blanco, 600. Pie con «Abrir el README completo» en 600 subrayado a 3 px. **Ajuste aprobado B16:** desde 1600 px, ancho `clamp(340px, calc(100vw - var(--carril) - 1072px), 480px)` y padding derecho del campo igual al panel + 24 px; la ventana se centra en el hueco libre sin encogerse. Los 1072 px son los 1024 de app y sus dos márgenes de 24; el panel mide 360 px a 1600 y alcanza 480 a 1720 px. Sustituye el padding fijo anterior de 480 px.
- **Tablas (panel y README):** sin rejilla vertical; filete inferior de 1 px en `--linea` por fila y en grafito bajo la cabecera; cabecera sin fondo, 600; 13 px; padding 6 px 10 px 6 px 0. El panel mantiene su scroll propio. **Ajuste solicitado por el alumno el 2026-12-04:** en páginas de documentación, tablas nativas al 100 % del ancho disponible, con texto ajustable y sin scroll horizontal. Las de tres columnas reservan 25 % / 23 % / 52 % para no aplastar títulos y tramos a favor de la explicación; hasta 600 px, 30 % / 30 % / 40 %. Las cabeceras solo pueden partir palabras en pantallas pequeñas; los intervalos de vídeo se conservan enteros.
- **«Ampliaciones de hoy»:** al pie del carril tras filete de 1 px; título 11 px 600 en `--sesion`; cada entrada es una tecla con borde de 1 px en `--sesion`, nombre en negrita y «en «Pantalla»» a 11 px en grafito suave; las propuestas con borde discontinuo. Marca «amp.» del carril: 11 px 600 en `--sesion`, en la columna del texto bajo el nombre (blanca en la tecla activa).
- **README, apuntes y código (`documento.css`):** **ajuste solicitado por el alumno el 2026-12-04**, sustituye los 76 ch: columna centrada de hasta **1280 px**, con 24 px de margen exterior a cada lado y 32 px de padding interior; papel `#fbfcfb` con filetes laterales de 1 px. «← Volver al día N» comparte el ancho y la alineación del contenido. Hasta 600 px: sin margen exterior ni filetes laterales, padding de 16 px. Código en bloque con `white-space: pre-wrap`, `overflow-wrap: anywhere` y tabulaciones de 4 espacios: conserva el texto y sus saltos originales al copiar, pero ajusta visualmente las líneas largas sin desplazamiento horizontal ni contenido oculto. **Extensión solicitada por el alumno a la Guía del día:** el mismo ajuste se aplica a los bloques de código de `.marco-guia-contenido`, conservando el scroll vertical interior, cabecera y pie visibles. La app y el tamaño de su panel no cambian.
- **Franja compacta:** por debajo de 1400 px cada día muestra solo «Día N» y su barra (padding 8 px); por debajo de 1100 px los mandos van en dos filas dentro de los 64 px (A|B + interruptor arriba; Modo noche, Guía del día y README abajo; máximo 400 px de ancho, separación 4 px × 8 px, botones con padding vertical 3 px) y los días con padding 8 px 6 px. A 900 px los siete «Día N» se leen enteros.
- **Modo noche:** solo cambia la ventana de la app (`data-tema` de `.app-ventana`); marco, panel y README siguen en claro. La elección se recuerda entre días (§4).

### 8. Cloudflare Pages

- Despliegue directo de la carpeta: `npx wrangler pages deploy sitio --project-name <nombre>`. Requiere que el alumno inicie sesión (`npx wrangler login`) y confirme el nombre del proyecto. **No se despliega sin su confirmación.**
- Sin build en Cloudflare (la bóveda no está allí): se sube `sitio/` ya generado.
- Se documenta en el README general (sección «Publicar») el ciclo: editar → `node herramientas/publicar.js` → `npx wrangler pages deploy sitio`.

## Verificación

- Pruebas existentes (78) y del marco en verde; nuevas pruebas del panel (abrir/cerrar, pestañas, Escape y foco, sin scroll de página, ampliaciones solo con el interruptor), del tema (abre en día sin elección guardada en los 13 HTML, botón ida y vuelta, la elección se mantiene al cambiar de día y al recargar, D02 sincronizado) del interruptor (cuenta, «Ampliaciones de hoy», marcas «amp.», pestaña) y de la ampliación de cada día (visible solo con el interruptor, en módulo y fusión de su día).
- Script: comprobación de enlaces de `sitio/` con 0 rotos; control negativo.
- Abrir `sitio/` por `file://` y por un servidor local (`npx wrangler pages dev sitio` o `python3 -m http.server`): mismas páginas.
- Capturas del panel abierto y del modo noche a 1920, 1280 y 900; `impeccable detect --json` una vez.

## Decisiones tomadas por mí (corregibles)

- Pestañas del panel y su orden (arriba); Criterios incluidos aunque no se pidieron, porque son «lo que se pide» comprobado.
- ~~Modo día sin recordar la elección entre páginas.~~ Sustituida en B11b: la elección se recuerda (§4).
- `MASTER/sitio/` como carpeta de despliegue regenerada. `MASTER/apuntes/`, `MASTER/practicas/`, los `README.html` y los `guia.js` se generan también fuera de `sitio/`, junto a sus fuentes, para que los talleres funcionen en `file://` sin abrir `sitio/`.
- `marked` como única dependencia de desarrollo.
- Nombre del proyecto de Cloudflare: lo elige el alumno al desplegar.

## Lo que queda para quien lo construya

- Estilo concreto del panel y del botón de tema dentro del sistema del marco (Impeccable).
- Detalles de conversión de Obsidian (callouts, imágenes con tamaño, `%%comentarios%%`).
- Plan por bloques en PLAN.md (B12…) con sus pruebas.
