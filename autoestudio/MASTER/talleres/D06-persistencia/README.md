# Día 6 · Persistencia y lógica

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Fusión D01–D06](fusion.html) · [Mapa del día](../../MAPA-VIDEOS.md#día-6--persistencia-lógica-y-binding)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy la app del club deja de olvidar: guarda socios y registros en archivos y los recupera al volver a abrirla. El usuario distingue a los socios VIP por el borde de su fila, añade registros, consulta la media de ánimo general y por socio, y desde «Datos» guarda, carga, exporta un resumen en texto y lo lee. Sin archivos empieza con los socios iniciales; si uno está vacío o dañado, lo avisa sin cargar nada a medias. También recuerda el último socio elegido.

Crea un proyecto MAUI **nuevo, desde cero**: el club guarda sus datos y los recupera al volver a abrir la app. No arrastres D01–D05. La referencia es [modulo.html](modulo.html). El marco exterior (franja de días, carril de pantallas, interruptor) no se programa en MAUI, y tampoco la pantalla «Simulador de archivos», que solo existe en el HTML.

Practicarás tres cosas:

- **Persistencia:** `FileSystem.AppDataDirectory` y `Path.Combine`; un archivo de **texto** (`File.WriteAllTextAsync` y `ReadAllTextAsync`); listas en **JSON** (`JsonSerializer.Serialize` con `WriteIndented` y `Deserialize<List<T>>`); y **Preferences** con su valor por defecto. Toda la entrada y salida lleva `async`/`await`.
- **Lógica C#:** casos límite al cargar (sin archivo, vacío, corrupto), siguiente id a partir del máximo cargado, y medias general y por socio con LINQ sin llamar a `Average` sobre una lista vacía.
- **Binding:** `BindingContext` en las filas, `x:Reference`, `Path` con punto, `StringFormat`, modos y un **converter** (`IValueConverter`) para el VIP.

**Dos horas obligatorias:** 39 min 39 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 59 min 39 s**. La fusión es opcional y queda fuera de las dos horas. Hoy no hay ampliaciones: el interruptor no cambia nada.

## 2. Vídeos

### Principales · dieciséis tramos, no vídeos enteros

Los minutos y el contenido vienen de la verificación por subtítulos de B1/B2, **no de una nueva inspección audiovisual en B9**. Cada enlace abre el segundo inicial. Los vídeos de la lista usan .NET 6 y a veces un ViewModel: **sáltate el ViewModel**; tú enlazas con `BindingContext` en code-behind.

| Vídeo | Tramo | Qué observar |
|---|---|---|
| 091 · Enlace de datos: intro | [00:50–03:41](https://www.youtube.com/watch?v=NMQPbfIWQXA&t=50s) | Por qué un binding sustituye a muchos manejadores de evento. |
| 092 · BindingContext | [05:12–06:37](https://www.youtube.com/watch?v=3EFBQUgwNpE&t=312s) | Hay siempre un **origen** y un **destino**. |
| 092 · BindingContext | [12:42–16:19](https://www.youtube.com/watch?v=3EFBQUgwNpE&t=762s) | El enlace se establece en el destino: `BindingContext` + `SetBinding` en code-behind. Audio flojo. |
| 092 · BindingContext | [21:41–23:48](https://www.youtube.com/watch?v=3EFBQUgwNpE&t=1301s) | Lo mismo solo en XAML, con `x:Reference`: así harás el `Label` del ánimo. |
| 093 · BindingMode | [00:46–03:43](https://www.youtube.com/watch?v=3z-IpztV9rM&t=46s) | Teoría de los modos. |
| 093 · BindingMode | [07:15–10:23](https://www.youtube.com/watch?v=3z-IpztV9rM&t=435s) | Sobrescribir `Mode`. **Pendiente:** el subtítulo confunde qué modo escribe en pantalla y no se ha comprobado viendo el vídeo. Fíate de Learn (sección 3). |
| 094 · StringFormat | [02:55–04:39](https://www.youtube.com/watch?v=ep2Uqes7Ico&t=175s) | Sintaxis de `StringFormat` dentro del binding. El código solo se ve en pantalla. |
| 094 · StringFormat | [05:35–07:16](https://www.youtube.com/watch?v=ep2Uqes7Ico&t=335s) | Cinco formatos de número y fecha: tú usas `{0:F1}` y `{0:dd/MM/yyyy HH:mm}`. |
| 095 · Binding Path | [02:27–04:22](https://www.youtube.com/watch?v=WZ86f13Nrfg&t=147s) | Rutas con punto (`Text.Length`): es tu contador «N / 200». Sobran indexadores y `x:Static`. |
| 096 · Value Converters | [00:50–07:18](https://www.youtube.com/watch?v=gIYZykdCWok&t=50s) | La clase `IValueConverter` con `Convert` y `ConvertBack`. Audio distorsionado entre 03:50 y 05:15. |
| 096 · Value Converters | [09:41–10:23](https://www.youtube.com/watch?v=gIYZykdCWok&t=581s) | Registro en `Resources` y uso con `Converter={StaticResource …}`. |
| 096 · Value Converters | [11:14–11:59](https://www.youtube.com/watch?v=gIYZykdCWok&t=674s) | Demostración. |
| Humberto Jaimes · 37 Opciones de almacenamiento | [02:48–09:17](https://www.youtube.com/watch?v=HwI68ks4DYA&t=168s) | En un `Clicked`: `Preferences.Get`, `Path.Combine(FileSystem.AppDataDirectory, …)`, `Serialize` + `File.WriteAllText`, `Preferences.Set` y lectura con `ReadAllText` + `Deserialize`. Usa Android; en Windows la API es la misma. Él guarda una bandera en Preferences y la lista en archivo, que es justo el reparto de hoy. |
| NetMentor · ASYNC / AWAIT en C# | [00:21–01:03](https://www.youtube.com/watch?v=zZ8cozxO22E&t=21s) | `Task` no es lo mismo que hilos. |
| NetMentor · ASYNC / AWAIT en C# | [03:51–05:58](https://www.youtube.com/watch?v=zZ8cozxO22E&t=231s) | Convertir un método a `async Task<T>` y esperarlo con `await`. |
| NetMentor · ASYNC / AWAIT en C# | [17:43–18:44](https://www.youtube.com/watch?v=zZ8cozxO22E&t=1063s) | Cuándo usarlo. No explica `async void` en manejadores: está en Learn y en la bóveda. |

Suma: 171 s (091) + 429 s (092) + 365 s (093) + 205 s (094) + 115 s (095) + 475 s (096) + 389 s (Humberto) + 230 s (NetMentor) = **2379 s = 39 min 39 s**.

### Complementarios · opcionales, fuera de las dos horas

| Vídeo | Tramo | Para qué |
|---|---|---|
| BitByStep · JSON con System.Text.Json | [00:41–03:30](https://www.youtube.com/watch?v=zdO1tsypWts&t=41s) | `Serialize`, `WriteIndented`, guardar una lista y `Deserialize<List<T>>` con `?? []`. Repite lo de Humberto con una lista. |
| 032 · Slider | [13:14–15:03](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=794s) | El `Label` de un Slider con `x:Reference` y `StringFormat`, el mismo patrón que tu «Ánimo: N / 10». |

## 3. Temario y documentación oficial

### Bóveda y prácticas · solo lectura

Rutas de temario relativas a la raíz de la bóveda: `Asignaturas/DI - Desarrollo de Interfaces/...`. Consulta los apartados indicados, no la nota entera.

| Nota | Apartados concretos y uso |
|---|---|
| [Archivos y JSON](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Persistencia/DI - Archivos y JSON.md>) | «2. FileSystem.AppDataDirectory», «3. Operaciones con ficheros de texto plano (.txt)», «5.1 Guardar una lista de objetos a JSON», «5.2 Leer una lista de objetos desde JSON» y «10. Buenas prácticas y errores comunes». **Ojo:** su `CargarAsync` no captura un JSON corrupto; tú sí lo haces (sección 4). |
| [Paso a paso JSON](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Persistencia/DI - Paso a paso JSON.md>) | «5.2 Novedades respecto a los pasos anteriores» (try/catch y `?? new List<>()`), «5.4 Errores típicos (checklist)» (`JsonException`) y «6.3 La regla de oro: no guardes la ruta, reconstrúyela». |
| [Data Binding](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Colecciones y binding/DI - Data Binding.md>) | «6. Conceptos clave del Binding»: «Sintaxis del Binding» (`Path=`, `Mode=`) y «Modos de Binding» (OneWay, TwoWay, OneWayToSource, OneTime). La nota no trata `BindingContext`, `x:Reference`, `StringFormat` ni converters: están en los vídeos y en Learn. |
| [VIPImageConverter (TienDaApp)](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Código del aula/04 - TienDaApp/DI - TienDaApp - VIPImageConverter.cs.md>) | El converter de clase: `bool` → nombre de imagen, registrado en `App.xaml`. «Puntos de atención»: `(bool)value` falla si el valor es `null`. Hoy conviertes `bool` → `Color`. |
| [Asincronía y estado de interfaz](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Asincronía y estado de interfaz.md>) | «5. El uso de async void», «6. Problemas de async void fuera de eventos» y «7. Buenas prácticas». |
| [Consultas con LINQ](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/CSharp desde Cero/DI - CSharp desde Cero - 13 - Consultas con LINQ.md>) | «Operadores Esenciales de Filtrado y Ordenación»: `Where`, y `Average` en el código práctico. La nota no cubre `GroupBy` ni `Max`: por eso la media por socio se hace con `Where` por socio, y el `Max` vacío lo explica Learn. |
| Práctica | [Actividad 5 · Mi Diario de Bienestar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 5 - Mi Diario de Bienestar.md>), «Lectura crítica de la solución del profesor», aviso «`Preferences` para una lista que crece»: la solución guarda la lista entera en Preferences. Tú **no**: la lista va a un archivo. Enunciado en [práctica 05](../../../../practicas/05-diario-bienestar/README.md). |

### Microsoft Learn · apartados y miembros

| Elemento | Apartados enlazados | Qué localizar |
|---|---|---|
| Carpeta de datos | [Directorio de datos de aplicación](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-system-helpers#app-data-directory) · [Diferencias entre plataformas](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-system-helpers#platform-differences) | `FileSystem.Current.AppDataDirectory`. En Windows «devuelve el directorio LocalFolder»; en las apps empaquetadas el sistema de archivos es virtual y «es posible que los archivos no se encuentren donde se espera». Reconstruye la ruta con `Path.Combine` en cada ejecución. |
| Texto | [File.WriteAllTextAsync](https://learn.microsoft.com/es-es/dotnet/api/system.io.file.writealltextasync) · [File.ReadAllTextAsync](https://learn.microsoft.com/es-es/dotnet/api/system.io.file.readalltextasync) · [File.Exists](https://learn.microsoft.com/es-es/dotnet/api/system.io.file.exists) | Escribir y leer el archivo entero; `Exists` para la primera ejecución. |
| JSON | [Ejemplos de serialización](https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/how-to#serialization-examples) · [JSON con formato](https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/how-to#serialize-to-formatted-json) · [Deserializar](https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/deserialization#examples) · [JsonSerializer.Deserialize](https://learn.microsoft.com/es-es/dotnet/api/system.text.json.jsonserializer.deserialize) | `Serialize`, `WriteIndented = true`, `Deserialize<List<T>>`. Excepción documentada: `JsonException` («The JSON is invalid…»). |
| Preferences | [Guardar](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#set-preferences) · [Leer](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#get-preferences) · [Tipos](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#storage-types) · [Borrar](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#remove-one-or-all-keys) · [Diferencias entre plataformas](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#platform-differences) · [Limitaciones](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#limitations) | `Preferences.Default.Set`, `Get(clave, porDefecto)`, `Remove`. Tipos admitidos, `DateTime` incluido. **Windows:** `LocalSettings`, claves de 255 caracteres como máximo y «cada valor puede tener un tamaño máximo de 8 KB». Limitaciones: la API se diseñó «para almacenar pequeñas cantidades de texto». Por eso las listas van a un archivo y en Preferences solo guardas ajustes pequeños. |
| async/await | [No bloquear, usar await](https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/#dont-block-await-instead) · [Excepciones](https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/#handle-asynchronous-exceptions) · [Tipo de valor devuelto void](https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/async-return-types#void-return-type) | `void` solo «en controladores de eventos asincrónicos»; en los demás métodos, `Task`. Las excepciones de un `async void` no se pueden capturar desde fuera: captúralas dentro. |
| LINQ | [Enumerable.Average](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.average) · [Enumerable.Max](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.max) | Las dos lanzan `InvalidOperationException` si «source no contiene elementos». |
| Binding | [Con BindingContext](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/basic-bindings#bindings-with-a-binding-context) · [Sin BindingContext](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/basic-bindings#bindings-without-a-binding-context) · [Herencia](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/basic-bindings#binding-context-inheritance) | `BindingContext`, `SetBinding`, `x:Reference`. |
| Modos | [TwoWay](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-mode#two-way-bindings) · [OneTime](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-mode#one-time-bindings) · [Notificaciones de cambio](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-mode#viewmodels-and-property-change-notifications) · [Anular el modo](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-mode#overriding-the-binding-mode) | `Mode`, `INotifyPropertyChanged` («No es necesario provocar el evento si la propiedad nunca cambia»). |
| Formato y ruta | [Formato de cadena](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/string-formatting) · [Ruta de enlace](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-path) | `StringFormat`; `Path` con punto. |
| Converter | [IValueConverter](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/converters#binding-value-converters-1) · [Parámetros](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/converters#binding-converter-parameters) | `Convert` (origen → destino en OneWay/TwoWay), `ConvertBack` (solo en TwoWay/OneWayToSource), registro con `x:Key` en `Resources`. «Si un enlace de datos también incluye una StringFormat configuración, se invoca el convertidor de valores antes». |

## 4. Tarea · qué construir

### Proyecto y pantallas

1. Proyecto MAUI nuevo; code-behind y eventos. Modelos: `Socio` (`Id`, `Nombre`, `Edad`, `Vip`) y `RegistroBienestar` (`Id`, `SocioId`, `Fecha`, `Animo` 1–10, `Notas`). Una clase estática con las dos listas y los métodos de guardar y cargar. No es un servicio con inyección de dependencias.
2. `AppShell` con un `TabBar` de cuatro `ShellContent`: **Socios**, **Registros**, **Medias** y **Datos**.
3. **Socios:** `CollectionView` cuyas filas son un `Border` con `Stroke` enlazado a `Vip` **por converter**; dentro, `Nombre` en negrita, `Edad` con `StringFormat='{0} años'` y un `Label` «Socio VIP» con `IsVisible="{Binding Vip}"` (de `bool` a `bool` no hace falta converter). Selección única y botón **Cambiar VIP**.
4. **Registros:** `Picker` de socio, `Slider` de ánimo 1–10 con el `Label` «Ánimo: N / 10» **enlazado por `x:Reference`** (no con `ValueChanged`), `Editor` de notas (`MaxLength="200"`) con el contador «N / 200» **enlazado con `Path=Text.Length`**, botón **Añadir registro**, `Label` de error en rojo y la lista de registros con `EmptyView`. La fila usa `StringFormat` en la fecha (`{0:dd/MM/yyyy HH:mm}`) y en el ánimo.
5. **Medias:** «Media general: 7,0 / 10 (4 registros)» y una línea por socio («Ana Ruiz: 6,5 / 10 (2 registros)» o «Carla Gil: sin datos»).
6. **Datos:** `Label` con la carpeta, «Último guardado», «Hay cambios sin guardar» o «Sin cambios pendientes»; botones **Guardar** y **Cargar** (JSON), **Exportar resumen (.txt)** y **Leer resumen**; `Label` de estado, `Label` de error en rojo y un `Label` donde se ve el texto leído.

### Qué va en archivo y qué en Preferences

| Dónde | Qué | Por qué |
|---|---|---|
| `socios.json` y `registros.json` en `AppDataDirectory` | Las dos listas, cada una con `List<T>` | Crecen; Learn limita cada preferencia a 8 KB en Windows. |
| `resumen.txt` | Texto legible: una cabecera, una línea por registro y la media general | Practicar `WriteAllTextAsync` y `ReadAllTextAsync` con un archivo que no se vuelve a deserializar. |
| Preferences | `ultimoSocio` (`int`, por defecto 0) y `ultimoGuardado` (`DateTime`; si falta la clave, «nunca») | Ajustes pequeños que se recuerdan solos. |

### Lógica C# · escríbela tú

- **Cuándo se guarda:** solo al pulsar **Guardar**, que escribe los dos JSON y después `Preferences.Default.Set("ultimoGuardado", DateTime.Now)`. Añadir, cambiar el VIP o navegar no escriben nada. Las preferencias se escriben al momento: `ultimoSocio` en el `SelectedIndexChanged` del Picker.
- **Cargar al abrir:** en el manejador del evento `Appearing` de la primera página, que sí puede ser `async void`, con una bandera para que cargue una sola vez. Lo demás son métodos `async Task` que se esperan con `await`.
- **Cargar, casos límite** (al abrir y con el botón Cargar). Lee **los dos** archivos antes de cambiar nada:
  - Ninguno existe (`File.Exists`): es la **primera ejecución**. Empiezas con los tres socios iniciales (Ana Ruiz 28, Bruno Díaz 37 VIP, Carla Gil 22) y sin registros. No es un error y no se escribe ningún archivo.
  - Texto vacío o `JsonException`: avisa con `DisplayAlert` al abrir, o con el `Label` rojo al pulsar Cargar. Nombra el archivo y «Se conservan los datos actuales». **No asignes nada a las listas y no sobrescribas el archivo**: así no se pierde lo que había. Un `catch` general sobra.
  - `Deserialize` devuelve `null`: usa `?? new List<T>()`.
  - Descarta los registros cuyo `SocioId` no exista entre los socios cargados.
  - Tras un fallo, marca que hay cambios sin guardar: lo que se ve no coincide con el disco y Guardar lo sustituiría. Por eso Guardar, tras un fallo, pide confirmación: «Guardar datos» / «Los archivos no se pudieron cargar. Guardar los sustituye por lo que ves ahora.» (**Sí, guardar** / **Cancelar**).
- **Siguiente id:** tras cargar, `siguienteId = lista.Count == 0 ? 1 : lista.Max(x => x.Id) + 1`, para socios y para registros. Nunca uses `Count + 1`: con huecos en los ids repetirías uno. Y nunca `Max` sin comprobar antes la lista vacía.
- **Cargar con cambios sin guardar:** confirma con `await DisplayAlert(..., "Sí, cargar", "Cancelar")`; si se cancela, no cambia nada. Para saber si hay cambios, compara con lo último guardado o cargado: un `bool` que pones a `true` al añadir o cambiar el VIP basta.
- **Añadir:** valida el socio (`SelectedIndex == -1` → error rojo). Crea un registro **nuevo** con `SocioId` y `Fecha = DateTime.Now`, añádelo y reinicia el Slider (5) y las notas. El Picker conserva el socio. Hoy no repites la regla de un registro por día: está en la fusión.
- **Medias:** general con `Any()` antes de `Average(r => r.Animo)`. Por socio, recorre **los socios** (así salen también los que no tienen datos) y para cada uno `Where(r => r.SocioId == s.Id)`; si no hay elementos, «sin datos». `GroupBy` no aparece en la bóveda y además se saltaría a los socios sin registros.
- **Converter:** clase `VipAColorConverter : IValueConverter`. `Convert` devuelve `Colors.DarkGoldenrod` si `value is true` (así un `null` no hace fallar la conversión, como avisa la nota de la TienDaApp) y `Colors.Gray` si no. `ConvertBack` lanza `NotImplementedException`: el binding es OneWay y nunca se llama. Regístrala en `App.xaml` con `xmlns:local` y `x:Key`, y úsala con `Stroke="{Binding Vip, Converter={StaticResource VipAColor}}"`.
- **¿INotifyPropertyChanged?** **No hace falta.** Cambiar VIP **sustituye** el objeto en la `ObservableCollection` por uno nuevo con el mismo `Id`, como en D03, y la fila se repinta. Haría falta si modificaras `Vip` sobre el mismo objeto que se está mostrando, o con un binding TwoWay sobre el modelo, y eso hoy no se hace.
- **Modos:** el `Label` del ánimo usa el modo por defecto de `Text`, que es de solo lectura desde el origen. No pongas `Mode=TwoWay` en un `Label`. Learn explica en «Anular el modo de vinculación» por qué un TwoWay mal puesto inicializa al revés.

**Diferencia con los vídeos:** dos listas relacionadas por `SocioId` (no una), carga atómica con los casos vacío y corrupto, siguiente id desde el máximo, Preferences solo para ajustes y un converter a `Color` sobre socios de un club. Sin ViewModel ni `MainPage =`.

### Reparto de los 65 minutos

| Minutos | Resultado |
|---|---|
| 0–8 | Proyecto, modelos, clase estática con las dos listas y `TabBar`. |
| 8–20 | Socios: `CollectionView` con bindings, converter registrado y Cambiar VIP. |
| 20–32 | Registros: `x:Reference` y `Path=Text.Length`, Añadir con validación y preferencia `ultimoSocio`. |
| 32–52 | Datos: Guardar y Cargar JSON con `async`/`await`, primera ejecución, vacío o corrupto, siguiente id y confirmación. |
| 52–60 | Exportar y leer `resumen.txt`; «Último guardado». |
| 60–65 | Medias general y por socio. |

Son estimaciones, no una construcción nativa cronometrada. Pide a la IA una pista sobre un miembro concreto, no la solución.

## 5. Ampliación profesional

**Opcional, fuera de las dos horas.** Lo de la sección 4 es el temario y en él Cambiar VIP **sustituye** el objeto. La única ampliación es `INotifyPropertyChanged`; se ve con **Ver con ampliaciones** (etiqueta «Ampliación: INotifyPropertyChanged» sobre la explicación de la lista de socios, en el módulo y en la fusión; la fusión de D07 usa el mismo código y también la lleva). Siguen fuera copiar el archivo de la foto a `AppDataDirectory`, una base de datos SQLite, servicios con inyección de dependencias y MVVM con comandos.

### `INotifyPropertyChanged`: cambiar `Vip` sin sustituir el socio

- **Qué es:** una interfaz de .NET con un único evento, `PropertyChanged`. La clase que la implementa lanza el evento cuando cambia una de sus propiedades públicas. Al enlazar un objeto así, la infraestructura de binding se suscribe a ese evento y vuelve a leer la propiedad para actualizar el destino.
- **Dónde se usa:** en la clase `Socio`. Cambiar VIP (en la fusión, Activar/Quitar VIP de la ficha) hace solo `socio.Vip = !socio.Vip` sobre el **mismo objeto**: el `Stroke` del converter y el `IsVisible` de «Socio VIP» de esa fila se actualizan solos. No se toca la `ObservableCollection`.
- **Por qué es mejor:** con el reemplazo del temario, el objeto que estaba seleccionado ya no está en la colección, así que tu código tiene que volver a buscar el socio por `Id` y seleccionarlo. Con la notificación el objeto es el mismo: la selección y la posición de la lista no dependen de ningún código extra, y no hace falta copiar el resto de propiedades. Es la base de los modelos de vista (MVVM), que hoy no se piden.
- **Miembros:**
  - `INotifyPropertyChanged` (espacio de nombres `System.ComponentModel`): solo declara el evento.
  - `event PropertyChangedEventHandler PropertyChanged`: se lanza con `PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(Vip)))`; el `?.` evita el fallo cuando nadie está suscrito.
  - `PropertyChangedEventArgs(nombre)`: el nombre de la propiedad que ha cambiado; tiene que coincidir con el `Path` del binding.
  - El setter compara antes de lanzar (`if (vip == value) return;`), como el ejemplo de Learn (`if (name != value)`): así no se avisa de un cambio que no ha ocurrido.
  - Modo del binding: con `OneTime` el binding **no** se suscribe a `PropertyChanged` y la fila no cambiaría; `Stroke` e `IsVisible` usan el modo por defecto, que sí escucha.
- **Fragmento clave:**

```csharp
public class Socio : INotifyPropertyChanged
{
    bool vip;
    public bool Vip
    {
        get => vip;
        set { if (vip == value) return; vip = value; PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(Vip))); }
    }
    public event PropertyChangedEventHandler PropertyChanged;
}
// Cambiar VIP: seleccionado.Vip = !seleccionado.Vip;  (sin tocar la colección)
```

- **Fíjate:** «Hay cambios sin guardar» sigue haciendo falta: notificar a la pantalla no escribe en el disco.
- **Fuente verificada (2026-12-04):** Learn, Modos de enlace, [Modelos de vista y notificaciones de cambio de propiedad](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/binding-mode#viewmodels-and-property-change-notifications) (descargada, ancla comprobada: un único evento `PropertyChanged`; no hace falta lanzarlo si la propiedad nunca cambia; con `OneTime` no se adjunta el controlador). Ningún vídeo elegido lo muestra. Qué hace exactamente tu `CollectionView` de Windows con la selección al **sustituir** un elemento no está verificado: compruébalo en tu ventana.

## 6. Criterios de comprobación · Windows

En el HTML, **recargar la página = cerrar la app y volver a abrirla**. El «disco» es el almacenamiento del navegador, con claves propias del día. El carril lleva a **Simulador de archivos (solo HTML)**, que muestra el contenido de cada archivo y de las preferencias y permite borrar, vaciar o corromper `registros.json`.

| Acción | Resultado esperado |
|---|---|
| Abrir por primera vez | Socios: Ana Ruiz, Bruno Díaz (borde dorado y «Socio VIP») y Carla Gil. Registros vacío. Medias: «Media general: sin datos» y «sin datos» por socio. Datos: «Primera ejecución…», «Último guardado: nunca». El simulador dice «(no existe)»: abrir no escribe nada. |
| Añadir sin socio | Error rojo que pide el socio; no se añade nada. |
| Bruno Díaz, Slider a 8, notas «Rodaje» | «Ánimo: 8 / 10» y «6 / 200» mientras escribes. |
| Añadir registro | Fila «dd/MM/aaaa HH:mm · Bruno Díaz», «Ánimo 8 / 10», «Rodaje». El Picker sigue en Bruno; el Slider vuelve a 5. Datos: «Hay cambios sin guardar.» |
| Recargar sin Guardar | El registro se ha perdido; el Picker **recuerda** a Bruno Díaz (Preferences). |
| Añadir Ana 8 y Bruno 6; Carla: Cambiar VIP; Guardar | «Guardado: 3 socios y 2 registros en socios.json y registros.json.», «Sin cambios pendientes.», «Último guardado: dd/MM/aaaa HH:mm». En el simulador, `registros.json` sale con sangría y con `Id`/`SocioId`. |
| Recargar | Sin aviso. Carla sigue VIP; cada registro sigue con su socio; Datos: «Datos cargados: 3 socios y 2 registros.» |
| En MAUI: cierra la app, edita `registros.json` para dejar solo los ids 2 y 7, ábrela, añade y Guarda | El nuevo registro recibe el id 8 (máximo + 1), no 3. El simulador HTML no edita ids; ese caso lo comprueba `herramientas/prueba-dia6.js`. |
| Añadir otro registro y pulsar Cargar; Cancelar | El diálogo avisa de cambios sin guardar; al cancelar todo sigue igual y el archivo no cambia. |
| Cargar y aceptar | Vuelve lo guardado: «Datos cargados: …». |
| Simulador → Borrar datos guardados; Cargar | «No hay datos guardados todavía…»; lo que se ve no se borra. |
| Simulador → Corromper `registros.json`; Cargar | Error rojo «No se pudo cargar: registros.json no es JSON válido. Se conservan los datos actuales…»; nada cambia. Con Vaciar: «…está vacío…». |
| Recargar con `registros.json` corrupto | Diálogo «Datos no cargados»; la app arranca como la primera vez y sigue funcionando; Datos dice «Hay cambios sin guardar.» porque lo que ves no es lo guardado; ningún archivo se sobrescribe sin confirmar: Guardar pregunta «Guardar datos» y Cancelar deja los dos archivos como estaban. |
| Ana 8 y 5, Bruno 6 → Medias | «Media general: 6,3 / 10 (3 registros)», «Ana Ruiz: 6,5 / 10 (2 registros)», «Bruno Díaz: 6,0 / 10 (1 registro)», «Carla Gil: sin datos». |
| Desde cero (Simulador → Borrar datos guardados y recargar): añadir Ana Ruiz, ánimo 8, notas «Pista»; Exportar resumen; recargar; Leer resumen | «Resumen exportado en resumen.txt…»; tras recargar se lee el mismo texto («… · Ana Ruiz · ánimo 8 · Pista», «Media general: 8,0 / 10»). Leer sin haber exportado: «Todavía no has exportado el resumen…». |
| Tema oscuro de Windows | El borde VIP sigue dorado y el normal gris: el converter devuelve los mismos colores con los dos temas. |
| **Ampliación** · Ver con ampliaciones; seleccionar Carla Gil; Cambiar VIP | Carla pasa a borde dorado y «Socio VIP» **en la misma fila**, que sigue seleccionada sin código que la vuelva a elegir. Datos: «Hay cambios sin guardar.». Apagado, el objeto se sustituye y la fila se vuelve a crear (en el HTML se ve igual; la diferencia está en el código). En la fusión, Activar VIP desde la ficha deja la fila de la lista seleccionada. |
| Interruptor, A/B, días y recarga | Una ampliación (cuenta 1 y entrada «INotifyPropertyChanged» en «Ampliaciones de hoy»), en módulo y fusión. Módulo y fusión enlazados; los siete días enlazan. El hash conserva la pantalla al recargar. |
| `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Sin desbordamiento horizontal; a poca altura se desplaza la página interior hasta los últimos botones. Consola limpia y cero peticiones externas. |

**Sobre tu proyecto MAUI:**
- Busca la ruta real con un `Label` que muestre `AppDataDirectory`: en una app empaquetada de Windows puede no estar donde esperas.
- Comprueba que ningún `Average` ni `Max` se ejecuta sobre una lista vacía, que el `catch` es de `JsonException` y no deja las listas a medio asignar, y que solo los manejadores de evento son `async void`.

El HTML demuestra comportamientos: **no certifica** tu XAML ni ejecuta una app MAUI.

**Windows frente a Android:** en Android, `AppDataDirectory` es la carpeta de archivos de la app y las preferencias van a `SharedPreferences`; el límite de 8 KB por valor que cita Learn es el de Windows. Las pestañas del `TabBar` se dibujan abajo en Android; en Windows, compruébalo en tu ventana (ningún vídeo elegido lo muestra).

## 7. Fusión · opcional

[fusion.html](fusion.html) integra **D01 a D06 en una única app navegable**. Para construirla, crea **otro proyecto nuevo**; no arrastres los anteriores. Queda fuera de las dos horas.

- **Shell (D04–D05):** el mismo flyout, con **Club** (Socios y Alta), **Bienestar** (Registrar, Registros y, nueva, **Medias**), un `FlyoutItem` nuevo **Datos** (una sola página, sin pestañas), **Acerca del club** y el `MenuItem` Ayuda. La pila de Socios se conserva y cada `FlyoutItem` recuerda su pestaña.
- **Socios (D01–D04):** alta validada, lista con selección y doble toque, ficha por ruta `socio?id=`, edición modal con foto y borrado confirmado. Las filas tienen el **borde VIP del converter**.
- **Bienestar (D05):** formulario con sus límites, un registro por socio y día, filtros SearchBar + Picker y media de lo filtrado. Hoy, sin la ampliación `ProgressTo` de D05.
- **Persistencia (D06):** se carga al abrir y solo **Datos → Guardar** escribe `socios.json` y `registros.json` (con la foto: en MAUI guardas su ruta; el HTML guarda la imagen entera porque el navegador no tiene rutas de archivo). Preferences recuerda el **socio del filtro de Registros** y el último guardado.
- **Regla de identidad tras guardar:** el registro guarda solo `SocioId`. Renombrar y borrar con cascada se guardan juntos, sin huérfanos. Al cargar, el siguiente id sale del máximo, así que un alta posterior no repite ningún id cargado. Borrar al socio del filtro también borra esa preferencia, y al arrancar se borra si su socio no está en lo cargado (si no, la heredaría el siguiente socio con ese id).
- **Límite que conviene saber:** si borras el socio de id más alto y guardas, tras recargar su id puede volver a usarse. No rompe nada, porque sus registros y la preferencia ya se borraron. Si no lo quieres ni así, tendrías que guardar el contador, y no se pide.
- Cancelar un alta o una edición, filtrar o navegar no escriben en disco. Un fallo al cargar no borra ni los archivos ni lo que ya hay en pantalla.

Cada bloque de filas parte del estado que indica su primera fila; «Desde cero» = Simulador → Borrar datos guardados y recargar.

| Acción de integración | Resultado esperado |
|---|---|
| Abrir la fusión por primera vez → Datos | «Primera ejecución…»; Club sin socios. |
| Club → Cargar ejemplos; alta de Lucía Mora; registrar a Lucía (ánimo 9, «Pista»); Datos → Guardar | «Guardado: 3 socios y 4 registros…». |
| Recargar; Bienestar → Registros, filtrar Lucía Mora | Cuatro registros en total; el de Lucía sigue siendo suyo («Pista»). |
| Alta de Pepe Gil y abrir su ficha | «Parámetro recibido: id = 4»: no se reutiliza ningún id. |
| Desde cero: Club → Cargar ejemplos; Bienestar → Registros, filtro Ana Ruiz; Datos → Guardar; recargar | El filtro vuelve en Ana Ruiz (Preferences) con sus dos registros. |
| Renombrarla a Ana Prado en la ficha; borrar a Bruno Díaz; Guardar; recargar | Solo Ana Prado, con sus dos registros; ningún registro de Bruno; el filtro muestra Ana Prado. |
| Borrar a Ana Prado sin Guardar | El filtro y su preferencia se limpian; el archivo aún la tiene hasta que pulses Guardar. |
| Desde cero: Cargar ejemplos y Guardar; Simulador → Corromper `registros.json`; recargar | Diálogo de aviso, Club vacío, los dos archivos intactos. Con datos en pantalla, Datos → Cargar → «Sí, cargar» da el error rojo y no borra nada. |
| Desde cero: Cargar ejemplos y Guardar; después, borrador en Alta, edición modal cancelada, borrado cancelado, notas sin guardar y filtro de texto; Datos | «Sin cambios pendientes.»; los archivos no cambian; al recargar solo están Ana Ruiz y Bruno Díaz. |
| Bienestar → Medias con los ejemplos | «Media general: 6,3 / 10 (3 registros)», Ana 6,5 (2) y Bruno 6,0 (1). |
| Ficha de Bruno, Datos, volver a Club; tema oscuro | Sigue la ficha de Bruno (id = 2); el borde VIP sigue dorado. |
