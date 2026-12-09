# Día 7 · Simulacro de examen: Escuela de Música Allegro

## 1. Objetivo y reglas del simulacro

**Enunciado.** Examen simulado de dos horas: construyes desde cero la app de la Escuela de Música Allegro. Tiene alumnos, con foto, instrumento y matrícula Premium, que se dan de alta, se editan, se borran y se abren en su ficha, y prácticas diarias de cada alumno, que se registran, se filtran y muestran su valoración media. Los datos se guardan en archivos y se recuperan al abrir la app; si un archivo está dañado, la app lo avisa sin cargar nada a medias.

Construir **desde cero y en 2 horas** una app nueva a partir de las pantallas de [modulo.html](modulo.html), como en el examen: una escuela de música con **alumnos** (los clientes, con matrícula Premium, foto y ficha) y **prácticas** diarias de cada alumno (los registros, con filtros, medias y persistencia). No es el club de la semana: cambian los datos, los textos y las reglas, pero salen todos los temas de los días 1–6 (tabla de la sección 3).

**Reglas:**

1. **2 horas en total:** 105 min para construir y 15 min para comprobar y revisar con la IA (sección 6). Pon un temporizador.
2. **Proyecto MAUI nuevo**, vacío, desde la plantilla. Nada de copiar código de días anteriores ni de las prácticas.
3. **Sin mirar los talleres** D01–D06, sus HTML ni tu código anterior mientras construyes. Tampoco la IA. La documentación oficial, solo si el examen real te la deja usar; si no lo sabes, sin ella.
4. **Windows** como plataforma de prueba. Los criterios de la sección 6 se comprueban en tu ventana.
5. Cuando acabe el tiempo, **para**. Lo que falte se anota, no se termina «un momento más».

**Cómo leer el enunciado:** `modulo.html` es interactivo. El carril de la izquierda lleva a cada pantalla y su nombre dice qué estados enseña (vacío, con datos, error de validación, confirmación, fallo de carga). La pantalla **Simulador de archivos (solo HTML)** no forma parte del enunciado: sirve para preparar datos de ejemplo y para provocar archivos vacíos o corruptos. Recargar la página equivale a cerrar la app y volver a abrirla.

## 2. Vídeos

**Ninguno: 0 minutos.** El día 7 no tiene vídeos; ese tiempo pasa a la construcción (105 min en vez de 65). Si un requisito te sale mal, después del simulacro vuelve a los tramos del día que indica la tabla de la sección 3; no durante las dos horas.

## 3. Temario: qué entra y dónde sale

### Tema → día → pantalla

| Tema | Día | Pantalla del enunciado | Requisitos | Para repasar después |
|---|---|---|---|---|
| Proyecto, controles, eventos, validación y confirmación | 1 | Modal Alumno | R4, R5 | [D01](../D01-alta-socios/README.md) |
| Estilos: recursos de color y estilo explícito para la ficha Premium, botones deshabilitados y tema claro/oscuro | 2 | Ficha, Alumnos | R2, R8, R19 | [D02](../D02-ficha-estilo/README.md) |
| Lista con selección, lista vacía y CRUD (alta, edición, borrado) | 3 | Alumnos, Modal Alumno | R2, R7 | [D03](../D03-lista-socios/README.md) |
| Foto con FilePicker | 3 | Modal Alumno, Alumnos, Ficha | R6 | [D03](../D03-lista-socios/README.md) |
| Doble toque para abrir la ficha | 3 | Alumnos → Ficha | R8 | [D03](../D03-lista-socios/README.md) |
| Shell: Flyout con cabecera, secciones y opción de menú | 4 | Todas | R1 | [D04](../D04-navegacion/README.md) |
| Shell: Pestañas dentro de una sección | 4 | Alumnos, Registrar, Prácticas | R1 | [D04](../D04-navegacion/README.md) |
| Ruta con parámetro (número de matrícula) | 4 | Ficha | R8 | [D04](../D04-navegacion/README.md) |
| ToolbarItem | 4 | Alumnos | R4 | [D04](../D04-navegacion/README.md) |
| Página Modal | 4 | Modal Alumno | R4 | [D04](../D04-navegacion/README.md) |
| Registro con Picker, DatePicker, Slider, Stepper y Editor | 5 | Registrar práctica | R10, R11 | [D05](../D05-registro-bienestar/README.md) |
| Filtros con LINQ (texto y alumno, combinables) | 5 | Prácticas | R12 | [D05](../D05-registro-bienestar/README.md) |
| Medias con LINQ, con el caso vacío, y ProgressBar | 5 | Prácticas, Ficha | R9, R13 | [D05](../D05-registro-bienestar/README.md) |
| Persistencia JSON: guardar, cargar, carga al abrir, siguiente id y fallo de carga | 6 | Datos | R15, R16, R17 | [D06](../D06-persistencia/README.md) |
| Archivo de Texto (resumen) | 6 | Datos | R18 | [D06](../D06-persistencia/README.md) |
| Preferences (filtro recordado y último guardado) | 6 | Prácticas, Datos | R14, R15 | [D06](../D06-persistencia/README.md) |
| Binding con converter (Premium → color del borde) y contador de caracteres | 6 | Alumnos, Registrar práctica | R3, R10 | [D06](../D06-persistencia/README.md) |

