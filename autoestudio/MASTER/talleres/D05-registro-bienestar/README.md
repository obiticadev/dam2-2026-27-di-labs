# Día 5 · Registro de bienestar con filtros

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Fusión D01–D05](fusion.html) · [Mapa del día](../../MAPA-VIDEOS.md#día-5--registro-de-bienestar-con-filtros)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy construyes el diario de bienestar del club. En «Registrar», el usuario elige un socio y una fecha, indica su ánimo del 1 al 10 y las horas de entrenamiento, escribe unas notas y guarda; la app avisa de lo que falta y no admite dos registros del mismo socio el mismo día. En «Registros» ve la lista, la filtra por un texto de las notas o por socio y consulta la media de ánimo de lo que queda a la vista.

Crea un proyecto MAUI **nuevo, desde cero**: el diario de bienestar del club. Cada registro pertenece a un socio. No arrastres D01–D04. La referencia es [modulo.html](modulo.html); el marco exterior (franja de días, carril de pantallas, interruptor) no se programa en MAUI.

Practicarás los controles de entrada del registro: **Picker** con objetos (`ItemsSource`, `ItemDisplayBinding`, `SelectedItem`), **DatePicker** con límites, **Slider**, **Stepper** y **Editor**, cada uno con su evento. Después, la lista de registros con **SearchBar** y un segundo **Picker** como filtros, y una **ProgressBar** con la media. La lógica C# del día es **LINQ sobre objetos**: `Where`, `OrderByDescending`, `Any`, `Count` y `Average`, con su trampa: `Average` sin elementos lanza una excepción. La animación `ProgressTo` es una ampliación (sección 5).

**Dos horas obligatorias:** 34 min 32 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 54 min 32 s**. El marco mantiene el presupuesto conservador de 36 min del mapa, que incluía el tramo de `x:Reference` del 032 (binding, llega en D06). La fusión es opcional, fuera de las dos horas.

## 2. Vídeos

### Principales · dieciséis tramos, no vídeos enteros

Minutos y contenido heredados de la verificación por subtítulos de B1/B2, **no de una nueva inspección audiovisual en B8**. Cada enlace abre el segundo inicial. Los vídeos de la lista usan .NET 6 y a veces un ViewModel: **sáltate el ViewModel**; en clase todo va en code-behind.

| Vídeo | Tramo | Qué observar |
|---|---|---|
| 042 · Picker | [08:49–09:30](https://www.youtube.com/watch?v=WcbusGztLVU&t=529s) | `Title`: el texto que se ve mientras no hay nada elegido. |
| 042 · Picker | [11:12–12:54](https://www.youtube.com/watch?v=WcbusGztLVU&t=672s) | `ItemsSource` con objetos e `ItemDisplayBinding` para decir qué propiedad se muestra. Él lo enlaza desde un ViewModel; tú asignas `ItemsSource` en el constructor. |
| 042 · Picker | [19:28–20:10](https://www.youtube.com/watch?v=WcbusGztLVU&t=1168s) | `SelectedIndex` vale **-1** sin selección: es tu validación «elige un socio». |
| 031 · DatePicker | [10:21–12:07](https://www.youtube.com/watch?v=zzTpSE_EMYg&t=621s) | `MinimumDate`, `MaximumDate` y `Format`. Tú los fijas en código: hoy y hace 30 días. |
| 031 · DatePicker | [14:54–17:17](https://www.youtube.com/watch?v=zzTpSE_EMYg&t=894s) | Evento `DateSelected`. Sobra el ViewModel. |
| 032 · Slider | [05:45–07:09](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=345s) | `Maximum`, `Minimum` y `Value`. Fíjate en el orden: la sección 3 explica por qué `Maximum` va primero. |
| 032 · Slider | [08:51–12:13](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=531s) | `ValueChanged` y `e.NewValue` para escribir el valor en un `Label`. |
| 033 · Stepper | [04:43–07:14](https://www.youtube.com/watch?v=iZnRRncsnDw&t=283s) | El Stepper en XAML y el `Label` que muestra su valor. `Increment` lo tienes en la bóveda y en Learn. |
| 033 · Stepper | [08:17–10:44](https://www.youtube.com/watch?v=iZnRRncsnDw&t=497s) | El código del manejador de `ValueChanged`. |
| 036 · Editor | [04:23–06:49](https://www.youtube.com/watch?v=GUcbzrhajE0&t=263s) | Primeras propiedades del Editor, empezando por `Text`. `Placeholder` y `AutoSize` los tienes en la bóveda y en Learn. |
| 036 · Editor | [10:38–11:00](https://www.youtube.com/watch?v=GUcbzrhajE0&t=638s) | `MaxLength`. |
| 036 · Editor | [14:10–16:55](https://www.youtube.com/watch?v=GUcbzrhajE0&t=850s) | `TextChanged` y `Completed`. Para el contador te basta `TextChanged`. |
| 028 · SearchBar | [09:18–14:32](https://www.youtube.com/watch?v=_zZww21jcFk&t=558s) | Filtrado en vivo con `Where(...Contains...)` dentro de `TextChanged`. Él filtra una lista de `string`; tú filtras objetos `RegistroBienestar` por sus notas. |
| 039 · ProgressBar | [06:03–08:10](https://www.youtube.com/watch?v=7HQlTZD4wzs&t=363s) | Implementación del control: `Progress`, que va de 0 a 1. |
| ImEdDev · LINQ en C# desde cero | [00:00–02:49](https://www.youtube.com/watch?v=i1ZCktoYPwY&t=0s) | `Where`, `OrderBy`, `Any`, `Count` y la diferencia entre la consulta diferida y `ToList`. |
| Felipe Gavilán · LINQ: min, max y average | [00:55–02:46](https://www.youtube.com/watch?v=JNeFB_2YHrc&t=55s) | `Average` con lambda sobre una lista de objetos. No muestra qué pasa con una lista vacía: lo cubre la sección 3. |

Suma: 185 s (042) + 249 s (031) + 286 s (032) + 298 s (033) + 333 s (036) + 314 s (028) + 127 s (039) + 169 s (ImEdDev) + 111 s (Gavilán) = **2072 s = 34 min 32 s**.

### Complementarios · opcionales, fuera de las dos horas

| Vídeo | Tramo | Para qué |
|---|---|---|
| 032 · Slider | [13:14–15:03](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=794s) | El mismo `Label` actualizado con `x:Reference` y `StringFormat`. Es binding: hoy lo haces con `ValueChanged`; el binding llega en D06. |

**Sin analizar y no incluidos:** 030 CheckBox y 034 Switch (el registro no los usa) y 022 ScrollView. Si tu ventana es baja y el formulario no cabe, envuélvelo en un `ScrollView`, pero el vídeo 022 **no se ha verificado** y no se recomienda ningún tramo.

## 3. Temario y documentación oficial

### Bóveda y prácticas · solo lectura

Rutas de temario relativas a la raíz de la bóveda: `Asignaturas/DI - Desarrollo de Interfaces/...`. Consulta los apartados indicados, no toda la nota.

| Nota | Apartados concretos y uso |
|---|---|
| [Picker](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Picker.md>) | «3. Propiedades principales», «4. Poblar el Picker: ItemsSource y Items» y «5. Eventos»: `ItemsSource`, `ItemDisplayBinding`, `SelectedIndex`, `SelectedItem`, `SelectedIndexChanged`. |
| [DatePicker](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - DatePicker.md>) | «3. Propiedades principales», «4. Eventos» y «5. Formato de fecha»: `MinimumDate`, `MaximumDate`, `Format`, `DateSelected`. |
| [Slider](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Slider.md>) | «3. Propiedades principales», «4. Eventos» y «7. Slider vs Stepper vs Entry numérico». La nota no trata el orden de `Minimum`/`Maximum`: está en Learn. |
| [Stepper](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Stepper.md>) | «3. Propiedades principales» e «4. Eventos»: `Increment` y `ValueChanged`. |
| [Editor](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Editor.md>) | «3. Propiedades principales» y «4. Eventos»: `Placeholder`, `MaxLength`, `AutoSize`, `TextChanged`. |
| [SearchBar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - SearchBar.md>) | «4. Eventos» y «6. Filtrado de datos en tiempo real»: con la búsqueda vacía vuelve la colección completa. |
| [ProgressBar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - ProgressBar.md>) | «3. Propiedades principales» y «4. ProgressBar determinado»: `Progress` va de 0 a 1, nunca de 0 a 100. «6. Animación de progreso» es la ampliación. |
| [Consultas con LINQ](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/CSharp desde Cero/DI - CSharp desde Cero - 13 - Consultas con LINQ.md>) | «Operadores Esenciales de Filtrado y Ordenación» y «La Regla de Oro: Ejecución Diferida»: `Where`/`OrderBy` devuelven una consulta y `ToList`/`Count`/`Average` la ejecutan. La nota no trata `Any` ni la lista vacía. |
| Práctica | [Actividad 5 · Mi Diario de Bienestar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 5 - Mi Diario de Bienestar.md>) «Qué se pide» y «Lectura crítica de la solución del profesor». Enunciado en [práctica 05](../../../../practicas/05-diario-bienestar/README.md). Allí el filtro es por fechas, sin SearchBar ni Picker; hoy filtras por notas y por socio. |

**De la solución del profesor, no copies:** el manejador del Slider conectado en XAML **y** con `+=` (se ejecuta dos veces), `DisplayAlert` sin `await` y el refresco con `ItemsSource = null`. Sí vale su idea de comprobar que hay datos antes de `Average`.

### Microsoft Learn · apartados y miembros

| Elemento | Apartados enlazados | Qué localizar |
|---|---|---|
| Picker | [ItemsSource](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/picker#set-the-itemssource-property) · [Responder a la selección](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/picker#respond-to-item-selection) | `ItemsSource` (`IList`), `ItemDisplayBinding`, `SelectedIndex` (por defecto -1), `SelectedItem`, `SelectedIndexChanged`. La página **no dice** si cambiar la colección refresca el Picker: en la fusión reasigna `ItemsSource`. |
| DatePicker | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/datepicker#create-a-datepicker) · [Fecha anulable en .NET 10](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/datepicker#nullable-selected-date-net-10) | `Date`, `MinimumDate`, `MaximumDate`, `Format`, `DateSelected`. Aviso literal: «asegúrate de que MinimumDate siempre sea menor o igual que MaximumDate. De lo contrario, DatePicker producirá una excepción». En .NET 10 `Date` es `DateTime?`. |
| Slider | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/slider#create-a-slider) · [Precauciones](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/slider#precautions) | `Minimum` (0), `Maximum` (1), `Value`, `ValueChanged`, `e.NewValue`. «El valor de la Minimum propiedad siempre debe ser menor que el valor de la Maximum propiedad»; la solución es fijar **primero `Maximum`**. Con `Minimum="1"` y el `Maximum` por defecto (1) ya falla. |
| Stepper | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/stepper#create-a-stepper) · [Precauciones](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/stepper#precautions) | `Increment` («con un valor predeterminado de 1»), `Minimum` (0), `Maximum` (100), `ValueChanged`. Mismo aviso de orden. |
| Editor | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/editor#create-an-editor) · [Longitud](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/editor#limit-input-length) · [Autoajuste](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/editor#auto-size-an-editor) | `Placeholder`, `MaxLength`, `AutoSize`, `TextChanged`. «El evento Completed solo se genera en Windows cuando el usuario ha finalizado la entrada presionando la tecla pestaña en el teclado o centrando otro control.» |
| SearchBar | [Búsqueda con eventos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/searchbar#perform-a-search-with-event-handlers) | `TextChanged` (`NewTextValue`), `SearchButtonPressed`. |
| ProgressBar | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/progressbar#create-a-progressbar) · [Animar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/progressbar#animate-a-progressbar) | `Progress`: «los valores inferiores a 0 se sujetarán a 0, los valores mayores que 1 se fijarán en 1». `ProgressColor`. `ProgressTo` es la ampliación. |
| LINQ | [Introducción a las consultas](https://learn.microsoft.com/es-es/dotnet/csharp/linq/#query-expression-overview) · [Enumerable.Average](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.average) | `Average` lanza `InvalidOperationException` («source no contiene elementos») si la secuencia está vacía. Compruébalo antes con `Any()`. |

## 4. Tarea · qué construir

### Proyecto y pantallas

1. Proyecto MAUI nuevo; code-behind y eventos. Modelos: `Socio` (`Id`, `Nombre`) y `RegistroBienestar` (`Id`, `SocioId`, `Fecha`, `Animo` entero 1–10, `Horas` decimal 0–6, `Notas`). Una clase estática con los **tres socios fijos** (Ana Ruiz, Bruno Díaz, Carla Gil) y la **lista de registros en memoria**, compartida por las dos páginas. No es un servicio ni se guarda al cerrar (eso es D06).
2. `AppShell.xaml` con un `TabBar` y dos `ShellContent`: **Registrar** y **Registros**.
3. **Registrar:** `Picker` de socio (`Title` «Elige un socio», `ItemsSource` = socios, `ItemDisplayBinding` = `Nombre`); `DatePicker` con `Format="dd/MM/yyyy"`, `MaximumDate` hoy y `MinimumDate` hoy menos 30 días; `Slider` de ánimo 1–10 con un `Label` «Ánimo: N / 10»; `Stepper` de horas 0–6 con `Increment="0.5"` y un `Label` «Horas de entrenamiento: 1,5 h»; `Editor` de notas con `MaxLength="200"`, `Placeholder` y un contador «N / 200»; `Label` de error en rojo, botón **Guardar registro** y un `Label` de estado.
4. **Registros:** `SearchBar` (busca en las notas), `Picker` de socio para filtrar (`Title` «Todos los socios») y botón **Limpiar filtros**; `Label` con la media, `ProgressBar` y `Label` «N de M registros»; `CollectionView` con `EmptyView` y filas `Label`/`Span` (fecha y socio en negrita; ánimo y horas; notas).

### Lógica C# · escríbela tú

- **Límites antes que valores:** en XAML y en código escribe `Maximum` antes que `Minimum` (Slider: `Maximum="10" Minimum="1"`). Las fechas límite del `DatePicker` se calculan en el constructor con `DateTime.Today`.
- **Eventos de los controles:** `ValueChanged` del Slider redondea `e.NewValue` a entero (el Slider de MAUI es continuo) y escribe el `Label`; `ValueChanged` del Stepper escribe las horas con un decimal; `TextChanged` del Editor escribe el contador. Un manejador por evento, conectado una vez.
- **Guardar:** valida en este orden y escribe el mensaje en el `Label` rojo, sin diálogo y sin borrar lo escrito: socio sin elegir (`SelectedItem` nulo o `SelectedIndex == -1`); fecha fuera de límites (en .NET 10 `Date` puede ser `null`); **un registro por socio y día**, con `Any(r => r.SocioId == socio.Id && r.Fecha.Date == fecha.Date)`. Después confirma con `await DisplayAlert(...)`; si se cancela, todo queda como estaba. Si se acepta, crea un **objeto nuevo** con `SocioId` (no el nombre), lo añade y reinicia el formulario (Picker a -1, hoy, ánimo 5, 1 h, notas vacías).
- **Filtrar:** un único método que lee los dos filtros y hace `Where` (socio, si hay uno elegido; notas que contienen el texto, sin distinguir mayúsculas) y `OrderByDescending(r => r.Fecha)`, y termina en `ToList()`. Llámalo desde `TextChanged`, `SelectedIndexChanged`, Limpiar filtros (`Text = ""`, `SelectedIndex = -1`) y `OnAppearing` (la otra pestaña pudo añadir registros). Asigna el resultado a `ItemsSource`.
- **Media de lo filtrado:** si la lista filtrada tiene elementos (`Any()`), `Average(r => r.Animo)`, texto con un decimal y `Progress = media / 10`; si no, «Media de ánimo: sin datos» y `Progress = 0`, **sin llamar a `Average`**. `Count` da el «N de M registros».
- **Nombre en la fila:** el registro guarda solo `SocioId`. Para mostrar el nombre sin converter, añade a `RegistroBienestar` una propiedad de solo lectura que lo busque por id en la lista de socios (`NombreSocio => …`); no copies el nombre en el registro.
- Filtrar nunca modifica la lista de registros ni el formulario: trabaja siempre sobre una consulta nueva.

**Diferencia con los vídeos:** registros de socios de un club (no cadenas sueltas), dos filtros combinados sobre objetos, media de lo filtrado con el caso vacío y validación de duplicado por socio y día. Sin ViewModel ni `MainPage =`.

### Reparto de los 65 minutos

| Minutos | Resultado |
|---|---|
| 0–8 | Proyecto nuevo, modelos, socios fijos, lista de registros y `TabBar`. |
| 8–28 | Registrar: los cinco controles con sus límites y eventos. |
| 28–40 | Guardar: validación, duplicado con `Any`, confirmación y reinicio. |
| 40–58 | Registros: `CollectionView` con `EmptyView`, filtros con `Where`/`OrderByDescending`, media y `ProgressBar`. |
| 58–65 | Limpiar filtros y `OnAppearing`; repasar el caso vacío. |

Son estimaciones, no una construcción nativa cronometrada. Pide a la IA una pista sobre un miembro concreto, no la solución. Los 15 minutos de comprobación son aparte.

## 5. Ampliación profesional

Visible en los HTML solo con «Ver con ampliaciones»; lleva la etiqueta **Ampliación: ProgressTo**. No hace falta para el temario ni cuenta en las dos horas.

### ProgressTo · barra animada

- **Qué es:** método de `ProgressBar` que anima `Progress` desde su valor actual hasta el destino en el tiempo indicado. Devuelve `Task<bool>`, así que se espera con `await`.
- **Dónde se usa:** en Registros, cada vez que cambia la media (filtrar, limpiar, volver a la pestaña), la barra se desliza hasta `media / 10` en lugar de saltar.
- **Por qué es mejor:** el cambio de un filtro se ve como cambio, no como un parpadeo; el valor final es el mismo que con `Progress =`.
- **Parámetros:** `value` (destino, de 0 a 1), `length` (milisegundos, `uint`), `easing` (curva; `Easing.Linear` avanza a velocidad constante). Si lo llamas desde un manejador, ese manejador pasa a ser `async void` (solo en eventos).
- **Vídeo y documentación:** [039 · 08:52–11:20](https://www.youtube.com/watch?v=7HQlTZD4wzs&t=532s), «hay un método que nos brinda el control llamado Progreso». Learn: [Animar una barra de progreso](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/progressbar#animate-a-progressbar). La bóveda lo trata en [ProgressBar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - ProgressBar.md>) «6. Animación de progreso».

Fragmento clave (al final del método que filtra):

```csharp
await BarraMedia.ProgressTo(destino, 500, Easing.Linear);
```

`destino` es `media / 10`, o `0` si no hay registros filtrados.

## 6. Criterios de comprobación · Windows

| Acción | Resultado esperado |
|---|---|
| Abrir el módulo | Pestaña Registrar: Picker con «Elige un socio», fecha de hoy, «Ánimo: 5 / 10», «Horas de entrenamiento: 1,0 h», contador «0 / 200». |
| Abrir el Picker de socio | Ana Ruiz, Bruno Díaz y Carla Gil (se ve `Nombre`, se guarda el objeto). |
| Abrir el DatePicker | No deja elegir mañana ni más de 30 días atrás. |
| Mover el Slider a 8 | «Ánimo: 8 / 10», en enteros. |
| Stepper: + una vez; − hasta el final; + hasta el final | 1,5 h; se queda en 0,0 h; se queda en 6,0 h. |
| Escribir «Rodaje» en el Editor | «6 / 200»; no admite más de 200 caracteres. |
| Guardar sin socio | Error rojo que pide el socio, sin diálogo; el Slider y las notas siguen como estaban. |
| Fecha de mañana o de hace 31 días (en el HTML se puede teclear) | Error rojo de fecha, sin diálogo. |
| Ana Ruiz, ánimo 8, 1,5 h, notas; Guardar y Cancelar el diálogo | El diálogo nombra a Ana y la fecha; al cancelar, todo sigue escrito. |
| Guardar y confirmar (doble pulsación rápida incluida) | Un solo diálogo; «Registro guardado: Ana Ruiz, dd/MM/aaaa.»; el formulario vuelve a sus valores iniciales. |
| Otro registro de Ana Ruiz con la misma fecha | «Ana Ruiz ya tiene un registro el …», sin diálogo. Bruno Díaz ese mismo día sí se guarda. |
| Pestaña Registros sin registros | `EmptyView` «Todavía no hay registros.», «Media de ánimo: sin datos» y barra vacía; la app no falla. |
| Cargar ejemplos (solo HTML) | Cuatro registros, del más reciente al más antiguo; «Media de ánimo: 7,0 / 10 (4 registros)», barra al 70 %, «4 de 4 registros». |
| Buscar `DESCANSO` | Un registro (mayúsculas ignoradas); media 5,0. |
| Vaciar la búsqueda y filtrar por Ana Ruiz | Dos registros; media 6,5 y barra al 65 %. |
| Con Ana Ruiz, buscar `rodaje` | Un registro: los dos filtros se combinan. «1 de 4 registros». |
| Filtrar por Carla Gil con `rodaje` | `EmptyView` «Ningún registro coincide con los filtros.», media sin datos, barra a 0. |
| Limpiar filtros | Búsqueda vacía, Picker con «Todos los socios», cuatro registros y media 7,0. |
| Volver a Registrar | Lo que estuviera escrito sigue ahí: filtrar no toca el formulario ni los registros. |
| Interruptor de ampliaciones | Apagado: barra normal. Encendido: barra con etiqueta **Ampliación: ProgressTo** que se desliza a la nueva media; la etiqueta lleva a la sección 5. Se recuerda al recargar. |
| A/B, días y recarga | Módulo y fusión enlazados; los siete días enlazan. Al recargar, todo vuelve a empezar (sin persistencia). |
| `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Sin desbordamiento horizontal; a poca altura se desplaza la página interior y se llega al botón Guardar y a la lista. Consola limpia y cero peticiones externas. |

**Sobre tu proyecto MAUI:** revisa que `Maximum` vaya antes que `Minimum`, que no haya `Average` sin un `Any()` (o `Count > 0`) delante, que `Progress` reciba un valor entre 0 y 1, que el registro guarde `SocioId` y que cada evento se conecte una sola vez. El HTML demuestra comportamientos, **no certifica** tu XAML ni ejecuta una app MAUI.

**Windows frente a Android:** el HTML imita los controles como los dibuja el marco: Picker como lista desplegable, DatePicker como campo de fecha, Stepper como dos botones − y +. Ningún vídeo elegido se graba en Windows con estos controles ni se ha ejecutado una app nativa: **compruébalo en tu ventana**. Learn llama «pestañas inferiores» a las del `TabBar`: es lo que verás en Android. Learn avisa de que en Windows `Completed` del Editor salta al salir del control, no con Intro.

## 7. Fusión · opcional

[fusion.html](fusion.html) integra **D01 + D02 + D03 + D04 + D05 en una única app navegable**. Para construirla, crea **otro proyecto nuevo**; no arrastres los anteriores. Fuera de las dos horas.

- **Shell (D04):** mismo flyout con cabecera, **Club** (pestañas Socios y Alta), **Acerca del club** y el `MenuItem` Ayuda, más un `FlyoutItem` nuevo, **Bienestar**, con las pestañas **Registrar** y **Registros** de hoy. Cada `FlyoutItem` recuerda su última pestaña y la pila de Socios (ficha por ruta `socio?id=`) se conserva al ir a Bienestar y volver.
- **Socios (D01–D04):** alta con validación y resumen, lista con selección y doble toque, ficha D02 por id de ruta con VIP, bloqueo, recursos y tema, edición modal con foto, borrado confirmado. Sin la ampliación `Shell.TitleView` de D04: hoy la única es `ProgressTo`.
- **Bienestar (D05):** los dos Pickers usan los socios dados de alta en Club. Sin socios, Registrar lo dice y no deja guardar.
- **Regla de identidad:** un registro guarda **solo `SocioId`**. **Renombrar** un socio (ficha o edición) cambia el nombre en las filas y en los dos Pickers, sin mover ningún registro; los mensajes de Registrar que lo nombraban se borran. **Borrar** un socio borra también sus registros: la confirmación dice cuántos («También se borrarán sus 2 registros de bienestar»); si se cancela, no se borra nada. Un filtro o un borrador que apuntaban a ese socio vuelven a «sin socio». Los id nunca se reutilizan: un socio nuevo con el nombre de otro antiguo empieza sin registros.
- **Pickers en MAUI:** como Learn no dice si el Picker se refresca al cambiar la colección, reasigna `ItemsSource` tras cada alta, edición o borrado y vuelve a elegir el socio por `Id`, no por índice.
- Sin persistencia, servicios, MVVM ni converters: llegan en D06.

| Acción de integración | Resultado esperado |
|---|---|
| Bienestar → Registrar sin socios | Pickers vacíos, aviso «No hay socios…»; Guardar pide el socio. Las pestañas de Club no se ven. |
| Alta de Lucía Mora en Club → Alta; volver a Bienestar | Vuelve a Registrar; el Picker ofrece a Lucía Mora. |
| Registrar a Lucía y abrir Registros | Una fila; el filtro ofrece «Todos los socios» y Lucía Mora. |
| **Recargar la página** (empieza otra sesión vacía); Club → Cargar ejemplos; Bienestar → Registros | Ana Ruiz y Bruno Díaz con tres registros. Las filas siguientes parten de aquí. |
| Filtro Ana Ruiz; borrador de Ana en Registrar; renombrarla a Ana Prado en la ficha | Sus dos registros, el filtro y el borrador pasan a Ana Prado. Un registro de Ana Prado ese día se rechaza como duplicado. |
| Alta de un socio nuevo llamado Ana Ruiz; filtrarlo | Ningún registro: el nombre antiguo no hereda nada. |
| Borrar a Ana Prado: cancelar y después confirmar | El diálogo avisa de 2 registros; cancelar los conserva. Al confirmar quedan 1 registro (Bruno), media 6,0, filtro y borrador sin socio, notas del borrador intactas. |
| Abrir la ficha de Bruno, ir a Bienestar y volver a Club | Sigue la ficha de Bruno (id = 2); Editar abre la modal sin flyout ni pestañas; Cancelar vuelve a la ficha. |
| ToolbarItem Nuevo socio, duplicado `Bruno díaz`, Acerca, Ayuda, tema oscuro | Pestaña Alta con error de duplicado; Acerca sin pestañas; diálogo de ayuda; el tema oscuro sigue en Bienestar. |
