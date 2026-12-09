# Día 9 · Mi Diario de Bienestar

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Práctica 05 de clase](../../../../practicas/05-diario-bienestar/README.md) · [Mapa del día](../../MAPA-VIDEOS.md#día-9--mi-diario-de-bienestar-práctica-completa-de-clase)

## 1. Objetivo y qué aprenderás

**Enunciado.** Rehaces de principio a fin la actividad 5 de clase: un diario personal con menú lateral y cuatro páginas. Inicio saluda por su nombre al usuario del sistema; Registro diario guarda la fecha, cómo te sientes, la actividad física de 0 a 10 con su barra y la energía de 1 a 5; Estadísticas calcula las medias entre dos fechas; y Registros lista todo, del más reciente al más antiguo, y borra con confirmación. Los registros siguen ahí al cerrar la app.

Es una **práctica completa e independiente**: no es el registro de bienestar del club (D05–D06) ni lo continúa, aunque usa controles parecidos. Crea un proyecto MAUI **nuevo, desde cero**, y escribe tú el código. La referencia de pantallas y comportamientos es [modulo.html](modulo.html). La solución del profesor está en la [práctica 05](../../../../practicas/05-diario-bienestar/README.md) para entender el ejercicio, **no** para copiarla.

Practicarás: Flyout de Shell con `FlyoutItem`, `Environment.UserName`, `Border` (el `Frame` que sugiere el PDF está obsoleto), `DatePicker`, `Editor`, `Slider` enlazado en tiempo real a una `ProgressBar`, `Stepper`, persistencia de una lista con `System.Text.Json` y `Preferences`, `OnAppearing`, LINQ (`Where`, `Average`, `OrderByDescending`) y un botón dentro de cada fila de un `CollectionView` con confirmación.

**Duración estimada: 3 h 16 min, en dos sesiones.** No cabe en dos horas sin recortar requisitos, así que se divide (sección 4):

| Sesión | Vídeos | Construcción | Comprobación | Total |
|---|---|---|---|---|
| 1 · Proyecto, Flyout, Inicio y Registro con persistencia | 28 min 6 s | 85 min | 5 min | ≈ 1 h 58 min |
| 2 · Estadísticas y Registros | 13 min 8 s | 50 min | 15 min | ≈ 1 h 18 min |
| **Total** | **41 min 14 s** | **135 min** | **20 min** | **≈ 3 h 16 min** |

Los minutos de construcción son una estimación razonada, no una construcción nativa cronometrada. Si una fase se alarga, no recortes requisitos: termina la fase en la sesión siguiente.

**Cómo leer este taller.** Distingue siempre tres cosas:

- **Requisito de clase (R1–R20):** sale del PDF del aula. Es lo que hay que hacer.
- **Decisión del taller (DT1–DT8):** el enunciado no lo fija; el módulo HTML necesita un comportamiento concreto y aquí se explica cuál y por qué. Puedes resolverlo de otra forma razonable.
- **Ayuda del simulador HTML:** solo existe en la página (pantalla «Simulador de Preferences»). No se programa en MAUI.
- **Ampliación opcional (sección 5):** fuera del enunciado; se ve con «Ver con ampliaciones».

## 2. Vídeos

### Principales · repaso dirigido por sesión

Todos los tramos ya estaban verificados con subtítulos en [MAPA-VIDEOS.md](../../MAPA-VIDEOS.md) (bloques B1/B2); **no se han vuelto a ver para este taller**. Muchos los viste en D04–D06: velos a 1,25× y fíjate solo en lo que pide la columna «Para qué te sirve». Sáltate los ViewModel; en clase todo va en code-behind.

**Sesión 1** · 1686 s = 28 min 6 s

| Vídeo | Tramo | Qué explica | Para qué te sirve |
|---|---|---|---|
| El Camino Dev · Jerarquía en Shell (parte 2) | [06:45–09:52](https://www.youtube.com/watch?v=a4x-z6xDmiA&t=405s) | `FlyoutItem` agrupando `ShellContent`. Demo en Android. | Menú lateral con las cuatro páginas (R1). |
| Humberto Jaimes · 27 Navegación flotante | [02:52–04:17](https://www.youtube.com/watch?v=7lpka8iEj0Q&t=172s) | `FlyoutItem` con título e icono. | Títulos e iconos del menú (R1). |
| 016 · Image | [04:10–05:12](https://www.youtube.com/watch?v=SVeZV1mexW8&t=250s) | `Source` de una imagen local y su tamaño. | Ilustración de Inicio (R4). |
| 031 · DatePicker | [10:21–12:07](https://www.youtube.com/watch?v=zzTpSE_EMYg&t=621s) | `MinimumDate`, `MaximumDate` y `Format`. | Fecha del registro y rango de Estadísticas (R5, R13). |
| 036 · Editor | [04:23–06:49](https://www.youtube.com/watch?v=GUcbzrhajE0&t=263s) | Primeras propiedades del Editor. `Placeholder` está en Learn. | «¿Cómo te sientes hoy?» (R6). |
| 032 · Slider | [05:45–07:09](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=345s) | `Maximum`, `Minimum` y `Value`. | Actividad 0–10 (R7). |
| 032 · Slider | [08:51–12:13](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=531s) | `ValueChanged` y `e.NewValue`. | Barra en tiempo real (R8). |
| 039 · ProgressBar | [06:03–08:10](https://www.youtube.com/watch?v=7HQlTZD4wzs&t=363s) | `Progress` de 0 a 1 y `ProgressColor`. | Barra del registro y las dos de Estadísticas (R8, R15). |
| 033 · Stepper | [04:43–07:14](https://www.youtube.com/watch?v=iZnRRncsnDw&t=283s) | El Stepper y el `Label` que muestra su valor. | Energía 1–5 (R9). |
| 033 · Stepper | [08:17–10:44](https://www.youtube.com/watch?v=iZnRRncsnDw&t=497s) | Manejador de `ValueChanged`. | Mostrar la energía elegida. |
| Humberto Jaimes · 37 Opciones de almacenamiento | [02:48–09:17](https://www.youtube.com/watch?v=HwI68ks4DYA&t=168s) | `Preferences.Get`/`Set` y `JsonSerializer.Serialize`/`Deserialize`. | Guardar y leer la lista de registros (R10, R20). |

**Sesión 2** · 788 s = 13 min 8 s

| Vídeo | Tramo | Qué explica | Para qué te sirve |
|---|---|---|---|
| ImEdDev · LINQ en C# desde cero | [00:00–02:49](https://www.youtube.com/watch?v=i1ZCktoYPwY&t=0s) | `Where`, `OrderBy`, `Any`, `Count` y `ToList`. | Filtrar por rango (R14) y ordenar la lista (R18). |
| Felipe Gavilán · LINQ: min, max y average | [00:55–02:46](https://www.youtube.com/watch?v=JNeFB_2YHrc&t=55s) | `Average` con lambda sobre objetos. No muestra la lista vacía. | Promedios (R15) y su caso vacío (R16). |
| 049 · CollectionView: datos | [04:55–10:37](https://www.youtube.com/watch?v=EkZQGksptiA&t=295s) | `ItemsSource` y `DataTemplate`. **No copies** el `ScrollView` que envuelve la lista. | Lista de registros (R17). |
| 058 · Ventanas emergentes | [08:21–11:07](https://www.youtube.com/watch?v=HfZaDlETahs&t=501s) | `DisplayAlert` con dos botones que devuelve `bool`. | Confirmar antes de borrar (R19). |

Suma: 1686 s + 788 s = **2474 s = 41 min 14 s**.

### Complementarios · opcionales, fuera de la estimación

| Vídeo | Tramo | Para qué |
|---|---|---|
| 018 · Border | [02:55–07:07](https://www.youtube.com/watch?v=K22rfMupMdw&t=175s) | Recuadro con estilo que sustituye al `Frame` del PDF. Ya lo usaste en D02. |
| 031 · DatePicker | [14:54–17:17](https://www.youtube.com/watch?v=zzTpSE_EMYg&t=894s) | Evento `DateSelected`, si quieres recalcular al cambiar la fecha (no lo pide el PDF). |
| 032 · Slider | [13:14–15:03](https://www.youtube.com/watch?v=fd6h1x-SoBI&t=794s) | El valor en un `Label` con `x:Reference`, sin manejador. |
| 094 · StringFormat | [02:55–04:39](https://www.youtube.com/watch?v=ep2Uqes7Ico&t=175s) | Fecha `dd/MM/yyyy` dentro del binding de cada fila. |
| BitByStep · JSON con System.Text.Json | [00:41–03:30](https://www.youtube.com/watch?v=zdO1tsypWts&t=41s) | `Deserialize<List<T>>` con `?? []` cuando no hay nada guardado. |

**Huecos sin vídeo verificado** (usa Learn, sección 3): `Environment.UserName`, `OnAppearing` y obtener el registro de la fila desde el botón pulsado.

## 3. Temario y documentación oficial

### Días anteriores · apartados que reutilizas

| Necesitas | Repasa |
|---|---|
| Flyout de Shell | [D04 · Proyecto y pantallas](../D04-navegacion/README.md#proyecto-y-pantallas) |
| DatePicker, Slider, Stepper, Editor, ProgressBar y `Average` con lista vacía | [D05 · Lógica C#](../D05-registro-bienestar/README.md#lógica-c--escríbela-tú) · [D05 · Learn](../D05-registro-bienestar/README.md#microsoft-learn--apartados-y-miembros) |
| JSON en `Preferences` y su límite | [D06 · Qué va en archivo y qué en Preferences](../D06-persistencia/README.md#qué-va-en-archivo-y-qué-en-preferences) |
| `Border` en lugar de `Frame` | [D02 · Apariencia y recursos](../D02-ficha-estilo/README.md#apariencia-y-recursos) |
| Confirmación con `DisplayAlert` y una conexión por evento | [D01 · Eventos](../D01-alta-socios/README.md#eventos--una-conexión-por-evento) |

### Bóveda y prácticas · solo lectura

| Nota | Uso |
|---|---|
| [Actividad 5 · Mi Diario de Bienestar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 5 - Mi Diario de Bienestar.md#qué-se-pide>) | «Qué se pide», «Guía visual del bloque» (cómo viaja un registro) y [«Lectura crítica de la solución del profesor»](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 5 - Mi Diario de Bienestar.md#lectura-crítica-de-la-solución-del-profesor>). |
| [Shell con Flyout](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell con Flyout.md>) | `FlyoutItem` en `AppShell.xaml`. |
| [DatePicker](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - DatePicker.md>) · [Editor](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Editor.md>) · [Slider](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Slider.md>) · [Stepper](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Stepper.md>) · [ProgressBar](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - ProgressBar.md>) | Propiedades y eventos de los controles del registro. |
| [Border](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Border.md>) · [CollectionView](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - CollectionView.md>) | Recuadros de Inicio y Estadísticas; lista de registros. |
| [Archivos y JSON](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Persistencia/DI - Archivos y JSON.md>) · [Paso a paso JSON](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/Persistencia/DI - Paso a paso JSON.md>) | Serializar la lista y deserializarla. |
| [Consultas con LINQ](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/CSharp desde Cero/DI - CSharp desde Cero - 13 - Consultas con LINQ.md>) | `Where`, `OrderByDescending`, `Average`. |
| Práctica | [Práctica 05 · resumen del enunciado](../../../../practicas/05-diario-bienestar/README.md). PDF original en `autoestudio/MASTER/fuentes/DI/aula-virtual/Actividades/Enunciados/Actividad 5 - …/Archivos/`. |

**De la solución del profesor, entiende pero no copies:** el manejador del Slider conectado en XAML **y** con `+=` (se ejecuta dos veces), `DisplayAlert` sin `await` al guardar, el `ListView` metido en un `ScrollView` (Learn lo desaconseja) y `Frame` (obsoleto en .NET MAUI 9). Ojo también con borrar: `Remove` compara referencias, así que el registro debe salir de la **misma lista** que muestras, no de una deserializada de nuevo (nota de la bóveda, «Guía visual del bloque»).

### Microsoft Learn · apartados y miembros

Enlaces comprobados el 2026-12-09 (página y ancla).

| Elemento | Apartados | Qué localizar |
|---|---|---|
| Flyout | [Elementos del flyout](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/flyout#flyout-items) | `FlyoutItem`, `Title`, `Icon`, `ShellContent`. |
| Usuario del sistema | [Environment.UserName](https://learn.microsoft.com/es-es/dotnet/api/system.environment.username) | «Obtiene el nombre de usuario de la persona asociada al subproceso actual». En Android no es el nombre de una persona. |
| Recuadro | [Crear un Border](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/border#create-a-border) · [Frame](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/frame) | Learn: «El control Frame se marca como obsoleto en .NET MAUI 9 […] El control Border debe usarse en su lugar». |
| Imagen | [Mostrar una imagen](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/images/images#display-an-image) | Imagen en `Resources/Images`, `Source`. |
| Fecha | [Crear un DatePicker](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/datepicker#create-a-datepicker) · [AddDays](https://learn.microsoft.com/es-es/dotnet/api/system.datetime.adddays) | `Date`, `Format`; `DateTime.Today.AddDays(-7)`. En .NET 10 `Date` es `DateTime?`. |
| Registro | [Editor](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/editor#create-an-editor) · [Slider](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/slider#create-a-slider) · [Stepper](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/stepper#create-a-stepper) · [ProgressBar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/progressbar#create-a-progressbar) | `Placeholder`; `Maximum` antes que `Minimum`, `ValueChanged`; `Minimum="1"` con `Maximum="5"`; `Progress` de 0 a 1, `ProgressColor`. |
| Persistencia | [Guardar preferencias](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#set-preferences) · [Leer preferencias](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#get-preferences) · [Diferencias por plataforma](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/preferences#platform-differences) · [Serializar](https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/how-to#serialization-examples) · [Deserializar](https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/deserialization) | `Preferences.Set`/`Get` con valor por defecto; en Windows empaquetado cada valor admite como máximo 8 KB; `JsonSerializer.Serialize`/`Deserialize<List<RegistroDiario>>`. |
| Ciclo de la página | [Page.OnAppearing](https://learn.microsoft.com/es-es/dotnet/api/microsoft.maui.controls.page.onappearing) | Cargar los registros y fijar el rango cada vez que se entra. |
| Medias | [Enumerable.Average](https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.average) | Lanza `InvalidOperationException` si la secuencia está vacía: compruébalo antes. |
| Lista | [Apariencia de los elementos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/populate-data#define-item-appearance) · [EmptyView](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/emptyview#display-a-string-when-data-is-unavailable) · [Formato de cadena](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/string-formatting) · [ScrollView](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/scrollview) | `DataTemplate` con un `Button`; `StringFormat='{0:dd/MM/yyyy}'`; no anidar un `CollectionView` dentro de un `ScrollView`. |
| Confirmación | [Mostrar una alerta](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pop-ups#display-an-alert) | `DisplayAlert(título, mensaje, aceptar, cancelar)` devuelve `bool` (en .NET 10, `DisplayAlertAsync`). |

## 4. Tarea · requisitos y guía por fases

### Requisitos de clase

**Fuente:** PDF «Aplicación Mi Diario de Bienestar» (8 páginas). «Sugerido» o «recomendado» = el PDF lo propone, no lo exige.

| Id | Página | Requisito | Origen | Vídeo · teoría |
|---|---|---|---|---|
| R1 | General | Menú lateral desplegable (Flyout) para navegar entre las cuatro páginas, definido con `FlyoutItem` en `AppShell.xaml`. | Texto + notas técnicas | Camino Dev · Humberto 27 |
| R2 | Inicio | Saludo personalizado con el nombre del usuario del sistema (ejemplo «¡Bienvenido, María!»), obtenido con `Environment.UserName`; **no** se pide al usuario. | Texto | Learn |
| R3 | Inicio | Mensaje motivacional e instrucciones de uso. | Texto | — |
| R4 | Inicio | Controles sugeridos: recuadro con estilo para saludo e instrucciones (`Frame`; hoy, `Border`), `Image` con una ilustración o logo y `Label` para los textos. | Texto (**sugerido**) | 016 · 018 |
| R5 | Registro | `DatePicker` para la fecha: por defecto hoy, permite días pasados. | Texto | 031 |
| R6 | Registro | `Editor` multilínea: «¿Cómo te sientes hoy?». | Texto | 036 |
| R7 | Registro | `Slider` de actividad física de 0 a 10. | Texto | 032 |
| R8 | Registro | `ProgressBar` que muestra la actividad y se actualiza en tiempo real al mover el Slider. | Texto | 032 · 039 |
| R9 | Registro | `Stepper` de energía de 1 a 5. | Texto | 033 |
| R10 | Registro | Botón «Guardar Registro»: el registro se guarda de forma persistente (recomendado: JSON + `Preferences`). | Texto (**recomendado**) + notas técnicas | Humberto 37 |
| R11 | Estadísticas | Dos `DatePicker`, Desde y Hasta. | Texto | 031 |
| R12 | Estadísticas | Botón «Calcular Estadísticas» que recalcula tras cambiar las fechas. | Texto | — |
| R13 | Estadísticas | Al entrar (`OnAppearing`): cargar los registros guardados, poner Desde = hoy − 7 días y Hasta = hoy, y calcular y mostrar los datos automáticamente. | Texto | Learn |
| R14 | Estadísticas | Al calcular: filtrar con `Where` los registros cuya fecha está dentro del rango. | Texto | ImEdDev |
| R15 | Estadísticas | Dos `Label` con las medias (`Average`; ejemplo «Promedio actividad física: 5.0») y dos `ProgressBar`: roja = actividad / 10, azul = energía / 5. Resultados dentro de un recuadro destacado (`Frame`). | Texto | Gavilán · 039 |
| R16 | Estadísticas | Sin registros en el rango: «Sin datos» en los dos `Label` y las barras a 0. | Texto | D05 |
| R17 | Registros | `CollectionView` (o `ListView`) con el historial completo. | Texto | 049 |
| R18 | Registros | Ordenados por fecha, del más reciente al más antiguo. | Texto | ImEdDev |
| R19 | Registros | Un botón en cada registro para eliminarlo; antes de borrar, `DisplayAlert` pide confirmación. | Texto | 058 |
| R20 | Modelo | Clase `RegistroDiario` con `Fecha` (`DateTime`), `Nota` (`string`), `NivelActividad` (`int`) y `NivelEnergia` (`int`); lista serializada con `System.Text.Json` y guardada con `Preferences.Set`/`Get`. | Notas técnicas | Humberto 37 |

**Nota del PDF sobre Windows:** si al pasar el ratón por encima del `DatePicker` desaparece el texto, es un fallo visual conocido de MAUI en Windows; el control sigue funcionando.

### Decisiones del taller · el enunciado no las fija

| Id | Decisión del módulo HTML | Por qué · alternativa válida |
|---|---|---|
| DT1 | Página de lista llamada **Registros** en el menú (el PDF la llama `RegistrosPage`; la solución de clase, `ListaRegistrosPage`). | Es el nombre del enunciado. |
| DT2 | Registro muestra el valor elegido junto al Slider («Actividad física: N / 10») y al Stepper («Nivel de energía: N»). Valores iniciales: actividad 0, energía 1. | Sin un `Label` no se ve qué energía has elegido. 0 y 1 son los mínimos del PDF. |
| DT3 | La actividad se guarda como entero: el valor del Slider se redondea. | `NivelActividad` es `int` y el Slider de MAUI es continuo. |
| DT4 | La nota puede quedar vacía; varios registros el mismo día están permitidos. Fechas futuras: no se bloquean. | El PDF no pone validaciones. Un `MaximumDate` de hoy sería razonable, pero no se pide. |
| DT5 | Tras guardar: «Registro guardado · Registro del dd/MM/aaaa guardado.» y el formulario vuelve a hoy, nota vacía, actividad 0 y energía 1. | El PDF no dice qué pasa después; sin aviso no se sabe que se guardó. |
| DT6 | Las medias se muestran con un decimal y coma (configuración en español: `5,0`); el ejemplo del PDF usa punto. | `ToString("F1")` sigue la cultura del sistema. |
| DT7 | Rango con Desde posterior a Hasta: no hay registros, así que «Sin datos». | El PDF no lo valida; la sección 5 propone avisarlo. |
| DT8 | Registros sin elementos: «Todavía no hay registros.» (`EmptyView`). Cada fila: fecha, nota (o «Sin nota»), actividad y energía, y el botón «Eliminar». | Evita una página en blanco. |

### Ayudas del simulador HTML · no se programan

- Pantalla **Simulador de Preferences (solo HTML)**: cambia el nombre que devolvería `Environment.UserName` (el navegador no puede leerlo), enseña el JSON guardado en la clave `registrosDiarios`, carga cinco registros de ejemplo repartidos en las últimas tres semanas o borra todas las preferencias.
- **Recargar la página = cerrar y volver a abrir la app.** Los registros guardados siguen ahí.

### Guía por fases

**Sesión 1 · proyecto, Flyout, Inicio y Registro (85 min de construcción)**

| Min | Fase | Resultado comprobable |
|---|---|---|
| 0–10 | **F1 · Proyecto y menú.** Proyecto MAUI nuevo; cuatro `ContentPage` vacías; `AppShell` con cuatro `FlyoutItem` (Inicio, Registro diario, Estadísticas, Registros). | El menú lateral abre las cuatro páginas (R1). |
| 10–20 | **F2 · Modelo y almacén.** Clase `RegistroDiario` (R20); dos métodos compartidos: cargar (leer la cadena de `Preferences` con valor por defecto y deserializar; si no hay nada, lista vacía) y guardar (serializar la lista y `Preferences.Set` con una clave fija). | Compila; cargar sin nada guardado devuelve una lista vacía. |
| 20–35 | **F3 · Inicio.** `Border` con el saludo (`Environment.UserName`, R2), un mensaje motivacional y las instrucciones; una `Image` propia. | Ves tu usuario de Windows en el saludo (R2–R4). |
| 35–65 | **F4 · Registro: interfaz.** `DatePicker` con hoy (R5), `Editor` con placeholder (R6), `Slider` 0–10 (`Maximum` antes que `Minimum`) y su `Label`, `ProgressBar` que se actualiza en `ValueChanged` con `valor / 10` (R7, R8), `Stepper` 1–5 y su `Label` (R9). Un manejador por evento, conectado **una** vez. | Mover el Slider llena la barra a la vez (R8). |
| 65–85 | **F5 · Guardar.** Crear un `RegistroDiario` nuevo con los cuatro valores, cargar la lista, añadirlo, guardar; `await DisplayAlert`; reiniciar el formulario (DT5). Cerrar y abrir la app. | El registro sobrevive al reinicio (R10). |

**Sesión 2 · Estadísticas y Registros (50 min de construcción + 15 de comprobación)**

| Min | Fase | Resultado comprobable |
|---|---|---|
| 0–25 | **F6 · Estadísticas.** Dos `DatePicker`, botón y un `Border` con dos `Label` y dos `ProgressBar` (roja y azul). En `OnAppearing`: cargar, poner el rango de la última semana y calcular. Un único método de cálculo: `Where` por `Fecha.Date` entre Desde y Hasta (incluidos); si hay elementos, `Average` de cada nivel, `F1` y barras `/ 10` y `/ 5`; si no, «Sin datos» y 0 **sin llamar a `Average`**. | Valores de la sección 6 (R11–R16). |
| 25–50 | **F7 · Registros.** `CollectionView` (dentro de un `Grid`, no de un `ScrollView`) con `EmptyView` y plantilla con fecha, nota, niveles y un `Button` «Eliminar»; en `OnAppearing`, cargar y `OrderByDescending(r => r.Fecha)`. Al pulsar Eliminar: obtener el registro de la fila (`BindingContext` del botón o `CommandParameter="{Binding .}"`), confirmar con `DisplayAlert`, quitarlo **de la misma lista**, guardar y refrescar. | Borrar con confirmación y que no vuelva al reabrir (R17–R19). |
| +15 | **Comprobación.** Recorre la sección 6 en Windows. | Todos los criterios ★ en verde. |

### Lógica C# · pistas, no solución

- **Una clave, una lista:** las tres páginas que usan registros leen y escriben la misma clave de `Preferences`. Cada una carga en `OnAppearing`, porque otra página pudo cambiarla.
- **Comparar fechas:** usa `.Date` en los dos lados; si no, un registro de hoy a las 10:00 puede quedar fuera de un Hasta de hoy a las 00:00.
- **Barra del registro:** `Progress = e.NewValue / 10`. Para el valor guardado, `(int)Math.Round(slider.Value)`.
- **Medias:** `Average` devuelve `double`; divide entre `10.0` y `5.0`.
- **Borrar bien:** si vuelves a deserializar dentro del manejador, el objeto de la fila ya no está en esa lista nueva y `Remove` devuelve `false` sin borrar nada.

## 5. Ampliaciones opcionales

No forman parte del enunciado ni de la estimación. En el HTML solo se ven con **Ver con ampliaciones**.

### Rango de fechas válido

- **Qué es:** antes de calcular, comprobar que Desde no es posterior a Hasta. Si lo es, se muestra un `Label` rojo («La fecha Desde no puede ser posterior a Hasta.») y no se calcula: los resultados anteriores no cambian.
- **Dónde:** Estadísticas, al pulsar «Calcular Estadísticas». En el HTML, con el interruptor encendido, aparece la etiqueta **Ampliación: rango de fechas válido**.
- **Por qué es mejor:** con el rango al revés el enunciado muestra «Sin datos», que parece un diario vacío; el aviso dice qué está mal.
- **Documentación:** [Crear un DatePicker](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/datepicker#create-a-datepicker) (`Date`). Sin vídeo: es una comparación de dos `DateTime`.

Fragmento clave:

```csharp
if (desde.Date > hasta.Date) { ErrorRango.Text = "La fecha Desde no puede ser posterior a Hasta."; return; }
```

### Archivo en lugar de `Preferences` (solo en MAUI)

Learn avisa de que en Windows empaquetado cada valor de `Preferences` admite como máximo 8 KB: un diario que crece acabará superándolo. Guardar el mismo JSON en un archivo de `FileSystem.AppDataDirectory` lo evita ([D06 · Qué va en archivo y qué en Preferences](../D06-persistencia/README.md#qué-va-en-archivo-y-qué-en-preferences)). El PDF recomienda `Preferences`: para el ejercicio de clase, quédate con eso.

## 6. Criterios de aceptación · Windows

★ = imprescindible. Recorre primero el HTML para ver el resultado y después tu app. Los valores numéricos usan los registros de ejemplo del Simulador.

| Acción | Resultado esperado |
|---|---|
| ★ Abrir la app | Página Inicio con el menú lateral (Inicio, Registro diario, Estadísticas, Registros); saludo «¡Bienvenido, *tu usuario*!» sin pedir nada, mensaje motivacional, instrucciones e imagen. En el HTML, «María» o el nombre puesto en el Simulador. |
| ★ Registro diario | Fecha de hoy, Editor vacío con «¿Cómo te sientes hoy?», «Actividad física: 0 / 10» con la barra vacía, «Nivel de energía: 1». |
| ★ Mover el Slider a 7 | «Actividad física: 7 / 10» y la barra al 70 % **mientras se mueve**. |
| ★ Stepper: − en 1; + cuatro veces; + otra vez | Se queda en 1; llega a 5; se queda en 5. |
| ★ Elegir una fecha pasada, escribir una nota y pulsar Guardar Registro | «Registro guardado · Registro del dd/MM/aaaa guardado.»; el formulario vuelve a hoy, nota vacía, 0 y 1 (DT5). |
| ★ Cerrar y abrir la app (en el HTML, recargar) y abrir Registros | El registro sigue ahí (R10). |
| Simulador → Cargar registros de ejemplo; Registros | Cinco registros, del más reciente (hoy) al más antiguo (hace 20 días). |
| ★ Estadísticas | Desde = hoy − 7 días, Hasta = hoy; «Promedio actividad física: 5,7» con la barra roja al 57 % y «Promedio energía: 3,7» con la azul al 73 % (tres registros en la semana). |
| ★ Desde = hoy − 30 días y Calcular | Cinco registros: «Promedio actividad física: 5,6» (56 %) y «Promedio energía: 3,4» (68 %). |
| ★ Desde = Hasta = un día sin registros y Calcular | «Promedio actividad física: Sin datos», «Promedio energía: Sin datos» y las dos barras a 0; la app no falla. |
| Salir de Estadísticas y volver | El rango vuelve a la última semana y se recalcula solo (R13). |
| ★ Registros → Eliminar en una fila → «No» | Pregunta de confirmación; con «No», el registro sigue. |
| ★ Eliminar → «Sí»; recargar | Desaparece y no vuelve tras reabrir (R19). |
| Simulador → Borrar todas las preferencias; recargar; Registros y Estadísticas | «Todavía no hay registros.»; Estadísticas, «Sin datos» y barras a 0. |
| Interruptor de ampliaciones · Desde posterior a Hasta | Apagado: «Sin datos» (DT7). Encendido: etiqueta **Ampliación: rango de fechas válido** y aviso rojo; los resultados no cambian. |
| HTML: `file://`, sin conexión, 1920×1080, 1280×800 y 900×700 | Sin desbordamiento horizontal; consola limpia y cero peticiones externas; los nueve días de la franja enlazan. |

**Sobre tu proyecto MAUI:** el HTML demuestra comportamientos, **no certifica** tu XAML ni ejecuta una app MAUI. Revisa tú que cada evento se conecta una sola vez, que `Average` nunca se llama sobre una lista vacía, que `Progress` recibe valores entre 0 y 1 y que borrar quita el objeto de la lista que muestras.

**Windows frente a Android:** en Windows el Flyout de Shell se ve como panel lateral que se puede plegar con el botón de hamburguesa (el HTML lo imita); en Android se abre deslizando desde el borde. `Environment.UserName` solo tiene sentido en escritorio. Ninguna app nativa se ha ejecutado para este taller.

## 7. Fusión · no aplica

Este día **no tiene fusión** (el botón «B · Fusión» aparece tachado): es la práctica 5 completa, independiente del club. La app completa de la semana sigue siendo la [fusión del día 7](../D07-simulacro/fusion.html). Junto con la [tienda del día 8](../D08-tienda/README.md), cubre las dos actividades que el examen previsto mezcla (DISEÑO.md).