La documentación oficial de cada tema está en la sección 3 del README de su día y en la tabla «Documentación oficial» de [MAPA-VIDEOS.md](../../MAPA-VIDEOS.md). Úsala para la revisión, no durante el simulacro (regla 3).

## 4. Tarea · requisitos del enunciado

Proyecto nuevo para Windows. Dos clases de datos: el alumno (número de matrícula, nombre, edad, instrumento, Premium y foto) y la práctica (número, alumno al que pertenece, fecha, valoración, horas y notas). La práctica guarda **solo el número del alumno**: el nombre se busca al pintarla. Los textos entre comillas son los que muestra `modulo.html`.

### Requisitos

**R1.** Menú lateral con la cabecera «Escuela Allegro» y tres opciones: **Escuela**, con tres pestañas (Alumnos, Registrar, Prácticas); **Datos**, una página sin pestañas; y **Acerca de**, que muestra un aviso sin cambiar de página. El botón de hamburguesa pliega y despliega el menú.

**R2.** Alumnos: lista con la foto pequeña (si la tiene), el nombre en negrita, el instrumento y la edad, y «Premium» debajo cuando lo es. Sin alumnos se ve «Todavía no hay alumnos…». Un toque selecciona («Seleccionado: Marcos Vidal.»). Editar y Borrar están deshabilitados mientras no hay selección.

**R3.** El borde de cada fila es dorado (`#B8860B`) si el alumno es Premium y gris (`#808080`) si no, igual con el tema claro y con el oscuro.

**R4.** «Nuevo alumno», en la barra superior de Alumnos, abre una página modal que tapa el menú y las pestañas: Nombre (máximo 40 caracteres), Edad, Instrumento (Piano, Guitarra, Violín, Batería o Canto), casilla Premium y Foto. Cancelar la cierra sin guardar, y cada apertura empieza vacía.

**R5.** Al pulsar Guardar se valida en este orden, con el error en un Label rojo y sin borrar lo escrito: «Escribe el nombre del alumno.» (vacío o solo espacios); «La edad debe ser un número entero entre 6 y 90 años.»; «Elige un instrumento.»; «Ya existe un alumno con ese nombre.» (sin distinguir mayúsculas ni espacios de los extremos). Si todo es válido, el diálogo «Confirmar alta» (Sí, guardar / Cancelar): cancelar deja la modal con lo escrito; aceptar vuelve a la lista y muestra «Alumno guardado: Lucía Torres.».

**R6.** «Elegir foto…» abre el selector de archivos del sistema, filtrado a imágenes PNG o JPEG, y enseña la vista previa. Si eliges un archivo que no es una imagen válida, sale el error y se conserva la foto anterior; si cancelas el selector, no cambia nada. La foto aparece en la fila y en la ficha.

