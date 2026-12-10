# Inventario de ilustraciones de la chuleta

Figuras SVG en línea (`figure.ilustracion`) para `../Chuleta entregable/CHULETA.html`. Rutas de fuente relativas a
`DAM2/Fuentes/DI/aula-virtual/`. «propia» = la bóveda no tiene representación; se dibuja con el mismo estilo según la documentación oficial.
`Hecha` se marca al publicar cada tanda; una sesión nueva continúa por la primera fila con figura sin marcar.

Orden de tandas propuesto: 2 Navegación → 4 Controles → 6 Colecciones → 9 Imágenes → 5 Estilos → 3, 7 y 10.

| Nº | id | Figura | Fuente en la bóveda | Qué se dibuja | Línea «qué es y para qué» | Hecha |
|---|---|---|---|---|---|---|
| 1.1 | que-quiero-hacer | no | — | — (tabla índice) | — | |
| 1.2 | sintomas | no | — | — (tabla) | — | |
| 1.3 | metodo-logica | no | — | — (pasos en comentarios) | — | |
| 2.1 | qué-va-en-cada-sitio | esquema | propia (inspirada en `Navegación entre páginas/assets/shell-basico/03-flujo-basico-con-shell.png`) | Cajas anidadas: ventana (App) ⊃ AppShell con pestañas ⊃ ShellContent ⊃ Página | Arranque: App crea la ventana con AppShell y AppShell decide qué página se muestra. | ✓ tanda 2 |
| 2.1 | paso-1/2/3, añadir-más-pantallas | no | — | — (código y pasos) | — | |
| 2.1 | tamano-ventana | sí | propia | Ventana de Windows (barra de título y ✕) con cotas de ancho y alto | Window: ancho, alto y posición con que se abre la ventana en Windows. | ✓ tanda 2 |
| 2.2 | glosario-xaml | no | — | — (tabla) | — | |
| 2.3 | diagnostico-xaml (y sus h4) | no | — | — (errores de compilación) | — | |
| 2.4 | chuleta-tabs | sí | `Navegación entre páginas/assets/shell-con-tabs/01-representacion-visual-shell-con-tabs.png` | Ventana con dos pestañas arriba, «Alta de socios» activa y «Repaso» | TabBar: pestañas al mismo nivel; cada ShellContent es una pantalla. | ✓ tanda 2 |
| 2.4 | iconos-shell | sí | `Navegación entre páginas/assets/shell-con-tabs/03-donde-colocar-los-iconos.png` | Pestañas Inicio/Altas con icono encima y la activa en color de acento | Tab con Icon: cada pestaña lleva su icono y la seleccionada cambia de color. | ✓ tanda 2 |
| 2.5 | por-qué-aparece-carnedelclub… | sí | `Navegación entre páginas/assets/navigationpage/01-representacion-visual-navigationpage.png` | Barra de navegación con el título «CarneDelClub» sobre el contenido | Barra de navegación: Shell la dibuja y muestra el Title de la ContentPage. | ✓ tanda 2 |
| 2.5 | cambiar-el-título-u-ocultar-la-barra | no | — | — (misma idea que la anterior) | — | |
| 2.6 | flyout | sí | `Navegación entre páginas/assets/shell-con-flyout/01-representacion-visual-shell-con-flyout.png` | Botón ☰, panel lateral con «Mi tienda», Inicio, Productos (activa), contenido atenuado | Flyout: menú lateral que se abre con ☰ y se superpone a la página. | ✓ tanda 2 |
| 2.7 | toolbar | sí | `Actividades/Enunciados/Actividad 4 - Aplicación de Gestión de Tienda (TienDaApp)/Archivos/toolbaritems.png` (y `Controles/assets/toolbaritem/01-el-objetivo-de-este-laboratorio.png`) | Barra superior con título y botones Añadir · Modificar · Borrar · Limpiar | ToolbarItems: botones de acción en la barra superior de la página. | ✓ tanda 2 |
| 2.7 | menu-superior | sí | propia | Barra «Archivo · Ayuda» con el menú Ayuda abierto y «Acerca de» | MenuBarItems: barra de menús de escritorio (Windows y Mac). | ✓ tanda 2 |
| 2.8 | ciclo-vida | esquema | propia | Constructor —1×→ OnAppearing, bucle ↻ con OnDisappearing | (sin figcaption: la primera frase del apartado ya lo explica) | ✓ tanda 2 |
| 2.9 | detalle-navegacion | sí | `Navegación entre páginas/assets/navigationpage/01-representacion-visual-navigationpage.png` | Lista de clientes → flecha → «Detalle del cliente» con ← y botón Volver | Detalle: se abre otra página con el objeto elegido y se vuelve con ← o con un botón. | ✓ tanda 2 |
| 3.1 | contador-caracteres | sí | `Controles/assets/entry/01-representacion-visual-entry.png` (contador de `Controles/assets/editor/01-representacion-visual-editor.png`) | Entry «Nombre y apellidos» con texto y debajo «12 / 40» | Entry con contador: TextChanged actualiza el número en cada cambio del texto. | ✓ tanda final |
| 3.1 | conectar-xaml-con-c | no | — | — | — | |
| 3.1 | entry-teclado | sí | `Controles/assets/entry/01-representacion-visual-entry.png` | Entry de correo y Entry de contraseña con ●●●●● | Entry: Keyboard elige el teclado en pantalla e IsPassword oculta lo escrito. | ✓ tanda final |
| 3.1 | varios-botones-sender | esquema | `Actividades/assets/un-solo-metodo-para-varios-controles/02-representacion-visual-dos-botones-un-metodo.png` | Botones 7, 8, 9 con flechas a una caja «OnTecla(sender)» | (sin figcaption: el apartado ya define sender) | ✓ tanda final |
| 3.1 | suscribir-eventos | no | — | — (código) | — | |
| 3.2 | valores-nulos (y sus h4) | no | — | — (C# puro) | — | |
| 3.3 | conversion-texto (y sus h4) | no | — | — (C# puro) | — | |
| 3.4 | chuleta-texto-condicional, formato-numeros | no | — | — (C# puro) | — | |
| 4.1 | chuleta-border | sí | `Controles/assets/border/01-representacion-visual-border-basico.png` | Border redondeado alrededor de un Entry «Nombre y apellidos» | Border: marco con esquinas redondeadas que envuelve un solo hijo, aquí un Entry. | ✓ tanda 4 |
| 4.1 | toque-gesto | sí | propia | Label «Ir a altas» con un cursor de mano / onda de toque | TapGestureRecognizer: hace pulsable un Label, una Image o un Border. | ✓ tanda 4 |
| 4.2 | caso-dos-label…horizontalstacklayout | sí | `Recursos, Platforms, layouts y estilos/assets/tipos-de-disenos-layouts-en-net-maui/06-representacion-visual-stacks-especificos.png` | Dos filas: Labels estirados (Fill, texto arriba) frente a centrados (Center) junto al botón | Fill estira el Label hasta la altura de la fila; Center lo deja a su tamaño y centrado. | ✓ tanda 4 |
| 4.2 | en-qué-otros-casos-ocurre | no | — | — | — | |
| 4.3 | caso-poner-el-entry-gris… | sí | propia (Entry de `Controles/assets/entry/01-representacion-visual-entry.png`) | Entry editable frente a Entry gris bloqueado con candado | Trigger: mientras se cumple la condición, aplica sus Setter (aquí, fondo gris). | ✓ tanda 4 |
| 4.3 | alternar-el-estado…, otros-usos… | no | — | — | — | |
| 4.3 | estados-boton | sí | propia | Botón «Guardar» en cuatro estados: normal, ratón encima, pulsado, desactivado | Estados visuales: el botón cambia con el ratón encima, al pulsarlo y al desactivarlo. | ✓ tanda 4 |
| 4.4 | picker | sí | `Controles/assets/picker/01-representacion-visual-picker.png` | Picker cerrado «Tipo: VIP ▼» y lista abierta Todos / VIP / No VIP | Picker: lista desplegable; elige una opción entre varias (tipo, categoría, ciudad). | ✓ tanda 4 |
| 4.5 | datepicker | sí | `Controles/assets/datepicker/01-representacion-visual-datepicker.png` | Campo «15/03/2025 📅» con calendario pequeño | DatePicker: elige una fecha en un calendario. | ✓ tanda 4 |
| 4.5 | hora-limites-fecha | sí | `Controles/assets/timepicker/01-representacion-visual-timepicker.png` | Campo «14:30 🕐» y selector horas:minutos | TimePicker: elige una hora; su Time es un TimeSpan. | ✓ tanda 4 |
| 4.5 | binding-controles | no | — | — (lo cubre la figura de 4.6) | — | |
| 4.6 | slider-progress | sí | `Controles/assets/slider/01-representacion-visual-slider.png`, `Controles/assets/progressbar/01-representacion-visual-progressbar.png`, `Controles/assets/stepper/01-representacion-visual-stepper.png` | Slider con su valor, ProgressBar al 30 % y Stepper − 3 + | Slider: valor arrastrando; ProgressBar: avance de 0 a 1; Stepper: sube o baja de uno en uno. | ✓ tanda 4 |
| 4.7 | otros-controles | sí | `Controles/assets/radiobutton/01-representacion-visual-radiobutton.png`, `Controles/assets/checkbox/01-representacion-visual-checkbox.png`, `Controles/assets/switch/01-representacion-visual-switch.png`, `Controles/assets/editor/01-representacion-visual-editor.png` | RadioButton Autor/Editorial, CheckBox VIP, Switch, Editor multilínea | RadioButton: una opción del grupo; CheckBox y Switch: sí o no; Editor: texto de varias líneas. | ✓ tanda 4 |
| 4.8 | dialogos-opciones | sí | propia (capa de `Navegación entre páginas/assets/modal/01-representacion-visual-modal.png`) | Diálogo centrado con título, mensaje y botones Sí / No sobre fondo atenuado | DisplayAlert: ventana que bloquea la página hasta que eliges un botón. | ✓ tanda 4 |
| 4.9 | indicador-carga | sí | `Controles/assets/activityindicator/01-representacion-visual-activityindicator.png` | Rueda girando, «Cargando…» y botón Cargar deshabilitado | ActivityIndicator: indica que hay trabajo en curso, sin decir cuánto falta. | ✓ tanda 4 |
| 5.1 | dónde-declarar-recursos | no | — | — (lo cubre el esquema siguiente) | — | |
| 5.1 | staticresource-dynamicresource | esquema | `Recursos, Platforms, layouts y estilos/assets/como-aplicar-recursos-en-una-pagina-gestion-de-estilos/02-flujo-de-los-recursos-globales.png` | Cajas anidadas App.xaml ⊃ Página ⊃ Control, flecha de búsqueda hacia fuera | Una clave se busca de dentro afuera: control y contenedores, página y, por último, App.xaml. | ✓ tanda 5 |
| 5.1 | estilo-de-borde-reutilizable | no | — | — | — | |
| 5.2 | elegir-el-tema-al-arrancar | sí | `Recursos, Platforms, layouts y estilos/assets/gestion-de-estilos-en-net-maui/02-modo-claro-vs-modo-oscuro.png` | Selector UserAppTheme: Light (seleccionada) · Dark · Unspecified (adaptada: un claro/oscuro con colores fijos no se puede dibujar con variables del tema) | UserAppTheme: tema claro (Light), oscuro (Dark) o el del sistema (Unspecified). | ✓ tanda 5 |
| 5.2 | chuleta-alternar-tema, qué-cambia-y-qué-no | no | — | — | — | |
| 5.3 | declarar-una-base-y-una-variante-vip | sí | `Recursos, Platforms, layouts y estilos/assets/gestion-de-estilos-en-net-maui/03-herencia-de-estilos-base-especializaciones.png` | Tarjeta base y tarjeta VIP (mismo diseño, borde de acento y ★) | BasedOn: FichaVIP hereda los Setter de FichaBase y solo cambia lo distinto. | ✓ tanda 5 |
| 5.3 | aplicarlo-al-borde, intercambiar-estilos-desde-c | no | — | — | — | |
| 6.1 | las-piezas-y-su-función | no | — | — (tabla) | — | |
| 6.1 | lista-socios | sí | `Controles/assets/collectionview/01-representacion-visual-collectionview.png` | Molde ItemTemplate a la izquierda con flechas a tres filas (Ana, Luis, Eva) | CollectionView: lista de objetos; cada fila sale de la misma ItemTemplate. | ✓ tanda 6 |
| 6.1 | seleccion-socio | no | — | — (la fila resaltada se dibuja en 6.5) | — | |
| 6.1 | distribucion-coleccion | sí | `Controles/assets/collectionview/04-representacion-visual-cuadricula.png` (lista: `…/01-representacion-visual-collectionview.png`) | Lista vertical frente a cuadrícula de 2 × 3 | ItemsLayout: LinearItemsLayout muestra una columna; GridItemsLayout reparte en Span columnas. | ✓ tanda 6 |
| 6.1 | tablas-multiplicar, desplazamiento-coleccion | no | — | — | — | |
| 6.1 | lista-vacia | sí | `Controles/assets/collectionview/05-representacion-visual-emptyview.png` | Marco de lista vacío con «No hay registros» centrado | (sin figcaption: la primera frase del apartado ya lo explica) | ✓ tanda 6 |
| 6.2 | refrescar-lista | no | — | — (patrón de código) | — | |
| 6.3 | boton-en-fila | sí | `Controles/assets/listview/03-representacion-visual-viewcell-personalizada.png` | Filas con texto y un botón «Eliminar» a la derecha | Botón en la fila: con CommandParameter="{Binding .}" el manejador sabe qué elemento borrar. | ✓ tanda 6 |
| 6.4 | convertidores | esquema | propia | `True` → [Converter] → «Sí» | IValueConverter: traduce el dato guardado a lo que se muestra. | ✓ tanda 6 |
| 6.5 | recorrer-buscar | sí | `Controles/assets/searchbar/01-representacion-visual-searchbar.png` | Cuadro de búsqueda con texto, lista filtrada y botones ◀ Anterior / Siguiente ▶ | Filtro en vivo con TextChanged y paso por índice sobre la lista visible. | ✓ tanda 6 |
| 6.5 | resaltar-seleccionado | sí | `Controles/assets/collectionview/06-representacion-visual-seleccion-multiple.png` | Tres filas, la central con fondo de acento | Estado Selected: la fila elegida cambia de fondo. | ✓ tanda 6 |
| 6.6 | carrusel-clientes | sí | `Controles/assets/carouselview/01-representacion-visual-carouselview.png`, `Controles/assets/indicatorview/01-representacion-visual-indicatorview.png` | Ficha de cliente centrada, bordes de las vecinas, puntos ● ○ ○ y Anterior / Siguiente | CarouselView + IndicatorView: una ficha cada vez y puntos que marcan la posición. | ✓ tanda 6 |
| 7.1 | validar-formulario | no | — | — (lógica) | — | |
| 7.2 | crud-controles | sí | `Controles/assets/data-binding-en-net-maui/02-representacion-visual-app-sin-binding.png` | Formulario (Nombre, Categoría ▼, Precio), botones Añadir · Modificar · Borrar · Limpiar y lista debajo | Pantalla CRUD: formulario arriba, botones de acción y la lista maestra debajo. | ✓ tanda final |
| 7.2 | resto de crud-* | no | — | — (lógica) | — | |
| 7.3 | linq-necesidad | no | — | — (C# puro) | — | |
| 7.4 | filtros-combinados | sí | `Controles/assets/picker/01-representacion-visual-picker.png` | Dos Picker «Todas ▼» y «Todos ▼» sobre una lista corta | Filtros combinados: «Todas» no filtra por ciudad; «No VIP» sí recorta la lista. | ✓ tanda final |
| 7.5 | estadisticas | no | — | — (lógica) | — | |
| 7.6 | fechas | no | — | — (tabla) | — | |
| 8.x | persistencia (todos) | no | — | — (ficheros, JSON, rutas) | — | |
| 9.1 | imagen-segun-dato | no | — | — (la imagen depende del dato; sin control nuevo) | — | |
| 9.2 | elegir-imagen | sí | `Controles/assets/filepicker/03-representacion-visual-selector-preview.png` | Botón «Elegir imagen» y vista previa con la foto | FilePicker: abre el explorador para escoger un archivo; la imagen se muestra en un Image. | ✓ tanda 9 |
| 9.3 | guardar-imagen | no | — | — (ficheros) | — | |
| 9.4 | imagen-en-lista | sí | `Controles/assets/collectionview/01-representacion-visual-collectionview.png` | Filas con miniatura a la izquierda (una «sin foto») | Image en la fila: la ruta guardada se enlaza a Source; sin ruta, se usa una imagen por defecto. | ✓ tanda 9 |
| 10.1–10.4 | ruta-arranque … quitar-mainpage | no | — | — (pasos) | — | |
| 10.5 | nav-tabbar | sí | `Navegación entre páginas/assets/shell-con-tabs/01-representacion-visual-shell-con-tabs.png` | Pestañas Pantalla 1 · 2 · 3 arriba | Opción A: pestañas arriba, todas al mismo nivel; la primera se abre al arrancar. | ✓ tanda final |
| 10.6 | nav-flyout | sí | `Navegación entre páginas/assets/shell-con-flyout/01-representacion-visual-shell-con-flyout.png` | ☰ con panel Pantalla 1, Grupo, Pantalla 3 | Opción B: menú lateral; la entrada Grupo lleva dos ShellContent y muestra pestañas. | ✓ tanda final |
| 10.7–10.10 | modelo-servicio … checklist-final | no | — | — | — | |

Total: 42 figuras (5 esquemas), 9 propias. Todas hechas (2026-12-10); ilustraciones.mjs las comprueba. Línea base de eval.mjs: total 147/158 top 1, 156/158 top 3, MRR 0,959; holdout 16/18, 18/18, MRR 0,944.
