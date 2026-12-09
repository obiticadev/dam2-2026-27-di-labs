# Día 3 · Lista de socios

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Fusión D01–D03](fusion.html) · [Mapa del día](../../MAPA-VIDEOS.md#día-3--lista-de-socios-selección-crud-y-foto)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy construyes la lista de socios del club. El usuario ve los socios, o un aviso cuando no hay ninguno, selecciona uno tocándolo y puede darlo de alta, editarlo, cambiar su foto eligiendo una imagen del disco o borrarlo después de confirmar. Con un doble toque abre la ficha del socio. La lista se actualiza después de cada cambio y nunca actúa sobre un socio distinto del seleccionado.

Crea un proyecto MAUI **nuevo, desde cero**: lista de socios de un club, selección única, altas, consultas, modificaciones, borrados y foto local. No arrastres D01 ni D02. La referencia es [modulo.html](modulo.html); el marco exterior no se programa en MAUI.

Practicarás `CollectionView`, `DataTemplate` con `Label`/`Span`, `ObservableCollection<Socio>`, `EmptyView`, `SelectionChanged`, `FilePicker` y doble toque. El binding de hoy se limita a leer propiedades en la plantilla y pasar el socio como `BindingContext` de la ficha (tramo 007 asignado a D03). Sin converters, MVVM, comandos, servicios ni persistencia (día 6).

**Dos horas obligatorias:** 36 min 54 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 56 min 54 s**, con 3 min 06 s de margen para consultas puntuales. El marco mantiene el presupuesto conservador de 37,5 min del mapa. Entorno MAUI ya instalado. La fusión es opcional, fuera de las dos horas.

## 2. Vídeos

### Principales · trece tramos, no vídeos enteros

Minutos y contenido heredados de la verificación por subtítulos de B1/B2, **no de una nueva inspección audiovisual en B6**. Cada enlace abre el segundo inicial. Curso Programar Es Vivir en castellano; los dos externos en inglés cubren huecos sin equivalente castellano elegido en el mapa.

| Vídeo | Tramo | Qué observar |
|---|---|---|
| 015 · Label | [14:59–16:42](https://www.youtube.com/watch?v=iZz2JzRQaxg&t=899s) | En XAML, `Label.FormattedText`, `FormattedString` y varios `Span`: no hace falta una celda antigua para mezclar pesos de texto. |
| 016 · Image | [04:10–05:12](https://www.youtube.com/watch?v=SVeZV1mexW8&t=250s) | Dónde establece `Source` y el tamaño de la imagen. |
| 016 · Image | [15:37–17:23](https://www.youtube.com/watch?v=SVeZV1mexW8&t=937s) | `Aspect`: distingue recortar (`AspectFill`) de mostrar completa (`AspectFit`). |
| 049 · CollectionView: datos | [04:55–10:37](https://www.youtube.com/watch?v=EkZQGksptiA&t=295s) | En la página: `ItemsSource`, `ItemTemplate`, `DataTemplate`, Grid, Image y Label. **No copies el ScrollView envolvente ni el ViewModel**: asigna la colección desde code-behind y da altura disponible a la lista con un Grid. |
| 050 · CollectionView: layout | [00:42–02:07](https://www.youtube.com/watch?v=GnUJRrtBGW8&t=42s) | Lista lineal vertical, no tarjetas ni rejilla de catálogo. |
| 050 · CollectionView: layout | [10:29–11:32](https://www.youtube.com/watch?v=GnUJRrtBGW8&t=629s) | Espaciado; en `LinearItemsLayout` la propiedad es `ItemSpacing`. |
| 051 · CollectionView: selección | [01:10–08:25](https://www.youtube.com/watch?v=4UFjYwH_ITs&t=70s) | Selección única y evento en code-behind; extrae el objeto de `e.CurrentSelection` comprobando que no esté vacío. Omite la variante múltiple. |
| 052 · CollectionView: EmptyView | [01:04–04:34](https://www.youtube.com/watch?v=CEAEYoZz8Pc&t=64s) | Un mensaje/vista cuando no hay elementos; aquí significa «todavía no hay socios», no error de carga. |
| 007 · Paso del objeto | [16:42–20:28](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=1002s) | Construye la ficha y le asigna el socio a `BindingContext` antes de abrirla. No necesita un servicio compartido. |
| 007 · Recepción en ficha | [22:13–23:37](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=1333s) | Los `Label` leen las propiedades del socio mediante binding básico. No generalices al bloque de converters de D06. |
| Gerald Versluis · FilePicker **EN** | [02:02–07:54](https://www.youtube.com/watch?v=Wg1fhr3iwKY&t=122s) | En el manejador: `PickAsync`, filtro de imágenes, resultado nulo y visualización, probado en Windows. El vídeo usa stream; contrasta FullPath con Learn antes de elegir la variante local del taller. |
| dotnet · Adding Interactive Gestures **EN** | [01:03–02:47](https://www.youtube.com/watch?v=kVvIxdyBzH8&t=63s) | Bloque `GestureRecognizers` dentro del control y manejador en code-behind. |
| dotnet · Adding Interactive Gestures **EN** | [04:09–04:51](https://www.youtube.com/watch?v=kVvIxdyBzH8&t=249s) | `TapGestureRecognizer` y `Tapped`. **No muestra `NumberOfTapsRequired="2"`**: esa propiedad se completa con Learn. |

### Consulta, sin vídeo obligatorio añadido

`ObservableCollection.Add`/`Remove`, reemplazar una fila y `Span` dentro del `DataTemplate` se completan con las notas y documentación de la sección 3. No hay un vídeo verificado para `ImageSource.FromFile(FullPath)` ni para la configuración exacta de dos toques: no se presentan como demostrados por los externos. No copies el arranque antiguo del 007: conserva el del SDK y crea la raíz de navegación en su ventana (`CreateWindow` en SDK recientes).

## 3. Temario y documentación oficial

### Bóveda y prácticas · solo lectura

Rutas de temario relativas a la raíz de la bóveda: `Asignaturas/DI - Desarrollo de Interfaces/...`. Consulta los apartados indicados, no toda la nota.

| Nota | Apartados concretos y uso |
|---|---|
| [CollectionView](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - CollectionView.md>) | «1. Introducción y estructura básica», «5. EmptyView: cuando no hay datos», «6. Selección simple y múltiple» y «Aclaraciones técnicas»: plantilla, selección única y vacío. |
| [Colecciones y su presentación](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Colecciones y binding/DI - Colecciones y su presentación.md>) | «Binding en MAUI: controles de colecciones», «Versión con ObservableCollection<T>» y «Aclaraciones técnicas»: cambios de colección frente a cambios de propiedades. |
| [Data Binding](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Colecciones y binding/DI - Data Binding.md>) | «4. Enfoque 2: Introduciendo Data Binding Recomendado» y «6. Conceptos clave del Binding → Sintaxis del Binding». Solo representación básica del objeto. |
| [Catálogo de controles](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Catálogo de controles.md>) | «BindingContext: la fuente de datos», «1. Label → Ejemplo con FormattedText (texto mixto)»: texto compuesto y contexto de fila. |
| [FilePicker](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - FilePicker.md>) | «2. Métodos principales», «3. Configuración: PickOptions y FileResult», «5. Ejemplo práctico», «6. Permisos por plataforma» y «7. Buenas prácticas y errores comunes». |
| [RA1 CE f · Asociación de eventos](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/RA1 - Guía interactiva/DI - RA1 CE f — Asociación de eventos.md>) | «3.3 Añadir Interacción a Controles sin Clicked (TapGestureRecognizer)»: el ejemplo usa un toque; para dos consulta Learn. |
| [Actividad 3 · Biblioteca](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 3 - Biblioteca.md>) | «Aclaraciones técnicas»: no confundas el toque único de la solución docente con el doble clic pedido. [Práctica 03](../../../../practicas/03-biblioteca/README.md), «Enunciado»: foto desde disco, validación y doble clic. |
| [Actividad 4 · TienDaApp](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - TienDaApp.md>) | «Qué se pide» y «Lectura crítica de la solución del profesor»: CollectionView exigido aunque la solución emplee ListView. [Práctica 04](../../../../practicas/04-tienda/README.md), «Enunciado»: CRUD, selección y confirmación de borrado. |

### Microsoft Learn · apartados y miembros

| Elemento | Apartados enlazados | Qué localizar |
|---|---|---|
| CollectionView | [Rellenar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/populate-data#populate-a-collectionview-with-data-1) · [Apariencia](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/populate-data#define-item-appearance) | `ItemsSource`, `ItemTemplate`, `DataTemplate`. Cada plantilla tiene el socio de su fila como contexto. Actualizaciones en hilo UI. |
| Diseño | [Lista vertical](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/layout#vertical-list) · [Espaciado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/layout#item-spacing) | `ItemsLayout`, `LinearItemsLayout`, `Orientation`, `ItemSpacing`. CollectionView no se mete en ScrollView. |
| Selección | [Única](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/selection#single-selection) · [Limpiar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/selection#clear-selections) | `SelectionMode`, `SelectedItem`, `SelectionChanged`, `CurrentSelection`; selección nula después de borrar. |
| EmptyView | [Texto](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/emptyview#display-a-string-when-data-is-unavailable) · [Vista](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/emptyview#display-views-when-data-is-unavailable) | `EmptyView` ante colección vacía/nula. No es una fila falsa. |
| ObservableCollection | [Observaciones](https://learn.microsoft.com/es-es/dotnet/api/system.collections.objectmodel.observablecollection-1#remarks) · [SetItem](https://learn.microsoft.com/es-es/dotnet/api/system.collections.objectmodel.observablecollection-1.setitem#definition) | `Add`, `Remove`, `CollectionChanged`, indexador y `SetItem`: el reemplazo notifica; cambiar una propiedad interna por sí solo no. |
| Label | [Texto con formato](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/label#use-formatted-text) | `FormattedText`, `FormattedString.Spans`, `Span.Text`, `FontAttributes`; nombre en negrita y edad/tipo normales. No `TextCell`. |
| Contexto | [Herencia](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/data-binding/basic-bindings#binding-context-inheritance) · [Pasar por BindingContext](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#pass-data-through-a-bindingcontext) | `BindingContext`, `{Binding Nombre}`, `PushAsync`, `PopAsync`. Solo la navegación mínima para la ficha, no Shell/rutas (día 4). |
| Image | [Local](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/image#load-a-local-image) · [Escalado](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/image#control-image-scaling) | `Source`, `ImageSource.FromFile`, `Aspect`, `AspectFill`, `WidthRequest`, `HeightRequest`. |
| FilePicker | [Elegir archivo](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-picker#pick-a-file) · [Plataformas](https://learn.microsoft.com/es-es/dotnet/maui/platform-integration/storage/file-picker#platform-differences) | `FilePicker.Default.PickAsync`, `PickOptions.FileTypes`, `FilePickerFileType.Images`, resultado nulo, `FileResult.FullPath`, `OpenReadAsync`. Invocación en hilo UI y captura de errores. |
| Doble toque | [Crear reconocedor](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/gestures/tap#create-a-tapgesturerecognizer) | `GestureRecognizers`, `TapGestureRecognizer`, `NumberOfTapsRequired`, `Tapped`. Windows admite hasta dos toques. |

## 4. Tarea · qué construir

### Proyecto y pantallas

1. Proyecto MAUI nuevo con code-behind. Modelo `Socio`: ID estable (`SocioId`), `Nombre`, `Edad`, `EsVIP` y foto local opcional. Colección inicialmente vacía, asignada a `ItemsSource` una vez. No se guarda al cerrar. Un nombre repetido es aquí una regla didáctica, **no una identidad real**.
2. Página de socios: lista y zona de formulario para alta/edición, con botones para cambiar entre sus estados. El HTML los separa en «Lista», «Alta» y «Edición» para inspeccionarlos; no exige tres páginas nativas. Grid con altura disponible para CollectionView, sin envolverlo en ScrollView. Usa `EmptyView` con el mensaje y una acción clara de alta.
3. Plantilla de fila con Grid, imagen de 48×48 si hay foto y un `Label` compuesto con `FormattedString`/`Span`: nombre destacado, edad y Normal/VIP en texto ordinario. `LinearItemsLayout` vertical, `ItemSpacing` 4. Los bindings de esos Span leen **el socio de esa fila**, no el contexto de la página. No uses `TextCell`, `ListView` ni un DataTemplateSelector.
4. `SelectionMode="Single"`. El evento conserva el ID/objeto elegido, muestra su nombre y habilita Editar/Borrar/Abrir ficha. Maneja también `CurrentSelection` vacío; no accedas siempre al primer elemento. La selección usa el aspecto normal de Windows, sin personalización profesional añadida.
5. Ficha en otra ContentPage: recibe el socio por `BindingContext`, con nombre, edad, tipo, foto de 96×96 (`AspectFill`) o «Sin foto». En esta sesión solo necesitas una `NavigationPage`, `PushAsync` y regreso con `PopAsync` para abrirla; sin Shell ni navegación avanzada. Usa el arranque de tu SDK, no mezcles Shell y NavigationPage. La ficha del módulo es de consulta; «Editar este socio» vuelve a la zona de edición del mismo ID.
6. `TapGestureRecognizer` en la raíz de la fila con **`NumberOfTapsRequired="2"`**, evento `Tapped`: obtiene el socio del contexto de la **fila tocada** y abre su ficha. No reutilices a ciegas una selección anterior. Un toque solo selecciona. «Abrir ficha» permite también el recorrido con teclado.

**Cargar ejemplos** en el HTML es una ayuda para inspeccionar estados, no un servicio ni una carga de archivo: añade Ana Ruiz / 28 / Normal y Bruno Díaz / 37 / VIP, sin foto, solo si está vacío. En tu proyecto puedes preparar esos objetos en memoria para comprobar y después volver al inicio vacío; no necesitas ese botón para aprobar el ejercicio.

### Lógica C# · escríbela tú

- **Crear:** nombre máximo 40 caracteres, recortar extremos; edad entera 16–99 (rechaza vacío, decimal, notación exponencial y texto). Rechaza nombre repetido ignorando mayúsculas y extremos. Errores en Label rojo, conservando el borrador. Confirma antes de construir/añadir; cancelar no cambia la colección. Guarda el último ID confirmado para el resumen, no los Entry. Cada nueva alta empieza normal y sin foto. Un evento, una conexión; Intro en edad usa la misma validación. Evita confirmaciones simultáneas.
- **Consultar:** la ficha abre exactamente el socio seleccionado/tocado; nunca el borrador. Conserva la distinción entre último socio dado de alta (resumen) y socio consultado (selección). Limpiar solo borra campos/error/contador del alta, **no las altas ni el resumen**.
- **Modificar:** prepara una copia/borrador independiente con el ID original. Edita nombre/edad y foto; valida igual que en alta, excluyendo del duplicado solo ese ID. Confirma antes de guardar. Reemplaza el elemento correspondiente de `ObservableCollection` por el objeto nuevo con **el mismo ID**; no aumentes el contador. `ObservableCollection` notifica el reemplazo, pero no los cambios internos de propiedades sin notificación. Reasocia selección/ficha por ID tras reemplazar; no retengas un objeto obsoleto. No necesitas `INotifyPropertyChanged`. Actualiza el resumen si era el último alta.
- **Cancelar:** cancelar confirmación conserva el borrador para corregirlo; Cancelar edición o salir a otra pantalla lo descarta. Ninguno cambia nombre, edad, VIP o foto guardados. Volver a editar lee de nuevo el objeto confirmado, nunca el borrador de otro socio.
- **Borrar:** sin selección, acción deshabilitada. Diálogo con el nombre del socio concreto; cancelar/Escape en HTML conserva datos y selección. Aceptar elimina solo ese ID, limpia selección y cualquier ficha huérfana. Al borrar el último elemento vuelve EmptyView. Si era el último alta, el resumen deja de mostrarlo e indica que se eliminó; no inventes un nuevo «último alta» seleccionando otra fila.
- **Foto en MAUI:** llama a `PickAsync` desde el manejador de UI con filtro `FilePickerFileType.Images`. Comprueba resultado nulo y captura errores; cancelar conserva la foto anterior. En Windows, **solo con una ruta física local válida**, el patrón de clase es `ImageSource.FromFile(resultado.FullPath)`. `FullPath` no garantiza una ruta física en todas las plataformas: Android puede devolver `content://`; consulta `OpenReadAsync`/stream si tu destino lo necesita. No añadas copia a almacenamiento ni persistencia al taller.
- **Foto en HTML:** el botón abre el selector de archivos del navegador; acepta PNG/JPEG, valida la decodificación, prepara una vista previa con FileReader y conserva el dato solo en memoria al confirmar edición. No llama al FilePicker de MAUI ni sube archivos. Cancelar selector, archivo inválido o ilegible conservan la foto anterior; una lectura tardía no debe aplicarse a otra edición.

**Diferencia con los vídeos:** socios de un club, no contactos de demostración ni catálogo de tareas. Completa el CRUD de Tienda con selección y foto/doble toque de Biblioteca, sin copiar sus fallos de ListView o toque único.

### Reparto de los 65 minutos

| Minutos | Resultado |
|---|---|
| 0–8 | Proyecto nuevo, modelo y colección vacía en memoria. |
| 8–23 | Grid, CollectionView, plantilla Label/Span/Image y EmptyView. |
| 23–33 | Selección y ficha con contexto del socio; doble toque. |
| 33–53 | Alta/edición/borrado, validación, confirmación y cancelaciones seguras. |
| 53–65 | FilePicker, vista previa en borrador y refresco al reemplazar. |

Son estimaciones, no una construcción nativa cronometrada. Pide a la IA una pista sobre el evento o miembro concreto, no la solución completa. Los 15 minutos de comprobación son aparte.

## 5. Ampliación profesional

**Opcional, fuera de las dos horas.** Label/Span, CollectionView, selección, CRUD, foto y doble toque son el temario del día; el binding básico de fila y ficha también. La única ampliación es `SwipeView`; se ve con **Ver con ampliaciones** (etiqueta «Ampliación: SwipeView» sobre la explicación de la lista). Siguen fuera DataTemplateSelector, cabeceras/pies, selección múltiple y personalizar su color.

### `SwipeView`: deslizar una fila para Editar o Borrar

- **Qué es:** un contenedor que envuelve el contenido de la fila del `DataTemplate` y, al deslizarlo, muestra `SwipeItem` (botones de acción) en uno de sus lados.
- **Dónde se usa:** en cada fila de la lista de socios. Deslizar hacia la **izquierda** muestra los elementos de `RightItems`: **Editar** y **Borrar**. Llaman a los mismos métodos que Editar seleccionado y Borrar seleccionado, así que Borrar pide la misma confirmación.
- **Por qué es mejor:** la acción queda junto al socio, sin seleccionar primero y bajar a los botones; es el gesto que se espera en listas táctiles.
- **Propiedades y miembros:**
  - `LeftItems`, `RightItems`, `TopItems`, `BottomItems`: colecciones `SwipeItems` por dirección; deslizar a la izquierda revela `RightItems`. Solo una colección de cada dirección.
  - `SwipeItems.Mode`: por defecto `Reveal` (se muestran y esperan el toque). `SwipeItems.SwipeBehaviorOnInvoked`: por defecto `Auto` (en `Reveal`, se cierra al invocar un elemento).
  - `SwipeItem`: de `MenuItem` hereda `Text`, `IconImageSource` y `Command`; añade `BackgroundColor` y el evento `Invoked`. Dentro de la plantilla, su `BindingContext` es el socio de la fila.
  - `Open(OpenSwipeItem.RightItems)` y `Close()`: abren y cierran por código.
- **Fragmento clave:**

```xml
<SwipeView>
    <SwipeView.RightItems>
        <SwipeItems>
            <SwipeItem Text="Editar" BackgroundColor="LightSkyBlue" Invoked="OnEditarSwipeInvoked" />
            <SwipeItem Text="Borrar" BackgroundColor="LightPink" Invoked="OnBorrarSwipeInvoked" />
        </SwipeItems>
    </SwipeView.RightItems>
    <!-- aquí, el Grid de la fila con sus Label/Span -->
</SwipeView>
```

```csharp
void OnBorrarSwipeInvoked(object sender, EventArgs e)
{
    var socio = (Socio)((SwipeItem)sender).BindingContext;
    // a partir de aquí, el mismo método que «Borrar seleccionado» (confirmar y quitar de la colección)
}
```

- **Windows (importante):** Learn advierte que en Windows **solo se desliza en pantalla táctil, no con ratón**. Con ratón, Editar seleccionado y Borrar seleccionado siguen siendo la vía; no los quites. En el HTML se arrastra con el puntero y, con el teclado, **Flecha izquierda** sobre una fila la abre (equivale a `Open(OpenSwipeItem.RightItems)`) y pone el foco en Editar; **Flecha derecha** o **Escape** la cierran.
- **Fuente verificada (2026-12-04):** Learn, SwipeView: [Crear un SwipeView](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#create-a-swipeview), [Deslizar elementos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-items), [Dirección](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-direction), [Modo](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-mode), [Comportamiento](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#swipe-behavior) y [Abrir y cerrar por programación](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/swipeview#open-and-close-a-swipeview-programmatically); CollectionView, [Menús contextuales](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/collectionview/populate-data#context-menus) (`SwipeView` como raíz del `DataTemplate`, `CommandParameter="{Binding}"`). El tramo A del vídeo 049 (SwipeView para borrar) no se ha vuelto a analizar y no se usa.

## 6. Criterios de comprobación · Windows

| Acción | Resultado esperado |
|---|---|
| Abrir módulo | EmptyView legible, lista vacía, acciones de selección deshabilitadas. |
| Cargar ejemplos | Dos filas con nombre destacado, edad/tipo normales; sin foto; EmptyView desaparece. El botón no duplica ejemplos. |
| Seleccionar Ana; después Bruno (ratón o Tab y Espacio/Intro) | Solo una fila seleccionada; nombre y acciones corresponden a Bruno. |
| Doble clic/toque en Ana cuando Bruno estaba seleccionado; repetir con Bruno | Ficha del socio tocado, nunca la selección anterior. Abrir ficha por botón produce el mismo resultado. Volver conserva la selección. |
| Dar de alta sin nombre o con espacios | Error rojo, sin diálogo ni objeto nuevo; conserva los campos. |
| Probar edades vacía, abc, 15, 100, 16.5, 1e2, 0x20 | Error de entero 16–99. 16, +16 y 99 válidos. Máximo de nombre: 40 caracteres. |
| Alta Eva Soto / 24; cancelar; repetir y confirmar | Cancelar no añade; aceptar añade una sola fila normal. Intro en edad valida/confirma; no apila diálogos. |
| Escribir otro nombre y Limpiar tras confirmar | Campos vacíos; socio y último resumen intactos. |
| Alta con ` eva soto ` después de guardar Eva Soto | Duplicado, sin nueva fila. Tras renombrar Eva a otro nombre se detecta el nombre nuevo, no el antiguo. |
| Editar Bruno: cambiar nombre/edad y Cancelar edición; repetir saliendo por el carril | Guardados intactos; volver abre los valores guardados. Elegir Ana después no recibe el borrador de Bruno. |
| Editar Bruno a nombre vacío, edad 15 o ANA RUIZ | Error sin modificar la fila; el propio nombre de Bruno no cuenta como duplicado. |
| Editar Bruno a Eva Soto / 40; cancelar el diálogo; finalmente confirmar | Cancelar diálogo deja el borrador pero no guarda; confirmar modifica solo Bruno y mantiene ID/cantidad. Ana sigue intacta. Texto como `<b>Eva</b>` se muestra literal. |
| Editar, Elegir foto local, escoger PNG/JPEG | Vista previa local; fila/ficha guardadas aún sin cambios. Cancelar selector conserva la vista previa anterior. |
| Elegir archivo no admitido o imagen ilegible; volver a elegir válida | Error de foto, sin destruir la anterior; una válida permite guardar. Guardar no queda bloqueado por una lectura interrumpida. |
| Elegir foto y Cancelar edición; repetir y confirmar | Cancelar no cambia la foto guardada. Confirmar la muestra solo en la fila/ficha del socio correcto. |
| Borrar Bruno; cancelar/Escape; después confirmar | Diálogo nombra Bruno. Cancelar conserva lista/selección/foto; aceptar elimina solo Bruno y limpia la selección/ficha. |
| Borrar el último socio | Regresa EmptyView. Si era el último alta, resumen indica eliminado y no queda una ficha fantasma. |
| Activar/desactivar ampliaciones y recargar | Solo aparecen la etiqueta «Ampliación: SwipeView» y el deslizamiento; el temario no cambia. Interruptor recordado. Datos/fotos reiniciados, hash conserva pantalla con estado vacío coherente. |
| **Ampliación** · Con el interruptor encendido, deslizar una fila hacia la izquierda (en el HTML también Flecha izquierda) y pulsar Borrar; cancelar; repetir con Editar | Aparecen Editar y Borrar solo en esa fila; Borrar muestra la misma confirmación que el botón y cancelar conserva al socio; Editar abre su edición. Sin el interruptor la fila no se desliza. En Windows con ratón no se desliza: compruébalo con pantalla táctil o en Android. |
| Navegar por botones/carril y A/B | Cada pantalla abre; A/B enlaza los dos HTML de D03. Los siete días enlazan. |
| `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Lista/formularios/ficha operables, sin desbordamiento horizontal; a poca altura se desplaza el interior. Consola limpia, cero peticiones externas, foto sin subidas. |

**Sobre tu proyecto MAUI:** identifica ObservableCollection como ItemsSource, DataTemplate con Label/Span (no TextCell), EmptyView, selección única y evento conectado una vez. Explica el contexto de fila frente al de ficha, el reemplazo por ID y `NumberOfTapsRequired=2`. Comprueba que CollectionView no está dentro de ScrollView. El HTML demuestra comportamientos, **no certifica** tu estructura XAML ni ejecuta una app MAUI.

**Android:** selección, controles, diálogo y selector tienen apariencia nativa distinta; no hay PointerOver en uso táctil normal. Prueba doble toque en el dispositivo y permisos aplicables del selector. No des por válida una ruta FullPath de Windows en Android; usa la alternativa de lectura documentada si es necesaria. No se ha ejecutado una app nativa como parte de esta referencia.

## 7. Fusión · opcional

[fusion.html](fusion.html) integra **D01 + D02 + D03 en una única app navegable**, no tres ventanas independientes. Para construirla, crea **otro proyecto nuevo**; no arrastres los anteriores. Fuera de las dos horas. El HTML comparte el marco y su lógica local de referencia; eso no es una instrucción para reutilizar proyectos MAUI.

- D01: conserva validación, confirmación, contador/Intro, resumen independiente y Limpiar sin perder altas.
- D03 añade la colección visual y la selección: **la ficha deja de significar «último alta» y pasa a mostrar el socio elegido**. Cada alta confirmada lo selecciona; el resumen sigue el último ID dado de alta, aunque consultes otro. Datos compartidos, no copias de colecciones por pantalla.
- D02: normal/VIP con estilo base y variante, recursos tipados y ámbitos local/global, StaticResource/DynamicResource, AppThemeBinding y estados normales/foco/deshabilitado. Sigue los [requisitos de recursos de D02](../D02-ficha-estilo/README.md#4-tarea--qué-construir) en el proyecto nuevo; la ficha HTML conserva sus controles de demostración. El botón de tema **solo simula el ajuste de Windows**, no añade UserAppTheme al requisito MAUI.
- Aplicar nombre en ficha es una edición explícita como D02: valida, reemplaza el objeto del mismo ID y refresca lista/resumen si corresponde. El borrador sin aplicar no se filtra; navegar fuera lo descarta. VIP cambia tipo/estilo sin perder ese borrador. La edición completa con foto usa confirmación y cancelación de D03.
- Al reemplazar un objeto, recupera su versión actual por ID antes de volver a pasar el `BindingContext`. No navegues con referencias antiguas. No añadas Shell, rutas, TabBar, persistencia, servicios ni MVVM: Shell y rutas llegan en el día 4.

| Acción de integración | Resultado esperado |
|---|---|
| Alta Ana Ruiz / 28 y Bruno Díaz / 37; abrir Ana desde lista | Ficha Ana Ruiz, resumen del alta todavía Bruno Díaz. Ningún borrador de alta cambia la ficha. |
| Activar VIP en Ana, escribir Ana Prado; bloquear/habilitar y Aplicar | Entry/Aplicar realmente deshabilitados durante el bloqueo; después ficha/lista Ana Prado VIP, Bruno intacto. |
| Intentar renombrar Ana a Bruno Díaz o alta con ANA PRADO | Error de duplicado sin cambiar objetos. Nombre vacío en ficha también se rechaza. |
| Editar Bruno a Bruno Sol con foto y confirmar | Su fila/ficha y el resumen del último alta se actualizan, sin sumar socio ni alterar Ana. |
| Alternar recurso, VIP y tema con un borrador de carné | Estático conserva color inicial, dinámico y trazo normal cambian; VIP conserva dorado. Tema afecta toda la app, no marco ni datos/borrador. |
| Bloquear, Tab; cambiar tema desde Windows (botón simulado en HTML) | Tab evita controles deshabilitados; foco/hover/Normal legibles en claro y oscuro; datos conservados. |
| Navegar, cancelar edición/borrado, recargar estando en ficha | Cancelar no filtra datos; tras recargar, ficha vacía sin socio fantasma y preferencia exterior recordada. |