**R7.** Editar abre la misma modal con el título «Editar alumno» y los datos cargados; al confirmar («Guardar cambios») el alumno conserva su número de matrícula. Borrar pide confirmación con el nombre y cuántas prácticas se borrarán con él; al aceptar desaparecen el alumno y sus prácticas y se limpia la selección.

**R8.** Doble toque en una fila: abre la ficha navegando con el número de matrícula. La ficha muestra la foto o «Sin foto», el nombre, «N.º de matrícula: 1», edad e instrumento, y «Matrícula Premium» o «Matrícula normal». La ficha Premium tiene estilo propio (fondo y borde dorados). La flecha Atrás vuelve a la lista. Si se llega a la ficha sin alumno, sale «Abre un alumno con doble toque desde la lista.».

**R9.** La ficha muestra también «2 prácticas · valoración media 7,0 / 10», o «Sin prácticas todavía.» si no tiene ninguna.

**R10.** Registrar práctica: Alumno (lista desplegable), Fecha (de hace 30 días a hoy, hoy por defecto, formato dd/MM/aaaa), Valoración de 1 a 10 («Valoración: 5 / 10», cambia al deslizar), Horas de 0,5 a 4 en pasos de 0,5 («Horas: 1,0 h», con botones − y +) y Notas (máximo 200, con el contador «0 / 200» que cambia al escribir).

**R11.** Registrar valida, en Label rojo y en este orden: «Elige un alumno.»; «La fecha debe estar entre el dd/MM/aaaa y hoy (dd/MM/aaaa).»; una sola práctica por alumno y día («Sara Núñez ya tiene una práctica el dd/MM/aaaa.»). Si es válida: «Práctica registrada: Sara Núñez, dd/MM/aaaa.» y se vacían las notas.

**R12.** Prácticas: de la más reciente a la más antigua; cada fila con «fecha · alumno», «Valoración 8 / 10 · 1,5 h» y las notas (o «Sin notas»). Se filtra por un texto en las notas (sin distinguir mayúsculas) y por alumno, a la vez; «Limpiar filtros» quita los dos. Vacíos: «Todavía no hay prácticas.» o «Ninguna práctica coincide con los filtros.».

**R13.** Sobre lo filtrado: «Media de valoración: 7,7 / 10 (3 prácticas)» y una barra de progreso con media ÷ 10. Sin prácticas que mostrar: «Media de valoración: sin datos» y la barra a 0, sin errores.

**R14.** El alumno del filtro se recuerda al cerrar y abrir la app. «Limpiar filtros» lo olvida, y también se olvida si ese alumno se borra o no está en los datos cargados.

**R15.** Datos: Guardar escribe `alumnos.json` y `practicas.json` en la carpeta de datos de la app («Guardado: 1 alumno y 1 práctica en alumnos.json y practicas.json.») y recuerda la fecha y hora («Último guardado: dd/MM/aaaa HH:mm», o «nunca»). **Solo Guardar escribe**; la página dice «Sin cambios pendientes.» o «Hay cambios sin guardar.».

**R16.** Al abrir la app se cargan los archivos; si no existen, es la primera ejecución y se empieza sin datos. Cargar con cambios sin guardar pide confirmación. El siguiente número de matrícula es el **máximo cargado + 1**, no el número de alumnos + 1. Tras cerrar y abrir, cada práctica sigue con su alumno.

**R17.** Fallo de carga: si un archivo está vacío o corrupto, al abrir sale el aviso «Datos no cargados», y al pulsar Cargar, el error rojo «No se pudo cargar: …». No se carga nada a medias ni se sobrescribe ningún archivo, y Datos indica «Hay cambios sin guardar.». Si después pulsas Guardar, la app avisa de que sustituirá los archivos por lo que se ve y pide confirmación.

