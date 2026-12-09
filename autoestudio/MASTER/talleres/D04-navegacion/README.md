# Día 4 · Navegación profesional

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Fusión D01–D04](fusion.html) · [Mapa del día](../../MAPA-VIDEOS.md#día-4--navegación)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy construyes la navegación de la app del club. Un menú lateral lleva a «Club», con dos pestañas (Socios y Horario), y a «Acerca del club». En Socios, tocar un socio abre su ficha y atrás vuelve a la lista; «Nuevo socio» abre una página que tapa toda la app hasta que la cierras, y «Ayuda» está en el menú de la barra superior. Cada pestaña recuerda dónde te habías quedado.

Crea un proyecto MAUI **nuevo, desde cero**: la navegación del club con Shell. No arrastres D01–D03. La referencia es [modulo.html](modulo.html); el marco exterior (franja de días, carril de pantallas, interruptor) no se programa en MAUI.

Practicarás `AppShell` con **Flyout** (`FlyoutItem`, `MenuItem`, `Shell.FlyoutHeader`), **pestañas** dentro de un elemento del flyout, **rutas** registradas con `Routing.RegisterRoute` y `GoToAsync` con un parámetro `?id=`, **ToolbarItem** primario y secundario, y una **página modal** con `PushModalAsync`/`PopModalAsync`. Verás también qué papel tiene `NavigationPage` (D03 y los vídeos 007/059) y por qué **no se mezcla con Shell**. La barra personalizada (`Shell.TitleView`) es una ampliación (sección 5).

**Dos horas obligatorias:** 28 min 49 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 48 min 49 s**, con 11 min de margen para consultar la documentación de los huecos sin vídeo (`<TabBar>`, `PopModalAsync`). El marco mantiene el presupuesto conservador de 39 min del mapa, que incluía TitleView y tramos opcionales. La fusión es opcional, fuera de las dos horas.

## 2. Vídeos

### Principales · trece tramos, no vídeos enteros

Minutos y contenido heredados de la verificación por subtítulos de B1/B2, **no de una nueva inspección audiovisual en B7**. Cada enlace abre el segundo inicial. **Ningún vídeo de Shell elegido se ejecuta en Windows**: las demostraciones de El Camino Dev son en Android y la de Humberto Jaimes no se identificó como Windows; la sección 6 explica qué cambia.

| Vídeo | Tramo | Qué observar |
|---|---|---|
| 007 · NavigationPage | [00:43–01:25](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=43s) | La pila LIFO: cada página nueva se apila encima y volver la retira. Es la misma idea que usa Shell por debajo. |
| 007 · NavigationPage | [04:16–05:40](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=256s) | Envuelve la raíz en `NavigationPage`. **Solo como contraste**: en una app Shell no se hace (sección 3). El arranque con `MainPage =` del vídeo es antiguo. |
| 007 · NavigationPage | [06:44–08:52](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=404s) | `PushAsync` desde un `Clicked`. Tradúcelo a Shell: apilar el detalle es `GoToAsync("socio?id=…")`. |
| 007 · NavigationPage | [10:19–13:52](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=619s) | `PushModalAsync` frente a `PushAsync`: la modal no tiene barra ni botón atrás. **No enseña `PopModalAsync`**: se completa con Learn y la bóveda. |
| 059 · ToolbarItem | [00:51–01:31](https://www.youtube.com/watch?v=0pGmktKXg9M&t=51s) | Qué es un elemento de barra de herramientas. |
| 059 · ToolbarItem | [03:35–06:20](https://www.youtube.com/watch?v=0pGmktKXg9M&t=215s) | `ContentPage.ToolbarItems` en XAML, `Text` y `Clicked`. |
| 059 · ToolbarItem | [07:45–10:51](https://www.youtube.com/watch?v=0pGmktKXg9M&t=465s) | El manejador con `(ToolbarItem)sender`. Necesita una barra: él usa `NavigationPage`; en tu app la barra la pone Shell. |
| 059 · ToolbarItem | [10:51–12:54](https://www.youtube.com/watch?v=0pGmktKXg9M&t=651s) | `Order="Primary"` frente a `Secondary` (menú de tres puntos). |
| El Camino Dev · Jerarquía en Shell (parte 2) | [06:45–09:52](https://www.youtube.com/watch?v=a4x-z6xDmiA&t=405s) | `FlyoutItem` que agrupa varias `ShellContent`: el elemento del flyout con pestañas. Demo en Android. |
| El Camino Dev · Jerarquía en Shell (parte 2) | [09:52–11:58](https://www.youtube.com/watch?v=a4x-z6xDmiA&t=592s) | `Tab` anidado y cuándo hay que declararlo explícitamente. |
| Humberto Jaimes · 29 Páginas con pestañas y pila | [01:07–05:15](https://www.youtube.com/watch?v=qUJherSsyxM&t=67s) | `Routing.RegisterRoute` y `Shell.Current.GoToAsync` dentro de un `Clicked`, en code-behind como en clase. |
| Humberto Jaimes · 29 Páginas con pestañas y pila | [06:17–08:43](https://www.youtube.com/watch?v=qUJherSsyxM&t=377s) | Query string `?nombre=…` y `[QueryProperty]`. Tú pasas el **id**, no el nombre. |
| Humberto Jaimes · 29 Páginas con pestañas y pila | [09:47–10:28](https://www.youtube.com/watch?v=qUJherSsyxM&t=587s) | Volver con `GoToAsync("..")`. |

Suma: 467 s (007) + 514 s (059) + 313 s (jerarquía) + 435 s (rutas) = **1729 s = 28 min 49 s**.

### Complementarios · opcionales, fuera de las dos horas

| Vídeo | Tramo | Para qué |
|---|---|---|
| Abhay Prince · TitleView **EN** | [00:20–01:04](https://www.youtube.com/watch?v=beLL3ti-rS0&t=20s) | `<TabBar>` declarado en `AppShell`. Es el único de los vídeos elegidos con `<TabBar>` explícito, y en inglés. |
| Humberto Jaimes · 27 Navegación flotante | [02:52–04:17](https://www.youtube.com/watch?v=7lpka8iEj0Q&t=172s) · [06:45–08:12](https://www.youtube.com/watch?v=7lpka8iEj0Q&t=405s) | `FlyoutItem` con `FlyoutIcon` y `Shell.FlyoutHeader`. |
| El Camino Dev · Rutas (parte 5) | [01:02–02:04](https://www.youtube.com/watch?v=DR4k64QZ0Z8&t=62s) · [03:07–05:34](https://www.youtube.com/watch?v=DR4k64QZ0Z8&t=187s) | La propiedad `Route` y la ambigüedad de las rutas absolutas. |
| El Camino Dev · Pasar datos en Shell | [05:57–08:45](https://www.youtube.com/watch?v=r5amLPFfshY&t=357s) | De `[QueryProperty]` a `IQueryAttributable` con diccionario. |
| El Camino Dev · Shell (parte 1) | [08:43–10:50](https://www.youtube.com/watch?v=h5xFREqq4sg&t=523s) | `ShellContent` desde cero; tu plantilla ya trae `AppShell`. |
| 008 · TabbedPage | [00:43–03:10](https://www.youtube.com/watch?v=ZVDYrwxz0iw&t=43s) | Contraste: pestañas sin Shell. En clase las pestañas se hacen con Shell. |
| 006 · FlyoutPage | [01:08–02:34](https://www.youtube.com/watch?v=jOsH9s8RcEc&t=68s) | Contraste: menú lateral sin Shell; el autor avisa de que no es compatible con Shell. |

**Sin vídeo verificado** (consulta la sección 3): `<TabBar>` en castellano, cerrar una modal con `PopModalAsync`, `Shell.TitleView` en castellano y cualquier demostración de Shell en Windows. No se presentan como demostrados.

## 3. Temario y documentación oficial

### Bóveda y prácticas · solo lectura

Rutas de temario relativas a la raíz de la bóveda: `Asignaturas/DI - Desarrollo de Interfaces/...`. Consulta los apartados indicados, no toda la nota.

| Nota | Apartados concretos y uso |
|---|---|
| [Shell básico](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell básico.md>) | «Guía visual del bloque», «2. Shell vs NavigationPage», «4. AppShell.xaml y AppShell.xaml.cs», «7. Navegación con GoToAsync» y «8. Paso de parámetros»: ruta relativa que apila, `..` que vuelve y recepción con `[QueryProperty]` o `IQueryAttributable`. |
| [Shell con Flyout](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell con Flyout.md>) | «3. Estructura de AppShell.xaml», «4. FlyoutItem», «5. MenuItem (opciones del menú)», «6. FlyoutHeader (cabecera personalizada)», «8.3. Diferencias entre `//ruta`, `ruta` y `..`» y «12. Flyout vs TabBar vs FlyoutPage». Una sección del flyout no se registra; un detalle sí. |
| [Shell con Tabs](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell con Tabs.md>) | «Guía visual del bloque» (una pila por pestaña), «3. Estructura de AppShell.xaml», «4. TabBar y Tab» y «10. TabBar vs TabbedPage». |
| [Tabs y Flyout combinados](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Tabs y Flyout combinados.md>) | «3.1 Estructura jerárquica: Flyout que contiene Tabs»: es la estructura del taller. «2.3»: `IsVisible="False"` en el flyout rompe la navegación absoluta. |
| [Shell Routing avanzado](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Shell Routing avanzado.md>) | Solo «7. Paso de objetos complejos sin duplicar → Solución: pasar solo el ID y recuperar el objeto»: por eso la ruta lleva `id`. El resto (deep linking, botón atrás) queda fuera. |
| [Modal](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Modal.md>) | «Guía visual del bloque», «4. Métodos de navegación modal», «7.1 Botón "Cancelar" / "Cerrar" en el contenido» y «9. Modal vs PushAsync (no modal)»: `PopAsync` no cierra una modal. |
| [ToolbarItem](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - ToolbarItem.md>) | «Lo que acabas de aprender»: Primary visible, Secondary en el menú de tres puntos; si no hay Secondary, no aparece el menú. |
| [NavigationPage](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - NavigationPage.md>) | «2. El concepto de pila» y «4. Métodos de navegación», para traducir `PushAsync`/`PopAsync` de los vídeos a rutas. |
| [Resumen de navegación](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Navegación y asincronía/DI - Resumen de navegación.md>) | «2. Mapa mental de la navegación → Shell vs Clásica» y «3. Las 6 técnicas de navegación»: qué técnica pertenece a cada familia. |
| Prácticas | [Actividad 3 · Biblioteca](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 3 - Biblioteca.md>) «Qué se pide»: tres páginas con `TabBar`. [Actividad 4 · TienDaApp](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - TienDaApp.md>) «Qué se pide»: `ToolbarItems` de altas. [Actividad 5 · Diario](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 5 - Mi Diario de Bienestar.md>) «Qué se pide»: Flyout con `FlyoutItem`. Enunciados en [práctica 03](../../../../practicas/03-biblioteca/README.md), [04](../../../../practicas/04-tienda/README.md) y [05](../../../../practicas/05-diario-bienestar/README.md). |

### Microsoft Learn · apartados y miembros

| Elemento | Apartados enlazados | Qué localizar |
|---|---|---|
| Jerarquía | [Jerarquía visual](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/#app-visual-hierarchy) | `FlyoutItem`/`TabBar` → `Tab` → `ShellContent`. |
| Pestañas | [Pestañas inferiores](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/tabs#bottom-tabs) · [Abajo y arriba](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/tabs#bottom-and-top-tabs) · [Apariencia](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/tabs#tab-appearance) | `TabBar`, `Tab`, `ShellContent`, `Title`, `Icon`. Aviso literal de la página: «El tipo TabBar desactiva el flyout». La página **no dice** dónde se dibujan las pestañas en Windows. |
| Flyout | [Elementos](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/flyout#flyout-items) · [MenuItem](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/flyout#menu-items) · [Cabecera](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/flyout#flyout-header) · [Comportamiento](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/flyout#flyout-behavior) | `FlyoutItem` («las pestañas se muestran cuando un FlyoutItem contiene más de un objeto ShellContent»), `FlyoutDisplayOptions` (`AsSingleItem` por defecto), `MenuItem.Clicked`, `Shell.FlyoutHeader`, `FlyoutBehavior`. |
| Rutas | [Registrar](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#register-detail-page-routes) · [Navegar](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#perform-navigation) · [Relativas](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#relative-routes) · [Volver](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#backwards-navigation) | `Routing.RegisterRoute` solo para páginas fuera de la jerarquía visual; `Shell.Current.GoToAsync`; `".."`. Las rutas absolutas `//` no sirven para páginas registradas. |
| Parámetros | [Pasar datos](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#pass-data) · [Recibir datos](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/navigation#receive-navigation-data) | Query string `?id=`, `[QueryProperty]`, `IQueryAttributable.ApplyQueryAttributes`. La bóveda advierte que el parámetro no está disponible en el constructor. |
| ToolbarItem | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/toolbaritem#create-a-toolbaritem) · [Comportamiento](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/toolbaritem#define-button-behavior) · [Primario y secundario](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/toolbaritem#primary-and-secondary-toolbar-items) | `Text`, `Clicked`, `Order`, `Priority`. En Android y Windows los `Secondary` aparecen tras tres puntos, en una lista vertical. |
| Modal | [Apilar modal](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#push-pages-to-the-modal-stack) · [Cerrar modal](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#pop-pages-from-the-modal-stack) · [Modo de presentación](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/pages#set-page-presentation-mode) | `Navigation.PushModalAsync`, `Navigation.PopModalAsync`. En Shell la propiedad `Navigation` sigue disponible; `Shell.PresentationMode="Modal"` es la alternativa por ruta, no requisito. |
| NavigationPage | [Apilar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#push-pages-to-the-navigation-stack) · [Desapilar](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#pop-pages-from-the-navigation-stack) | `PushAsync`, `PopAsync`. La misma página avisa de que `NavigationPage` **no es compatible con las aplicaciones Shell** y produce una excepción. |
| Contraste | [FlyoutPage](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/flyoutpage#create-a-flyoutpage) · [TabbedPage](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/tabbedpage#create-a-tabbedpage) | `Flyout`, `Detail`, `IsPresented`; páginas hijas de `TabbedPage`. No se usan hoy. |

## 4. Tarea · qué construir

### Proyecto y pantallas

1. Proyecto MAUI nuevo con la plantilla que ya trae `AppShell`; code-behind y eventos. Modelo `Socio` con `Id` estable, `Nombre`, `Edad` y `EsVip`. Una colección **estática en memoria** con tres socios ficticios (Ana Ruiz / 28, Bruno Díaz / 37 VIP, Carla Gil / 22), para que la lista y la página de detalle lean los mismos objetos. No es un servicio ni se guarda al cerrar.
2. `AppShell.xaml`: `FlyoutBehavior="Flyout"`, `Shell.FlyoutHeader` con el nombre del club, un `FlyoutItem` **Club** con dos `ShellContent` (**Socios** y **Horario**), un segundo `FlyoutItem` **Acerca del club** y un `MenuItem` **Ayuda** cuyo `Clicked` muestra un `DisplayAlert`. Al tener dos `ShellContent`, Club se ve como pestañas. **No uses `<TabBar>` aquí: desactiva el flyout.** Da a cada elemento su `Route`.
3. `AppShell.xaml.cs`: registra **solo** la ruta del detalle (`socio` → página de ficha). Las secciones del flyout y las pestañas no se registran.
4. Página Socios: lista de los tres socios (con lo que sabes de D03, sin CRUD) y dos `ToolbarItem`: **Nuevo socio** (`Primary`) abre la modal; **Ayuda** (`Secondary`) muestra un `DisplayAlert`. Tocar un socio navega con una ruta relativa que lleva su id (`socio?id=…`).
5. Página de ficha (ruta `socio`): recibe el `id` con `[QueryProperty]` o `IQueryAttributable`, **busca el socio por id** y muestra «Parámetro recibido: id = N», nombre, edad y tipo. Si el id no existe, un mensaje en lugar de una ficha vacía. Usa el botón atrás que pone Shell (o `GoToAsync("..")` si añades uno propio).
6. Página modal Nuevo socio: Entry de nombre y edad, Label de error en rojo, **Guardar** y **Cancelar**. Se abre con `Navigation.PushModalAsync(new …)` y se cierra con `Navigation.PopModalAsync()`. Es una página nueva en cada apertura, así que el borrador anterior no reaparece.
7. Horario y Acerca del club: páginas con `Label` fijos. Horario es la segunda pestaña; Acerca es otro `FlyoutItem` sin pestañas.

### Lógica C# · escríbela tú

- **Navegar por ruta:** en el evento de la lista construye la ruta con el `Id` del socio tocado. Si usas `SelectionChanged`, comprueba la selección nula y deja `SelectedItem = null` después de navegar, para que volver a tocar el mismo socio vuelva a funcionar.
- **Recibir:** lee el parámetro en el setter de `[QueryProperty]` o en `ApplyQueryAttributes`, nunca en el constructor. Convierte el texto a entero con `int.TryParse` y busca por `Id`; no confíes en el índice de la lista.
- **Pila:** cada pestaña tiene su propia pila. Si abres la ficha de Carla, cambias a Horario y vuelves a Socios, sigues en la ficha de Carla; atrás vuelve a la lista.
- **Modal:** Guardar valida igual que en D01 (nombre obligatorio de hasta 40 caracteres; edad entera 16–99; sin nombres repetidos, ignorando mayúsculas y espacios de los extremos), confirma con `DisplayAlert`, añade el socio con el id siguiente y **después** llama a `PopModalAsync`. Cancelar la confirmación deja la modal abierta con lo escrito. Cancelar la modal no añade nada. Usa `await` en los manejadores (`async void` solo en eventos).
- **ToolbarItem:** un manejador por elemento, conectado una vez.

**Diferencia con los vídeos:** socios de un club con pestañas dentro de un elemento del flyout, ruta con **id** (no nombre), ficha que busca el socio y modal con validación. Ni el `MainPage =` del 007 ni `NavigationPage` en la raíz.

### Reparto de los 65 minutos

| Minutos | Resultado |
|---|---|
| 0–8 | Proyecto nuevo, `Socio` y colección estática. |
| 8–23 | `AppShell`: cabecera, Club con dos pestañas, Acerca, MenuItem. Comprobar flyout y pestañas. |
| 23–38 | Lista, registro de la ruta, ficha que recibe el id y busca el socio. |
| 38–45 | ToolbarItems primario y secundario. |
| 45–65 | Modal: formulario, validación, confirmación, cierre y refresco de la lista. |

Son estimaciones, no una construcción nativa cronometrada. Pide a la IA una pista sobre un miembro concreto, no la solución. Los 15 minutos de comprobación son aparte.

## 5. Ampliación profesional

Visible en los HTML solo con «Ver con ampliaciones»; lleva la etiqueta **Ampliación: Shell.TitleView**. No hace falta para el temario ni cuenta en las dos horas.

### Shell.TitleView · barra personalizada

- **Qué es:** propiedad adjunta de tipo `View` que pone cualquier vista en la barra de navegación de la página, en lugar del título de texto. La bóveda no tiene nota de TitleView.
- **Dónde se usa:** en la página Socios, un cuadro de color, el título en negrita y un `Label` con el número de socios.
- **Por qué es mejor:** la barra informa (cuántos socios hay) sin quitar espacio a la lista, y se escribe en la propia página.
- **Propiedades:** `Shell.TitleView` (en Shell; en una app con `NavigationPage` sería `NavigationPage.TitleView`, la que muestra el 007). `WidthRequest`/`HeightRequest`: Learn avisa de que muchas vistas no aparecen en la barra si no se especifica su tamaño. `VerticalOptions="Center"` centra en la altura de la barra. Si la página pone `Shell.NavBarIsVisible="False"`, el TitleView no se muestra (misma página de Learn).
- **Vídeos:** [Abhay Prince · 03:54–05:44](https://www.youtube.com/watch?v=beLL3ti-rS0&t=234s) **EN** (Grid, Border, Image y Label en `Shell.TitleView`); límites de altura en [11:20–12:26](https://www.youtube.com/watch?v=beLL3ti-rS0&t=680s). Contraste con `NavigationPage.TitleView` en [007 · 23:57–26:47](https://www.youtube.com/watch?v=9cUEQshOyiQ&t=1437s). Learn: [vistas en la barra](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/shell/pages#display-views-in-the-navigation-bar).

Fragmento clave (dentro del `ContentPage` de Socios):

```xml
<Shell.TitleView>
    <HorizontalStackLayout Spacing="8" VerticalOptions="Center">
        <Border WidthRequest="24" HeightRequest="24" StrokeThickness="0"
                BackgroundColor="{StaticResource Primary}" />
        <Label Text="Socios" FontAttributes="Bold" FontSize="16" VerticalOptions="Center" />
        <Label x:Name="TotalSocios" VerticalOptions="Center" />
    </HorizontalStackLayout>
</Shell.TitleView>
```

El texto de `TotalSocios` se actualiza desde el code-behind al volver de la modal. Ningún vídeo elegido muestra TitleView en Windows: comprueba su altura en tu ventana.

## 6. Criterios de comprobación · Windows

| Acción | Resultado esperado |
|---|---|
| Abrir el módulo | Pestaña Socios activa con tres socios; el flyout muestra la cabecera y marca **Club**. |
| Pulsar Horario y después Socios | Cambia la página y la pestaña marcada. |
| Pulsar el botón de hamburguesa dos veces | El flyout se pliega y se vuelve a abrir; las pestañas siguen visibles. |
| Acerca del club en el flyout; después Club | Acerca no tiene pestañas y queda marcada. Club vuelve a la última pestaña usada. |
| MenuItem Ayuda | `DisplayAlert`; no cambia de página ni queda marcado como sección. |
| Tocar Bruno Díaz | Ficha de Bruno con «Parámetro recibido: id = 2»; la pestaña Socios sigue marcada. |
| Atrás; Carla con teclado (Tab e Intro) | Lista; después ficha de Carla con id = 3. |
| En la ficha de Carla: Horario y otra vez Socios | Sigue la ficha de Carla (pila de la pestaña). Atrás vuelve a la lista. |
| Abrir Ana, Bruno y Ana seguidas, volviendo cada vez | Cada ficha es del socio tocado; nunca la anterior. |
| ToolbarItem «⋯» (Más opciones); Escape; reabrir y Ayuda | Lista vertical con Ayuda; Escape la cierra; Ayuda muestra el diálogo. |
| ToolbarItem Nuevo socio | Modal a ventana completa: sin flyout, pestañas ni barra. |
| Guardar vacío; edades vacía, abc, 15, 100, 16.5, 1e2; ` ana ruiz ` | Error rojo, sin diálogo; conserva lo escrito. Duplicado detectado. |
| Escribir Eva Soto / 24 y Cancelar; reabrir | Vuelve a Socios con tres socios; la modal reabre vacía. |
| Eva Soto / 24, Guardar, Cancelar el diálogo; Intro en edad | Modal abierta con lo escrito; un solo diálogo. |
| Confirmar | La modal se cierra, Socios muestra cuatro filas y Eva abre con id = 4. |
| Interruptor de ampliaciones | Apagado: título «Socios». Encendido: TitleView con «3 socios» (o 4) y etiqueta que lleva a la sección 5. Se recuerda al recargar. |
| A/B, días y recarga con `#detalle` | Módulo y fusión enlazados; los siete días enlazan. La ficha sin parámetro muestra el aviso, no un socio. |
| `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Navegable, sin desbordamiento horizontal; a poca altura se desplaza la página interior. Consola limpia y cero peticiones externas. |

**Sobre tu proyecto MAUI:** revisa que `AppShell.xaml` no tenga `<TabBar>` junto al flyout, que `RegisterRoute` solo registre la ficha, que el id se lea en `ApplyQueryAttributes`/`[QueryProperty]` y que la modal se cierre con `PopModalAsync` (`PopAsync` no la cierra). No envuelvas ninguna página de Shell en `NavigationPage`. El HTML demuestra comportamientos, **no certifica** tu XAML ni ejecuta una app MAUI.

**Windows frente a Android:** ningún vídeo elegido ni la documentación consultada muestran Shell en Windows, así que **compruébalo en tu ventana**. El HTML lo dibuja como lo imita el marco: el flyout como panel lateral con botón de hamburguesa y las pestañas arriba. Learn describe el flyout, sin distinguir plataforma, como accesible «a través de un icono o deslizando desde el lado de la pantalla», y llama «pestañas inferiores» a las del `TabBar`: es lo que verás en Android. Los `ToolbarItem` secundarios usan tres puntos en Android y en Windows. Las modales y el botón atrás tienen aspecto nativo distinto. No se ha ejecutado ninguna app nativa como parte de esta referencia.

## 7. Fusión · opcional

[fusion.html](fusion.html) integra **D01 + D02 + D03 + D04 en una única app navegable**. Para construirla, crea **otro proyecto nuevo**; no arrastres los anteriores. Fuera de las dos horas. El HTML reutiliza el marco y su lógica local de referencia; eso no es una instrucción para reutilizar proyectos MAUI.

- **Shell (D04):** mismo flyout, cabecera, Acerca y MenuItem. Club tiene las pestañas **Socios** (lista de D03) y **Alta** (formulario de D01 con su resumen). El ToolbarItem Nuevo socio salta a la pestaña Alta con una ruta absoluta (`//club/alta`, con las `Route` que hayas puesto). Ayuda queda como `Secondary`.
- **Ficha por ruta (D02 + D04):** doble toque o «Abrir ficha» navegan a `socio?id=…`. La ficha **muestra el socio de la ruta**, no la selección ni el último alta, y conserva VIP, bloqueo del carné, «Aplicar nombre», recursos estático/dinámico y tema. Su ToolbarItem **Editar** abre la edición.
- **Edición modal (D03 + D04):** «Editar seleccionado» y Editar en la ficha abren la edición de D03 como página modal, con el socio pasado de forma explícita. Guardar confirma, reemplaza el objeto conservando su id y cierra la modal; Cancelar o salir la cierran sin guardar nombre, edad ni foto.
- **Datos (D01 + D03):** el resumen sigue el último id dado de alta; Limpiar conserva altas y resumen; validación, duplicados y confirmaciones iguales. Borrar quita también la ficha de ese socio de la pila de la pestaña. Si era el último alta, el resumen dice que se eliminó.
- Sin persistencia, servicios, MVVM ni converters: llegan en D05–D06.

| Acción de integración | Resultado esperado |
|---|---|
| Alta Ana Ruiz / 28 y Bruno Díaz / 37 en la pestaña Alta; Limpiar | Resumen Bruno Díaz; Limpiar no lo cambia. |
| Socios: seleccionar Bruno y doble toque en Ana | Ficha de Ana con id = 1; el resumen sigue en Bruno. |
| Editar (ToolbarItem): Ana Prado y Cancelar; reabrir | Modal sin flyout; la ficha sigue Ana Ruiz y la modal reabre con Ana Ruiz. |
| Editar a `bruno díaz`; después Ana Prado y confirmar | Duplicado rechazado; después ficha Ana Prado con el mismo id. Bruno intacto. |
| Abrir ficha de un socio, pestaña Alta y volver a Socios | Sigue su ficha; atrás vuelve a la lista. |
| Borrar ese socio (cancelar y luego confirmar) | Cancelar conserva todo; confirmar lo quita de la lista y la ficha queda sin socio. |
| VIP, bloquear/habilitar, Aplicar Ana Prado, tema oscuro y color | Solo cambia Ana; el tema sigue al abrir la ficha de Bruno. |
| Elegir foto en la edición de Bruno y salir por el carril; editar Ana con foto y guardar | Bruno sin foto; solo Ana muestra la suya. |
