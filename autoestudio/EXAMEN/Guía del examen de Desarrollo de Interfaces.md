# Examen de Desarrollo de Interfaces — Tema 4 (RA2)

**Formato confirmado: cinco preguntas, una de teoría y cuatro prácticas.** La aplicación de .NET MAUI que se proporciona **ya está hecha y compila**. En las cuatro prácticas hay que aplicar al código existente las técnicas explicadas en el Tema 4, principalmente en **XAML** y también en **C#** cuando lo pida el ejercicio. **Cambia cómo está implementado el código; la funcionalidad de la aplicación se mantiene.** Se entrega un **documento con las cinco respuestas y capturas que muestren las soluciones**.

El material de consulta que se deja para el examen son los apuntes del **Tema 4: Generación de interfaces a partir de documentos XML**, tal como aparece en el Aula Virtual. La captura identifica el tema; las preguntas concretas y el proyecto de partida se conocerán por el enunciado.

**Pregunta teórica:** tratará la comparativa de lenguajes XML y combinará de algún modo contenidos de los apartados **2.1 y 2.3**. El enunciado concretará qué comparar y cómo presentarlo.

## Qué hay que hacer en la parte práctica

1. **Abrir y probar la aplicación de partida.** Ejecútala y observa el resultado original para poder comprobar después el efecto del cambio.
2. **Leer el resultado que pide cada apartado.** El enunciado indica **qué hay que conseguir**; tú decides cómo aplicar las técnicas del Tema 4 al código existente. Usa el apartado **«A entregar»** para saber qué explicar y qué evidencia incluir en la respuesta.
3. **Modificar la pantalla en el archivo `.xaml`.** Uno de los cambios indicados es trasladar estilos de controles existentes a un `ResourceDictionary` y aplicarlos con `StaticResource` cuando sean explícitos. Para los demás cambios, sigue el enunciado.
4. **Tocar el `.xaml.cs` solo si lo pide el ajuste.** Por ejemplo, cambia dónde se suscribe un evento y conserva la lógica del método que lo atiende.
5. **Ejecutar de nuevo y verificar lo pedido.** Comprueba que se aplicó la técnica requerida y que la interacción sigue funcionando como antes. Si el resultado visible es idéntico, una captura del código muestra el cambio y otra de la aplicación documenta la prueba, según lo que indique «A entregar».

### Cómo seguir un evento del XAML al C#

Si un botón tiene `Clicked="OnGuardarClicked"`, busca `OnGuardarClicked` en el `.xaml.cs` de esa pantalla. El método tiene una firma como `private void OnGuardarClicked(object? sender, EventArgs e)`. Si modifica un `Label` llamado `EstadoLabel`, ese nombre corresponde al `x:Name="EstadoLabel"` del XAML.

```text
Pulsar el botón → evento Clicked → OnGuardarClicked en C# → cambia EstadoLabel.Text → se ve el resultado
```

**Ejemplo de prueba, no pregunta oficial:** si te piden pasar el estilo del botón **Guardar** a un `ResourceDictionary`, reutiliza los valores que ya tenía y conserva su manejador. Ejecuta la aplicación y pulsa **Guardar**: el botón debe conservar su aspecto y realizar la misma operación. El cambio se aprecia en el XAML; al ejecutar la aplicación compruebas que sigue funcionando.

### Suscripción de eventos en C# (apartado 5.2)