**R18.** «Exportar resumen (.txt)» escribe `resumen.txt`: una cabecera con fecha y hora, una línea por alumno (instrumento, número de prácticas y media, o «sin datos») y la media general. «Leer resumen» lo muestra, o avisa de que todavía no existe.

**R19.** La app sigue el tema claro u oscuro de Windows.

**Fuera del enunciado:** MVVM con comandos, inyección de dependencias, SQLite y la pantalla Simulador de archivos.

### Estimación por pantalla

| Pantalla o bloque | Tiempo | Requisitos |
|---|---|---|
| Proyecto, clases de datos y Shell (menú, pestañas, ruta de la ficha, Acerca de, tema) | 15 min | R1, R19 |
| Alumnos: lista, selección, converter del borde y borrar | 15 min | R2, R3, R7 |
| Modal Alumno: alta, edición, validación, confirmación y foto | 20 min | R4, R5, R6, R7 |
| Ficha por ruta con doble toque, estilo Premium y media del alumno | 10 min | R8, R9 |
| Registrar práctica | 15 min | R10, R11 |
| Prácticas: filtros, media, barra y filtro recordado | 15 min | R12, R13, R14 |
| Datos: JSON al abrir y al guardar, fallo de carga y resumen de texto | 15 min | R15, R16, R17, R18 |
| **Total** | **105 minutos** | |

La estimación es ajustada: 105 minutos es el ritmo del examen, no el de un primer intento. Es normal que el primer simulacro no llegue a todo; lo que mide es qué te falta.

**Núcleo:** R1–R5, R8, R10–R13 y R15–R17. Es una app que navega, valida, filtra, calcula medias y guarda y carga sin perder datos.

**Si vas justo, recorta en este orden** (cada recorte deja el tema sin practicar, anótalo): la confirmación de Cargar (parte de R16), la media de la ficha (R9), la edición (parte de R7), el resumen de texto (R18), el filtro recordado (R14) y la foto (R6). Una app que arranca, valida y guarda vale más que todas las pantallas a medias.

## 5. Ampliación profesional

