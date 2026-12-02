# Tema 4 (RA2) · Generación de interfaces a partir de documentos XML

Apuntes y tarea · .NET 9 MAUI como caso práctico

> **Qué es este documento.** Reúne en un solo archivo **los dos recursos del Tema 4 del Aula Virtual**: los cinco bloques de *RA2 Genera interfaces gráficos de usuario basados en XML* (bloques 1–5) y la ampliación *Recursos y Estilos en .NET MAUI* (bloque 6). El contenido original se conserva completo: tablas, código y explicaciones.
> Los recuadros **🧪 Ejemplo añadido** y **🎯 Para el examen** **no están en el original**: son ejemplos de cómo funciona cada cosa, para estudiar.
> Los diagramas del original (que eran imágenes/HTML) se han redibujado en texto.
>
> ⚠️ El índice del RA2 menciona una **tarea final**, pero el recurso publicado (revisado el 2/12/2026) no la incluye.

---

<a id="indice"></a>
## Índice

- [Introducción del tema](#intro)
- [1. Por qué XML para interfaces](#b1)
  - [Imperativo (C#) frente a declarativo (XAML)](#b1-0)
  - [1.1. Ventajas concretas](#b1-1)
    - [Independencia de plataforma](#b1-1a) · [Legibilidad y control de versiones](#b1-1b) · [Interoperabilidad de herramientas](#b1-1c) · [Separación de responsabilidades](#b1-1d) · [Inspeccionabilidad](#b1-1e)
- [2. Comparativa de lenguajes XML de interfaz](#b2)
  - [2.1. Tabla general](#b2-1)
  - [2.2. Sintaxis representativa: un botón en cada lenguaje](#b2-2)
  - [2.3. Comparativa por concepto](#b2-3)
  - [2.4. Por qué unos triunfaron y otros no](#b2-4)
  - [🎯 Cómo responder la pregunta teórica (2.1 + 2.3)](#b2-examen)
- [3. Anatomía del documento XAML](#b3)
  - [3.1. Estructura mínima](#b3-1)
  - [3.2. Elementos y atributos](#b3-2)
  - [3.3. Propiedades como elementos](#b3-3)
  - [3.4. Estilos: definir y aplicar con StaticResource](#b3-4)
  - [🧪 Mover estilos a un ResourceDictionary](#b3-rd)
  - [3.5. Jerarquía y árbol de controles](#b3-5)
- [4. Qué genera MAUI a partir del XAML](#b4)
  - [4.1. La clase parcial](#b4-1)
  - [4.2. Dónde está el código generado en .NET 9](#b4-2)
  - [4.3. Modos de compilación del XAML](#b4-3)
  - [4.4. Consecuencias prácticas](#b4-4)
- [5. Eventos y controladores](#b5)
  - [5.1. Declaración en XAML](#b5-1)
  - [5.2. Suscripción en C#](#b5-2)
  - [5.3. Secuencia de ejecución](#b5-3)
  - [5.4. Eventos que se encadenan](#b5-4)
  - [🧪 Mover un evento del XAML al C# (y al revés)](#b5-mover)
- [6. Ampliación: Recursos y estilos en .NET MAUI](#b6)
  - [6.1. ResourceDictionary: el almacén](#b6-1)
  - [6.2. Ámbitos y orden de búsqueda (lookup)](#b6-2)
  - [6.3. StaticResource frente a DynamicResource](#b6-3)
  - [6.4. Cuándo usar cada uno: cambio de tema en vivo](#b6-4)
  - [6.5. Estilos con DynamicResource interno](#b6-5)
- [Chuleta final](#chuleta)

---

<a id="intro"></a>
## Introducción del tema

En el tema anterior construiste interfaces con MAUI y XAML. Este tema no repite esa construcción: se centra en el **documento XML como artefacto** —qué genera la herramienta, qué escribes tú, cómo se compara XAML con otros lenguajes de descripción de interfaces, y cómo se modifica y se explota sin depender del diseñador visual.

El tema se organiza en cinco bloques de estudio y una tarea final. La tarea es independiente de las aplicaciones que hayas hecho antes: se entrega un proyecto nuevo con un enunciado y un código de partida que se proporcionan aquí.

| Bloque | Contenido |
| --- | --- |
| **1. Por qué XML para interfaces** | Separación UI/lógica, multiplataforma, control de versiones e interoperabilidad de herramientas. |
| **2. Comparativa de lenguajes XML de interfaz** | XAML, XUL, UIML, SVG y MXML: origen, estado, sintaxis representativa y ámbito de aplicación. |
| **3. Anatomía del documento XAML** | Elementos, atributos, namespaces, `x:Name`, recursos y jerarquía de controles. |
| **4. Qué genera MAUI a partir del XAML** | `InitializeComponent`, inflado en runtime, XamlC y Source Generation. |
| **5. Eventos y controladores** | Declaración en XAML, firma del manejador, secuencia de ejecución y diferencia declarativo/imperativo. |

Los cinco lenguajes del temario (XAML, XUL, UIML, SVG y MXML) se tratan en el bloque 2. El resto de bloques usa XAML de .NET MAUI como caso práctico porque es el que tienes instalado y el que permite generar código ejecutable en el aula.

[↑ Índice](#indice)

---

<a id="b1"></a>
## 1. Por qué XML para interfaces

*Separar la descripción de la interfaz de su lógica*

<a id="b1-0"></a>
Una interfaz de usuario se puede construir de dos formas: escribiendo código imperativo que crea y configura cada control, o describiendo la interfaz en un documento declarativo que la herramienta traduce a objetos. XML es la segunda opción. La diferencia no es cosmética: cambia qué se puede versionar, qué se puede reutilizar y qué se puede inspeccionar.

**Enfoque imperativo (C# puro)**
Se dan órdenes paso a paso: crear objetos, configurar propiedades y ensamblar la jerarquía manualmente.

```csharp
var layout = new VerticalStackLayout { 
    Padding = 30 
};

var boton = new Button {
    Text = "Entrar",
    BackgroundColor = Colors.Blue,
    TextColor = Colors.White
};
boton.Clicked += OnEntrarClicked;

layout.Children.Add(boton);
Content = layout;
```

**Enfoque declarativo (XAML)**
Se describe directamente el resultado final y su jerarquía visual mediante etiquetas anidadas.

```xml
<VerticalStackLayout Padding="30">

    <Button Text="Entrar"
            BackgroundColor="Blue"
            TextColor="White"
            Clicked="OnEntrarClicked" />

</VerticalStackLayout>
```

**Fíjate en la diferencia:** en C# tienes que leer la lógica de ejecución para deducir qué aspecto tendrá la pantalla. En XAML, la propia indentación del texto refleja exactamente cómo están anidados los controles en la interfaz.

> **🧪 Ejemplo añadido — la misma pantalla, un nivel más.** Añadimos un `Label` encima del botón. Compara cuánto cambia cada versión:
>
> ```csharp
> // Imperativo: hay que crear el objeto y acordarse de añadirlo en el orden correcto
> var titulo = new Label { Text = "Bienvenido", FontSize = 24 };
> layout.Children.Add(titulo);   // ← si esta línea va después de Add(boton), el título sale debajo
> layout.Children.Add(boton);
> ```
>
> ```xml
> <!-- Declarativo: el orden en el texto ES el orden en pantalla -->
> <VerticalStackLayout Padding="30">
>     <Label Text="Bienvenido" FontSize="24" />
>     <Button Text="Entrar" BackgroundColor="Blue" TextColor="White"
>             Clicked="OnEntrarClicked" />
> </VerticalStackLayout>
> ```
>
> Equivalencias que conviene ver: `new Button { Text = "Entrar" }` ⇔ `<Button Text="Entrar" />`; `boton.Clicked += OnEntrarClicked;` ⇔ `Clicked="OnEntrarClicked"`; `layout.Children.Add(boton)` ⇔ poner `<Button>` **dentro** de `<VerticalStackLayout>`.

<a id="b1-1"></a>
### 1.1. Ventajas concretas

<a id="b1-1a"></a>
#### Independencia de plataforma

El mismo documento XAML de MAUI se compila para Windows, Android, iOS y macOS. La herramienta traduce el mismo árbol de elementos a controles nativos de cada plataforma. Sin un documento intermedio, cada plataforma requería una interfaz escrita a mano en su propio toolkit. Esto es exactamente lo que buscaba UIML en los años 2000, y lo que XAML resolvió dentro de un framework vivo.

```text
            MainPage.xaml
        <Button Text="Entrar" />
         1 único documento XML
                  │
                  ▼
              .NET MAUI
           Handlers nativos
      (traduce cada etiqueta)
                  │
   ┌──────────────┼──────────────┬─────────────────────┐
   ▼              ▼              ▼                     ▼
Android        Windows          iOS                  macOS
MaterialButton WinUI Button     UIButton             UIButton (Catalyst)
```

El mismo elemento `<Button>` en XAML se materializa como el control nativo de cada sistema operativo.

<a id="b1-1b"></a>
#### Legibilidad y control de versiones

Un cambio en un documento XML produce un diff legible: una línea modificada, un atributo cambiado, un elemento añadido. Si la interfaz se construyera con código imperativo, un cambio de posición de un botón aparecería mezclado con llamadas a constructores, configuración de propiedades y registros de eventos. El documento XML aísla el cambio visual.

> **🧪 Ejemplo añadido — un diff de XAML.** Cambiar el color del botón produce exactamente esto en `git diff`:
>
> ```diff
>      <Button Text="Entrar"
> -            BackgroundColor="Blue"
> +            BackgroundColor="Green"
>              TextColor="White"
>              Clicked="OnEntrarClicked" />
> ```
>
> Una línea, un atributo, y se entiende sin ejecutar nada.

<a id="b1-1c"></a>
#### Interoperabilidad de herramientas

Al ser un formato de texto estructurado y estándar, múltiples herramientas pueden leerlo, validarlo y transformarlo sin romper el proyecto. En frameworks como WPF existe un diseñador visual que genera y lee XAML directamente; en .NET MAUI no hay diseñador visual *drag & drop*, pero el formato XAML permite herramientas como **XAML Hot Reload**, **XAML Live Preview**, autocompletado inteligente y exportadores desde herramientas de diseño (como Figma).

> **🧪 Ejemplo añadido.** En el propio repositorio usamos **XAML Styler** (`Settings.XamlStyler`): una herramienta que lee el XAML y lo reordena/indenta sin cambiar su significado. Funciona precisamente porque el XAML es XML estándar.

<a id="b1-1d"></a>
#### Separación de responsabilidades

Quien diseña la interfaz toca el XAML. Quien programa la lógica toca el C#. El contrato entre ambos es el documento XML: los nombres de los controles (`x:Name`) y los nombres de los manejadores de eventos (`Clicked="..."`). Esa frontera permite que dos personas trabajen en paralelo sin pisarse.

> **🧪 Ejemplo añadido — el contrato entre XAML y C#.**
>
> ```xml
> <!-- Lo escribe quien diseña -->
> <Entry x:Name="UsuarioEntry" Placeholder="Usuario" />
> <Label x:Name="SaludoLabel" />
> <Button Text="Saludar" Clicked="OnSaludarClicked" />
> ```
>
> ```csharp
> // Lo escribe quien programa: solo necesita conocer los tres nombres del contrato
> private void OnSaludarClicked(object? sender, EventArgs e)
> {
>     SaludoLabel.Text = $"Hola, {UsuarioEntry.Text}";
> }
> ```
>
> El diseñador puede cambiar colores, tamaños o el layout entero sin romper nada, **mientras no cambie `UsuarioEntry`, `SaludoLabel` ni `OnSaludarClicked`**.

<a id="b1-1e"></a>
#### Inspeccionabilidad

Un documento XML se puede abrir, buscar, comparar y analizar con herramientas estándar. Puedes saber qué controles tiene una pantalla sin ejecutarla. Puedes contar cuántos `Entry` hay en un formulario con una búsqueda de texto. Esa capacidad de auditoría es la que permite tareas como la que se pide en el bloque 6.

> **🧪 Ejemplo añadido.** Sin ejecutar la app:
>
> ```bash
> grep -c "<Entry" MainPage.xaml          # cuántos Entry hay
> grep -n "Clicked=" *.xaml               # qué controles tienen evento y qué método llaman
> grep -n "x:Name=" MainPage.xaml         # qué controles son accesibles desde C#
> ```

Estas ventajas no son exclusivas de XAML. Cualquier lenguaje de descripción de interfaces basado en XML las comparte en mayor o menor medida. Lo que cambia entre ellos es el ecosistema, el estado del proyecto y la herramienta que los soporta.

[↑ Índice](#indice)

---

<a id="b2"></a>
## 2. Comparativa de lenguajes XML de interfaz

*XAML, XUL, UIML, SVG y MXML*

Los cinco lenguajes comparten una idea: describir una interfaz de usuario con etiquetas y atributos XML. Pero responden a contextos distintos, tienen estados de madurez muy diferentes y no cubren el mismo ámbito. Esta sección los sitúa y los compara por concepto, no por sintaxis exhaustiva.

<a id="b2-1"></a>
### 2.1. Tabla general

| Lenguaje | Origen | Ámbito de aplicación | Estado en 2026 |
| --- | --- | --- | --- |
| **XAML** | Microsoft, 2006 (WPF). Extendido a MAUI, WinUI, Avalonia, Xamarin.Forms. | Aplicaciones de escritorio, móviles y multiplataforma dentro del ecosistema .NET. | Vivo y en evolución (.NET 9/10). Es el estándar de facto en .NET. |
| **XUL** | Mozilla, 1999. Motor Gecko. | Aplicaciones basadas en el motor de Firefox (Thunderbird, extensiones antiguas). | En retirada. Mozilla migra su UI a HTML/Web Components. XUL sigue vivo solo en Thunderbird y en remanentes de Firefox. |
| **UIML** | Académico y empresarial, 1998-2008 (Harmonia, OASIS). | Descripción abstracta de interfaces para transformarlas a distintos toolkits (Java Swing, HTML, WML, Qt). | Nicho. Sin adopción industrial masiva. Se estudia como antecedente conceptual. |
| **SVG** | W3C, 2001 (recomendación). | Gráficos vectoriales en web, iconos, mapas, visualizaciones. | Vivo y omnipresente. No es un lenguaje de interfaz de usuario en el sentido de MAUI. |
| **MXML** | Macromedia/Adobe, 2004. Runtime Flash/Flex. | Aplicaciones RIA (Rich Internet Applications) dentro de Flash Player o AIR. | Descatalogado. Adobe abandonó Flash en 2020. Flex pasó a Apache y está en mantenimiento residual. |

> **🧪 Regla mnemotécnica (añadida).** Cada lenguaje va atado a su «casa»: **XAML → .NET**, **XUL → Gecko/Firefox**, **UIML → ninguna (abstracto)**, **SVG → navegador/W3C**, **MXML → Flash**. El estado de cada uno es el estado de su casa: .NET vivo ⇒ XAML vivo; Flash muerto ⇒ MXML muerto.

<a id="b2-2"></a>
### 2.2. Sintaxis representativa: un botón en cada lenguaje

Para comparar de forma tangible, así se declara un botón con texto y un manejador de evento en cada lenguaje:

#### XAML (MAUI)

```xml
<Button Text="Aceptar"
        Clicked="OnAceptarClicked"
        HorizontalOptions="Center" />
```

El atributo `Clicked` conecta con un método del code-behind. El atributo `Text` es una propiedad de la clase `Button`. El nombre del evento coincide con el nombre del evento .NET.

#### XUL

```xml
<button label="Aceptar"
        oncommand="aceptar()"
        align="center" />
```

El atributo se llama `label`, no `Text`. El evento se llama `oncommand`, no `Clicked`. El manejador se declara como código JavaScript inline o como nombre de función. La sintaxis es próxima a HTML, no a un mapeo de clases.

#### UIML

```xml
<structure>
    <part id="btnAceptar" class="Button" />
</structure>
<style>
    <property part-name="btnAceptar" name="label">Aceptar</property>
    <property part-name="btnAceptar" name="position">center</property>
</style>
```

UIML separa la estructura (`<part>`), la presentación (`<style>` con elementos `<property>`) y el comportamiento (`<behavior>`) en secciones distintas. Es más verboso, pero permite describir la interfaz de forma abstracta e independiente del toolkit destino.

#### SVG

```xml
<rect x="10" y="10" width="100" height="40" rx="6" fill="#3b82f6" />
<text x="60" y="35" text-anchor="middle" fill="white">Aceptar</text>
```

No hay botón. Hay un rectángulo y un texto. Para que sea interactivo hay que añadir JavaScript que escuche eventos del DOM. SVG describe formas, no controles: la semántica de "botón" no existe en el lenguaje.

#### MXML

```xml
<mx:Button label="Aceptar"
           click="aceptar()"
           horizontalCenter="0" />
```

Similar a XAML en estructura, pero con prefijo de namespace obligatorio (`mx:`) y un runtime distinto (Flash). El atributo `click` conecta con ActionScript, no con C#. El atributo `horizontalCenter` es específico del sistema de layout de Flex.

> **🧪 Ejemplo añadido — el mismo botón, columna a columna.** Fíjate solo en *cómo se llama cada cosa*:
>
> | | XAML | XUL | UIML | SVG | MXML |
> | --- | --- | --- | --- | --- | --- |
> | Texto del botón | `Text` | `label` | `<property name="label">` | `<text>…</text>` | `label` |
> | Evento de pulsar | `Clicked` | `oncommand` | sección `<behavior>` | *(no existe; JS)* | `click` |
> | Centrado | `HorizontalOptions="Center"` | `align="center"` | `<property name="position">` | coordenadas `x`, `text-anchor` | `horizontalCenter="0"` |
> | Lógica en | C# | JavaScript | depende del destino | JavaScript | ActionScript |

<a id="b2-3"></a>
### 2.3. Comparativa por concepto

| Concepto | XAML | XUL | UIML | SVG | MXML |
| --- | --- | --- | --- | --- | --- |
| Unidad básica | Elemento = clase .NET | Elemento = widget Gecko | `<part>` abstracta de UI | Elemento = forma geométrica | Elemento = componente Flex |
| Propiedades | Atributos y elementos de propiedad | Atributos | Elementos `<property>` | Atributos | Atributos y elementos |
| Eventos | Atributo con nombre de método C# | Atributo con código JS | Sección `<behavior>` separada | No nativo (JS vía DOM) | Atributo con código ActionScript |
| Layout | Contenedores (`Grid`, `StackLayout`) | Cajas (`hbox`, `vbox`) | Abstracto, depende del toolkit destino | Coordenadas absolutas y transforms | Contenedores (`HBox`, `VBox`, `Canvas`) |
| Lenguaje de lógica | C# (code-behind) | JavaScript | Cualquiera (genera código para el toolkit) | JavaScript | ActionScript |
| Compilación | Sí (XamlC, IL, SourceGen) | No (interpretado por Gecko) | No (transformación a otro lenguaje) | No (interpretado por navegador) | Sí (compilado a SWF) |
| Multiplataforma | Sí (mismo XAML, múltiples targets) | Solo Gecko | Sí, por diseño | Sí (navegadores) | Solo Flash/AIR |

> **🧪 Ejemplo añadido — el layout en dos lenguajes.** Dos campos uno al lado del otro:
>
> ```xml
> <!-- XAML -->
> <HorizontalStackLayout>
>     <Entry Placeholder="Nombre" />
>     <Entry Placeholder="Apellidos" />
> </HorizontalStackLayout>
>
> <!-- XUL -->
> <hbox>
>     <textbox placeholder="Nombre" />
>     <textbox placeholder="Apellidos" />
> </hbox>
>
> <!-- SVG: no hay contenedores; cada cosa va en su coordenada -->
> <rect x="0"   y="0" width="100" height="30" />
> <rect x="110" y="0" width="100" height="30" />
> ```

<a id="b2-4"></a>
### 2.4. Por qué unos triunfaron y otros no

#### XAML: integración con un framework vivo

XAML no triunfó por ser XML. Triunfó porque estaba respaldado por .NET, Visual Studio y un modelo de objetos coherente: cada etiqueta es una clase, cada atributo una propiedad, y el compilador puede verificar la correspondencia. Las herramientas leen y validan el mismo formato, y el resultado se compila a código eficiente. Esa combinación (framework + herramientas + compilador) es lo que UIML nunca tuvo.

#### XUL: atado a un motor en declive

XUL funcionó mientras Firefox fue la plataforma de aplicaciones basadas en Gecko. Cuando Mozilla decidió migrar su propia UI a HTML y Web Components, XUL perdió su razón de ser. Un lenguaje de interfaz atado a un runtime específico muere cuando el runtime deja de ser estratégico.

#### UIML: abstracto sin herramienta

UIML proponía lo correcto: describir la interfaz una vez y transformarla a distintos toolkits. Pero la transformación requería escribir y mantener mapeos para cada toolkit destino, y no había una herramienta que hiciera práctico el flujo. Sin ecosistema, el coste de adopción superaba el beneficio de la abstracción.

#### SVG: no compite en la misma categoría

SVG no es un lenguaje de interfaz de usuario en el sentido de los otros cuatro. Describe gráficos vectoriales. Se puede usar para dibujar un botón, pero el botón no existe como concepto en el lenguaje: hay que añadir JavaScript para darle comportamiento. Su éxito es real, pero en otro ámbito (visualización, iconografía, mapas).

#### MXML: murió con Flash

MXML era un buen lenguaje de descripción de interfaces para el runtime Flash. Cuando Adobe abandonó Flash en 2020, MXML perdió su runtime y, con él, su razón de existir. Es el ejemplo más claro de que un lenguaje de interfaz no sobrevive a su plataforma.

**La lección de la comparativa:** un lenguaje XML de interfaz no triunfa por su sintaxis, sino por el ecosistema que lo sostiene (framework, herramientas, compilador, comunidad). XAML es el único de los cinco que tiene los cuatro elementos vivos en 2026.

<a id="b2-examen"></a>
> **🎯 Para el examen — pregunta teórica (combina 2.1 y 2.3).** La guía del examen dice que la teoría «combinará los apartados 2.1 y 2.3». Esquema de respuesta que cubre ambos:
>
> 1. **Situar cada lenguaje (2.1):** origen, ámbito y estado. Una línea por lenguaje.
> 2. **Comparar por concepto (2.3):** elegir los conceptos que pida el enunciado (unidad básica, eventos, layout, lógica, compilación, multiplataforma).
> 3. **Relacionarlos:** el estado de 2.1 se explica con las filas de 2.3. Ejemplo de frase que combina ambos:
>    *«MXML (Adobe, 2004, aplicaciones RIA) está descatalogado porque, según la comparativa por concepto, solo funciona en Flash/AIR y su lógica es ActionScript; al abandonar Adobe Flash en 2020, perdió su único runtime. XAML, en cambio, es multiplataforma, se compila (XamlC/SourceGen) y su lógica es C#, todo ello respaldado por .NET, por lo que sigue vivo en 2026.»*
> 4. **Cerrar con la lección:** no gana la sintaxis, gana el ecosistema (framework + herramientas + compilador + comunidad).

[↑ Índice](#indice)

---

<a id="b3"></a>
## 3. Anatomía del documento XAML

*Elementos, atributos, namespaces y jerarquía*

Un archivo XAML de MAUI tiene una estructura fija que conviene reconocer antes de modificarlo. Este bloque no enseña qué controles existen (eso ya lo sabes); enseña cómo se organiza el documento y qué significa cada parte.

<a id="b3-1"></a>
### 3.1. Estructura mínima

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage
    xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
    xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
    x:Class="MiApp.MainPage">

    <VerticalStackLayout Padding="30">
        <Label x:Name="TituloLabel"
               Text="Login"
               FontSize="32"
               HorizontalOptions="Center" />

        <Entry x:Name="UsuarioEntry"
               Placeholder="Usuario" />

        <Button x:Name="EntrarButton"
                Text="Entrar"
                Clicked="OnEntrarClicked" />
    </VerticalStackLayout>

</ContentPage>
```

#### Declaración XML

La primera línea (`<?xml ... ?>`) es la declaración estándar de XML. Indica versión y codificación. No es específica de MAUI; cualquier procesador XML la entiende.

#### Namespaces

El atributo `xmlns` define el namespace por defecto: el vocabulario de elementos que se pueden usar en el documento. En MAUI apunta a `http://schemas.microsoft.com/dotnet/2021/maui`, que es donde viven las clases `ContentPage`, `Label`, `Button`, etc.

El atributo `xmlns:x` define el namespace del vocabulario XAML en sí (no de MAUI): atributos como `x:Name`, `x:Class`, `x:Key` pertenecen a ese namespace. La `x:` es una convención, no una obligación, pero es la que usa todo el mundo.

> **🧪 Ejemplo añadido — un namespace propio.** Igual que `x:`, puedes declarar un prefijo para usar tus propias clases C# en el XAML:
>
> ```xml
> <ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
>              xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
>              xmlns:modelos="clr-namespace:MiApp.Models"
>              x:Class="MiApp.MainPage">
>     <!-- modelos:Cliente es la clase MiApp.Models.Cliente -->
> </ContentPage>
> ```
>
> Sin prefijo → vocabulario de MAUI (`Button`, `Label`…). Con `x:` → vocabulario del lenguaje XAML (`x:Name`, `x:Key`…). Con tu prefijo → tus clases.

#### `x:Class`

Indica el nombre completo de la clase C# asociada a este documento. En el ejemplo, `MiApp.MainPage`. Esa clase es la que hereda de `ContentPage` y la que contiene el método `InitializeComponent()` y los manejadores de eventos.

> **🧪 Ejemplo añadido — `x:Class` tiene que coincidir con el `.xaml.cs`.**
>
> ```xml
> x:Class="MiApp.MainPage"
> ```
> ```csharp
> namespace MiApp;                              // ← "MiApp"
> public partial class MainPage : ContentPage   // ← ".MainPage"
> ```
>
> Si renombras la clase o el namespace en un lado y no en el otro, `InitializeComponent()` deja de existir para esa clase y el proyecto no compila.

<a id="b3-2"></a>
### 3.2. Elementos y atributos

Cada elemento XML corresponde a una clase .NET. Cada atributo corresponde a una propiedad de esa clase. La correspondencia no es arbitraria: el compilador XAML la verifica.

| En el XAML | En .NET | Tipo |
| --- | --- | --- |
| `<Button>` | Clase `Microsoft.Maui.Controls.Button` | Elemento |
| `Text="Entrar"` | Propiedad `Button.Text` | String |
| `FontSize="32"` | Propiedad `Label.FontSize` | Double (conversor automático) |
| `HorizontalOptions="Center"` | Propiedad `View.HorizontalOptions` | Struct `LayoutOptions` |
| `x:Name="EntrarButton"` | Campo generado en la clase parcial | Atributo XAML |
| `Clicked="OnEntrarClicked"` | Evento `Button.Clicked` | Delegado |

Los conversores de tipo son importantes: cuando escribes `FontSize="32"`, el valor es un string en el XML pero se convierte a `double` al crear el objeto. Lo mismo ocurre con estructuras y enums: `"Center"` se convierte a `LayoutOptions.Center`. Si el valor no se puede convertir, el compilador XAML lanza error o la app falla en runtime.

> **🧪 Ejemplo añadido — qué hace el conversor con cada atributo.** Cada línea XAML equivale a la línea C# de la derecha:
>
> | XAML (siempre texto) | C# equivalente (ya convertido) |
> | --- | --- |
> | `FontSize="32"` | `FontSize = 32.0;` |
> | `HorizontalOptions="Center"` | `HorizontalOptions = LayoutOptions.Center;` |
> | `BackgroundColor="#3b82f6"` | `BackgroundColor = Color.FromArgb("#3b82f6");` |
> | `TextColor="White"` | `TextColor = Colors.White;` |
> | `FontAttributes="Bold"` | `FontAttributes = FontAttributes.Bold;` |
> | `Padding="12,8"` | `Padding = new Thickness(12, 8);` |
>
> Y un error de conversión: `FontSize="grande"` → «grande» no es un `double` ⇒ error XamlC al compilar en Release o excepción al abrir la página en Debug.

<a id="b3-3"></a>
### 3.3. Propiedades como elementos

No todas las propiedades se pueden expresar como atributo. Las propiedades complejas (listas, objetos anidados, recursos) se expresan como elementos hijos con notación de punto:

```xml
<ContentPage.Resources>
    <Style TargetType="Button">
        <Setter Property="BackgroundColor" Value="#3b82f6" />
        <Setter Property="TextColor" Value="White" />
    </Style>
</ContentPage.Resources>
```

`ContentPage.Resources` es la propiedad `Resources` de la clase `ContentPage`, expresada como elemento. Dentro, `Style` es un objeto que se añade a esa colección. Esta notación es la que permite definir estilos, plantillas y recursos sin salir del XML.

> **🧪 Ejemplo añadido — atributo frente a elemento de propiedad.** Las dos formas siguientes son equivalentes; la segunda es la única posible cuando el valor no cabe en un texto:
>
> ```xml
> <!-- Como atributo (valor simple) -->
> <Label Text="Hola" />
>
> <!-- Como elemento de propiedad (Clase.Propiedad) -->
> <Label>
>     <Label.Text>Hola</Label.Text>
> </Label>
>
> <!-- Caso en que hace falta: un Grid con filas y columnas -->
> <Grid>
>     <Grid.RowDefinitions>
>         <RowDefinition Height="Auto" />
>         <RowDefinition Height="*" />
>     </Grid.RowDefinitions>
> </Grid>
> ```

<a id="b3-4"></a>
### 3.4. Estilos: definir y aplicar con StaticResource

Un `Style` en `Resources` no tiene efecto por sí solo: hay que **aplicarlo** a un control. La aplicación se hace con la extensión de marcado `{StaticResource clave}`, donde `clave` es el valor de `x:Key` del estilo.

#### Paso 1. Definir el estilo en los recursos de la página

```xml
<ContentPage.Resources>
    <Style x:Key="BotonPrimario" TargetType="Button">
        <Setter Property="BackgroundColor" Value="#3b82f6" />
        <Setter Property="TextColor" Value="White" />
        <Setter Property="CornerRadius" Value="8" />
        <Setter Property="Padding" Value="12,8" />
    </Style>
</ContentPage.Resources>
```

- `x:Key="BotonPrimario"`: identificador del estilo dentro de la colección de recursos. Sin `x:Key`, el estilo se aplicaría automáticamente a todos los controles de su `TargetType` (estilo implícito).
- `TargetType="Button"`: el estilo solo se puede aplicar a controles `Button`. Aplicarlo a un `Label` lanza error en compilación (XamlC) o en runtime.
- `Setter Property="..." Value="..."`: cada `Setter` establece una propiedad del control. Los valores se convierten al tipo de la propiedad igual que si se escribieran inline.

#### Paso 2. Aplicar el estilo al control

```xml
<Button x:Name="GuardarButton"
        Text="Guardar incidencia"
        Style="{StaticResource BotonPrimario}"
        Clicked="OnGuardarClicked" />
```

El atributo `Style="{StaticResource BotonPrimario}"` hace que el botón herede todas las propiedades definidas en el `Style`. Los atributos inline que se escriban en el botón **tienen prioridad** sobre los del estilo: si el botón define `TextColor="Black"` además del estilo, el texto será negro, no blanco.

#### Paso 3. Reutilizar el estilo en varios controles

```xml
<Button Text="Guardar"   Style="{StaticResource BotonPrimario}" />
<Button Text="Cancelar"  Style="{StaticResource BotonPrimario}" />
<Button Text="Eliminar"  Style="{StaticResource BotonPrimario}" />
```

Los tres botones comparten el mismo estilo. Si se cambia el color en el `Style`, cambian los tres a la vez. Esa es la ventaja de centralizar: un solo punto de mantenimiento.

**StaticResource vs. DynamicResource.** `StaticResource` resuelve el recurso una sola vez, al inflar el XAML. `DynamicResource` lo resuelve cada vez que se usa y reacciona a cambios en tiempo de ejecución (por ejemplo, si se cambia el tema claro/oscuro). Para estilos fijos, `StaticResource` es lo habitual y lo que pide la tarea. *(Comparativa completa, ámbitos y orden de búsqueda en el [bloque 6](#b6).)*

> **🧪 Ejemplo añadido — la diferencia en acción.**
>
> ```xml
> <ContentPage.Resources>
>     <Color x:Key="ColorFondo">LightGray</Color>
> </ContentPage.Resources>
>
> <Label Text="Estático" BackgroundColor="{StaticResource ColorFondo}" />
> <Label Text="Dinámico" BackgroundColor="{DynamicResource ColorFondo}" />
> <Button Text="Cambiar a amarillo" Clicked="OnCambiarClicked" />
> ```
>
> ```csharp
> private void OnCambiarClicked(object? sender, EventArgs e)
> {
>     Resources["ColorFondo"] = Colors.Yellow;
>     // "Dinámico" se pone amarillo. "Estático" sigue gris: leyó el valor una vez, al cargar.
> }
> ```

#### Estilos implícitos (sin `x:Key`)

Si se omite `x:Key`, el estilo se aplica automáticamente a todos los controles del `TargetType` que estén dentro del ámbito de los recursos:

```xml
<ContentPage.Resources>
    <Style TargetType="Button">
        <Setter Property="BackgroundColor" Value="#3b82f6" />
        <Setter Property="TextColor" Value="White" />
    </Style>
</ContentPage.Resources>

<!-- Todos los Button de la página heredan el estilo sin escribirlo -->
<Button Text="Guardar" />
<Button Text="Cancelar" />
```

Es útil para hojas de estilo globales, pero menos flexible cuando se quieren varios estilos distintos. Para la tarea, se usa `x:Key` explícito porque solo se quiere estilizar el botón de guardar.

#### Propiedades útiles en un `Style` de `Button`

| Propiedad | Tipo | Efecto |
| --- | --- | --- |
| `BackgroundColor` | Color | Color de fondo del botón. |
| `TextColor` | Color | Color del texto. |
| `CornerRadius` | int | Radio de las esquinas redondeadas (0 = recto). |
| `Padding` | Thickness | Espacio interior. Acepta `"12"`, `"12,8"` o `"12,8,12,8"`. |
| `FontSize` | double | Tamaño de la fuente. |
| `FontAttributes` | enum | `Bold`, `Italic`, `None`. |
| `MinimumHeightRequest` | double | Altura mínima del botón. |

> **🧪 Ejemplo añadido — los tres formatos de `Thickness`.**
>
> | Escrito | Significa |
> | --- | --- |
> | `Padding="12"` | 12 en los cuatro lados |
> | `Padding="12,8"` | 12 izquierda y derecha, 8 arriba y abajo |
> | `Padding="12,8,12,4"` | izquierda, arriba, derecha, abajo (en ese orden) |

**Error frecuente.** Aplicar un `Style` con `TargetType="Button"` a un control que no es un `Button` (por ejemplo, a un `Label`) lanza un error de compilación XamlC en Release y una excepción en runtime en Debug. El `TargetType` no es una sugerencia: es un contrato.

<a id="b3-rd"></a>
> **🧪 Ejemplo añadido / 🎯 Para el examen — pasar estilos inline a un `ResourceDictionary`.**
> La guía del examen dice que uno de los cambios será *trasladar estilos de controles existentes a un `ResourceDictionary` y aplicarlos con `StaticResource`*. La funcionalidad no cambia; solo cambia dónde están escritos los valores.
>
> **Antes** (valores repetidos en cada control):
>
> ```xml
> <VerticalStackLayout Padding="20" Spacing="10">
>     <Label Text="Nueva incidencia" FontSize="24" FontAttributes="Bold" TextColor="#1e3a8a" />
>     <Entry x:Name="TituloEntry" Placeholder="Título" />
>     <Button Text="Guardar"  BackgroundColor="#3b82f6" TextColor="White" CornerRadius="8"
>             Clicked="OnGuardarClicked" />
>     <Button Text="Cancelar" BackgroundColor="#3b82f6" TextColor="White" CornerRadius="8"
>             Clicked="OnCancelarClicked" />
> </VerticalStackLayout>
> ```
>
> **Después — opción A: en los recursos de la página.** `ContentPage.Resources` ya es un `ResourceDictionary`; se puede escribir explícitamente:
>
> ```xml
> <ContentPage.Resources>
>     <ResourceDictionary>
>         <Style x:Key="TituloLabel" TargetType="Label">
>             <Setter Property="FontSize" Value="24" />
>             <Setter Property="FontAttributes" Value="Bold" />
>             <Setter Property="TextColor" Value="#1e3a8a" />
>         </Style>
>         <Style x:Key="BotonPrimario" TargetType="Button">
>             <Setter Property="BackgroundColor" Value="#3b82f6" />
>             <Setter Property="TextColor" Value="White" />
>             <Setter Property="CornerRadius" Value="8" />
>         </Style>
>     </ResourceDictionary>
> </ContentPage.Resources>
>
> <VerticalStackLayout Padding="20" Spacing="10">
>     <Label Text="Nueva incidencia" Style="{StaticResource TituloLabel}" />
>     <Entry x:Name="TituloEntry" Placeholder="Título" />
>     <Button Text="Guardar"  Style="{StaticResource BotonPrimario}" Clicked="OnGuardarClicked" />
>     <Button Text="Cancelar" Style="{StaticResource BotonPrimario}" Clicked="OnCancelarClicked" />
> </VerticalStackLayout>
> ```
>
> **Después — opción B: para toda la app**, en `App.xaml` (los recursos de la aplicación se ven desde todas las páginas):
>
> ```xml
> <Application.Resources>
>     <ResourceDictionary>
>         <ResourceDictionary.MergedDictionaries>
>             <ResourceDictionary Source="Resources/Styles/Colors.xaml" />
>             <ResourceDictionary Source="Resources/Styles/Styles.xaml" />
>         </ResourceDictionary.MergedDictionaries>
>         <!-- Estilos propios añadidos aquí -->
>         <Style x:Key="BotonPrimario" TargetType="Button">
>             <Setter Property="BackgroundColor" Value="#3b82f6" />
>             <Setter Property="TextColor" Value="White" />
>         </Style>
>     </ResourceDictionary>
> </Application.Resources>
> ```
>
> **Comprobación:** qué *no* hay que hacer —
> - Dejar el atributo inline además del estilo: el inline **gana** y el estilo parece no funcionar.
> - Olvidar `x:Key` en uno y usar `StaticResource` con él: «StaticResource not found for key…».
> - Escribir mal la clave (`BotonPrimario` ≠ `botonPrimario`): las claves distinguen mayúsculas.
> - Que el `TargetType` no coincida con el control.
>
> Evidencia típica: una captura del XAML con el `ResourceDictionary` y los `StaticResource`, y otra de la app ejecutándose con el mismo aspecto que antes.

<a id="b3-5"></a>
### 3.5. Jerarquía y árbol de controles

La anidación de elementos define el árbol de controles. El `ContentPage` tiene un hijo (`VerticalStackLayout`), que tiene tres hijos (`Label`, `Entry`, `Button`). Ese árbol es el que MAUI construye en memoria al ejecutar `InitializeComponent()`.

```text
Árbol de objetos en memoria                Resultado visual en pantalla
(construido por InitializeComponent())     (disposición vertical del contenedor)

ContentPage                                ┌ ContentPage ───────────────────────┐
└── VerticalStackLayout                    │ ┌ VerticalStackLayout (Padding=30) ┐│
    ├── Label  ("Login")                   │ │            Login                 ││
    ├── Entry  ("Usuario")                 │ │  [ Usuario                     ] ││
    └── Button ("Entrar")                  │ │  [          Entrar             ] ││
                                           │ └──────────────────────────────────┘│
                                           └─────────────────────────────────────┘
```

Cada nivel de anidación en el XAML corresponde a una relación padre-hijo en memoria y determina cómo se calcula el layout.

La jerarquía no es solo visual: afecta a la herencia de propiedades, a la propagación de eventos y al layout. Un `Button` dentro de un `VerticalStackLayout` se coloca debajo del anterior; dentro de un `Grid`, en la celda que le corresponda.

Cuando edites XAML a mano, ten en cuenta que mover un elemento de sitio en el árbol puede cambiar su comportamiento aunque sus atributos no cambien. Un control dentro de un `Grid` con `Row` y `Column` no se comporta igual si lo mueves a un `StackLayout`, aunque el control sea el mismo.

> **🧪 Ejemplo añadido — el mismo botón en dos padres.**
>
> ```xml
> <!-- Dentro de un Grid: Grid.Row/Grid.Column lo colocan en la celda (1,1) -->
> <Grid RowDefinitions="Auto,Auto" ColumnDefinitions="*,*">
>     <Label  Text="Usuario" Grid.Row="0" Grid.Column="0" />
>     <Button Text="Entrar"  Grid.Row="1" Grid.Column="1" />
> </Grid>
>
> <!-- Movido a un VerticalStackLayout: Grid.Row/Column se ignoran; va debajo del anterior y ocupa todo el ancho -->
> <VerticalStackLayout>
>     <Label  Text="Usuario" />
>     <Button Text="Entrar" Grid.Row="1" Grid.Column="1" />
> </VerticalStackLayout>
> ```
>
> Ejemplo de **herencia de propiedades**: si pones `BindingContext` en el `ContentPage`, todos los controles hijos lo heredan sin escribirlo.

[↑ Índice](#indice)

---

<a id="b4"></a>
## 4. Qué genera MAUI a partir del XAML

*InitializeComponent, inflado en runtime y compilación*

El XAML no es un archivo pasivo que la app lee al arrancar. Es la fuente de la que se deriva código ejecutable. Entender ese proceso es lo que separa "usar MAUI" de "entender MAUI".

<a id="b4-1"></a>
### 4.1. La clase parcial

Cuando creas `MainPage.xaml`, Visual Studio genera automáticamente `MainPage.xaml.cs` con una clase parcial:

```csharp
public partial class MainPage : ContentPage {
    public MainPage() {
        InitializeComponent();
    }
    private void OnEntrarClicked(object? sender, EventArgs e) {
        // lógica
    }
}
```

La palabra `partial` significa que la clase se completa en otro archivo. Ese otro archivo lo genera la herramienta a partir del XAML. Ahí está la declaración de `InitializeComponent()` y los campos para cada `x:Name`.

```text
MainPage.xaml                    MainPage.xaml.sg.cs                MainPage.xaml.cs
x:Name="UsuarioEntry"  ──genera──▶ Entry UsuarioEntry;              public MainPage() { ... }
(lo escribes tú)                  void InitializeComponent()         void OnEntrarClicked(...)
                                          │                                  │
                                          └───────────────┬──────────────────┘
                                                          ▼
                                                  Clase MainPage
                                                (compilada en IL)
                                        Campos x:Name + InitializeComponent + Lógica
```

El compilador de C# une ambas mitades `partial` en una única clase `MainPage`.

> **🧪 Ejemplo añadido — qué pasa si quitas `InitializeComponent()`.**
>
> ```csharp
> public MainPage()
> {
>     // InitializeComponent();   ← comentado
>     UsuarioEntry.Text = "admin"; // NullReferenceException: el campo existe, pero nadie le asignó el control
> }
> ```
>
> Sin `InitializeComponent()` la página sale **en blanco** (no se construye el árbol) y los campos `x:Name` valen `null`. Por eso cualquier código que use controles va **después** de esa línea.

<a id="b4-2"></a>
### 4.2. Dónde está el código generado en .NET 9

En .NET 9 MAUI, el archivo de código generado para el *code-behind* tiene extensión `.xaml.sg.cs` y se guarda dentro de la carpeta `obj/` del proyecto, separado por plataforma destino:

```text
obj/Debug/net9.0-android/Microsoft.Maui.Controls.SourceGen/.../MainPage.xaml.sg.cs
obj/Debug/net9.0-windows10.0.19041.0/Microsoft.Maui.Controls.SourceGen/.../MainPage.xaml.sg.cs
```

Si lo abres, verás algo equivalente a:

```csharp
public partial class MainPage : global::Microsoft.Maui.Controls.ContentPage {
    private global::Microsoft.Maui.Controls.Label TituloLabel;
    private global::Microsoft.Maui.Controls.Entry UsuarioEntry;
    private global::Microsoft.Maui.Controls.Button EntrarButton;

    private void InitializeComponent() {
        global::Microsoft.Maui.Controls.Xaml.Extensions.LoadFromXaml(this, typeof(MainPage));
        TituloLabel = global::Microsoft.Maui.Controls.NameScopeExtensions.FindByName<global::Microsoft.Maui.Controls.Label>(this, "TituloLabel");
        UsuarioEntry = global::Microsoft.Maui.Controls.NameScopeExtensions.FindByName<global::Microsoft.Maui.Controls.Entry>(this, "UsuarioEntry");
        EntrarButton = global::Microsoft.Maui.Controls.NameScopeExtensions.FindByName<global::Microsoft.Maui.Controls.Button>(this, "EntrarButton");
    }
}
```

Ese código es el que permite que, en el code-behind, puedas escribir `UsuarioEntry.Text` sin declarar el campo tú. La herramienta lo declaró por ti a partir del `x:Name`.

> **🧪 Ejemplo añadido — de `x:Name` a campo, línea a línea.**
>
> | Escribes en el XAML | Aparece en el `.xaml.sg.cs` | Puedes usar en el `.xaml.cs` |
> | --- | --- | --- |
> | `<Label x:Name="TituloLabel" />` | `private Label TituloLabel;` | `TituloLabel.Text = "Hola";` |
> | `<Entry x:Name="UsuarioEntry" />` | `private Entry UsuarioEntry;` | `var u = UsuarioEntry.Text;` |
> | `<Button Text="OK" />` *(sin x:Name)* | *(nada)* | ❌ no hay forma directa de referenciarlo |
>
> Para buscarlo en tu disco: `find obj -name "MainPage.xaml.sg.cs"`.

<a id="b4-3"></a>
### 4.3. Modos de compilación del XAML

Imagina que el diseño en XAML es como un **mueble desmontado con su manual de instrucciones**. Existen tres formas distintas de armarlo para mostrárselo al usuario:

| Modo | Qué ocurre | Cuándo se usa |
| --- | --- | --- |
| **Inflado en runtime** *(Armarlo sobre la marcha)* | El archivo XAML se guarda intacto dentro de la app como un manual en papel. Al abrir la pantalla, `LoadFromXaml` lee el texto línea por línea y crea los controles visuales en ese preciso instante usando reflexión. | **Debug (por defecto en .NET 9).** Es un poco más lento al cargar, pero resulta muy práctico al programar: permite cambiar la interfaz y ver el resultado al instante sin reiniciar la app (*Hot Reload*). |
| **XamlC** *(Montado de fábrica)* | Antes de publicar la app, el compilador lee el XAML y lo deja ya ensamblado en código intermedio (IL). Al abrir la pantalla, los controles ya están listos y no hay que leer ningún archivo XML. | **Release (producción).** La app abre mucho más rápido y el sistema detecta errores de escritura en el diseño antes de entregar la aplicación al usuario. |
| **Source Generation** *(Traducir el manual antes de fabricar)* | Antes de compilar, el XAML se traduce automáticamente a código C# normal y legible por humanos, generando las instrucciones paso a paso antes de ejecutar la app. | **.NET 10+ (opcional).** Sustituirá progresivamente al inflado en runtime. Combina la máxima velocidad con la posibilidad de pausar el código (poner *breakpoints*) para depurar fallos visuales. |

Para el trabajo de este tema, lo relevante es que el XAML siempre acaba produciendo objetos .NET. El modo cambia el **cuándo** y el **cómo**, no el **qué**.

> **🧪 Ejemplo añadido — el mismo error en cada modo.** Escribes `<Button Style="{StaticResource BotonPrimaro}" />` (falta una «i»):
>
> | Modo | Cuándo te enteras |
> | --- | --- |
> | Inflado en runtime (Debug) | Compila bien; **la app falla al abrir esa página** (excepción de XAML). |
> | XamlC (Release) | **No compila**: el error aparece en la lista de errores antes de ejecutar. |
> | Source Generation | **No compila** y el error apunta al C# generado, que se puede leer y depurar. |
>
> Moraleja: antes de entregar, compila también en **Release** para que XamlC revise el XAML.

<a id="b4-4"></a>
### 4.4. Consecuencias prácticas

- Si cambias un `x:Name` en el XAML, el campo generado cambia de nombre. El código que lo usaba en el code-behind deja de compilar hasta que lo actualices.
- Si añades un `x:Name` a un control que no lo tenía, la herramienta genera un campo nuevo. Puedes referenciarlo desde ese momento.
- Si borras un control del XAML, el campo generado desaparece. El código que lo usaba deja de compilar.
- El código generado no se edita a mano: se regenera en cada compilación. Cualquier cambio manual se pierde.

> **🧪 Ejemplo añadido — renombrar un `x:Name`.**
>
> ```diff
> - <Entry x:Name="UsuarioEntry" Placeholder="Usuario" />
> + <Entry x:Name="NombreEntry"  Placeholder="Usuario" />
> ```
>
> ```csharp
> SaludoLabel.Text = UsuarioEntry.Text;
> // error CS0103: El nombre 'UsuarioEntry' no existe en el contexto actual
> ```
>
> Arreglo: cambiar también el C# (`NombreEntry.Text`). En Visual Studio, **Ctrl+R, R** sobre el nombre lo renombra en ambos lados.

[↑ Índice](#indice)

---

<a id="b5"></a>
## 5. Eventos y controladores

*Declaración en XAML, firma y secuencia de ejecución*

En MAUI, un evento se puede declarar en el XAML o suscribir en C#. Ambas formas producen el mismo resultado, pero la declarativa deja constancia en el documento XML de que ese control tiene comportamiento asociado. Esa diferencia es la que conviene saber explicar.

<a id="b5-1"></a>
### 5.1. Declaración en XAML

```xml
<Button x:Name="EntrarButton"
        Text="Entrar"
        Clicked="OnEntrarClicked" />
```

El atributo `Clicked` contiene el nombre del método que se ejecutará. Ese método debe existir en el code-behind con la firma correcta:

```csharp
private void OnEntrarClicked(object? sender, EventArgs e)
{
    // lógica
}
```

La firma es `void` con dos parámetros: `object? sender` (el control que disparó el evento) y `EventArgs e` (datos del evento). Si el método es `async`, la firma es `async void` y se usa para operaciones asíncronas.

> **🧪 Ejemplo añadido — usar `sender` y `async void`.**
>
> ```xml
> <Button Text="Uno"  Clicked="OnNumeroClicked" />
> <Button Text="Dos"  Clicked="OnNumeroClicked" />
> <Button Text="Tres" Clicked="OnNumeroClicked" />
> ```
>
> ```csharp
> // Un solo método para varios botones: sender dice cuál se pulsó
> private void OnNumeroClicked(object? sender, EventArgs e)
> {
>     if (sender is Button boton)
>         ResultadoLabel.Text = $"Has pulsado {boton.Text}";
> }
>
> // async void: la única forma válida de un manejador asíncrono
> private async void OnGuardarClicked(object? sender, EventArgs e)
> {
>     await DisplayAlert("Guardado", "Incidencia guardada", "OK");
> }
> ```
>
> Otros eventos tienen sus propios argumentos: `TextChanged` usa `TextChangedEventArgs` (con `e.OldTextValue` y `e.NewTextValue`), `CheckedChanged` usa `CheckedChangedEventArgs` (con `e.Value`).

<a id="b5-2"></a>
### 5.2. Suscripción en C#

La alternativa es suscribir el evento en el constructor, después de `InitializeComponent()`:

```csharp
public MainPage()
{
    InitializeComponent();
    EntrarButton.Clicked += OnEntrarClicked;
}
```

El resultado es idéntico. La diferencia es que el XAML ya no describe la interacción: el documento XML solo declara la estructura visual, y el comportamiento queda en C#. Para quien lee el XAML, el botón parece inerte.

<a id="b5-3"></a>
### 5.3. Secuencia de ejecución

Cuando el usuario pulsa el botón, ocurre lo siguiente:

```text
 ① Gesto nativo      ② Evento MAUI       ③ Code-behind        ④ Cambio de estado    ⑤ Refresco UI
 Android/iOS/Win ──▶ Button.Clicked  ──▶ OnEntrarClicked  ──▶ Label.Text = ...  ──▶ MAUI actualiza
 detecta el clic     se dispara          ejecuta lógica C#    o navegación          la vista nativa
```

El flujo es idéntico tanto si el evento se declaró en XAML como si se suscribió en C# con `+=`.

1. **El control nativo detecta el gesto.** Android, Windows o iOS reciben el toque o clic en el control que MAUI creó.
2. **MAUI dispara el evento `Clicked`.** El árbol de objetos creado por `InitializeComponent()` ya tiene el delegado conectado al método `OnEntrarClicked`.
3. **Se ejecuta el método en el code-behind.** El parámetro `sender` es el `Button` que disparó el evento.
4. **El método modifica propiedades de controles** (por ejemplo, `UsuarioEntry.Text`) o navega a otra página.
5. **MAUI actualiza la interfaz nativa** para reflejar los cambios.

La secuencia es siempre la misma, tanto si el evento se declaró en XAML como si se suscribió en C#. Lo que cambia es dónde está escrita la conexión.

> **🧪 Ejemplo añadido — la secuencia con código real.**
>
> ```csharp
> private async void OnEntrarClicked(object? sender, EventArgs e)   // ③
> {
>     if (string.IsNullOrWhiteSpace(UsuarioEntry.Text))
>     {
>         TituloLabel.Text = "Escribe un usuario";                   // ④ cambio de estado
>         return;                                                     // ⑤ MAUI repinta el Label
>     }
>     await Navigation.PushAsync(new BienvenidaPage());               // ④ navegación
> }
> ```

<a id="b5-4"></a>
### 5.4. Eventos que se encadenan

Un control puede tener varios eventos declarados. Por ejemplo, un `Entry` puede combinar `TextChanged`, `Completed` y `Unfocused`:

```xml
<Entry x:Name="UsuarioEntry"
       Placeholder="Usuario"
       TextChanged="OnUsuarioTextChanged"
       Completed="OnUsuarioCompleted"
       Unfocused="OnUsuarioUnfocused" />
```

- `TextChanged` se dispara en cada cambio del texto (por ejemplo, en cada pulsación de tecla).
- `Completed` se dispara únicamente cuando el usuario pulsa la tecla Enter / Retorno del teclado.
- `Unfocused` se dispara cuando el campo pierde el foco (por ejemplo, al tocar otro control de la pantalla).

El orden de ejecución depende de la interacción real del usuario, no del orden en el que los atributos estén escritos en el XAML.

> **🧪 Ejemplo añadido — qué se dispara si escribes «ana», pulsas Enter y tocas otro campo.**
>
> ```csharp
> private void OnUsuarioTextChanged(object? sender, TextChangedEventArgs e)
>     => EstadoLabel.Text = $"{e.NewTextValue?.Length ?? 0} caracteres";
>
> private void OnUsuarioCompleted(object? sender, EventArgs e)
>     => EstadoLabel.Text = "Enter pulsado";
>
> private void OnUsuarioUnfocused(object? sender, FocusEventArgs e)
>     => EstadoLabel.Text = "Has salido del campo";
> ```
>
> Orden real: `TextChanged` ×3 («a», «an», «ana») → `Completed` → `Unfocused`. Daría igual escribir los atributos en otro orden en el XAML.

Si un evento se declara en XAML pero el método no existe en el code-behind, el compilador XAML lanza error en Release (XamlC) o la app falla en runtime en Debug. Es un error frecuente al renombrar métodos: hay que actualizar el atributo del XAML y el nombre del método en C# a la vez.

<a id="b5-mover"></a>
> **🧪 Ejemplo añadido / 🎯 Para el examen — cambiar dónde se suscribe un evento.**
> La guía del examen pone como ejemplo: *«cambia dónde se suscribe un evento y conserva la lógica del método que lo atiende»*. Son tres pasos y el método no se toca.
>
> **De XAML → C#**
>
> ```diff
>   <Button x:Name="GuardarButton"
>           Text="Guardar"
> -         Clicked="OnGuardarClicked" />
> +         />
> ```
> ```diff
>   public MainPage()
>   {
>       InitializeComponent();
> +     GuardarButton.Clicked += OnGuardarClicked;
>   }
> ```
>
> 1. Quitar el atributo `Clicked` del XAML.
> 2. Asegurar que el control tiene `x:Name` (si no, añadirlo), porque desde C# solo se le puede nombrar así.
> 3. Añadir `Control.Evento += Método;` **después** de `InitializeComponent()`.
>
> **De C# → XAML** (el camino contrario): borrar la línea `+=` del constructor y añadir `Clicked="OnGuardarClicked"` al control.
>
> **Errores a evitar:**
> - Dejarlo en los dos sitios a la vez: el método se ejecutaría **dos veces** por cada clic.
> - Poner el `+=` **antes** de `InitializeComponent()`: `GuardarButton` todavía es `null` → `NullReferenceException`.
>
> Evidencia típica: captura del XAML sin el atributo, captura del constructor con el `+=`, y captura de la app mostrando que el botón sigue funcionando igual.

[↑ Índice](#indice)

---

<a id="b6"></a>
## 6. Ampliación: Recursos y estilos en .NET MAUI

*ResourceDictionary, StaticResource y DynamicResource paso a paso*

Este bloque amplía el [3.4](#b3-4): allí se vio **cómo** definir y aplicar un estilo; aquí, **dónde vive**, **cómo se busca** y **cómo se lee**.

<a id="b6-1"></a>
### 6.1. ResourceDictionary: el almacén de estilos y recursos

Una confusión habitual al empezar con .NET MAUI es pensar que un `Style` «es» un `ResourceDictionary`. Son piezas distintas:

- **`ResourceDictionary` (el contenedor):** un almacén de pares clave → valor, muy parecido a un `Dictionary<string, object>`. Cada entrada se identifica con `x:Key`.
- **`Style` (un ítem almacenado):** uno más de los tipos de objeto que se guardan en el diccionario, igual que un `Color`, un `double`, un `Thickness`, un `IValueConverter` o un `ControlTemplate`.

```text
ResourceDictionary  (contenedor clave → valor, como Dictionary<string, object>)
├── "ColorPrimario" → Color            (colores de paleta, #512bd4)
├── "TituloGrande"  → x:Double (28)    (tamaños de fuente o dimensiones)
├── "BotonTema"     → Style            ← tu estilo vive aquí dentro
└── "MiConverter"   → IValueConverter  (convertidores, plantillas, etc.)
```

**¿De dónde sale el ResourceDictionary?** Tanto la clase `Application` como cualquier `VisualElement` (páginas, layouts como `Grid` o `VerticalStackLayout`, y controles individuales) tienen una propiedad `Resources` de tipo `ResourceDictionary`.

**Atajo del parser XAML:** si añades recursos directamente dentro de `<Application.Resources>` o `<ContentPage.Resources>`, no hace falta escribir `<ResourceDictionary>`: el parser lo crea solo. Solo es obligatorio si vas a declarar `MergedDictionaries`.

```xml
<!-- App.xaml -->
<Application.Resources>
    <!-- Recurso de tipo Color -->
    <Color x:Key="ColorPrimario">#512bd4</Color>

    <!-- Recurso de tipo Style guardado en el mismo ResourceDictionary -->
    <Style x:Key="BotonTema" TargetType="Button">
        <Setter Property="BackgroundColor" Value="{DynamicResource ColorPrimario}" />
        <Setter Property="TextColor" Value="White" />
        <Setter Property="CornerRadius" Value="8" />
    </Style>
</Application.Resources>
```

> **🧪 Ejemplo añadido — recursos que no son estilos.** Para usar números o márgenes como recurso se usan los tipos del namespace `x:` o de MAUI:
>
> ```xml
> <ContentPage.Resources>
>     <x:Double x:Key="TituloGrande">28</x:Double>
>     <Thickness x:Key="MargenEstandar">16,8</Thickness>
> </ContentPage.Resources>
>
> <Label Text="Hola" FontSize="{StaticResource TituloGrande}"
>        Margin="{StaticResource MargenEstandar}" />
> ```

<a id="b6-2"></a>
### 6.2. Dónde configurar ResourceDictionary y orden de búsqueda

#### Los 4 ámbitos

| Nivel | Dónde se define | Alcance |
| --- | --- | --- |
| **1. Aplicación** | `App.xaml`, dentro de `<Application.Resources>` | Global: todas las páginas y controles. |
| **2. Archivos externos combinados** | `ResourceDictionary.MergedDictionaries` (p. ej. `Colors.xaml`, `Styles.xaml`) | Para modularizar paletas, tipografías y estilos en proyectos reales. |
| **3. Página** | `<ContentPage.Resources>` | Solo esa página y sus descendientes en el árbol visual. |
| **4. Layout o control** | `<Grid.Resources>`, `<VerticalStackLayout.Resources>`, `<Button.Resources>` | Local a ese contenedor o componente. |

La combinación de diccionarios externos en `App.xaml` ya se mostró en el [ejemplo del ResourceDictionary](#b3-rd) (opción B).

```text
1. App.xaml (Application.Resources)
   + 2. MergedDictionaries (Colors/Styles)
     └── 3. ContentPage.Resources       (solo esta página y sus hijos)
           ├── 4a. Layout.Resources     (Grid / VerticalStackLayout)
           └── 4b. Control.Resources    (Button, Label, Entry…)   ← más específico = máxima prioridad
```

#### Orden de búsqueda (lookup) ascendente

Al evaluar `{StaticResource Clave}` o `{DynamicResource Clave}`, el motor busca la clave **subiendo por el árbol visual**, del elemento más cercano a la raíz:

```text
Control propio → Padre → Abuelo → … → Page.Resources → App.Resources
```

| Si la clave no existe… | Resultado |
| --- | --- |
| con `StaticResource` | Se lanza una `XamlParseException` al cargar la vista. |
| con `DynamicResource` | Sin excepción: la propiedad se queda con su valor por defecto hasta que la clave se añada desde C#. |

#### Sobrescritura en niveles inferiores

Como la búsqueda se detiene en la **primera coincidencia**, se puede definir un recurso global y sobrescribirlo en una página con la misma clave:

```xml
<!-- App.xaml (global) -->
<Application.Resources>
    <Color x:Key="ColorFondo">White</Color>
</Application.Resources>

<!-- MiPagina.xaml (sobrescribe) -->
<ContentPage.Resources>
    <Color x:Key="ColorFondo">AliceBlue</Color>
</ContentPage.Resources>
```

```text
Label  BackgroundColor="{StaticResource ColorFondo}"   ① busca en sus propios recursos → no está
  ▲
Grid (padre) — sin "ColorFondo"                         ② sube al Grid → no está
  ▲
MiPagina.Resources  "ColorFondo" → AliceBlue  ✓         ③ ENCONTRADO: la búsqueda se detiene aquí
  ▲
App.Resources       "ColorFondo" → White               (no se alcanza)
```

<a id="b6-3"></a>
### 6.3. StaticResource frente a DynamicResource

| Pieza | Rol | Qué hace exactamente |
| --- | --- | --- |
| `ResourceDictionary` | Almacén | Guarda pares clave → valor. Vive en `App.Resources`, `Page.Resources`, etc. |
| `StaticResource` | Lectura única | Busca la clave al cargar el XAML, copia el valor en la propiedad y suelta la referencia. |
| `DynamicResource` | Lectura suscrita | Busca la clave, asigna el valor y mantiene una suscripción por si el recurso cambia. |

Cómo resuelven internamente (pseudocódigo conceptual):

```csharp
// StaticResource: lee una sola vez y libera la referencia
var valor = DiccionarioRecursos["ColorPrimario"];
Propiedad = valor;

// DynamicResource: lee y queda suscrito a cambios futuros
var valorDinamico = DiccionarioRecursos["ColorPrimario"];
Propiedad = valorDinamico;
DiccionarioRecursos.ResourceChanged += (clave, nuevoValor) =>
{
    if (clave == "ColorPrimario")
        Propiedad = nuevoValor; // actualiza la UI automáticamente
};
```

```text
StaticResource:   Diccionario ──1 consulta──▶ Propiedad UI (valor congelado)      ✓ rápido y ligero
DynamicResource:  Diccionario ◀─suscripción─▶ Propiedad UI (se actualiza si cambia) ⚡ reactivo
```

| Criterio | StaticResource | DynamicResource |
| --- | --- | --- |
| Evaluación | Una sola vez al cargar el XAML. | Continua durante la vida del control. |
| Reacción a cambios en C# | No actualiza la UI si el recurso se sobrescribe. | Actualiza la UI al instante. |
| Rendimiento | Óptimo, sin suscripciones. | Algo más costoso (mantiene enlaces vivos). |
| Orden de declaración en XAML | Debe declararse **antes** de usarse. | Puede declararse después o añadirse por código. |
| Si la clave no existe | `XamlParseException`. | Sin excepción; valor por defecto hasta que exista. |

Un mismo diccionario admite los dos modos de lectura a la vez:

```xml
<!-- App.Resources: "ColorFondo" → White -->
<Label TextColor="{StaticResource ColorFondo}" />         <!-- 1 lookup -->
<Grid  BackgroundColor="{DynamicResource ColorFondo}" />  <!-- suscripción -->
```

<a id="b6-4"></a>
### 6.4. Cuándo usar cada uno y ejemplo completo

**`StaticResource` — opción por defecto (≈90 % de los casos).** Para valores que no cambian mientras la pantalla está visible:

- Dimensiones y márgenes: `Margin`, `Padding`, alturas de botones, tamaños de fuente fijos.
- Estilos base que no se van a reemplazar en caliente.
- Colores fijos: corporativos o de estado (rojo de error, verde de éxito).

```xml
<Label Text="Bienvenido a la aplicación"
       FontSize="{StaticResource TituloGrande}"
       Margin="{StaticResource MargenEstandar}" />
<!-- App.Resources: TituloGrande = 28 → el parser lo lee 1 vez → FontSize = 28 (congelado) -->
```

**`DynamicResource` — solo para lo que debe reaccionar en vivo** al modificar el diccionario desde C#:

- Cambio de tema manual en tiempo real (el usuario elige paleta sin reiniciar la vista).
- Accesibilidad dinámica: ajuste global del tamaño de texto.
- Apps *white-label*: colores corporativos descargados tras iniciar sesión.

> **Consejo:** si solo necesitas seguir el modo claro/oscuro **del sistema operativo**, usa `AppThemeBinding` en lugar de `DynamicResource`.
>
> ```xml
> <Label TextColor="{AppThemeBinding Light=Black, Dark=White}" />
> ```

#### Ejemplo completo: cambio de tema en vivo

**1. `App.xaml` — recursos iniciales**

```xml
<Application.Resources>
    <Color x:Key="ColorFondoPrincipal">White</Color>
    <Color x:Key="ColorTexto">#1e293b</Color>
</Application.Resources>
```

**2. `MainPage.xaml` — consumo con `DynamicResource` y evento `Clicked`**

```xml
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="MiApp.MainPage">
    <Grid BackgroundColor="{DynamicResource ColorFondoPrincipal}">
        <VerticalStackLayout Spacing="16" Padding="24" VerticalOptions="Center">
            <Label Text="Panel de Configuración"
                   TextColor="{DynamicResource ColorTexto}"
                   FontSize="26"
                   FontAttributes="Bold" />
            <Button Text="Alternar tema oscuro"
                    Clicked="OnCambiarTema" />
        </VerticalStackLayout>
    </Grid>
</ContentPage>
```

**3. `MainPage.xaml.cs` — modificación del diccionario en code-behind**

```csharp
private bool _esOscuro = false;

private void OnCambiarTema(object sender, EventArgs e)
{
    _esOscuro = !_esOscuro;

    if (_esOscuro)
    {
        Application.Current.Resources["ColorFondoPrincipal"] = Colors.Black;
        Application.Current.Resources["ColorTexto"] = Colors.White;
    }
    else
    {
        Application.Current.Resources["ColorFondoPrincipal"] = Colors.White;
        Application.Current.Resources["ColorTexto"] = Color.FromArgb("#1e293b");
    }
}
```

**Funcionamiento:**

```text
① Carga XAML          ② Usuario pulsa       ③ C# modifica          ④ UI actualizada
toma valores    ──▶   el botón        ──▶   el diccionario   ──▶   DynamicResource
iniciales             (OnCambiarTema)       (Resources["…"]=…)     reevalúa y repinta
```

> **🧪 Ejemplo añadido — qué pasaría con `StaticResource`.** Si en `MainPage.xaml` se cambian los dos `DynamicResource` por `StaticResource`, el código C# se ejecuta igual y el diccionario cambia, pero **la pantalla no cambia de color**: los controles copiaron el valor al cargar y ya no miran el diccionario.

<a id="b6-5"></a>
### 6.5. Estilos con DynamicResource interno y guía práctica

**El matiz clave:** si un `Style` guardado en un `ResourceDictionary` usa `DynamicResource` dentro de sus `Setter`, el control aplica ese estilo con **`StaticResource`**. El vínculo dinámico vive dentro de cada `Setter` y se propaga solo al control.

```text
<Button Style="{StaticResource BotonTema}" />
        │ 1 lookup
        ▼
Style "BotonTema"
├── Setter BackgroundColor = DynamicResource ──▶ "ColorPrimario" (suscripción activa)
└── Setter TextColor       = DynamicResource ──▶ "ColorTexto"    (suscripción activa)
```

```xml
<!-- 1. Definición en el ResourceDictionary -->
<Style x:Key="BotonTema" TargetType="Button">
    <Setter Property="BackgroundColor" Value="{DynamicResource ColorPrimario}" />
    <Setter Property="TextColor" Value="{DynamicResource ColorTexto}" />
    <Setter Property="CornerRadius" Value="10" />
</Style>

<!-- 2. Consumo en el control: el estilo se aplica con StaticResource -->
<Button Style="{StaticResource BotonTema}"
        Text="Guardar cambios"
        Clicked="OnGuardarClicked" />
```

Así, `Application.Current.Resources["ColorPrimario"] = Colors.Teal;` recolorea en vivo todos los botones con `BotonTema`, sin tocar el estilo.

#### Guía rápida de decisión: 3 reglas

| Regla | Usa | Para |
| --- | --- | --- |
| **1 · Por defecto** | `StaticResource` | Casi todo: dimensiones, márgenes, colores fijos y **al aplicar estilos**. |
| **2 · Cambios en vivo** | `DynamicResource` | Valores que vas a sobrescribir desde C# con la pantalla visible. |
| **3 · Tema del SO** | `AppThemeBinding` | Seguir el modo claro/oscuro del sistema operativo. |

**En una frase:** el `ResourceDictionary` es **dónde** se guardan los recursos; `StaticResource` y `DynamicResource` son **cómo** se leen: uno lee una vez y el otro se queda suscrito.

[↑ Índice](#indice)

---

<a id="chuleta"></a>
## Chuleta final

| Necesito… | Cómo |
| --- | --- |
| Acceder a un control desde C# | `x:Name="NombreControl"` en el XAML → `NombreControl.Propiedad` en el `.xaml.cs` |
| Conectar un evento en XAML | `Clicked="OnAlgoClicked"` + `private void OnAlgoClicked(object? sender, EventArgs e)` |
| Conectar un evento en C# | `NombreControl.Clicked += OnAlgoClicked;` después de `InitializeComponent()` |
| Definir un estilo | `<Style x:Key="Clave" TargetType="Button"><Setter Property="…" Value="…" /></Style>` dentro de `ContentPage.Resources` o `Application.Resources` |
| Aplicar un estilo | `Style="{StaticResource Clave}"` |
| Estilo para todos los controles de un tipo | `Style` **sin** `x:Key` |
| Recurso que cambia en ejecución | `{DynamicResource Clave}` + `Application.Current.Resources["Clave"] = …;` |
| Seguir el tema claro/oscuro del SO | `{AppThemeBinding Light=…, Dark=…}` |
| Estilo que reacciona a cambios | `Setter` con `{DynamicResource …}`, y el estilo se aplica con `{StaticResource …}` |
| Saber qué recurso gana | Busca de abajo arriba: control → padres → página → App; gana la **primera** coincidencia |
| Separar estilos en archivos | `ResourceDictionary.MergedDictionaries` en `App.xaml` |
| Propiedad compleja | Elemento de propiedad: `<Clase.Propiedad>…</Clase.Propiedad>` |
| Ver el código generado | `obj/…/Microsoft.Maui.Controls.SourceGen/…/Página.xaml.sg.cs` |
| Que XamlC revise el XAML | Compilar en **Release** |

**Las seis ideas del tema en una línea cada una:**

1. XML/XAML es **declarativo**: describe el resultado; C# imperativo da órdenes.
2. De los cinco lenguajes (XAML, XUL, UIML, SVG, MXML), **gana el que tiene ecosistema vivo**: XAML.
3. En XAML, **elemento = clase, atributo = propiedad**, y `x:` es el vocabulario del propio lenguaje.
4. El XAML **genera código** (`partial`, `InitializeComponent`, un campo por `x:Name`); el modo de compilación cambia el cuándo, no el qué.
5. Un evento se conecta **en XAML o en C#**: mismo resultado, distinta visibilidad en el documento.
6. El `ResourceDictionary` es **dónde** se guardan los recursos; `StaticResource` (lee una vez) y `DynamicResource` (se queda suscrito) son **cómo** se leen.

[↑ Índice](#indice)

---

**Fuentes:** [material original del Aula Virtual](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/index.html) — páginas [01](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/01-ventajas.html) · [02](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/02-comparativa.html) · [03](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/03-anatomia-xaml.html) · [04](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/04-codigo-generado.html) · [05](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/299832/mod_resource/content/16/05-eventos.html) · [actividad del aula](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/mod/resource/view.php?id=223353) · [Recursos y Estilos en .NET MAUI](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/mod/resource/view.php?id=224410). Copia en Markdown en la bóveda: `DAM2/Fuentes/DI/aula-virtual/4.- Generación de interfaces a partir de documentos XML/`.