**Importante para la práctica:** hay que saber reconocer y aplicar la [suscripción en C# del apartado 5.2](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 5 — Eventos y controladores.md#5.2. Suscripción en C#>). La forma exacta en que se pedirá depende del enunciado.

**Regla práctica destacada en clase:** si los controles y sus eventos ya están definidos de antemano, puedes declarar la conexión en **XAML** (`Clicked="OnEntrarClicked"`). Si no sabes cuántos controles habrá porque el código los crea dinámicamente, conecta sus eventos en **C#** con `+=` al crear cada control. Por ejemplo, un botón fijo puede declarar `Clicked` en XAML; si C# crea un botón por cada dato de una lista, puede suscribir el evento de cada botón dentro del bucle.

Por ejemplo, si te piden pasar a C# una suscripción que ya está declarada en XAML, quita `Clicked="OnEntrarClicked"` del botón y conserva su `x:Name` para poder referenciarlo desde el `.xaml.cs`:

```xml
<Button x:Name="EntrarButton" Text="Entrar" />
```

En el constructor de la página, conecta el evento al **mismo método que ya existía**:

```csharp
public MainPage()
{
    InitializeComponent();
    EntrarButton.Clicked += OnEntrarClicked;
}
```

La línea con `+=` va **después** de `InitializeComponent()` porque esa llamada inicializa el botón definido en XAML. `OnEntrarClicked` se escribe sin paréntesis: se registra el método para que se ejecute al pulsar el botón. Quita la suscripción anterior del XAML para evitar que el método se ejecute dos veces con una sola pulsación.

**Prueba:** ejecuta la aplicación y pulsa **Entrar** una vez. Comprueba que se produce una sola vez el mismo resultado que antes. Una captura de la app muestra el resultado; si necesitas demostrar dónde se conecta ahora el evento, incluye también el fragmento del constructor.

## Pregunta teórica: comparativa de lenguajes XML (2.1 y 2.3)

La pregunta se basará en la [tabla general del 2.1](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 2 — Comparativa de lenguajes XML de interfaz.md#2.1. Tabla general>) y en la [comparativa por concepto del 2.3](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 2 — Comparativa de lenguajes XML de interfaz.md#2.3. Comparativa por concepto>).

**Tabla de repaso:** reúne ambos apartados para tenerlos a mano. Es material de estudio; el enunciado dirá qué criterios usar y si la respuesta debe ir en una tabla.

| Criterio | XAML | XUL | UIML | SVG | MXML |
| --- | --- | --- | --- | --- | --- |
| **Origen** | Microsoft, 2006 (WPF). | Mozilla, 1999 (Gecko). | Harmonia y OASIS, 1998–2008. | W3C, 2001. | Macromedia/Adobe, 2004. |
| **Ámbito de aplicación** | Interfaces de escritorio y móviles en .NET, como WPF y MAUI. | Interfaces de aplicaciones Gecko, como Thunderbird y antiguas extensiones de Firefox. | Interfaces abstractas que se adaptan a herramientas como Swing o Qt. | Gráficos vectoriales: iconos, mapas y visualizaciones web. | Aplicaciones Flex para Flash Player o AIR. |
| **Estado en 2026, según los apuntes** | Activo y en evolución. | En retirada; queda en Thunderbird y partes de Firefox. | De nicho, sin adopción industrial masiva. | Activo y ampliamente usado. | En desuso tras el fin de Flash; Flex sigue en mantenimiento residual. |
| **Unidad básica** | Elemento asociado a una clase .NET. | Widget de Gecko. | `<part>` que representa un componente abstracto. | Forma gráfica, como `<rect>`; no es un botón. | Componente Flex, como `<mx:Button>`. |
| **Propiedades** | Atributos o elementos de propiedad. | Atributos. | Elementos `<property>`. | Atributos. | Atributos y elementos. |
| **Eventos** | Atributo con el nombre del manejador, por ejemplo `Clicked`. | Atributo con código JavaScript, como `oncommand`. | Sección `<behavior>` separada. | Eventos del DOM, que se pueden manejar con JavaScript. | Atributo `click` conectado a ActionScript. |
| **Disposición (layout)** | Contenedores como `Grid` o `StackLayout`. | Cajas `hbox` y `vbox`. | Abstracta; depende del sistema de interfaz de destino. | Coordenadas y transformaciones. | Contenedores como `HBox`, `VBox` y `Canvas`. |
| **Lenguaje de lógica** | C# en el *code-behind* de MAUI. | JavaScript. | Depende de la herramienta de destino. | JavaScript para añadir comportamiento. | ActionScript. |
| **Compilación o procesamiento** | MAUI puede cargar el XAML en ejecución, compilarlo a IL con XamlC o generar C#. | Lo interpreta Gecko. | Se transforma para el sistema de destino. | Lo procesa el navegador. | Se compila, típicamente a SWF. |
| **Multiplataforma** | Un mismo XAML puede servir para varios destinos de MAUI. | Depende de Gecko. | Sí, por diseño. | Sí, en navegadores compatibles. | Depende de Flash o AIR. |

## Anatomía del XAML: saber explicar la cabecera línea por línea

Este es el fragmento que hay que saber interpretar. Está en el [apartado 3.1, «Estructura mínima»](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 3 — Anatomía del documento XAML.md#3.1. Estructura mínima>).

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage
    xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
    xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
    x:Class="MiApp.MainPage">
```

| Línea | Qué hace |
| --- | --- |
| 1 · `<?xml version="1.0" encoding="utf-8" ?>` | Declara que el documento usa **XML 1.0** y está codificado en **UTF-8**. |
| 2 · `<ContentPage` | Abre la etiqueta del **elemento raíz**. Indica que el documento describe una página de MAUI de tipo `ContentPage`. |
| 3 · `xmlns="http://schemas.microsoft.com/dotnet/2021/maui"` | Declara el **espacio de nombres predeterminado de MAUI**. Permite usar etiquetas sin prefijo como `<ContentPage>`, `<Label>` o `<Button>`. |
| 4 · `xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"` | Declara el prefijo `x:` para el **lenguaje XAML**. Permite usar directivas como `x:Class`, `x:Name` y `x:Key`. |
| 5 · `x:Class="MiApp.MainPage">` | Asocia el XAML con la clase parcial `MainPage` del espacio de nombres `MiApp`, cuya parte escrita a mano suele estar en `MainPage.xaml.cs`. El `>` termina la etiqueta de apertura; la página se cierra más abajo con `</ContentPage>`. |

Las líneas 2 a 5 forman **una sola etiqueta de apertura**. Los valores que parecen URLs en `xmlns` identifican espacios de nombres; no es necesario abrir esas direcciones. La distinción clave es que `xmlns` identifica los controles de MAUI, `xmlns:x` identifica las directivas de XAML y `x:Class` indica **qué clase C# concreta corresponde a esta página**.

Al crear la página, `InitializeComponent()` inicializa los controles definidos en XAML y conecta los eventos declarados.

## Estilos en `ResourceDictionary` y `StaticResource`

En la práctica se pide **extraer propiedades de presentación que ya tienen los controles** (`Button`, `Label`, `Entry`, `Border`, etc.) y reunirlas en estilos. Conserva lo que hace cada control: por ejemplo, el botón puede seguir teniendo su `Text` y su `Clicked`; el color, el tamaño y el borde pasan a los `Setter` del estilo.

- **En `<ContentPage.Resources>`:** los estilos quedan disponibles en esa página.
- **En `<Application.Resources>`, en `App.xaml`:** los estilos están disponibles para toda la aplicación.

Ejemplo de fragmento para colocar dentro de una `ContentPage`:

```xml
<ContentPage.Resources>
    <ResourceDictionary>
        <Style x:Key="BotonPrincipal" TargetType="Button">
            <Setter Property="BackgroundColor" Value="#4F46E5" />
            <Setter Property="TextColor" Value="White" />
            <Setter Property="CornerRadius" Value="10" />
            <Setter Property="HeightRequest" Value="48" />
        </Style>

        <Style TargetType="Border">
            <Setter Property="Stroke" Value="#5A5A5A" />
            <Setter Property="StrokeThickness" Value="1" />
            <Setter Property="Padding" Value="15" />
            <Setter Property="StrokeShape">
                <Setter.Value>
                    <RoundRectangle CornerRadius="10" />
                </Setter.Value>
            </Setter>
        </Style>
    </ResourceDictionary>
</ContentPage.Resources>

<Button Text="Guardar"
        Style="{StaticResource BotonPrincipal}" />
```

- **Explícito:** `x:Key="BotonPrincipal"` identifica el estilo. Solo lo reciben los botones que lo solicitan con `Style="{StaticResource BotonPrincipal}"`.
- **Implícito:** sin `x:Key`, se aplica automáticamente a los controles del `TargetType` dentro del ámbito del diccionario. En el ejemplo, son los `Border` de la página.
- **Al trasladar propiedades al estilo**, quita del control los valores locales que acabas de mover: si dejas, por ejemplo, un `TextColor` en el botón, ese valor prevalece sobre el del estilo.

### `StaticResource` frente a `DynamicResource` (confirmado para el examen)

| Criterio | `StaticResource` | `DynamicResource` |
| --- | --- | --- |
| Cómo resuelve la clave | La busca una vez al cargar el XAML. | Mantiene un vínculo con la clave del diccionario. |
| Qué pasa si se reemplaza el recurso en ejecución | La propiedad no se actualiza por el reemplazo. | La propiedad recibe el nuevo valor. |
| Cuándo usarlo | Estilos fijos: es el que se pide en la práctica. | Recursos cuyo valor se sustituye en ejecución, por ejemplo, al cambiar la paleta de un tema. |

**Orden de búsqueda de `StaticResource`:** recursos del propio control → recursos de los elementos antecesores (incluida la página) → recursos de la aplicación (`App.xaml`). Gana la primera coincidencia. Si la clave no existe, se produce un error; con la carga en ejecución, puede aparecer al abrir la página como una `XamlParseException`.

**Incidencia anotada en Windows:** si al aplicar un estilo implícito de `Label` en la página las filas de un `CollectionView` se ven vacías, prueba un estilo explícito con `x:Key` en la plantilla o, si debe ser global, prueba a definirlo en `App.xaml`. Es un caso a comprobar en el proyecto, no una regla general de MAUI.

## Dónde están los archivos de compilación: `bin/` y `obj/`

**`bin/`** contiene las salidas de compilación. Ejemplo orientativo para Windows:

```text
bin/Debug/net9.0-windows10.0.19041.0/win-x64/Ej5_Diario_de_Bienestar.exe
```

| Parte | Significado |
| --- | --- |
| `Debug` o `Release` | Configuración de compilación. |
| `net9.0-windows10.0.19041.0` | Framework de destino (TFM): versión de .NET y plataforma objetivo. |
| `win-x64` | Identificador de entorno (RID): Windows de 64 bits. La ruta exacta depende del proyecto y del SDK. |

En Android, el empaquetado puede generar un `.apk` o un `.aab` bajo `bin/.../net9.0-android/`, según la configuración.

**`obj/`** contiene archivos intermedios: el código generado a partir del XAML (con nombres como `.xaml.sg.cs`, según la versión y configuración) y `project.assets.json`, que registra las dependencias resueltas por NuGet. En el código generado se puede encontrar `InitializeComponent()` y las referencias a controles declarados con `x:Name`.

`bin/` y `obj/` se regeneran al restaurar y compilar; por eso normalmente se excluyen del repositorio con `.gitignore`. Los datos persistentes de la aplicación van aparte: por ejemplo, en `FileSystem.AppDataDirectory` o en `Preferences`.

## Modos de procesamiento del XAML

**Idea clave: el XAML siempre acaba produciendo objetos .NET.** Como en la analogía del mueble de los apuntes, lo que cambia es **cuándo** y **cómo** se preparan las instrucciones para montarlo. Los controles se crean al inicializar la página.

| Modo | Qué ocurre | Cuándo se usa |
| --- | --- | --- |
| **Carga en ejecución** («armarlo sobre la marcha») | El XAML se incluye como recurso. `LoadFromXaml` lo lee y crea los controles al inicializar la página. | Predeterminado en **Debug** en .NET MAUI 9; facilita el flujo de trabajo con XAML Hot Reload. |
| **XamlC** («preparar el montaje en fábrica») | Durante la compilación, el XAML se convierte en IL. Al inicializar la página se ejecuta ese código sin tener que interpretar el XML original. | Predeterminado en **Release** en .NET MAUI 9. Puede reducir el tiempo de carga y detectar errores de XAML durante la compilación. |
| **Generación de código fuente** («traducir el manual antes de fabricar») | El XAML se traduce a C# durante la compilación y luego se compila junto al resto del proyecto. | Disponible de forma opcional en **.NET MAUI 10**; permite depurar el código generado. |

## Cómo organizar el documento de entrega

Pon **una sección por cada pregunta**, con el número y el título que tenga en el examen. Respeta el orden del enunciado.

| Tipo de pregunta | Qué incluir |
| --- | --- |
| **Teoría (1)** | Responde a la comparativa concreta del enunciado con los contenidos pertinentes de los apartados 2.1 y 2.3, en el formato que se pida. |
| **Práctica (4)** | Qué resultado se pedía, qué cambiaste en XAML, qué evento o método tocaste si procedía, cómo lo probaste y una captura que muestre el resultado. Incluye la evidencia adicional que indique «A entregar». |

Para cada apartado práctico, puedes usar esta estructura:

> - **Qué se pide:** resultado que debe conseguir la aplicación.
> - **Solución:** archivo y cambio relevante en XAML; evento y método en C# si corresponde.
> - **Prueba:** acción realizada → resultado esperado → resultado observado.
> - **Captura:** imagen con un pie que explique qué se está comprobando.

## Dónde está cada apartado en Obsidian

Los cinco bloques de los apuntes son **temario**, no una correspondencia con las cinco preguntas. Para la **teoría**, las referencias concretas son los **apartados 2.1 y 2.3 del bloque 2**. Para la **práctica**, sirven especialmente la anatomía del XAML y los eventos.

| Bloque del Tema 4 | Qué puedes consultar |
| --- | --- |
| [1. Por qué XML para interfaces](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 1 — Por qué XML para interfaces.md>) | Qué significa declarar la interfaz y separar su descripción de la lógica en C#. |
| [2. Comparativa de lenguajes XML de interfaz](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 2 — Comparativa de lenguajes XML de interfaz.md>) | Contexto y diferencias entre XAML, XUL, UIML, SVG y MXML. |
| [3. Anatomía del documento XAML](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 3 — Anatomía del documento XAML.md>) | Etiquetas y propiedades, jerarquía, `xmlns`, `x:Class`, `x:Name` y estilos con `StaticResource`. |
| [4. Qué genera MAUI a partir del XAML](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 4 — Qué genera MAUI a partir del XAML.md>) | Clase parcial, `InitializeComponent()`, controles con nombre y modos de procesamiento del XAML. |
| [5. Eventos y controladores](<../../../obsidian/Asignaturas/DI - Desarrollo de Interfaces/RA2/DI - RA2 5 — Eventos y controladores.md>) | Cómo declarar `Clicked` en XAML o suscribirlo en C# con `+=`, y cómo se ejecuta el manejador. |