**Opcional, después de las 2 h; no cuenta para el núcleo** ni para tu marca. Es la versión profesional del simulacro y no trae temas nuevos: repite dos ampliaciones ya vistas, la de [D03](../D03-lista-socios/README.md#5-ampliación-profesional) y la de [D02](../D02-ficha-estilo/README.md#5-ampliación-profesional). Con el interruptor apagado el enunciado no cambia. Con **Ver con ampliaciones**, el módulo muestra dos etiquetas: «Ampliación: SwipeView» sobre la explicación de la lista de Alumnos y «Ampliación: VisualStateManager.GoToState» sobre el campo Nombre de la modal. La fusión es la de D06 y lleva su ampliación, `INotifyPropertyChanged` (ver la sección 5 de [D06](../D06-persistencia/README.md#5-ampliación-profesional)).

### `SwipeView` en Alumnos: deslizar una fila para Editar o Borrar

- **Qué es:** un contenedor que envuelve la fila del `DataTemplate` y, al deslizarla, muestra `SwipeItem` (botones de acción) en uno de sus lados.
- **Dónde se usa:** en cada fila de Alumnos. Deslizar hacia la **izquierda** muestra `RightItems`: **Editar** y **Borrar**, que llaman a los mismos métodos que los botones Editar y Borrar de la página. Por eso Editar abre la misma modal y Borrar pide la misma confirmación (R7).
- **Por qué es mejor:** la acción queda junto al alumno, sin seleccionar primero y bajar a los botones.
- **Propiedades y miembros:** `RightItems` (deslizar a la izquierda los revela); `SwipeItems.Mode`, por defecto `Reveal`; `SwipeItems.SwipeBehaviorOnInvoked`, por defecto `Auto` (se cierra al invocar); `SwipeItem` con `Text`, `BackgroundColor` y el evento `Invoked`, cuyo `BindingContext` es el alumno de la fila; `Open(OpenSwipeItem.RightItems)` y `Close()` por código.
- **Fragmento clave:** `<SwipeView.RightItems><SwipeItems><SwipeItem Text="Editar" BackgroundColor="LightSkyBlue" Invoked="OnEditarSwipeInvoked" /><SwipeItem Text="Borrar" BackgroundColor="LightPink" Invoked="OnBorrarSwipeInvoked" /></SwipeItems></SwipeView.RightItems>`, y en el manejador `var alumno = (Alumno)((SwipeItem)sender).BindingContext;` antes de llamar al mismo método que el botón.
- **Windows:** Learn advierte que en Windows **solo se desliza en pantalla táctil, no con ratón**; los botones Editar y Borrar siguen siendo la vía con ratón: no los quites. En el HTML se arrastra con el puntero y, con el teclado, **Flecha izquierda** sobre una fila la abre y pone el foco en Editar; **Flecha derecha** o **Escape** la cierran.
- **Fuente (verificada en B18, 2026-12-04; no se ha vuelto a descargar):** Learn, SwipeView: [Deslizar elementos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-items), [Modo](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-mode), [Comportamiento](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-behavior) y [Abrir y cerrar por programación](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#open-and-close-a-swipeview-programmatically).

### Estados Válido / Inválido en el nombre de la modal

- **Qué es:** un grupo de estados visuales propio en el `Entry` del nombre, con los estados `Valido` e `Invalido`, que el código activa con `VisualStateManager.GoToState`.
- **Dónde se usa:** en el `TextChanged` del nombre de la modal Alumno. Vacío o solo espacios → `Invalido` (fondo de error); con texto → `Valido` (fondo de éxito). La regla es la de R5; Guardar sigue validando y mostrando el error en rojo.
- **Por qué es mejor:** el aviso llega mientras escribes, sin esperar a Guardar. En MAUI el `Entry` no tiene color de borde: por eso cambia el fondo (`BackgroundColor`), como en el vídeo.
- **Propiedades y miembros:** `VisualStateManager.VisualStateGroups` con un `VisualStateGroup` propio (`x:Name`) y dos `VisualState`; en cada uno, un `Setter` de `BackgroundColor`; `VisualStateManager.GoToState(elemento, "Valido")` cambia al estado por su nombre.
- **Fragmento clave:** `VisualStateManager.GoToState(nombreEntry, string.IsNullOrWhiteSpace(e.NewTextValue) ? "Invalido" : "Valido");` en el manejador de `TextChanged`.
- **Fuente (verificada en B18, 2026-12-04; no se ha vuelto a comprobar):** vídeo 090 · Estados visuales 2, [tramo A, 01:29](https://www.youtube.com/watch?v=kZKjlj-Zk5I&t=89s) (estados en la vista) y [12:08](https://www.youtube.com/watch?v=kZKjlj-Zk5I&t=728s) (`GoToState`). La explicación completa, con el bloque de código, está en la sección 5 de D02.

## 6. Criterios de comprobación · Windows

En el HTML, **recargar la página = cerrar la app y volver a abrirla**. El «disco» es el almacenamiento del navegador con claves propias del módulo (`master-d07-modulo/`). Las fechas de los ejemplos son relativas a hoy (ayer, anteayer y hace tres días). Haz las filas en orden: cada una parte de la anterior.

| Acción | Resultado esperado | Req. |
|---|---|---|
| ★ Abrir por primera vez | Pestaña Alumnos con «Todavía no hay alumnos…», Editar y Borrar deshabilitados. Prácticas: «Todavía no hay prácticas.» y «Media de valoración: sin datos». Datos: «Primera ejecución…» y «Último guardado: nunca». El simulador dice «(no existe)»: abrir no escribe nada. | R2, R13, R15, R16 |
| Hamburguesa; Acerca de; Datos; Escuela | El menú se pliega y se despliega. Acerca de muestra un aviso y no cambia de página. Datos no tiene pestañas; Escuela vuelve a la última pestaña. | R1 |
| Nuevo alumno; Guardar vacío; edad vacía, «abc», 5, 91 y 7.5; sin instrumento | La modal tapa menú y pestañas. Errores en rojo, en el orden de R5, sin borrar lo escrito. | R4, R5 |
| ★ «Lucía Torres», 14, Piano, Premium; Guardar; Cancelar; Guardar; Sí, guardar | «Confirmar alta» con los datos. Cancelar deja la modal con lo escrito. Aceptar vuelve a la lista: fila con borde dorado y «Premium», y «Alumno guardado: Lucía Torres.». | R3, R5 |
| Nuevo alumno «lucía torres», 20, Canto; Guardar; Cancelar | «Ya existe un alumno con ese nombre.»; Cancelar cierra sin guardar y la siguiente apertura empieza vacía. | R4, R5 |
| Nuevo alumno; Elegir foto… con un PNG; después con un archivo de texto (cambia el filtro a «Todos los archivos») | Vista previa de la imagen. Con el texto: «Elige una imagen PNG o JPEG. Se conserva la foto anterior.» y la vista previa sigue. Cancelar el selector no cambia nada. | R6 |
| ★ Simulador → Escribir archivos de ejemplo y cargarlos | Alumnos: Lucía Torres (Premium, borde dorado), Marcos Vidal y Sara Núñez (borde gris). | R2, R3, R16 |
| Un toque en Marcos Vidal | «Seleccionado: Marcos Vidal.»; Editar y Borrar se activan; no cambia de página. | R2 |
| ★ Doble toque en Lucía Torres; Atrás; doble toque en Sara Núñez | Ficha dorada: «N.º de matrícula: 1», «14 años · Piano», «Matrícula Premium», «2 prácticas · valoración media 7,0 / 10». Atrás vuelve a la lista. Sara: «Matrícula normal», ficha sin dorado y «Sin prácticas todavía.». | R8, R9 |
| Carril → Ficha, recargar | «Abre un alumno con doble toque desde la lista.»: sin número de matrícula no hay ficha. | R8 |
| Seleccionar Lucía; Editar; nombre «Lucía Torres Gil»; Guardar; Sí, guardar | Título «Editar alumno» con los datos y la casilla Premium marcada; «Guardar cambios». La ficha sigue siendo la n.º 1 y sus 2 prácticas muestran el nombre nuevo. | R7 |
| Borrar a Lucía Torres Gil; Cancelar; Borrar; Sí, borrar | El aviso dice que se borrarán sus 2 prácticas. Cancelar no cambia nada; aceptar deja 2 alumnos, «Ningún alumno seleccionado.» y 1 práctica. | R7 |
| Simulador → Escribir archivos de ejemplo de nuevo; Registrar sin alumno; Sara Núñez con la fecha de hace 31 días | «Elige un alumno.»; después «La fecha debe estar entre el … y hoy (…).». La fecha por defecto es hoy. | R10, R11 |
| ★ Fecha de hoy; − dos veces, + nueve veces; valoración 7; notas «Vibrato»; Registrar práctica | «Horas: 0,5 h» no baja más; sube hasta «Horas: 4,0 h» y se para. «Valoración: 7 / 10», «7 / 200». «Práctica registrada: Sara Núñez, …» y Notas vacío. | R10, R11 |
| Repetir con Sara Núñez y la misma fecha | «Sara Núñez ya tiene una práctica el ….»; lo escrito se conserva. | R11 |
| Simulador → Escribir archivos de ejemplo; Prácticas | Tres filas de la más reciente a la más antigua y «Media de valoración: 7,7 / 10 (3 prácticas)». | R12, R13 |
| ★ Filtro Lucía Torres; buscar «ESCALAS»; buscar «cejilla» | 2 filas, «7,0 / 10 (2 prácticas)» y la barra al 70 %; luego 1 fila; luego «Ninguna práctica coincide con los filtros.», «Media de valoración: sin datos» y la barra a 0. | R12, R13 |
| Borrar la búsqueda y recargar; Prácticas | El filtro sigue en Lucía Torres (2 filas). | R14 |
| Limpiar filtros; filtro Lucía Torres; borrar a Lucía Torres en Alumnos | Limpiar muestra las 3 y olvida el filtro; al borrar a Lucía el filtro también se olvida (el simulador ya no muestra `filtroAlumno`). | R14 |
| Simulador → Borrar datos guardados; recargar; añadir un alumno; recargar sin Guardar | Datos indicaba «Hay cambios sin guardar.»; tras recargar el alumno se ha perdido. | R15, R16 |
| ★ Añadir Lucía Torres Premium y una práctica suya; Datos → Guardar; recargar | «Guardado: 1 alumno y 1 práctica en alumnos.json y practicas.json.», «Sin cambios pendientes.», «Último guardado: …». Tras recargar, Lucía sigue Premium y su práctica sigue con ella. En el simulador, los JSON salen con sangría. | R15, R16 |
| ★ Simulador → Escribir archivos de ejemplo; borrar a Marcos Vidal (n.º 2); Guardar; recargar; añadir un alumno nuevo y abrir su ficha | «N.º de matrícula: 4» (máximo 3 + 1), no 3 (número de alumnos + 1). | R16 |
| Añadir otro alumno; Datos → Cargar; Cancelar; Cargar; Sí, cargar | Aviso de cambios sin guardar; Cancelar no cambia nada; aceptar vuelve a lo guardado («Datos cargados: …»). | R16 |
| ★ Simulador → Corromper `practicas.json`; recargar | Aviso «Datos no cargados» con «practicas.json no es JSON válido». La app arranca sin datos y sigue funcionando; Datos muestra el error y «Hay cambios sin guardar.»; `alumnos.json` no ha cambiado. Guardar pide confirmación antes de sustituir los archivos; Cancelar los deja igual. | R17 |
| Simulador → Vaciar `practicas.json`; Datos → Cargar; Sí, cargar | Error rojo «No se pudo cargar: practicas.json está vacío…»; no cambia nada. Tras «Borrar datos guardados», Cargar vuelve a pedir confirmación (lo que ves sigue sin coincidir con lo guardado) y, al aceptar, dice «No hay datos guardados todavía…». | R17 |
| Leer resumen; Escribir archivos de ejemplo; Exportar resumen; Leer resumen | Primero «Todavía no has exportado el resumen…». Después, «Resumen de la escuela · …», «Lucía Torres · Piano · 2 prácticas · media 7,0», «Sara Núñez · Violín · 0 prácticas · sin datos» y «Media general: 7,7 / 10». | R18 |
| Tema oscuro de Windows (en el HTML, con el botón Modo noche) | La app cambia a oscuro; los bordes siguen dorado y gris. | R3, R19 |
| **Ampliación** (opcional, después de las 2 h) · Ver con ampliaciones; deslizar Lucía Torres a la izquierda; Borrar; Cancelar. Flecha izquierda sobre una fila; Intro | Aparecen Editar y Borrar solo en esa fila; Borrar pide la misma confirmación que el botón y Cancelar no borra. Con el teclado se enfoca Editar e Intro abre la modal «Editar alumno». | R7 |
| **Ampliación** · En la modal, borrar el nombre y escribirlo de nuevo | El fondo del nombre pasa a error (vacío o solo espacios) y a éxito (con texto) mientras escribes. Al apagar el interruptor vuelve al normal. | R5 |
| Interruptor, A/B y días | Apagado, el enunciado y las pantallas no cambian. Encendido, el módulo cuenta 2 ampliaciones y la fusión 1 (la de D06). Módulo y fusión enlazados; los nueve días listos. | — |
| `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Sin desbordamiento horizontal; a poca altura se desplaza la página interior hasta los últimos controles. Consola limpia y cero peticiones externas. | — |

**Simulador de archivos (solo HTML).** Muestra `alumnos.json`, `practicas.json`, `resumen.txt` y las preferencias. «Escribir archivos de ejemplo y cargarlos» sustituye los dos JSON por tres alumnos y tres prácticas y los carga. «Borrar datos guardados» deja el disco como en la primera ejecución; «Vaciar» y «Corromper» estropean `practicas.json` para probar R17. Las reglas son las de D06: la primera ejecución no escribe nada; un archivo vacío o corrupto no se aplica a medias ni se sobrescribe; el siguiente número sale del máximo; solo Guardar escribe; la práctica se une a su alumno por número tras recargar. En MAUI esta pantalla no se programa: para probar R17, cierra la app y edita el archivo en la carpeta de datos.

**Sobre tu proyecto MAUI:** el HTML demuestra comportamientos; **no certifica** tu XAML ni ejecuta una app MAUI. Comprueba además en tu código que ninguna media ni máximo se calcula sobre una lista vacía, que un JSON roto no deja las listas a medio asignar, y que la foto se guarda como ruta (en el HTML se guarda la imagen entera porque el navegador no tiene rutas).

**Windows frente a Android:** en Android las pestañas van abajo y el menú lateral se abre también deslizando; la modal ocupa toda la pantalla; el selector de fotos puede devolver un archivo sin ruta física (léelo como flujo); la fecha se elige en un diálogo; el doble toque es con el dedo y no hay estado de puntero encima; los datos y las preferencias van a la carpeta y al almacenamiento propios de Android. En Windows, la posición de las pestañas compruébala en tu ventana: ningún vídeo elegido lo muestra.

### Revisión con la IA · 15 minutos

Primero, sin IA, recorre en tu app **solo las filas marcadas con ★** (unos 7 minutos) y anota qué requisitos cumples: `R1 ✔, R2 ✔, R3 ✘…`. El resto de la tabla, después de las 2 horas. Luego, con la IA (unos 8 minutos):

1. **Qué pegarle:** la lista de requisitos R1–R19 de la sección 4, tu anotación y, por pantalla, el XAML y el C# de esa pantalla (una pantalla cada vez, empezando por las que fallan).
2. **Qué preguntarle:**
   - «¿Qué requisito de esta lista no cumple este código? Cita la línea y el requisito, sin reescribirlo.»
   - «¿Qué pasa con mi código si `practicas.json` está vacío o tiene `{roto`? ¿Y si no hay ninguna práctica al calcular la media?»
   - «¿De dónde sale mi siguiente número de matrícula? ¿Qué pasa si borro el último y guardo?»
   - «¿Qué haría distinto este código en Android?»
   - «¿Qué tramo de qué día del máster debería repasar para este fallo?» (dale la tabla de la sección 3).
3. **Qué no dejar que haga por ti:** reescribir pantallas enteras, darte la solución de un requisito que no has intentado, o corregir varios fallos a la vez. Pídele **una pista por fallo**, corrígelo tú y vuelve a probar la fila de la tabla. Lo que arregles después de las 2 horas es práctica, no cuenta en tu marca.

Guarda tu anotación: es la lista de repaso antes del examen.

## 7. Fusión · opcional

[fusion.html](fusion.html) es la **app del club completa** (días 1–6), opcional y fuera de las 2 horas, para rehacerla entera desde cero otro día. Es la fusión de D06 sin funciones nuevas: Shell de D04 (Club con Socios y Alta, ficha por ruta, edición modal), Bienestar de D05 (Registrar, Registros con filtros y Medias) y Datos de D06 (JSON, texto, Preferences). Solo cambian el título, el día del marco y las rutas a los estilos y al código de D06, que reutiliza tal cual.

**Comparte el disco con la fusión de D06** (`master-d06-fusion/`): es la misma app, así que lo que guardes en una lo ves en la otra, y corromper un archivo desde una afecta a las dos. El módulo del simulacro tiene sus propias claves (`master-d07-modulo/`). Los criterios de la fusión son los de la sección 6 de [D06](../D06-persistencia/README.md) y sus filas de integración, incluida su ampliación `INotifyPropertyChanged`.
