# Día 1 · Alta de socios

[MASTER](../../README.md) · [Referencia interactiva: modulo.html](modulo.html) · [Mapa de vídeos](../../MAPA-VIDEOS.md#día-1--formulario-de-alta--objeto-eventos)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy construyes la primera pantalla de la app del club deportivo: el alta de socios. El usuario escribe el nombre y la edad, ve cuántos caracteres lleva y pulsa «Dar de alta». Si falta el nombre o la edad no es un número entre 16 y 99, la app lo explica sin borrar lo escrito; si todo es correcto, pide confirmación, crea el socio y muestra el resumen del último alta y el total de la sesión.

Construir desde cero una página de **alta de socios de un club deportivo**: leer dos `Entry`, validar, pedir confirmación y crear un objeto `Socio`. El resumen debe salir del objeto creado, no ser una copia en vivo de los campos.

Al terminar podrás explicar:
- Qué hacen `MauiProgram`, `App`, `AppShell`, la página XAML y su code-behind; cómo se unen con `x:Class` e `InitializeComponent()`.
- Cuándo usar un `Grid`, un `VerticalStackLayout` y un `HorizontalStackLayout`.
- Qué diferencia hay entre `Clicked` conectado en XAML y suscrito con `+=` después de `InitializeComponent()`.
- Por qué `Keyboard="Numeric"` no sustituye a `int.TryParse`, ni convertir un texto equivale a comprobar su rango.
- Qué cambia con `TextChanged`, qué ocurre con `Completed` y por qué hay que esperar la respuesta de una alerta.

**Tiempo obligatorio:** 39 min 25 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 59 min 25 s**. La franja del marco redondea el vídeo a 39,5 min. Presupone Visual Studio y la carga de trabajo MAUI instalados; instalar o reparar el entorno queda fuera de esta mañana.

## 2. Vídeos

### Principales · solo estos tramos

Todos son del curso **Programar Es Vivir**, en castellano. Los enlaces abren el comienzo de cada tramo; detén el vídeo en el minuto final. Tramos heredados del mapa, verificados con subtítulos en B1; no se ha vuelto a verificar su imagen ni descargado nuevas transcripciones en B4.

| Vídeo | Tramos enlazados | Qué mirar y dónde lo hace |
|---|---|---|
| 004 · Qué es XAML | [03:36–06:04](https://www.youtube.com/watch?v=dFNTZgG4nEg&t=216s) · [06:47–08:47](https://www.youtube.com/watch?v=dFNTZgG4nEg&t=407s) | En las diapositivas: raíz única, cierre de etiquetas, mayúsculas y atributos; después, separación entre XAML y C#. |
| 005 · ContentPage | [07:05–09:54](https://www.youtube.com/watch?v=haws0yvIGVg&t=425s) | La página admite un solo hijo: el layout agrupa los controles. **No veas la creación del proyecto con .NET 6**; usa la plantilla de tu SDK. |
| 010 · StackLayout | [03:13–07:28](https://www.youtube.com/watch?v=CdsqflXkN2Q&t=193s) · [10:41–14:12](https://www.youtube.com/watch?v=CdsqflXkN2Q&t=641s) | En XAML: distinguir margen exterior de espaciado entre hijos; probar `Start`, `Center`, `End` y `Fill`. No copies el `Frame` del resto del vídeo. |
| 012 · Grid | [03:53–06:40](https://www.youtube.com/watch?v=3320JCk2Kis&t=233s) · [12:41–15:30](https://www.youtube.com/watch?v=3320JCk2Kis&t=761s) · [21:23–22:04](https://www.youtube.com/watch?v=3320JCk2Kis&t=1283s) | Definir filas/columnas antes de colocar controles; índices desde 0, `Auto`, `*`, `Grid.Row`, `Grid.Column`, `Grid.ColumnSpan`, `RowSpacing` y `ColumnSpacing`. La sintaxis abreviada queda fuera del visionado. |
| 013 · Vertical/HorizontalStackLayout | [00:50–02:31](https://www.youtube.com/watch?v=LITI7KNDky4&t=50s) · [06:00–07:21](https://www.youtube.com/watch?v=LITI7KNDky4&t=360s) | Elegir la variante especializada para cada dirección; anidar una fila de botones en una pila vertical. |
| 024 · Button | [11:20–12:22](https://www.youtube.com/watch?v=I0HMMEXR9os&t=680s) · [14:06–15:09](https://www.youtube.com/watch?v=I0HMMEXR9os&t=846s) · [17:37–18:18](https://www.youtube.com/watch?v=I0HMMEXR9os&t=1057s) | `IsEnabled` y `Clicked` en XAML; acceso a un `Label` por `x:Name` desde el manejador; `async` cuando aparece `await`. **No hace falta quitar `private`**. No sigas hacia Command, MVVM, Dispatcher o temporizadores. |
| 037 · Entry | [03:57–07:04](https://www.youtube.com/watch?v=zYqIYxebjoU&t=237s) · [07:46–08:48](https://www.youtube.com/watch?v=zYqIYxebjoU&t=466s) · [10:15–11:18](https://www.youtube.com/watch?v=zYqIYxebjoU&t=615s) · [11:38–12:40](https://www.youtube.com/watch?v=zYqIYxebjoU&t=698s) · [21:15–22:07](https://www.youtube.com/watch?v=zYqIYxebjoU&t=1275s) | En XAML: `x:Name`, `Placeholder`, `MaxLength`, `Keyboard`, `TextChanged` y `Completed`; en C#: `e.NewTextValue`. Reconoce `TextTransform`, `ClearButtonVisibility` e `IsPassword`, pero no son requisitos del formulario. Nada de ReturnCommand/ViewModel. |
| 058 · Ventanas emergentes | [05:56–08:21](https://www.youtube.com/watch?v=HfZaDlETahs&t=356s) · [08:21–11:07](https://www.youtube.com/watch?v=HfZaDlETahs&t=501s) | En el manejador: esperar una alerta y distinguir la confirmación que devuelve `bool`. Aquí solo se crea el socio si se acepta. No veas ActionSheet/Prompt ni copies la conversión sin validar de su ejemplo posterior. |

### Complementario · opcional, fuera de las dos horas

[Humberto Jaimes · 08 Manejando eventos en XAML · 02:08–06:18](https://www.youtube.com/watch?v=zbCrzhwcmMg&t=128s) (4 min 10 s). En diapositivas: firma del manejador, `sender`, `EventArgs`, `+=` y `-=`; no ejecuta una app. Si no lo ves, la nota de **RA2 5** de abajo cubre la suscripción que sí debes practicar.

**Aviso de versión:** el curso usa .NET 6 y cambia la raíz con `MainPage =`. No reproduzcas su arranque antiguo: conserva el `App`/`AppShell` que genere tu SDK. El temario usa `DisplayAlert`; en **.NET 10** usa su equivalente `DisplayAlertAsync` y espera igualmente su respuesta.

## 3. Temario y documentación oficial

### Notas de la bóveda

Raíz de referencia: `DAM2/`; las rutas académicas empiezan por `Asignaturas/DI - Desarrollo de Interfaces/`. Los enlaces relativos siguientes llegan a esa bóveda sin copiarla ni modificarla. Consulta solo los apartados indicados, no toda la nota.

| Nota | Para qué la necesitas hoy |
|---|---|
| [Proyecto con asistentes](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Proyecto MAUI/DI - RA1a - Crear un proyecto con asistentes.md#crear-y-reconocer-un-proyecto>) · [Código generado](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Proyecto MAUI/DI - RA1d - Analizar el código generado.md#seguir-el-arranque-y-el-código-generado>) | Crear el proyecto y reconocer el recorrido hasta la página. Conserva los archivos de arranque de tu versión. |
| [RA2 1 · XML para interfaces](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 1 — Por qué XML para interfaces.md>) · [RA2 3 · Estructura mínima](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 3 — Anatomía del documento XAML.md#31-estructura-mínima>) | Raíz, namespaces, `x:Class`, elementos, atributos y árbol de controles. |
| [Elegir un layout](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Layouts/DI - Elegir un layout.md#modelo-y-decisiones>) · [Grid](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Layouts/DI - Grid.md#modelo-y-decisiones>) | Dos columnas alineadas para etiquetas y campos; pila vertical y fila horizontal para el resto. |
| [Entry · Propiedades](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Entry.md#3-propiedades-principales>) · [Entry · Eventos](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Entry.md#5-eventos>) | Capturar texto, limitar nombre a 40 caracteres, pedir teclado numérico y distinguir cambio/finalización. |
| [RA2 5 · Eventos y controladores](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 5 — Eventos y controladores.md#51-declaración-en-xaml>) · [Suscripción en C#](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 5 — Eventos y controladores.md#52-suscripción-en-c>) · [Leer métodos](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/DI - Leer métodos y manejadores.md#ejemplos-de-firmas>) | Conectar cada evento una sola vez; reconocer `object? sender`, `EventArgs` y `TextChangedEventArgs`. |
| [POO · Modelar objetos](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Fundamentos de CSharp/DI - POO en CSharp - Conceptos básicos y diseño de clases.md#modelar-objetos-y-responsabilidades>) | Separar los datos de `Socio` de los controles que los capturan. |
| [Asincronía · UI](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Asincronía y estado de interfaz.md#34-operaciones-de-interfaz-de-usuario>) · [async void en eventos](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Asincronía y estado de interfaz.md#5-el-uso-de-async-void>) | Esperar la decisión del usuario, sin continuar con el alta antes de tiempo. No estudies todavía red, archivos ni tareas en segundo plano. |
| [Actividad 3 · Biblioteca](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 3 - Biblioteca.md>) · [Actividad 4 · Controles y directivas](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - Controles y directivas.md>) | Contexto de clase: capturar datos y construir una entidad. No rehagas la biblioteca ni la tienda completas. |

### Microsoft Learn · consulta por elemento

| Elemento | Página y sección | Miembros que debes localizar |
|---|---|---|
| Página XAML y code-behind | [Anatomía de XAML](https://learn.microsoft.com/es-es/dotnet/maui/xaml/fundamentals/get-started#anatomy-of-a-xaml-file) · [Interacción con código](https://learn.microsoft.com/es-es/dotnet/maui/xaml/fundamentals/get-started#xaml-and-code-interactions) | `x:Class`, `InitializeComponent()`, `x:Name`, `Clicked`. |
| Grid | [Filas y columnas](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/layouts/grid#rows-and-columns) · [Espaciado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/layouts/grid#space-between-rows-and-columns) | `RowDefinitions`, `ColumnDefinitions`, `Auto`, `*`, `Grid.Row`, `Grid.Column`, `Grid.ColumnSpan`, `RowSpacing`, `ColumnSpacing`. |
| Pilas | [VerticalStackLayout · Espaciado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/layouts/verticalstacklayout#space-between-child-views) · [Posición y tamaño](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/layouts/verticalstacklayout#position-and-size-child-views) · [StackLayout](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/layouts/stacklayout) | `Spacing`, `Padding`, `Margin`, `HorizontalOptions`; `HorizontalStackLayout` para la botonera. |
| Entry | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#create-an-entry) · [Longitud](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#limit-input-length) · [Teclado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#customize-the-keyboard) | `Text`, `Placeholder`, `MaxLength`, `Keyboard`, `TextChanged`, `Completed`. |
| Button | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/button#create-a-button) · [Deshabilitar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/button#disable-a-button) | `Text`, `Clicked`, `IsEnabled`. |
| Alerta | [Mostrar una alerta](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pop-ups#display-an-alert) | `DisplayAlert` / `DisplayAlertAsync`, título, mensaje, aceptar/cancelar, resultado `bool` y `await`. |
| Eventos en C# | [Suscribir por código](https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/events/how-to-subscribe-to-and-unsubscribe-from-events#to-subscribe-to-events-programmatically) · [Cancelar suscripción](https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/events/how-to-subscribe-to-and-unsubscribe-from-events#unsubscribing) | `+=` y `-=`; aquí no hace falta suscribir/desuscribir al navegar, porque no hay navegación. |
| Validación y datos | [String.IsNullOrWhiteSpace](https://learn.microsoft.com/es-es/dotnet/api/system.string.isnullorwhitespace) · [Int32.TryParse](https://learn.microsoft.com/es-es/dotnet/api/system.int32.tryparse) · [List&lt;T&gt;](https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.list-1) | Texto vacío/espacios, conversión con resultado `bool`, rango comprobado después, `Add` y `Count`. Lista ordinaria en memoria, **sin binding ni ObservableCollection**. |

La tabla del [día 1 del mapa](../../MAPA-VIDEOS.md#día-1) es la referencia de los enlaces verificados en B2. La última fila añade consulta de API para la lógica C# del taller; no sustituye a escribirla tú.

## 4. Tarea · qué construir

Abre [modulo.html](modulo.html) en el segundo monitor y crea un proyecto **nuevo** en Visual Studio. No copies el HTML/JS: es una referencia de aspecto y comportamiento, no la solución MAUI. Los requisitos siguientes son del taller, no una transcripción de un enunciado oficial.

### Interfaz

Una única página **Alta de socios**, con el estilo sencillo de la plantilla en Windows:
- Título «Nuevo socio» y una frase que explique el formulario.
- Un `Grid` de dos columnas: etiquetas a la izquierda y `Entry` a la derecha. Etiquetas con ancho `Auto`, campos con el espacio restante; el error ocupa ambas columnas.
- **Nombre**: sugerencia «Nombre y apellidos», máximo 40 caracteres. Debajo aparece «0 / 40 caracteres», actualizado al escribir mediante `TextChanged`.
- **Edad**: sugerencia «Entre 16 y 99 años» y `Keyboard="Numeric"`. `Completed` intenta el alta igual que el botón.
- Un `Label` rojo para el error. No cambies el borde del `Entry` a rojo: eso no es un estado que MAUI proporcione por defecto.
- Botonera en un `HorizontalStackLayout`: **Dar de alta** y **Limpiar**.
- Contador «Altas de esta sesión: 0», mensaje inicial «Todavía no has dado de alta a ningún socio» y, tras el alta, nombre y edad del **último** socio. Es un grupo de `Label`, no un `CollectionView` ni un `EmptyView`.

### Datos y reglas

- Clase `Socio` con **`Nombre` (`string`) y `Edad` (`int`)**. No guarda referencias a `Entry` o `Label`. El VIP y el estilo de ficha llegan en el día 2.
- Una `List<Socio>` inicialmente vacía, propiedad o campo de la página, mantiene las altas **solo en memoria**. Basta recorrerla para detectar duplicados; no necesitas LINQ, servicios, base de datos ni persistencia.
- Nombre obligatorio: rechaza vacío o espacios, y elimina espacios solo de los extremos al guardar. No exijas dos apellidos ni uses expresiones regulares para nombres.
- Edad: usa `int.TryParse` y comprueba después **16 ≤ edad ≤ 99**. No aceptes decimales, notación científica ni hexadecimal. Poder pegar texto en Windows es precisamente la razón para validar. Los espacios exteriores y un signo `+` son compatibles con la conversión de enteros.
- Duplicado: en este ejercicio, un nombre ya dado de alta en la sesión no se puede repetir, ignorando mayúsculas y espacios de los extremos. **Es una simplificación didáctica:** dos personas reales pueden compartir nombre; una app real necesitaría otro identificador.
- Ante cualquier fallo, muestra el primer error, no abras la confirmación y no borres los campos ni el último resumen correcto.
- Si todo es válido, abre «Confirmar alta» con nombre y edad, **Sí, dar de alta / Cancelar**. Mientras se espera, el botón de alta queda deshabilitado y un segundo intento no abre otro diálogo.
- Solo al aceptar: crea el objeto, añádelo a la lista, incrementa el contador y muestra sus propiedades. **Cancelar no crea nada.** Tras guardar, conserva los campos para poder comprobar el duplicado; usa Limpiar para preparar otra alta.
- **Limpiar** vacía ambos campos, pone el contador de caracteres a cero, oculta el error y devuelve el foco al nombre. **No elimina socios, no reinicia el total ni borra el último resumen**: limpiar un borrador no es borrar datos guardados.
- Editar el formulario después de un alta no cambia el resumen ya guardado. Cerrar y volver a abrir la app reinicia los datos; en el HTML basta recargar.

### Eventos · una conexión por evento

1. Conecta **Dar de alta · `Clicked` en XAML** y escribe su manejador en el code-behind.
2. Conecta **Limpiar · `Clicked` con `+=`**, una vez y después de `InitializeComponent()`. No añadas además el mismo `Clicked` en XAML.
3. Usa `TextChanged` para el contador del nombre y `Completed` para intentar el alta desde la edad. Al limpiar desde C#, `TextChanged` también se dispara: el contador debe quedar a cero.
4. Comparte la validación entre botón y finalización del campo sin registrar dos veces los manejadores. Al esperar el diálogo, un manejador puede ser `async void`; un método asíncrono reutilizable debe devolver `Task`, no `async void`.

**Diferencia respecto a los vídeos:** no construyes su ejemplo de botones o ventanas emergentes: registras socios, generas objetos con tipos distintos, detectas duplicados y mantienes un resumen independiente del borrador.

**Referencia de clase, solo para contrastar:** [Biblioteca · Alta.xaml.cs](../../../../practicas/03-biblioteca/mi-solucion/Alta.xaml.cs) muestra validación antes de construir una entidad; [Diario · RegistroPage.xaml.cs](../../../../practicas/05-diario-bienestar/solucion-profesor/RegistroPage.xaml.cs) muestra `+=` en el constructor. En este último, el mismo evento también está conectado en XAML: **no copies la doble suscripción**. Las prácticas no contienen un ejemplo de `int.TryParse` para esta edad; esa regla la aplicas tú.

### Reparto de los 65 minutos de construcción

| Minutos | Resultado |
|---|---|
| 0–10 | Proyecto ejecutándose en Windows y recorrido de arranque identificado. |
| 10–30 | Página con layout, campos, botones y zona de resumen. |
| 30–50 | `Socio`, lista en memoria, validaciones y conexión de eventos. |
| 50–65 | Confirmación, alta, resumen, contador y limpieza. |

Si te atascas, pide a la IA una pista sobre el error o una propiedad concreta, no el formulario resuelto. Las comprobaciones de abajo tienen sus **15 minutos propios**.

## 5. Ampliación profesional

**Opcional, fuera de las dos horas.** Hazla solo con el alta terminada. Se ve en el HTML con **Ver con ampliaciones**: la etiqueta «Ampliación: ReturnType y Completed» aparece sobre la explicación del formulario.

### `ReturnType="Next"` y `Completed` para pasar al campo siguiente

- **Qué es:** `ReturnType` cambia el aspecto de la tecla de retorno del teclado en pantalla (`Default`, `Done`, `Go`, `Next`…); `Completed` es el evento que salta al pulsar esa tecla. Juntos permiten que Intro en Nombre lleve el foco a Edad en vez de no hacer nada.
- **Dónde se usa:** en el Entry **Nombre** del formulario de alta. La Edad sigue como en la tarea: `Keyboard="Numeric"` (temario, sección 4) y su `Completed` intenta el alta.
- **Por qué es mejor:** se rellena el formulario sin soltar el teclado ni tocar la pantalla; en móvil la tecla muestra «Siguiente» y el usuario sabe que todavía no envía.
- **Propiedades y miembros:**
  - `ReturnType` (enumeración `ReturnType`): `Next` indica una tecla de retorno «Next». Solo cambia el aspecto de la tecla del teclado táctil; no mueve el foco por sí sola.
  - `Completed`: se genera al pulsar la tecla de retorno y, **en Windows, también al pulsar Tab**. El manejador es genérico (`object sender, EventArgs e`).
  - `Focus()`: método de `VisualElement` que intenta poner el foco en el control y devuelve `true` si lo consigue.
- **Fragmento clave** (una conexión por evento, como en la tarea):

```xml
<Entry x:Name="EntryNombre" ReturnType="Next" Completed="OnNombreCompleted" />
```

```csharp
void OnNombreCompleted(object sender, EventArgs e) => EntryEdad.Focus();
```

- **Fuente verificada (2026-12-04):** Learn, Entry: [Crear una entrada](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#create-an-entry) (`Completed`, Tab en Windows), [Personalizar el teclado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#customize-the-keyboard) y [Personalización de la clave de retorno](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/entry#customize-the-return-key) (`ReturnType`); API [`VisualElement.Focus`](https://learn.microsoft.com/es-es/dotnet/api/microsoft.maui.controls.visualelement.focus). Sin vídeo: ninguno de los tramos del día lo enseña.
- **Windows:** con teclado físico no verás cambiar la tecla; lo observable es el salto de foco. Este HTML imita ese salto con Intro; no simula el teclado táctil.

## 6. Criterios de comprobación · Windows

Recorre los casos en el HTML y en tu aplicación MAUI. La mayoría usa a **Ana Ruiz, 28 años**, como datos ficticios. El marco exterior (días, carril y conmutadores) **no** forma parte de lo que debes programar en MAUI.

| Acción | Resultado esperado |
|---|---|
| Abrir el módulo / arrancar la app | Formulario vacío, 0 caracteres, 0 altas y mensaje de que aún no hay altas; ningún error visible. |
| Pulsar Dar de alta sin nombre, o con espacios | Error «Escribe el nombre del socio»; no aparece confirmación ni cambia el total. |
| Poner nombre y probar edad vacía, `abc`, `15`, `100`, `16.5`, `1e2` o `0x20` | Error de entero entre 16 y 99; conserva ambos campos y el resumen anterior. |
| Escribir un nombre | Contador actualizado; no admite más de 40 caracteres. |
| Poner Ana Ruiz / 28 y pulsar Dar de alta | Confirmación con esos datos; el botón de alta queda deshabilitado mientras se espera. |
| Cancelar el diálogo | 0 altas, campos intactos y botón habilitado otra vez. En el HTML Escape también cancela. |
| Volver a intentarlo y aceptar | Una única alta; resumen Ana Ruiz / 28 años; desaparece el mensaje inicial y se conserva el formulario. |
| Cambiar ahora el nombre y la edad sin guardar | El resumen sigue siendo Ana Ruiz / 28 años: representa el objeto, no los campos actuales. |
| Intentar otra alta con `  aNA rUIZ  ` | Error de duplicado sin diálogo; el total no cambia. La regla sigue aplicándose después de registrar a otro socio. |
| Dejar un borrador inválido y pulsar Limpiar | Campos y error vacíos, 0 caracteres y foco en nombre; total y último resumen intactos. |
| Dar de alta otro nombre con edad `16` y, después, otro con `99` | Ambos límites son válidos y cada aceptación suma exactamente una alta. |
| Finalizar la edad con Intro (`Completed`) | Sigue la misma validación y confirmación que Dar de alta; una pulsación no produce dos altas. |
| Intentar activar alta repetidamente mientras está abierto el diálogo | No se apilan confirmaciones ni se crean altas duplicadas. |
| Activar y desactivar Ver con ampliaciones | Aparecen la etiqueta «Ampliación: ReturnType y Completed» y la cuenta 1; campos, altas y resumen no cambian. El interruptor se recuerda al recargar. |
| **Ampliación** · Con el interruptor encendido, escribir un nombre y pulsar Intro | El foco pasa a Edad sin validar ni pedir confirmación; Intro en Edad sigue dando de alta. Sin el interruptor (temario), Intro en Nombre no hace nada. |
| Recargar el HTML / cerrar y abrir la app | Reinicia campos, lista, total y resumen. No se requiere recordar socios entre ejecuciones. |
| Abrir el HTML con `file://`, sin conexión, a 1920×1080 y 1280×800 | Formulario operable, sin recursos externos ni errores de consola. Los enlaces a vídeos y Learn necesitan conexión solo si los abres. |

**Android:** los mismos datos, eventos y reglas; el teclado numérico/tecla de finalización y el aspecto del diálogo dependen de la plataforma. En Windows puedes introducir o pegar letras en la edad y el teclado físico no cambia al asignar `Keyboard`. Este HTML imita Windows, no un teclado Android ni una app MAUI ejecutada.

**Comprobación de estructura en tu código:** identifica cada archivo de arranque, la clase `Socio`, las dos formas de conectar eventos y el punto en que se crea el objeto. Comprueba que Limpiar no tiene a la vez conexión XAML y `+=`. Estas comprobaciones no se pueden certificar mirando el HTML: las revisas sobre tu proyecto.

## 7. Fusión · opcional

El día 1 no tiene módulos anteriores. Su fusión sería exactamente [modulo.html](modulo.html), por eso **no existe `fusion.html`** y B · Fusión aparece deshabilitado. No construyas una segunda app hoy. A partir de D02 habrá una fusión opcional de los días acumulados, siempre fuera de las dos horas.
