# Día 8 · TienDaApp: gestión de clientes de una tienda

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Práctica 04 de clase](../../../../practicas/04-tienda/README.md) · [Mapa del día](../../MAPA-VIDEOS.md#día-8--tiendaapp-práctica-completa-de-clase)

## 1. Objetivo y qué aprenderás

**Enunciado.** Rehaces de principio a fin la actividad 4 de clase: una aplicación de escritorio para los clientes de una tienda con tu logo, tu nombre y tus colores. Al abrirse lee los clientes de un archivo de texto; en Altas se añaden, modifican y borran con avisos de error y se guardan de nuevo en el archivo; Consulta Lista los ordena y filtra por ciudad y por tipo VIP; y la consulta individual busca mientras escribes y recorre los clientes con Anterior y Siguiente.

Es una **práctica completa e independiente**: no es el club de D01–D07 ni lo continúa. Crea un proyecto MAUI **nuevo, desde cero**, y escribe tú el código. La referencia de pantallas y comportamientos es [modulo.html](modulo.html); sus datos iniciales son los tres clientes de `datosClientes.txt` del aula. La solución del profesor está en la [práctica 04](../../../../practicas/04-tienda/README.md) para entender el ejercicio, **no** para copiarla.

Practicarás, todo junto y en una sola app: pestañas de Shell, `ToolbarItem`, `CollectionView` con selección, formulario con `Entry` y `CheckBox` (o `Switch`), validaciones con `DisplayAlert`, lectura y escritura de un archivo de texto con campos separados por `#`, `Picker` con filtros combinados, ordenación con LINQ, un `IValueConverter` para VIP, búsqueda con `TextChanged` y navegación Anterior/Siguiente con botones que se deshabilitan.

**Duración estimada: 3 h 58 min, en dos sesiones.** No cabe en dos horas sin recortar requisitos, así que se divide (sección 4):

| Sesión | Vídeos | Construcción | Comprobación | Total |
|---|---|---|---|---|
| 1 · Proyecto, archivo, Bienvenida y Altas | 28 min 44 s | 85 min | 5 min | ≈ 1 h 59 min |
| 2 · Consulta Lista y consulta individual | 14 min 16 s | 85 min | 20 min | ≈ 1 h 59 min |
| **Total** | **43 min** | **170 min** | **25 min** | **≈ 3 h 58 min** |

Los minutos de construcción son una estimación razonada, no una construcción nativa cronometrada. Si una fase se alarga, no recortes requisitos: termina la fase en la sesión siguiente.

**Cómo leer este taller.** Distingue siempre tres cosas:

- **Requisito de clase (R1–R23):** sale del PDF del aula o de sus capturas. Es lo que hay que hacer.
- **Decisión del taller (DT1–DT10):** el enunciado no lo fija; el módulo HTML necesita un comportamiento concreto y aquí se explica cuál y por qué. Puedes resolverlo de otra forma razonable.
- **Ayuda del simulador HTML:** solo existe en la página (pantalla «Simulador del archivo»). No se programa en MAUI.
- **Ampliación opcional (sección 5):** fuera del enunciado; se ve con «Ver con ampliaciones».

## 2. Vídeos

### Principales · repaso dirigido por sesión

Todos los tramos ya estaban verificados con subtítulos en [MAPA-VIDEOS.md](../../MAPA-VIDEOS.md) (bloques B1/B2); **no se han vuelto a ver para este taller**. Muchos los viste en D01–D06: velos a 1,25× y fíjate solo en lo que pide la columna «Para qué te sirve». Los vídeos de la lista usan .NET 6 y a veces un ViewModel: sáltate el ViewModel; en clase todo va en code-behind.

**Sesión 1** · 1724 s = 28 min 44 s

| Vídeo | Tramo | Qué explica | Para qué te sirve |
|---|---|---|---|
| 016 · Image | [04:10–05:12](https://www.youtube.com/watch?v=SVeZV1mexW8&t=250s) | `Source` de una imagen local y su tamaño. | Logo de Bienvenida (R5). |
| 059 · ToolbarItem | [03:35–06:20](https://www.youtube.com/watch?v=0pGmktKXg9M&t=215s) | `ContentPage.ToolbarItems` en XAML. | Añadir, Modificar, Borrar, Limpiar y Guardar en Altas (R7, R10). |
| 059 · ToolbarItem | [07:45–10:51](https://www.youtube.com/watch?v=0pGmktKXg9M&t=465s) | Manejador `Clicked` de cada elemento. Él pone una NavigationPage raíz: en Shell no hace falta. | Lógica de los botones de Altas. |
| 049 · CollectionView: datos | [04:55–10:37](https://www.youtube.com/watch?v=EkZQGksptiA&t=295s) | `ItemsSource`, `ItemTemplate` y `DataTemplate` con Grid, Image y Labels. **No copies** el `ScrollView` que envuelve la lista. | Lista de Altas (R8) y filas de las dos consultas (R15, R19). |
| 051 · CollectionView: selección | [01:10–08:25](https://www.youtube.com/watch?v=4UFjYwH_ITs&t=70s) | `SelectionMode` y `SelectionChanged` con `e.CurrentSelection`. | Cargar el cliente elegido en el formulario y saber qué borrar (R13). |
| 058 · Ventanas emergentes | [05:56–08:21](https://www.youtube.com/watch?v=HfZaDlETahs&t=356s) | `await DisplayAlert(título, mensaje, botón)` y por qué el manejador es `async`. | Los cuatro mensajes de Altas (R11–R14). |
| Humberto Jaimes · 37 Opciones de almacenamiento | [02:48–09:17](https://www.youtube.com/watch?v=HwI68ks4DYA&t=168s) | `Path.Combine(FileSystem.AppDataDirectory, …)`, `File.WriteAllText` y `ReadAllText`. Él guarda JSON; tú, líneas con `#`. | Leer al arrancar y guardar con el botón (R6, R10). |

**Sesión 2** · 856 s = 14 min 16 s

| Vídeo | Tramo | Qué explica | Para qué te sirve |
|---|---|---|---|
| 042 · Picker | [08:49–09:30](https://www.youtube.com/watch?v=WcbusGztLVU&t=529s) | `Title` del Picker. | Distinguir el `Title` del `Label` que el enunciado pone encima (R16, R17). |
| 042 · Picker | [11:12–12:54](https://www.youtube.com/watch?v=WcbusGztLVU&t=672s) | `ItemsSource` con una colección. Él lo enlaza a un ViewModel; tú lo asignas en código. | Lista de ciudades calculada (R16) y lista fija Todos/VIP/No VIP (R17). |
| ImEdDev · LINQ en C# desde cero | [00:00–02:49](https://www.youtube.com/watch?v=i1ZCktoYPwY&t=0s) | `Where`, `OrderBy`, `Select`, `Any` y `ToList`. | Ordenar por apellidos y nombre, ciudades distintas y filtros (R15–R18, R20). |
| 096 · Value Converters | [00:50–07:18](https://www.youtube.com/watch?v=gIYZykdCWok&t=50s) | Clase que implementa `IValueConverter`. Audio distorsionado entre 03:50 y 05:15. | VIP «Sí»/«No» (R3) y estrella según VIP (R21). |
| 096 · Value Converters | [09:41–10:23](https://www.youtube.com/watch?v=gIYZykdCWok&t=581s) | Uso del converter dentro de un binding. | Columna VIP de Consulta Lista. |
| 037 · Entry | [21:15–22:07](https://www.youtube.com/watch?v=zYqIYxebjoU&t=1275s) | `TextChanged` y `e.NewTextValue`. | Búsqueda en tiempo real (R20). |
| 024 · Button | [11:20–12:22](https://www.youtube.com/watch?v=I0HMMEXR9os&t=680s) | `IsEnabled` y `Clicked`. | Anterior/Siguiente deshabilitados en los extremos (R23). |

Suma: 1724 s + 856 s = **2580 s = 43 min**.

### Complementarios · opcionales, fuera de la estimación

| Vídeo | Tramo | Para qué |
|---|---|---|
| 012 · Grid | [03:53–06:40](https://www.youtube.com/watch?v=3320JCk2Kis&t=233s) | Dos columnas en Altas: lista a la izquierda y formulario a la derecha. Ya lo practicaste en D01. |
| 037 · Entry | [03:57–07:04](https://www.youtube.com/watch?v=zYqIYxebjoU&t=237s) · [07:46–08:48](https://www.youtube.com/watch?v=zYqIYxebjoU&t=466s) | `x:Name`, `Placeholder` y `Keyboard` de correo. |
| 058 · Ventanas emergentes | [08:21–11:07](https://www.youtube.com/watch?v=HfZaDlETahs&t=501s) | Confirmación con dos botones: solo para la ampliación de la sección 5. |

**Huecos sin vídeo verificado** (usa Learn, sección 3): `CheckBox` y `Switch` (los vídeos 030 y 034 no se analizaron), el reloj que se actualiza cada segundo, `File.ReadAllLines`/`Split('#')` y `ThenBy`.

## 3. Temario y documentación oficial

### Días anteriores · apartados que reutilizas

| Necesitas | Repasa |
|---|---|
| Validar campos vacíos y una conexión por evento | [D01 · Datos y reglas](../D01-alta-socios/README.md#datos-y-reglas) · [D01 · Eventos](../D01-alta-socios/README.md#eventos--una-conexión-por-evento) |
| Lista con selección, alta, edición y borrado | [D03 · Lógica C#](../D03-lista-socios/README.md#lógica-c--escríbela-tú) |
| Pestañas de Shell y `ToolbarItem` | [D04 · Proyecto y pantallas](../D04-navegacion/README.md#proyecto-y-pantallas) · [D04 · Lógica C#](../D04-navegacion/README.md#lógica-c--escríbela-tú) |
| Pickers como filtros que se combinan, `Where` y `OrderBy` | [D05 · Lógica C#](../D05-registro-bienestar/README.md#lógica-c--escríbela-tú) |
| Archivo en `AppDataDirectory` y converter VIP | [D06 · Qué va en archivo y qué en Preferences](../D06-persistencia/README.md#qué-va-en-archivo-y-qué-en-preferences) · [D06 · Lógica C#](../D06-persistencia/README.md#lógica-c--escríbela-tú) |

### Bóveda y prácticas · solo lectura

| Nota | Uso |
|---|---|
| [Actividad 4 · TienDaApp](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - TienDaApp.md#qué-se-pide>) | «Qué se pide», «Guía visual del bloque» y [«Lectura crítica de la solución del profesor»](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - TienDaApp.md#lectura-crítica-de-la-solución-del-profesor>). |
| [Actividad 4 · Controles y directivas](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - Controles y directivas.md>) | Material de apoyo del aula: controles y `using` que usa la tienda. |
| [ToolbarItem](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - ToolbarItem.md>) · [Shell con Tabs](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell con Tabs.md>) | Barra de Altas y las cuatro pestañas. |
| [CollectionView](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - CollectionView.md>) · [Picker](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Picker.md>) · [Entry](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Entry.md>) | Lista, filtros y formulario. |
| [Archivos y JSON](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Persistencia/DI - Archivos y JSON.md>) | Rutas con `Path.Combine` y archivos de texto. |
| [Data Binding](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Colecciones y binding/DI - Data Binding.md>) · [Consultas con LINQ](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/CSharp desde Cero/DI - CSharp desde Cero - 13 - Consultas con LINQ.md>) | Converter en un binding; `Where`, `OrderBy` y ejecución diferida. |
| Práctica | [Práctica 04 · resumen del enunciado](../../../../practicas/04-tienda/README.md). PDF original y `datosClientes.txt` en `autoestudio/MASTER/fuentes/DI/aula-virtual/Actividades/Enunciados/Actividad 4 - …/Archivos/`. |

**De la solución del profesor, entiende pero no copies:** el archivo junto al ejecutable (`AppContext.BaseDirectory`: en Windows empaquetado y en Android no se puede escribir ahí), la consulta que usa un `BoolToStringConverter` que el proyecto no define, el filtro VIP que deja la lista vacía si aún no se eligió ciudad, el reloj arrancado dos veces (constructor y `OnAppearing`) y el `ListView` de Altas cuando el enunciado pide `CollectionView`. Sí vale su idea del diccionario por correo y de seleccionar el primero al filtrar.

### Microsoft Learn · apartados y miembros

Enlaces comprobados el 2026-12-09 (página y ancla).

| Elemento | Apartados | Qué localizar |
|---|---|---|
| Pestañas | [Pestañas inferiores](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/tabs#bottom-tabs) | `TabBar`, `Tab`, `ShellContent`. En Windows las pestañas salen arriba, bajo la barra (captura `toolbaritems.png` del aula). |
| ToolbarItem | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/toolbaritem#create-a-toolbaritem) | `Text`, `IconImageSource`, `Clicked`. |
| Imagen | [Mostrar una imagen](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/images/images#display-an-image) | Imagen en `Resources/Images`, `Source`. |
| Reloj | [IDispatcher.CreateTimer](https://learn.microsoft.com/es-es/dotnet/api/microsoft.maui.dispatching.idispatcher.createtimer) · [IDispatcherTimer](https://learn.microsoft.com/es-es/dotnet/api/microsoft.maui.dispatching.idispatchertimer) · [Task.Delay](https://learn.microsoft.com/es-es/dotnet/api/system.threading.tasks.task.delay) | `Interval`, `Tick`, `Start`, `Stop`. La alternativa de clase es un bucle con `await Task.Delay(1000)`. |
| Ciclo de la página | [Page.OnAppearing](https://learn.microsoft.com/es-es/dotnet/api/microsoft.maui.controls.page.onappearing) | Refrescar las consultas cuando Altas cambió los clientes. |
| Archivo | [Copiar un archivo agrupado a la carpeta de datos](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-system-helpers#copy-a-bundled-file-to-the-app-data-folder) · [Carpeta de datos](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-system-helpers#app-data-directory) · [File.ReadAllLines](https://learn.microsoft.com/es-es/dotnet/api/system.io.file.readalllines) · [File.WriteAllLines](https://learn.microsoft.com/es-es/dotnet/api/system.io.file.writealllines) | `OpenAppPackageFileAsync` (archivo de `Resources/Raw`, de solo lectura), `FileSystem.AppDataDirectory`, `File.Exists`. |
| Línea con `#` | [Dividir cadenas con Split](https://learn.microsoft.com/es-es/dotnet/csharp/how-to/parse-strings-using-split) · [Boolean.Parse](https://learn.microsoft.com/es-es/dotnet/api/system.boolean.parse) | `Split('#')`, seis campos, `True`/`False`. |
| Formulario | [Entry](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#create-an-entry) · [CheckBox](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/checkbox#create-a-checkbox) · [Switch](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/switch#create-a-switch) | `Placeholder`, `Text`; `IsChecked` o `IsToggled`. |
| Avisos | [Mostrar una alerta](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pop-ups#display-an-alert) | `DisplayAlert` (en .NET 10, `DisplayAlertAsync`). |
| Lista | [Apariencia de los elementos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/populate-data#define-item-appearance) · [Selección única](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/selection#single-selection) · [Color de selección](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/selection#change-selected-item-color) · [EmptyView](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/emptyview#display-a-string-when-data-is-unavailable) | `ItemTemplate`, `SelectionMode`, `SelectedItem`, `SelectionChanged`, estado visual `Selected` (fondo gris). |
| Filtros | [Picker: responder a la selección](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/picker#respond-to-item-selection) · [Distinct](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.distinct) · [ThenBy](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.thenby) · [String.Contains](https://learn.microsoft.com/es-es/dotnet/api/system.string.contains) | `SelectedIndexChanged`, `SelectedItem`; `OrderBy(…).ThenBy(…)`; `Contains` con `StringComparison.OrdinalIgnoreCase`. |
| Converter | [IValueConverter](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/converters#binding-value-converters-1) | `Convert`, `ConvertBack`, registro en `Resources` y `Converter={StaticResource …}`. |
| Desplazar la lista | [ScrollTo por índice](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/scrolling#scroll-an-item-at-an-index-into-view) | Aviso de Learn: dentro de un `StackLayout` el `CollectionView` puede no desplazarse; usa un `Grid`. |

## 4. Tarea · requisitos y guía por fases

### Requisitos de clase

**Fuente:** PDF «Aplicación de Gestión de Tienda (TienDaApp)», sus capturas, `datosClientes.txt` y `toolbaritems.png`. «Captura» = lo muestra una imagen del enunciado, no el texto. «Recomendado» = el enunciado lo recomienda, no lo exige.

| Id | Pantalla | Requisito | Origen | Vídeo · teoría |
|---|---|---|---|---|
| R1 | General | Logo propio, nombre de tienda propio y colores propios: las imágenes del PDF son orientativas. | Texto | 016 · Image |
| R2 | General | Datos en `datosClientes.txt`, un cliente por línea y campos separados por `#`: nombre, apellidos, ciudad, correo, comentarios y VIP. | Texto + archivo | Split, File |
| R3 | General | VIP se guarda en el archivo como `True`/`False`; en tablas y listas se muestra «Sí»/«No» con un `IValueConverter`. | Texto (**recomendado**) | 096 · D06 |
| R4 | General | Cuatro pestañas: Bienvenida, Altas, Consulta Lista y Consulta individual con búsqueda. | Captura | Pestañas · D04 |
| R5 | Bienvenida | Logo, nombre de la tienda en el centro y, abajo a la izquierda, un reloj con fecha y hora en tiempo real (formato de la captura: `27/10/2024 18:55:56`). | Texto + captura | 016 · Reloj |
| R6 | Bienvenida | Al arrancar se lee el archivo y los clientes quedan en memoria. | Texto | Humberto 37 · File |
| R7 | Altas | `ToolbarItems` arriba a la derecha: Añadir, Modificar, Borrar y Limpiar. | Texto + captura | 059 |
| R8 | Altas | A la izquierda, `CollectionView` con los clientes (la captura los muestra como «Apellidos Nombre»). | Texto + captura | 049 · 051 |
| R9 | Altas | A la derecha, formulario con `Entry` para nombre, apellidos, ciudad, correo electrónico y comentarios (placeholders «Ingrese …» en la captura) y un `CheckBox` o `Switch` VIP. | Texto + captura | Entry · CheckBox |
| R10 | Altas | Un botón extra Guardar que escribe los clientes actualizados en `datosClientes.txt`. En `toolbaritems.png` es un quinto `ToolbarItem`, «Guardar Clientes»: vale como botón o como `ToolbarItem`. | Texto + captura | Humberto 37 |
| R11 | Altas | No se añade ni se modifica con algún `Entry` vacío: «Error · Todos los campos deben estar llenos.» | Texto + captura | 058 · D01 |
| R12 | Altas | El correo es la clave única: añadir uno existente da «Error · El cliente ya existe.» | Texto + captura | 058 |
| R13 | Altas | Borrar sin cliente seleccionado en la lista: «Error · Debe seleccionar un cliente para borrar.» | Texto + captura | 051 · 058 |
| R14 | Altas | Al borrar un cliente: «Éxito · Cliente borrado correctamente.» | Texto + captura | 058 |
| R15 | Consulta Lista | `CollectionView` con todos los clientes y todos sus campos, ordenados por apellidos y nombre (captura: columnas Apellidos, Nombre, Ciudad, Correo Electrónico, Comentarios, VIP). | Texto + captura | 049 · LINQ |
| R16 | Consulta Lista | `Picker` de ciudad con un `Label` encima siempre visible («Seleccione una ciudad»); solo ciudades con clientes, más «Todas». | Texto + captura | 042 · Distinct |
| R17 | Consulta Lista | `Picker` de tipo con su `Label` encima («VIP/No VIP»): Todos, VIP y No VIP. | Texto + captura | 042 |
| R18 | Consulta Lista | Los dos filtros se combinan (ejemplo 3: Ceuta + No VIP → solo María). | Captura | LINQ · D05 |
| R19 | Consulta individual | `CollectionView` con barra de desplazamiento; cada cliente con icono, nombre, apellidos, ciudad y correo. | Texto + captura | 049 |
| R20 | Consulta individual | `Entry` arriba que filtra mientras se escribe, con `TextChanged` (en la captura, «madrid» encuentra por ciudad). | Texto + captura | 037 |
| R21 | Consulta individual | Icono VIP: estrella amarilla; no VIP: otra imagen (estrella negra). | Texto | 096 |
| R22 | Consulta individual | Botones Anterior y Siguiente recorren los clientes; el seleccionado se resalta (por ejemplo, fondo gris). | Texto + captura | 051 · Selected |
| R23 | Consulta individual | Al cargar o filtrar se selecciona el primero; en el índice 0, Anterior deshabilitado; en el último, Siguiente deshabilitado. | Texto (**recomendado**) + captura | 024 |

### Decisiones del taller · el enunciado no las fija

| Id | Decisión del módulo HTML | Por qué · alternativa válida |
|---|---|---|
| DT1 | **Modificar** actúa sobre el cliente seleccionado en la lista. Sin selección: «Error · Debe seleccionar un cliente para modificar.» Si el correo pasa a ser el de otro cliente: «El cliente ya existe.» | El enunciado no dice cómo se elige qué modificar. La solución de clase lo busca por el correo escrito; también vale. |
| DT2 | Añadir y Modificar no muestran diálogo de éxito: la lista se actualiza y se reordena y el formulario se limpia. | El PDF solo pide mensaje de éxito al borrar. Añadir un «Éxito» no rompe ningún requisito. |
| DT3 | Guardar muestra «Éxito · Clientes guardados en datosClientes.txt.» | Sin aviso no se sabe si se guardó. |
| DT4 | Correos comparados sin mayúsculas y sin espacios alrededor; ningún campo admite `#`. | Un `#` dentro de un campo rompería la línea del archivo. |
| DT5 | Lo cambiado en Altas se ve en las consultas al momento (memoria compartida), pero solo llega al archivo al pulsar Guardar. | Es lo que dice el PDF: el botón «guarda los clientes actualizados». |
| DT6 | Línea del archivo que no tenga seis campos o con VIP que no sea `True`/`False`: se ignora. Archivo inexistente: la app arranca sin clientes. | La solución de clase también ignora las líneas mal formadas. |
| DT7 | Al entrar en Consulta Lista: «Todas» y «Todos» elegidos (como en las capturas); ciudades en el orden en que aparecen. Si la ciudad elegida ya no tiene clientes, vuelve a «Todas». | En las capturas el desplegable muestra Todas, Madrid y Ceuta. |
| DT8 | La búsqueda mira nombre, apellidos, ciudad y correo, sin distinguir mayúsculas. | La captura encuentra por ciudad; el PDF no limita los campos. |
| DT9 | Lista vacía en las consultas: «Ningún cliente coincide…» como `EmptyView`; Anterior y Siguiente deshabilitados. | Evita una página en blanco sin explicación. |
| DT10 | El archivo vive en `FileSystem.AppDataDirectory`; la primera vez se copia el `datosClientes.txt` incluido en `Resources/Raw` (Learn: «Copiar un archivo agrupado»). | Los archivos del paquete son de solo lectura. La solución de clase escribe junto al ejecutable: funciona en Windows sin empaquetar, no en general. |

### Ayudas del simulador HTML · no se programan

- Pantalla **Simulador del archivo (solo HTML)**: muestra el contenido actual de `datosClientes.txt` en el «disco» del navegador (`localStorage`), lo restaura al del aula o lo borra.
- **Recargar la página = cerrar y volver a abrir la app.** Lo no guardado se pierde; lo guardado se vuelve a leer.
- El reloj usa la hora de tu equipo. El logo, el nombre «Ultramarinos La Esquina» y los colores de la página son de ejemplo: pon los tuyos (R1).

### Guía por fases

**Sesión 1 · proyecto, archivo, Bienvenida y Altas (85 min de construcción)**

| Min | Fase | Resultado comprobable |
|---|---|---|
| 0–10 | **F1 · Proyecto y pestañas.** Proyecto MAUI nuevo; logo en `Resources/Images`; `datosClientes.txt` en `Resources/Raw`; `AppShell` con `TabBar` y cuatro `ShellContent` (aún con páginas vacías). | La app abre con las cuatro pestañas (R4). |
| 10–30 | **F2 · Modelo y archivo.** Clase `Cliente` con las seis propiedades; una clase compartida (estática o en `App`) con la lista o diccionario de clientes y dos métodos: cargar (copiar del paquete si no existe, `ReadAllLines`, `Split('#')`, seis campos, `bool.Parse`) y guardar (una línea por cliente con `#`). Se carga al arrancar. | Un punto de interrupción tras cargar muestra 3 clientes (R2, R6). |
| 30–40 | **F3 · Bienvenida.** `Grid` con logo y nombre centrados y el `Label` del reloj abajo a la izquierda; el reloj se actualiza cada segundo y se detiene al salir de la página. | La hora avanza (R1, R5). |
| 40–55 | **F4 · Altas: interfaz.** `Grid` de dos columnas; `CollectionView` con plantilla «Apellidos Nombre» y selección única; formulario con cinco `Entry` y `CheckBox`; `ToolbarItems` Añadir, Modificar, Borrar, Limpiar y Guardar. | Elegir un cliente rellena el formulario (R7–R10). |
| 55–80 | **F5 · Altas: lógica.** Un método que valida los cinco campos; Añadir (vacíos, correo repetido); Modificar (DT1); Borrar (sin selección, éxito); Limpiar; refrescar la lista ordenada tras cada cambio. Cada manejador `async` y con `await` en cada `DisplayAlert`. | Los cuatro mensajes del PDF (R11–R14). |
| 80–85 | **F6 · Guardar.** Escribir todas las líneas; cerrar y abrir la app. | Un alta guardada sigue al reabrir; una sin guardar, no (R10, DT5). |

**Sesión 2 · consultas (85 min de construcción + 20 de comprobación)**

| Min | Fase | Resultado comprobable |
|---|---|---|
| 0–15 | **F7 · Converter.** Clase que convierte `bool` en «Sí»/«No» y otra (o un parámetro) para la imagen de estrella; registro en `App.xaml`. | Compila y se puede usar en un binding (R3, R21). |
| 15–45 | **F8 · Consulta Lista.** Cabecera de columnas y `CollectionView` con las seis columnas; dos `Label` + `Picker`; en `OnAppearing`: ciudades distintas con «Todas» delante y filtro por defecto; un único método de filtrado con `Where` combinables y `OrderBy(Apellidos).ThenBy(Nombre)`. | Ejemplos 1–3 del PDF (R15–R18). |
| 45–80 | **F9 · Consulta individual.** `Entry` de búsqueda; `CollectionView` en un `Grid` (no en un `StackLayout`) con plantilla de tarjeta y estrella; selección del primero; Anterior/Siguiente con `IndexOf` y `IsEnabled`; fondo gris del seleccionado con el estado visual `Selected`. | Ejemplos 1–2 del PDF (R19–R23). |
| 80–85 | **F10 · Repaso.** Volver a Altas, cambiar un cliente y entrar en las consultas: se ven los cambios (`OnAppearing`). | DT5, DT7. |
| +20 | **Comprobación.** Recorre la sección 6 en Windows. | Todos los criterios ★ en verde. |

### Lógica C# · pistas, no solución

- **Una sola fuente de datos.** Las cuatro páginas leen la misma colección compartida; ninguna vuelve a leer el archivo salvo al arrancar.
- **Orden y filtros nunca modifican la colección original:** cada consulta crea una lista nueva (`Where`, `OrderBy`, `ThenBy`, `ToList`).
- **Correo como clave:** compara con `string.Equals(…, StringComparison.OrdinalIgnoreCase)` tras `Trim()`; si usas un `Dictionary`, créalo con `StringComparer.OrdinalIgnoreCase`.
- **Refrescar la lista:** reasigna `ItemsSource` con la lista ordenada o usa `ObservableCollection` y vuelve a ordenar. Tras borrar, limpia la selección y el formulario.
- **Reloj sin duplicados:** arráncalo en `OnAppearing` y detenlo en `OnDisappearing`, no también en el constructor.
- **Anterior/Siguiente:** guarda el índice del seleccionado en la lista filtrada; tras cada cambio, `IsEnabled = indice > 0` y `IsEnabled = indice < cuenta - 1`. Con la lista vacía, los dos en `false`.

## 5. Ampliaciones opcionales

No forman parte del enunciado ni de la estimación. En el HTML solo se ven con **Ver con ampliaciones**.

### Confirmar antes de borrar

- **Qué es:** antes de borrar, `DisplayAlert` con dos botones («Sí, borrar» / «Cancelar») que devuelve `bool`. Si se cancela, no se borra nada. El mensaje de éxito de R14 se mantiene después.
- **Dónde:** ToolbarItem Borrar de Altas. En el HTML, con el interruptor encendido, aparece la etiqueta **Ampliación: confirmar antes de borrar** junto a la barra.
- **Por qué es mejor:** borrar no tiene deshacer y el archivo se sobrescribe al guardar; una confirmación evita perder un cliente por un clic.
- **Vídeo:** [058 · 08:21–11:07](https://www.youtube.com/watch?v=HfZaDlETahs&t=501s), confirmación con `bool`. Learn: [Mostrar una alerta](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pop-ups#display-an-alert).

Fragmento clave:

```csharp
bool borrar = await DisplayAlert("Confirmar", $"¿Borrar a {cliente.Nombre}?", "Sí, borrar", "Cancelar");
```

### Mantener visible el seleccionado (solo en MAUI)

Con muchos clientes, Siguiente puede seleccionar uno que está fuera de la vista. `ScrollTo(indice)` del `CollectionView` lo trae a la vista ([Learn](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/scrolling#scroll-an-item-at-an-index-into-view)). Con los tres clientes del aula no se nota; el HTML no lo simula.

## 6. Criterios de aceptación · Windows

★ = imprescindible. Recorre primero el HTML para ver el resultado y después tu app.

| Acción | Resultado esperado |
|---|---|
| ★ Abrir la app por primera vez | Pestaña Bienvenida: logo, nombre de la tienda centrado y, abajo a la izquierda, fecha y hora `dd/MM/aaaa HH:mm:ss` que cambian cada segundo. |
| ★ Ir a Altas | La lista muestra Fernandez Alcaraz Luis, Huerta Perines Maria y Kilom Poope Bermudo, en ese orden; formulario vacío con placeholders «Ingrese …» y VIP sin marcar. |
| ★ Pulsar Añadir con el formulario vacío | «Error · Todos los campos deben estar llenos.»; nada cambia. |
| Rellenar todo menos Comentarios y Añadir | El mismo error: Comentarios también es obligatorio. |
| ★ Añadir Pepe Anderes Perines, Ceuta, `zzaa@yaju.es`, Estudiante, VIP | Aparece «Anderes Perines Pepe» el primero de la lista; formulario limpio. |
| ★ Añadir otro cliente con correo `LFA@pmail.com` | «Error · El cliente ya existe.» |
| ★ Pulsar Borrar sin seleccionar | «Error · Debe seleccionar un cliente para borrar.» |
| ★ Seleccionar a Maria y pulsar Borrar | «Éxito · Cliente borrado correctamente.»; Maria desaparece y el formulario se limpia. |
| Seleccionar a Luis, cambiar Comentarios y pulsar Modificar | La fila se mantiene, el formulario se limpia y al volver a seleccionarlo se ven los comentarios nuevos (DT1). |
| Modificar sin selección · cambiar el correo de Luis al de Bermudo | «Debe seleccionar un cliente para modificar.» · «El cliente ya existe.» (DT1). |
| Escribir `#` en un campo y Añadir | «Error · Los campos no pueden contener el carácter #.» (DT4). |
| Limpiar | Formulario vacío y ninguna fila seleccionada. |
| ★ Sin pulsar Guardar, cerrar y abrir la app (en el HTML, recargar) | Vuelven los clientes del archivo: los cambios no guardados se pierden (DT5). |
| ★ Repetir un alta, pulsar Guardar y reabrir | «Éxito · Clientes guardados en datosClientes.txt.»; tras reabrir, el cliente sigue ahí. En el HTML el Simulador muestra la línea nueva con `#` y `True`/`False`. |
| ★ Consulta Lista | Cabecera Apellidos · Nombre · Ciudad · Correo Electrónico · Comentarios · VIP; filas ordenadas por apellidos y nombre; VIP como «Sí»/«No»; «Seleccione una ciudad» y «VIP/No VIP» visibles encima de sus desplegables, con «Todas» y «Todos». |
| ★ Abrir el desplegable de ciudad | Todas, Madrid, Ceuta (y las que tengan clientes añadidos): ninguna ciudad sin clientes. |
| ★ Ciudad Ceuta + tipo No VIP | Solo Huerta Perines Maria; las dos etiquetas siguen visibles (ejemplo 3 del PDF). |
| Tipo VIP sin tocar la ciudad | Los clientes VIP de todas las ciudades (la solución de clase daba lista vacía aquí). |
| Ciudad Madrid + No VIP | «Ningún cliente coincide con los filtros.» (DT9). |
| ★ Consulta individual | Tarjetas con estrella amarilla (VIP) o negra, nombre, apellidos, ciudad y correo; Luis seleccionado con fondo gris; Anterior deshabilitado. |
| ★ Siguiente hasta el final | Recorre Maria y Bermudo; en el último, Siguiente deshabilitado y Anterior habilitado. |
| ★ Escribir `madrid` | Quedan Luis y Bermudo; Luis seleccionado; Anterior deshabilitado (ejemplo 1 del PDF). |
| Escribir `zzz` · borrar la búsqueda | Mensaje de lista vacía y los dos botones deshabilitados · vuelven todos con el primero seleccionado. |
| Interruptor de ampliaciones · Borrar | Apagado: borra directamente. Encendido: etiqueta **Ampliación: confirmar antes de borrar**; Cancelar conserva el cliente; Sí borra y muestra el éxito. |
| HTML: `file://`, sin conexión, 1920×1080, 1280×800 y 900×700 | Sin desbordamiento horizontal; consola limpia y cero peticiones externas; los nueve días de la franja enlazan. |

**Sobre tu proyecto MAUI:** el HTML demuestra comportamientos, **no certifica** tu XAML ni ejecuta una app MAUI. Revisa tú que el archivo se escribe en `AppDataDirectory` (abre la carpeta y mira el `.txt`), que cada evento se conecta una vez, que todos los `DisplayAlert` llevan `await` y que el reloj no se duplica al cambiar de pestaña.

**Windows frente a Android:** la captura `toolbaritems.png` del aula muestra en Windows la barra con el título y los `ToolbarItems` arriba y las pestañas debajo; el HTML la imita. En Android las pestañas del `TabBar` van abajo y los `ToolbarItems` que no caben pasan a un menú. Ninguna app nativa se ha ejecutado para este taller.

## 7. Fusión · no aplica

Este día **no tiene fusión** (el botón «B · Fusión» aparece tachado): es la práctica 4 completa, independiente del club. La app completa de la semana sigue siendo la [fusión del día 7](../D07-simulacro/fusion.html). Si después quieres mezclar ideas, la [práctica del diario](../D09-diario-bienestar/README.md) del día 9 es la otra mitad del examen previsto (DISEÑO.md): tienda + bienestar.
