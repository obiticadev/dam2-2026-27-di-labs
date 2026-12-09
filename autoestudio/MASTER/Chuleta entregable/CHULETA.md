# Chuleta de .NET MAUI

Patrones reutilizables de XAML y C#, organizados por tarea. Los fragmentos usan los nombres de los proyectos de ejemplo: adapta el namespace, los `x:Name` y los manejadores al proyecto en el que estés trabajando.

<!-- Para ampliar la chuleta: añade el tema al bloque correspondiente, dale un ancla única y enlázalo desde el índice. Pon «Volver al índice» debajo de cada encabezado nuevo. Referencia los ejemplos existentes antes de duplicarlos. -->

<a id="indice"></a>

## Índice

- [Estructura y navegación](#estructura-navegacion)
  - [Páginas, arranque y Shell](#paginas-arranque)
  - [Glosario de XAML y Shell](#glosario-xaml)
  - [Diagnóstico: namespaces y alias](#diagnostico-xaml)
  - [Pestañas de Shell](#chuleta-tabs)
  - [Títulos y barra de navegación](#chuleta-titulos)
- [Formularios y C#](#formularios-csharp)
  - [TextChanged y contador de caracteres](#contador-caracteres)
  - [Valores nulos y operadores de C#](#valores-nulos)
  - [Conversión y validación de texto](#conversion-texto)
  - [Ternario e interpolación de texto](#chuleta-texto-condicional)
- [Controles y diseño](#controles-diseno)
  - [Border y propiedades de objeto](#chuleta-border)
  - [Alineación: Fill y Center](#chuleta-fill)
  - [Trigger: apariencia según el estado](#chuleta-trigger)
- [Recursos, estilos y temas](#estilos-temas)
  - [Diccionarios, estilos y Setter.Value](#chuleta-recursos)
  - [Tema de la aplicación](#chuleta-tema)
    - [Alternar claro y oscuro desde una página](#chuleta-alternar-tema)
  - [Estilos heredados y variante VIP](#chuleta-estilos-tema)
- [Colecciones y enlaces de datos](#colecciones-datos)
  - [CollectionView: datos, plantillas y selección](#chuleta-colecciones)
    - [Lista de socios y plantilla de fila](#lista-socios)
    - [Guardar la selección](#seleccion-socio)
    - [Lista y cuadrícula](#distribucion-coleccion)
    - [Ejemplo: tarjetas de multiplicar](#tablas-multiplicar)
    - [Contenedor y desplazamiento](#desplazamiento-coleccion)
- [Repaso del Día 1: código completo](#repaso-dia-1)
- [Proyectos y talleres](#proyectos-talleres)

<a id="estructura-navegacion"></a>

## Estructura y navegación

[Volver al índice](#indice)

<a id="paginas-arranque"></a>

### Páginas, arranque y Shell

[Volver al índice](#indice)

#### Qué va en cada sitio

[Volver al índice](#indice)

```text
D01-AltaSocios/
├── App.xaml                  Recursos globales de la aplicación
├── App.xaml.cs               Arranque de la aplicación y creación de la ventana
├── AppShell.xaml             Estructura de navegación y pantalla inicial
├── AppShell.xaml.cs          Lógica de Shell y registro de rutas adicionales
└── Pages/
    ├── AltaDeSocios.xaml     Diseño de una pantalla
    ├── AltaDeSocios.xaml.cs  Eventos y lógica de esa pantalla
    ├── ListaSocios.xaml
    └── ListaSocios.xaml.cs
```

**Idea clave:** cada pantalla tiene su propio par `.xaml` / `.xaml.cs`. `MainPage` es una página de ejemplo de la plantilla y puede quedarse sin usar.

#### Paso 1 · Crear la página

[Volver al índice](#indice)

En Visual Studio, crea la carpeta `Pages` y añade dentro una **ContentPage de .NET MAUI con XAML**, por ejemplo `AltaDeSocios.xaml`.

Comprueba que el nombre completo de la clase coincide en ambos archivos.

**`Pages/AltaDeSocios.xaml`:**

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage
    x:Class="D01_AltaSocios.Pages.AltaDeSocios"
    xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
    xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
    Title="Alta de socios">

    <VerticalStackLayout>
        <Label Text="Nuevo socio" />
    </VerticalStackLayout>
</ContentPage>
```

**`Pages/AltaDeSocios.xaml.cs`:**

```csharp
namespace D01_AltaSocios.Pages;

public partial class AltaDeSocios : ContentPage
{
    public AltaDeSocios()
    {
        InitializeComponent();
    }
}
```

**Comprobación:** `x:Class` debe ser exactamente `namespace` + `.` + nombre de clase.
La carpeta ayuda a organizar, pero el namespace que cuenta es el declarado en C#.

#### Paso 2 · Mostrar la página desde `AppShell`

[Volver al índice](#indice)

En la raíz `<Shell>` de `AppShell.xaml`, declara `xmlns:pages="clr-namespace:D01_AltaSocios.Pages"`. Luego sustituye la entrada de `MainPage` por:

```xml
<ShellContent Title="Alta de socios"
              ContentTemplate="{DataTemplate pages:AltaDeSocios}"
              Route="AltaDeSocios" />
```

Con esta única entrada, `AltaDeSocios` será la pantalla inicial. Consulta [el `AppShell.xaml` completo](#d01-shell) si necesitas ver dónde va el alias.

#### Paso 3 · Mantener el arranque en `App`

[Volver al índice](#indice)

En este proyecto de .NET 9, `App.xaml.cs` ya crea la ventana con `AppShell`:

```csharp
protected override Window CreateWindow(IActivationState? activationState)
{
    return new Window(new AppShell());
}
```

No necesitas cambiarlo para añadir páginas a `Pages`.
Tampoco necesitas registrar una ruta en C# para mostrar la página inicial declarada en el `ShellContent`.

#### Añadir más pantallas

[Volver al índice](#indice)

Repite el paso 1 para cada pantalla: un par de archivos y una clase propia.
Después decide cómo se abrirá desde Shell: como pestaña, entrada de menú o página de detalle.
Crear una página en `Pages` no la añade automáticamente a la navegación.

<a id="glosario-xaml"></a>

### Glosario de XAML y Shell

[Volver al índice](#indice)

| Término | Qué significa | Ejemplo |
|---|---|---|
| `ContentPage` | Una pantalla de la aplicación. | `AltaDeSocios` |
| Code-behind | Archivo C# asociado al XAML; contiene constructor y eventos. | `AltaDeSocios.xaml.cs` |
| `namespace` | Nombre lógico que agrupa clases en C#. | `D01_AltaSocios.Pages` |
| `x:Class` | Clase C# asociada al archivo XAML. | `D01_AltaSocios.Pages.AltaDeSocios` |
| `xmlns:pages` | Alias XAML para un namespace; `pages` es un nombre elegido por ti. | `xmlns:pages="clr-namespace:D01_AltaSocios.Pages"` |
| `pages:AltaDeSocios` | Referencia a una clase dentro del namespace del alias. | Se usa dentro de `DataTemplate`. |
| `DataTemplate` | Plantilla que indica cómo crear el contenido. Aquí crea la página indicada. | `{DataTemplate pages:AltaDeSocios}` |
| `ShellContent` | Declara contenido dentro de la estructura de Shell. | La pantalla inicial del ejemplo. |
| `Route` | Identificador de navegación; no es una ruta del disco. | `Route="AltaDeSocios"` |
| `InitializeComponent()` | Carga el XAML de la clase y conecta sus elementos. | Se llama en el constructor. |

<a id="diagnostico-xaml"></a>

### Diagnóstico: namespaces y alias

[Volver al índice](#indice)

#### Confundir una clase con una ruta de carpetas

[Volver al índice](#indice)

```xml
<!-- Incorrecto: DataTemplate no recibe rutas de archivos. -->
ContentTemplate="{DataTemplate local:Pages/AltaDeSocios}"

<!-- Correcto, si has declarado el alias pages. -->
ContentTemplate="{DataTemplate pages:AltaDeSocios}"
```

La carpeta se expresa en el namespace como `.Pages`, no como `/Pages` dentro del `DataTemplate`.

#### Usar un alias sin declararlo

[Volver al índice](#indice)

Si aparece un error como `XC0066: Invalid Xaml "pages:AltaDeSocios"`, comprueba:

1. ¿Está declarado `xmlns:pages` en el elemento raíz de `AppShell.xaml`?
2. ¿Apunta al namespace exacto de `AltaDeSocios.xaml.cs`?
3. ¿La clase se llama `AltaDeSocios` y es `public`?
4. ¿El `x:Class` de la página coincide con su namespace y clase C#?
5. ¿Has guardado ambos archivos antes de compilar?

**Regla para memorizar:** carpeta para organizar, namespace para localizar la clase, alias para usarla en XAML y ruta para navegar.

<a id="chuleta-tabs"></a>

### Pestañas de Shell

[Volver al índice](#indice)

Añade una **ContentPage con XAML** llamada `Repaso` dentro de `Pages`.
Su `x:Class` debe coincidir con `D01_AltaSocios.Pages.Repaso` en C#.

En `AppShell.xaml`, conserva `xmlns:pages="clr-namespace:D01_AltaSocios.Pages"` y sustituye el `ShellContent` único por:

```xml
<TabBar>
    <ShellContent Title="Alta de socios"
                  ContentTemplate="{DataTemplate pages:AltaDeSocios}"
                  Route="AltaDeSocios" />
    <ShellContent Title="Repaso"
                  ContentTemplate="{DataTemplate pages:Repaso}"
                  Route="Repaso" />
</TabBar>
```

Shell cambia de página al seleccionar una pestaña, sin `Clicked` ni registro adicional de estas rutas en C#.
La posición depende de la plataforma: en Windows se presenta arriba; no presupongas la misma ubicación en móvil.
La barra de pestañas no es la barra de navegación del título y el botón de volver.

**Para practicar:** [Día 4 · Navegación con Shell](../talleres/D04-navegacion/README.md).

<a id="chuleta-titulos"></a>

### Títulos y barra de navegación

[Volver al índice](#indice)

#### Por qué aparece «CarneDelClub» si no tengo un `Label` con ese texto

[Volver al índice](#indice)

Shell dibuja automáticamente una **barra de navegación** sobre el contenido de la página. El título que muestra procede de `Title` en el `<ContentPage>`: no necesitas haber creado un `Label`.

No confundas estos elementos:

| Dónde se configura | Qué representa |
|---|---|
| `Title` del `Shell` | En este proyecto, el título «Club Deportivo» de la ventana. |
| `Title` del `ShellContent` | Título de la entrada de navegación, por ejemplo una pestaña o un elemento del menú. |
| `Title` del `ContentPage` | Título de la página que muestra la barra de navegación de Shell. |
| `Text` de un `Label` | Texto dentro del contenido que has diseñado, por ejemplo «Carné del club». |

#### Cambiar el título u ocultar la barra

[Volver al índice](#indice)

En **`Pages/CarneDelClub.xaml`**, cambia el `Title` del `<ContentPage>` para renombrar la barra de navegación. Para ocultarla, añade también `Shell.NavBarIsVisible="False"`:

```xml
<ContentPage
    x:Class="D02_FichaDeSocio.Pages.CarneDelClub"
    xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
    xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
    Title="Ficha de socio"
    Shell.NavBarIsVisible="False">
    <VerticalStackLayout>
        <Label Text="Carné del club"
               FontSize="Header"
               HorizontalOptions="Center" />
    </VerticalStackLayout>
</ContentPage>
```

No necesitas renombrar el archivo, la clase ni `Route="CarneDelClub"`. `Shell.NavBarIsVisible="False"` oculta toda la barra de esa página, incluidos sus botones, y conserva el título de la ventana y el `Label`. Para mostrarla de nuevo, usa `True` o quita el atributo.

[Volver al índice](#indice)

<a id="formularios-csharp"></a>

## Formularios y C#

[Volver al índice](#indice)

<a id="contador-caracteres"></a>

### TextChanged y contador de caracteres

[Volver al índice](#indice)

`TextChanged` es el evento del `Entry` que se dispara cuando cambia su texto:
al escribir, borrar, pegar o modificar su propiedad `Text` desde C#.

#### Conectar XAML con C#

[Volver al índice](#indice)

En `Pages/AltaDeSocios.xaml`, el campo se llama `nombre` y el contador se llama `numCaracteres`:

```xml
<Entry x:Name="nombre"
       TextChanged="nombre_TextChanged"
       MaxLength="40"
       Placeholder="Nombre y apellidos" />

<Label x:Name="numCaracteres"
       Text="0 / 40 caracteres" />
```

Estos fragmentos muestran las propiedades relevantes; conserva también los atributos `Grid.Row` y `Grid.Column` de tu formulario.

En `Pages/AltaDeSocios.xaml.cs`, dentro de la clase de la página:

```csharp
private void nombre_TextChanged(object sender, TextChangedEventArgs e)
{
    int cantidad = e.NewTextValue?.Length ?? 0;
    numCaracteres.Text = $"{cantidad} / 40 caracteres";
}
```

- `sender`: el control que ha generado el evento.
- `e`: información del cambio, de tipo `TextChangedEventArgs`.
- `e.OldTextValue`: texto completo anterior al cambio.
- `e.NewTextValue`: texto completo después del cambio, no solo el carácter añadido.
- `numCaracteres.Text`: propiedad del `Label` que modificamos desde C# gracias a su `x:Name`.
- `$"{cantidad} / 40 caracteres"`: interpolación; introduce el valor de la variable en el texto.

**Ejemplo:** si el campo contenía `An` y escribes una `a`:

```text
OldTextValue → "An"
NewTextValue → "Ana"
Length       → 3
Label        → "3 / 40 caracteres"
```

Para contar lo que hay ahora usamos `NewTextValue`.
`OldTextValue` sirve si necesitamos comparar el antes y el después, por ejemplo para saber si aumentó o disminuyó la longitud del texto. No indica por sí solo si se escribió, pegó o reemplazó una selección.

**Comprobación:** escribe `Ana`, borra todo e intenta superar 40 caracteres.
El contador debe mostrar 3, después 0, y el campo no debe admitir más de 40.

**Para practicar:** [Día 1 · Alta de socios](../talleres/D01-alta-socios/README.md) · [Formulario completo y manejadores](#d01-xaml).

<a id="valores-nulos"></a>

### Valores nulos y operadores de C#

[Volver al índice](#indice)

#### Primero: `null` no es lo mismo que texto vacío

[Volver al índice](#indice)

- `null`: no hay un valor de texto.
- `""`: sí hay un texto, pero tiene cero caracteres.
- `" "`: hay un texto con un espacio; su longitud es 1.

Acceder a `.Length` sobre `null` produce una excepción. Acceder a `.Length` sobre `""` devuelve 0.

#### `?.` · Acceder solo si no es `null`

[Volver al índice](#indice)

```csharp
e.NewTextValue?.Length
```

Se lee: «Si el texto no es `null`, obtén su longitud; si es `null`, devuelve `null` sin acceder a `Length`».
En este caso el resultado es un `int?`: un entero que también puede representar `null`.

#### `??` · Elegir un valor alternativo si hay `null`

[Volver al índice](#indice)

```csharp
int cantidad = e.NewTextValue?.Length ?? 0;
```

Se lee: «Obtén la longitud si hay texto; si el resultado es `null`, usa 0».

Equivale a:

```csharp
int cantidad;

if (e.NewTextValue != null)
{
    cantidad = e.NewTextValue.Length;
}
else
{
    cantidad = 0;
}
```

| `NewTextValue` | Resultado de `?.Length` | Resultado final con `?? 0` |
|---|---|---|
| `"Ana"` | 3 | 3 |
| `""` | 0 | 0 |
| `null` | `null` | 0 |

**Importante:** `??` solo sustituye `null`. No sustituye una cadena vacía, espacios, el número 0 ni `false`.

#### Otros usos habituales

[Volver al índice](#indice)

**Leer un campo que todavía puede no tener texto:**

```csharp
string textoEdad = edad.Text ?? "";
```

Si `edad.Text` es `null`, usamos una cadena vacía. Esto no comprueba que la edad sea válida: para eso se utiliza `int.TryParse` y después se comprueba el rango.

**Recortar espacios exteriores si hay texto:**

```csharp
string nombreLimpio = nombre.Text?.Trim() ?? "";
```

Si existe el texto, `Trim()` elimina los espacios de sus extremos. Si no existe, usamos `""`.
Para comprobar después si falta el nombre, usa `string.IsNullOrWhiteSpace`.

**Mostrar una propiedad de un objeto que podría no existir todavía:**

```csharp
// Supone una variable Socio? ultimoSocio y su propiedad Nombre.
string resumen = ultimoSocio?.Nombre ?? "Todavía no hay ningún socio";
```

Si `ultimoSocio` es `null`, no se intenta acceder a `Nombre`.
El mensaje alternativo también se usa si `Nombre` resulta ser `null`, pero no si es `""`.

#### No todos los interrogantes significan lo mismo

[Volver al índice](#indice)

| Sintaxis | Significado | Ejemplo |
|---|---|---|
| `?.` | Acceso a un miembro condicionado a que el objeto no sea `null`. | `nombre.Text?.Trim()` |
| `??` | Valor alternativo cuando el de la izquierda es `null`. | `edad.Text ?? ""` |
| `int?` | Tipo valor anulable: acepta un entero o `null`. | `int? edadOpcional = null;` |
| `string?` | Con referencias anulables habilitadas, indica que el texto puede ser `null`. | `string? texto = null;` |
| `condicion ? valorSiVerdadero : valorSiFalso` | Operador condicional: elige entre dos valores según una condición. | [Ternario e interpolación](#chuleta-texto-condicional) |

**Regla para memorizar:** `?.` evita acceder sobre `null`; `??` proporciona el valor que usar cuando falta.
No sustituyen la validación ni corrigen errores distintos de la ausencia de valor.

<a id="conversion-texto"></a>

### Conversión y validación de texto

[Volver al índice](#indice)

#### `TryParse`: intentar sin lanzar una excepción por texto inválido

[Volver al índice](#indice)

Firmas habituales (hay más sobrecargas):

```csharp
bool int.TryParse(string? s, out int result)
bool double.TryParse(string? s, out double result)
bool bool.TryParse(string? value, out bool result)
```

Son firmas de consulta, no código para pegar. Se llaman desde el tipo porque son métodos `static`.

```csharp
bool correcto = int.TryParse(edad.Text, out int edadSocio);
```

- Devuelve `true` si puede convertir; `out` entrega el valor y permite declarar la variable en la llamada.
- Si falla, devuelve `false` y deja `0` para `int`/`double` o `false` para `bool`. Comprueba el resultado de la conversión, no ese valor.
- `!` niega el resultado: el siguiente bloque entra si la conversión falla.

```csharp
if (!int.TryParse(edad.Text, out int edadSocio))
{
    mensajeError.Text = "La edad debe ser un número entero";
    mensajeError.IsVisible = true;
    return;
}
// Aquí edadSocio ya contiene un entero; falta comprobar el rango.
```

#### `Parse`: convertir directamente, sin devolver un booleano

[Volver al índice](#indice)

```csharp
int numero = int.Parse("25");
double medida = double.Parse("3.5", System.Globalization.CultureInfo.InvariantCulture);
bool activo = bool.Parse("true");

// Con el Entry, solo si tienes garantías de que contiene un entero válido:
int edadSocio = int.Parse(edad.Text!);
```

**Atención:** `Parse` devuelve el valor convertido, pero puede lanzar excepciones si el texto es inválido, es `null` o el número está fuera del rango del tipo.
El `!` de `edad.Text!` solo silencia el aviso de posible `null` del compilador: **no valida ni evita errores en ejecución**. Para entradas del usuario, prefiere `TryParse`.

Otra opción directa:

```csharp
int numero = Convert.ToInt32("25");
double medida = Convert.ToDouble("3.5", System.Globalization.CultureInfo.InvariantCulture);
bool activo = Convert.ToBoolean("true");
```

`Convert` también puede lanzar excepciones con texto inválido. En estas sobrecargas de texto, `null` se convierte en `0` o `false`, a diferencia de `Parse`.

#### Recordatorios por tipo

[Volver al índice](#indice)

| Tipo | Recordatorio |
|---|---|
| `int` | `"25"` es válido; `"25.5"` no. Convertir no comprueba reglas como edad entre 16 y 99. |
| `double` | Sin cultura explícita usa la configuración regional actual; el separador decimal puede ser coma o punto. `InvariantCulture` usa punto decimal. |
| `bool` | Acepta `"true"` / `"false"` sin distinguir mayúsculas; no `"sí"`, `"no"`, `"1"` ni `"0"`. Convertir `"false"` con `TryParse` devuelve éxito (`true`) y entrega el valor `false`. |
| `string` | El `Entry.Text` ya es texto; no existe `string.TryParse`. Usa `nombre.Text ?? ""` para tener una alternativa a `null`. |

Para transformar un valor en texto:

```csharp
string textoEdad = edadSocio.ToString();
string mensaje = $"Edad: {edadSocio}";
```

**Regla rápida:** `TryParse` para texto que puede fallar; `Parse` para conversión directa con formato conocido; `ToString()` para obtener texto.

<a id="chuleta-texto-condicional"></a>

### Ternario e interpolación de texto

[Volver al índice](#indice)

Puedes usar un ternario dentro de `$"..."` para elegir una parte del texto. Como `esVIP` ya es un booleano, no hace falta compararlo con `true` o `false`:

```csharp
tipoDeSocio.Text = $"Socio {(socios[0].esVIP ? "VIP" : "normal")}";
```

**Los paréntesis alrededor del ternario son necesarios dentro de la interpolación:** sin ellos, `:` se interpreta como el separador de formato de la expresión interpolada.
Las comillas de `"VIP"` y `"normal"` no necesitan escaparse porque están dentro de la expresión entre llaves.

Otro ejemplo:

```csharp
string resumen = $"Edición {(nombreDelCarne.IsEnabled ? "habilitada" : "bloqueada")}";
```

Si prefieres elegir el texto completo, puedes usar el ternario sin interpolación:

```csharp
tipoDeSocio.Text = socios[0].esVIP ? "Socio VIP" : "Socio normal";
```

**Importante:** este código calcula el texto cuando se ejecuta; no crea un binding ni observa cambios futuros. Si después cambia `esVIP`, vuelve a ejecutar la asignación o llama al método que actualiza el carné.

[Volver al índice](#indice)

<a id="controles-diseno"></a>

## Controles y diseño

[Volver al índice](#indice)

<a id="chuleta-border"></a>

### Border y propiedades de objeto

[Volver al índice](#indice)

`Entry` no tiene una propiedad MAUI `Stroke`. Para añadir un contorno exterior permanente, envuélvelo en un `Border`:

```xml
<Border Grid.Column="1"
        Stroke="Gray"
        StrokeThickness="1"
        Padding="4,0">
    <Border.StrokeShape>
        <RoundRectangle CornerRadius="4" />
    </Border.StrokeShape>

    <Entry Placeholder="Nombre y apellidos" />
</Border>
```

- `Stroke`: color; `StrokeThickness`: grosor; `Padding`: espacio interior.
- `Border.StrokeShape` es una **etiqueta de propiedad**: recibe un objeto que define la forma.
- Equivalente abreviado: `StrokeShape="RoundRectangle 4"`. MAUI convierte ese texto en la forma; no todas las propiedades admiten abreviaturas así.
- Si el `Entry` estaba dentro de un `Grid`, mueve `Grid.Row` y `Grid.Column` al `Border`, ahora hijo directo del `Grid`.
- Conserva `x:Name` y eventos en el `Entry`. El borde exterior no sustituye el indicador de foco nativo.

<a id="chuleta-fill"></a>

### Alineación: Fill y Center

[Volver al índice](#indice)

#### Caso: dos `Label` junto a un botón en un `HorizontalStackLayout`

[Volver al índice](#indice)

El botón suele necesitar más altura que los textos. Por defecto, los controles usan `VerticalOptions="Fill"`: los `Label` se estiran verticalmente para ocupar la altura disponible en la fila. Si tienen un fondo de color, se aprecia que el rectángulo es más alto que el texto.

**Solución:** pon `VerticalOptions="Center"` en **cada `Label`**, no solo en el `HorizontalStackLayout`. Así conservan la altura que necesitan y quedan centrados respecto al botón.

```xml
<HorizontalStackLayout Spacing="10">
    <Label Text="Color fijo al abrir"
           BackgroundColor="{StaticResource Primary}"
           TextColor="White"
           VerticalOptions="Center" />

    <Label Text="Color actual del club"
           BackgroundColor="{StaticResource Primary}"
           TextColor="White"
           VerticalOptions="Center" />

    <Button Text="Cambiar color del club" />
</HorizontalStackLayout>
```

| Opción | Resultado en el espacio vertical disponible |
|---|---|
| `Fill` | Estira el control; es el valor predeterminado. |
| `Start` | Conserva la altura necesaria y lo coloca arriba. |
| `Center` | Conserva la altura necesaria y lo centra. |
| `End` | Conserva la altura necesaria y lo coloca abajo. |

**No confundir:** `VerticalTextAlignment="Center"` centra el texto **dentro** del `Label`, pero no reduce la altura del control. `VerticalOptions="Center"` alinea el **control completo** dentro del espacio que le da su contenedor.

#### En qué otros casos ocurre

[Volver al índice](#indice)

| Contenedor | Estiramiento habitual con `Fill` | Cómo evitarlo |
|---|---|---|
| `HorizontalStackLayout` | Los hijos pueden ocupar toda la **altura** disponible. | `VerticalOptions="Start"`, `"Center"` o `"End"` en los hijos. |
| `VerticalStackLayout` | Los hijos pueden ocupar toda la **anchura** disponible. | `HorizontalOptions="Start"`, `"Center"` o `"End"` en los hijos. |
| `StackLayout` clásico | Depende de su `Orientation`: ocurre en el eje perpendicular al apilado. | Orientación horizontal: `VerticalOptions`; vertical: `HorizontalOptions`. |
| `Grid` | El control puede llenar su celda en ambas direcciones; se nota especialmente en filas o columnas `*`, o de tamaño fijo. | `VerticalOptions` para la altura y `HorizontalOptions` para la anchura del hijo. |
| `Border` o `ContentView` | El contenido puede llenar el espacio interior si el contenedor es mayor que él. | Cambia las opciones de alineación del contenido en el eje que quieras. |

Esto no es exclusivo de `Label`: también puede ocurrir con otros controles y con layouts anidados.
En un `Grid`, una fila `Auto` se ajusta al contenido más alto de esa fila; los demás hijos con `Fill` pueden estirarse hasta esa altura.

**Límites:** las opciones de alineación no eliminan un `HeightRequest`, `WidthRequest`, tamaño mínimo o `Padding` que hayas definido. La altura necesaria también incluye el espacio propio del control, no solo los píxeles de las letras.

**Regla para memorizar:** en una pila horizontal, revisa `VerticalOptions`; en una pila vertical, revisa `HorizontalOptions`. No uses una altura fija solo para corregir un estiramiento.

<a id="chuleta-trigger"></a>

### Trigger: apariencia según el estado

[Volver al índice](#indice)

#### Caso: poner el `Entry` gris cuando se bloquea la edición

[Volver al índice](#indice)

Un `Trigger` observa una propiedad del propio control y aplica uno o varios `Setter` mientras se cumple la condición. No necesitas un evento para vigilar el cambio ni un binding al modelo.

En el XAML de la página, añade el trigger **dentro del `Entry` existente**, conservando sus otros atributos:

```xml
<Entry x:Name="nombreDelCarne"
       Placeholder="Ej: Ana Ruiz"
       BackgroundColor="White">
    <Entry.Triggers>
        <Trigger TargetType="Entry"
                 Property="IsEnabled"
                 Value="False">
            <Setter Property="BackgroundColor"
                    Value="LightGray" />
        </Trigger>
    </Entry.Triggers>
</Entry>
```

| Pieza | Función |
|---|---|
| `Entry.Triggers` | Contiene los triggers de ese campo. |
| `TargetType="Entry"` | Tipo de control al que se aplica. |
| `Property="IsEnabled"` | Propiedad del control que se observa. |
| `Value="False"` | Valor que activa el trigger. |
| `Setter` | Cambio visual que se aplica mientras la condición se cumple. |

- Campo habilitado: fondo blanco, definido como apariencia base en este ejemplo.
- Campo deshabilitado: fondo gris.
- Al habilitarlo otra vez: se retira el cambio del trigger y se recupera el valor base; no necesitas otro trigger para `True`.

El blanco es una elección del ejemplo, no una obligación: puedes definir el fondo base con un recurso o `AppThemeBinding` si quieres adaptarlo al tema.

#### Alternar el estado desde el botón

[Volver al índice](#indice)

En el code-behind, dentro de la clase de la página:

```csharp
private void BloquearEdicion_Clicked(object sender, EventArgs e)
{
    nombreDelCarne.IsEnabled = !nombreDelCarne.IsEnabled;
    aplicarCambios.IsEnabled = nombreDelCarne.IsEnabled;
}
```

El botón de bloqueo debe tener conectado `Clicked="BloquearEdicion_Clicked"` y el botón de aplicar debe llamarse `x:Name="aplicarCambios"`.

- `!` invierte el booleano: `true` → `false` → `true`.
- El botón de aplicar **copia el estado del campo**, en vez de invertir su propio estado por separado. Así ambos quedan sincronizados.
- Mantén habilitado el botón de bloqueo para poder volver a activar la edición.

**No confundir:** `IsEnabled="False"` impide interactuar con el campo; cambiar solo `BackgroundColor` no bloquea la edición. `IsReadOnly` impide modificar el texto, pero no es el mismo estado y no activa un trigger que observa `IsEnabled`.

#### Otros usos del mismo patrón

[Volver al índice](#indice)

- Observar `IsFocused="True"` para destacar un campo mientras tiene el foco.
- Observar `IsEnabled="False"` en un `Button` para personalizar su aspecto deshabilitado, cambiando también el `TargetType` y la colección de triggers al tipo correspondiente.
- Aplicar varios `Setter` dentro del mismo trigger, por ejemplo fondo y color del texto.

**Comprobación:** pulsa bloquear: el campo no admite edición, se vuelve gris y el botón de aplicar se deshabilita. Pulsa de nuevo: ambos se habilitan y el campo recupera su fondo base.

**Regla para memorizar:** C# cambia el estado; el `Trigger` adapta la apariencia.

[Volver al índice](#indice)

<a id="estilos-temas"></a>

## Recursos, estilos y temas

[Volver al índice](#indice)

<a id="chuleta-recursos"></a>

### Diccionarios, estilos y Setter.Value

[Volver al índice](#indice)

#### Dónde declarar recursos

[Volver al índice](#indice)

En una página, antes del contenido visual:

```xml
<ContentPage.Resources>
    <ResourceDictionary>
        <!-- Coloca aquí los recursos de la página. -->
    </ResourceDictionary>
</ContentPage.Resources>
```

Este bloque va dentro de `ContentPage`, al mismo nivel que el layout o `ScrollView`, no dentro de ellos.
En `App.xaml`, usa `Application.Resources` para recursos de toda la aplicación.
Si el diccionario ya existe, añade los recursos dentro del existente.

#### Estilo de borde reutilizable

[Volver al índice](#indice)

Dentro del `ResourceDictionary`:

```xml
<Style x:Key="BordeFormulario"
       TargetType="Border">
    <Setter Property="Stroke"
            Value="Gray" />
    <Setter Property="StrokeThickness"
            Value="1" />
    <Setter Property="Padding"
            Value="4,0" />

    <Setter Property="StrokeShape">
        <Setter.Value>
            <RoundRectangle CornerRadius="4" />
        </Setter.Value>
    </Setter>
</Style>
```

Aplicación en el contenido visual:

```xml
<Border Style="{StaticResource BordeFormulario}">
    <Entry Placeholder="Escribe tu nombre" />
</Border>
```

| Pieza | Función |
|---|---|
| `ResourceDictionary` | Almacena recursos reutilizables; no es un layout visual. |
| `x:Key` | Clave con la que se busca el recurso. |
| `TargetType` | Tipo de control al que se dirige el estilo. |
| `Setter Property="..."` | Propiedad del control que se quiere configurar. |
| `Value="..."` | Valor expresado como atributo. |
| `Setter.Value` | La misma propiedad expresada como etiqueta; permite indicar un objeto como `RoundRectangle`. |
| `{StaticResource BordeFormulario}` | Busca el recurso por su clave y lo aplica. |

**Diferencia:** directamente en un `Border` usamos `Border.StrokeShape`; dentro del estilo usamos `Setter Property="StrokeShape"` y proporcionamos el objeto mediante `Setter.Value`.

**Para practicar:** [Día 2 · Ficha y estilos](../talleres/D02-ficha-estilo/README.md).

<a id="chuleta-tema"></a>

### Tema de la aplicación

[Volver al índice](#indice)

#### Elegir el tema al arrancar

[Volver al índice](#indice)

Por defecto, la aplicación puede seguir el tema de Windows o del móvil. Para trabajar siempre en claro, abre **`App.xaml.cs`** y añade `UserAppTheme = AppTheme.Light;` **dentro del constructor `App()`, justo después de `InitializeComponent();`**:

```csharp
public App()
{
    InitializeComponent();
    UserAppTheme = AppTheme.Light;
}
```

`UserAppTheme` pertenece a `Application`. `App` hereda de esa clase, por eso puedes asignar la propiedad directamente en su constructor sin modificar `CreateWindow`.

| Valor de `UserAppTheme` | Resultado |
|---|---|
| `AppTheme.Light` | Fuerza el tema claro aunque el sistema esté en oscuro. |
| `AppTheme.Dark` | Fuerza el tema oscuro. |
| `AppTheme.Unspecified` | Vuelve a seguir el tema del sistema. |

**Comprobación:** guarda, detén la ejecución y vuelve a iniciar la app. No necesitas cambiar el tema de Windows ni el de Visual Studio.

<a id="chuleta-alternar-tema"></a>

#### Alternar el tema desde una página

[Volver al índice](#indice)

Desde el code-behind de una página, accede a la aplicación mediante `Application.Current`.

En el XAML de la página:

```xml
<Button Text="Alternar tema claro/oscuro"
        Clicked="colorSistema_Clicked" />
```

Dentro de la clase de la página, en su `.xaml.cs`:

```csharp
private void colorSistema_Clicked(object sender, EventArgs e)
{
    var app = Application.Current;

    if (app == null)
        return;

    app.UserAppTheme = app.UserAppTheme == AppTheme.Light
        ? AppTheme.Dark
        : AppTheme.Light;
}
```

- `Application.Current`: obtiene la aplicación que está ejecutándose.
- `var`: el compilador deduce el tipo de la variable; no significa que pueda guardar cualquier tipo.
- La comprobación de `null` evita acceder a una aplicación inexistente.
- El ternario se lee: «Si el tema elegido es claro, pon oscuro; si no, pon claro».

**Este ejemplo supone que partes de un tema explícito**, como `UserAppTheme = AppTheme.Light;` en el constructor de `App`. Si partes de `AppTheme.Unspecified`, la primera pulsación selecciona claro, independientemente del tema del sistema: `Unspecified` no es lo mismo que `Light`.

#### Qué cambia y qué no

[Volver al índice](#indice)

- Cambia el tema **de la aplicación**, no la configuración de Windows.
- Los colores que usan `AppThemeBinding` pasan a su variante clara u oscura.
- Los colores fijos, como `BackgroundColor="#512BD4"`, no cambian automáticamente.
- Un texto fijo del XAML como «Tema del sistema simulado: claro» tampoco cambia solo. Necesita un `x:Name` y actualizar su `Text` desde el evento si quieres que informe del tema seleccionado.

Ejemplo de un color que sí responde al tema:

```xml
<Label Text="Texto adaptado al tema"
       TextColor="{AppThemeBinding Light=Black, Dark=White}" />
```

Para dejar de forzar un tema y volver a seguir el sistema:

```csharp
if (Application.Current != null)
{
    Application.Current.UserAppTheme = AppTheme.Unspecified;
}
```

<a id="chuleta-estilos-tema"></a>

### Estilos heredados y variante VIP

[Volver al índice](#indice)

#### Declarar una base y una variante VIP

[Volver al índice](#indice)

En el XAML de la página, dentro de `ContentPage` y antes de `ScrollView`, añade estos recursos. Si ya hay un diccionario, añade los estilos dentro del existente:

```xml
<ContentPage.Resources>
    <ResourceDictionary>
        <Style x:Key="FichaBase"
               TargetType="Border">
            <Setter Property="Padding" Value="20" />
            <Setter Property="StrokeThickness" Value="2" />
            <Setter Property="StrokeShape"
                    Value="RoundRectangle 12" />
            <Setter Property="Stroke" Value="#512BD4" />
            <Setter Property="BackgroundColor"
                    Value="{AppThemeBinding Light=White,
                                            Dark=#212121}" />
        </Style>

        <Style x:Key="FichaVIP"
               TargetType="Border"
               BasedOn="{StaticResource FichaBase}">
            <Setter Property="BackgroundColor"
                    Value="{AppThemeBinding Light=#FFF4CF,
                                            Dark=#3B310F}" />
            <Setter Property="Stroke"
                    Value="{AppThemeBinding Light=#8A6500,
                                            Dark=#E2C265}" />
        </Style>
    </ResourceDictionary>
</ContentPage.Resources>
```

- `BasedOn`: hereda los setters de la base; declara la base antes de su variante.
- `FichaVIP` cambia solo fondo y trazo. Conserva relleno, grosor y esquinas de `FichaBase`.
- El estilo se busca con `StaticResource`, pero sus `AppThemeBinding` siguen respondiendo al [tema de la aplicación](#chuleta-tema).

#### Aplicarlo al borde

[Volver al índice](#indice)

```xml
<Border x:Name="carta"
        Style="{StaticResource FichaBase}">
    <VerticalStackLayout Spacing="12">
        <!-- Conserva aquí los Label del carné. -->
    </VerticalStackLayout>
</Border>
```

Quita del borde los valores locales de las propiedades que ahora gestiona el estilo, como `Stroke`, `StrokeThickness`, `Border.StrokeShape` y `BackgroundColor`. Quita también las asignaciones directas de esas propiedades desde C#: un valor local puede tener prioridad sobre un setter y ocultar su efecto.

El relleno 20 ahora está en el borde: quítalo de la pila interior si no quieres duplicarlo.

#### Intercambiar estilos desde C#

[Volver al índice](#indice)

Dentro del método que refresca el carné:

```csharp
carta.Style = socios[0].esVIP
    ? (Style)Resources["FichaVIP"]
    : (Style)Resources["FichaBase"];
```

`Resources["FichaVIP"]` obtiene el recurso por su clave y `(Style)` lo convierte al tipo esperado. Las claves deben existir y coincidir exactamente con las declaradas en XAML.

El botón cambia el dato y vuelve a actualizar la presentación:

```csharp
private void ActivarVIP_Clicked(object sender, EventArgs e)
{
    socios[0].esVIP = !socios[0].esVIP;
    start();
}
```

`start()` es tu método de actualización: no se ejecuta automáticamente al cambiar `esVIP`.

**Comprobación:** normal → VIP → normal debe cambiar fondo y trazo sin perder nombre, edad ni borrador. El texto también necesita colores adaptativos para ser legible en ambos temas.

**Regla para memorizar:** XAML define la apariencia; C# elige el estilo. `BasedOn` evita repetir los valores comunes.

[Volver al índice](#indice)

<a id="colecciones-datos"></a>

## Colecciones y enlaces de datos

[Volver al índice](#indice)

<a id="chuleta-colecciones"></a>

### CollectionView: datos, plantillas y selección

[Volver al índice](#indice)

#### Las piezas y su función

[Volver al índice](#indice)

| Pieza | Para qué sirve |
|---|---|
| `ObservableCollection<T>` | Guarda datos y notifica adiciones/eliminaciones a la interfaz. |
| `ItemsSource` | Colección que mostrará la `CollectionView`. |
| `ItemTemplate` / `DataTemplate` | Diseño que se repite por cada elemento. |
| `ItemsLayout` | Distribución de los elementos, no su contenido. |
| `EmptyView` | Contenido que se muestra cuando no hay elementos. |

`ObservableCollection` no notifica por sí sola cambios en las propiedades de sus objetos: para eso se suele usar `INotifyPropertyChanged`.
Una `List<T>` también sirve para mostrar datos iniciales, pero no notifica cambios de la colección.

**Qué lee cada fila.** Una vez asignado `ItemsSource`, la lista da a cada plantilla su propio elemento como `BindingContext`. No hace falta asignar la colección como contexto de la página:

```xml
<!-- Si cada elemento es un string, mostramos el propio elemento. -->
<Label Text="{Binding .}" />

<!-- Si cada elemento es un objeto, leemos una propiedad pública. -->
<Label Text="{Binding Nombre}" />
```

<a id="lista-socios"></a>

#### Lista de socios y plantilla de fila

[Volver al índice](#indice)

En `Pages/ListaDeSocios.xaml.cs`, la colección es un campo para poder usarla desde los eventos:

```csharp
using System.Collections.ObjectModel;
using D03_ListaDeSocios.Clases;

// Dentro de la clase ListaDeSocios:
private readonly ObservableCollection<Socio> listaSocios = new();

public ListaDeSocios()
{
    InitializeComponent();
    listaDinamica.ItemsSource = listaSocios;
}

private void cargarEjemplos_Clicked(object sender, EventArgs e)
{
    if (listaSocios.Count > 0)
        return;

    listaSocios.Add(new Socio("Ana Ruiz", 28));
    listaSocios.Add(new Socio("Bruno Díaz", 37) { EsVIP = true });
}
```

Este ejemplo conserva el constructor `Socio(string Nombre, int Edad)`. Para representar el tipo, añade estas propiedades **dentro de tu clase `Socio` existente**, sin borrar las demás:

```csharp
public bool EsVIP { get; set; }
public string Tipo => EsVIP ? "VIP" : "Normal";
```

`EsVIP` empieza en `false` por defecto. `Tipo` es una propiedad calculada de solo lectura: devuelve un texto según el valor actual de `EsVIP`. No usa converter.
El modelo completo del taller también necesita un `SocioId` estable y una foto local opcional; estas dos propiedades no sustituyen esos requisitos.

El botón debe tener `Clicked="cargarEjemplos_Clicked"`. Asigna `ItemsSource` **una sola vez**, después de `InitializeComponent()`: `Add`, `Remove` y el reemplazo mediante `listaSocios[indice] = nuevoSocio` notifican los cambios sin volver a conectar la lista.
`readonly` impide sustituir el campo por otra colección; no impide añadir, quitar o reemplazar elementos.

Dentro de `CollectionView.ItemTemplate`, sustituye la plantilla que solo mostraba el nombre por esta base de texto:

```xml
<DataTemplate>
    <Grid Padding="8">
        <Label VerticalOptions="Center">
            <Label.FormattedText>
                <FormattedString>
                    <Span Text="{Binding Nombre}" FontAttributes="Bold" />
                    <Span Text=" · " />
                    <Span Text="{Binding Edad, StringFormat='{0} años'}" />
                    <Span Text=" · " />
                    <Span Text="{Binding Tipo}" />
                </FormattedString>
            </Label.FormattedText>
        </Label>
    </Grid>
</DataTemplate>
```

**Cómo se obtiene «Paco · 26 años · Normal»:**

- `new Socio("Paco", 26)` proporciona `Nombre = "Paco"` y `Edad = 26`; si no asignas `EsVIP`, vale `false` y `Tipo` devuelve `"Normal"`.
- Cada `Span` muestra una parte del mismo texto. Los separadores ` · ` son texto fijo; solo el nombre lleva negrita.
- En `Text="{Binding Edad, StringFormat='{0} años'}"`, el binding obtiene `Edad` y `StringFormat` indica cómo presentarla. `{0}` se sustituye por ese valor: `26` produce `26 años`. El cero no es un índice de socio ni de fila.
- El resultado equivale a `string.Format("{0} años", socio.Edad)` o `$"{socio.Edad} años"` en C#, pero en XAML no llamas directamente a ese método: configuras la propiedad que se lee y su formato. Por eso se escribe primero `Binding Edad` y después `StringFormat`.
- Un binding normal proporciona un solo valor al formato: aquí se usa `{0}`; escribir `{1}` no obtiene otra propiedad del socio.

**Por qué Grid y no varios Label en una pila horizontal:** `HorizontalStackLayout` también puede colocar nombre, edad y tipo uno al lado del otro. Sin embargo, D03 pide un Grid para organizar foto/texto en columnas y un único Label con `FormattedString`/`Span` para mezclar negrita y texto normal. La columna de texto `*` aprovecha el espacio restante y permite limitar su anchura. No confundas este Grid de cada fila con el Grid principal que da altura disponible a toda la lista.

Esta plantilla es el paso de texto; para completar el taller añade después la imagen opcional de 48×48 a otra columna del Grid y el doble toque a la raíz de la fila. El espaciado solicitado es `ItemSpacing="4"` en `LinearItemsLayout`.

**Al editar:** en D03 se reemplaza el objeto en la colección por otro con el mismo `SocioId` para refrescar la fila. Para ubicar la lista dentro de la página, consulta [contenedor y desplazamiento](#desplazamiento-coleccion).

**Prueba:** al iniciar aparece `EmptyView`; al cargar ejemplos aparecen Ana Ruiz / 28 años / Normal y Bruno Díaz / 37 años / VIP; una segunda pulsación no añade duplicados.

<a id="seleccion-socio"></a>

#### Guardar el socio seleccionado con `CurrentSelection`

[Volver al índice](#indice)

En el `CollectionView` existente, conserva su contenido y conecta el evento una sola vez:

```xml
SelectionMode="Single"
SelectionChanged="listaDinamica_SelectionChanged"
```

En `Pages/ListaDeSocios.xaml.cs`, declara un campo **dentro de la clase de la página, pero fuera del constructor y de los métodos**:

```csharp
private Socio? socioSeleccionado;
```

Este campo guarda la referencia al socio elegido para poder usarlo después desde Abrir ficha, Editar o Borrar. No crea un socio nuevo ni una copia: apunta al objeto seleccionado. El `?` indica que puede ser `null`, porque al iniciar o al limpiar la selección no hay ningún socio elegido.

Añade el manejador dentro de la misma clase:

```csharp
private void listaDinamica_SelectionChanged(
    object sender, SelectionChangedEventArgs e)
{
    socioSeleccionado = e.CurrentSelection.FirstOrDefault() as Socio;

    seleccion.Text = socioSeleccionado == null
        ? "Ningún socio seleccionado."
        : $"Seleccionado: {socioSeleccionado.Nombre}";

    bool haySeleccion = socioSeleccionado != null;

    abrirFicha.IsEnabled = haySeleccion;
    editarSeleccionado.IsEnabled = haySeleccion;
    borrarSeleccionado.IsEnabled = haySeleccion;
}
```

Los nombres `seleccion`, `abrirFicha`, `editarSeleccionado` y `borrarSeleccionado` corresponden a los `x:Name` de los controles de tu página. Si `FirstOrDefault` no se reconoce, añade `using System.Linq;` al archivo.

**Desglose de la asignación:**

| Fragmento | Qué hace |
|---|---|
| `e.CurrentSelection` | Lista de objetos seleccionados después del cambio; puede estar vacía incluso con selección única. |
| `.FirstOrDefault()` | Obtiene el primero o devuelve `null` si no hay ninguno. Evita acceder a `[0]` sin comprobar antes `Count`. |
| `as Socio` | Intenta tratar ese objeto como `Socio`; devuelve `null` si no es compatible. |
| `socioSeleccionado = ...` | Conserva esa referencia en el campo de la página para otros eventos. |

Los paréntesis `()` llaman al método. `FirstOrDefault` es genérico, pero aquí C# deduce el tipo `object` de los elementos de `CurrentSelection`; no hace falta escribir `FirstOrDefault<object>()`. Escribir `<Socio>` no convierte esos elementos: para obtener el socio usamos `as Socio`.

**Qué se consigue:** al seleccionar Paco, el campo guarda a Paco, el Label muestra su nombre y los tres botones se habilitan. Si la selección queda vacía, el campo pasa a `null`, se restaura el mensaje y los botones se deshabilitan. Los botones empiezan deshabilitados en XAML con `IsEnabled="False"`.

`e.PreviousSelection` permite consultar la selección anterior. Este patrón usa la selección para los botones; el futuro doble toque debe obtener el socio del `BindingContext` de la fila tocada, no reutilizar a ciegas este campo.

<a id="distribucion-coleccion"></a>

#### Lista y cuadrícula: `ItemsLayout`

[Volver al índice](#indice)

##### `LinearItemsLayout`: una lista

[Volver al índice](#indice)

Dentro de la `CollectionView`:

```xml
<CollectionView.ItemsLayout>
    <LinearItemsLayout Orientation="Vertical"
                       ItemSpacing="8" />
</CollectionView.ItemsLayout>
```

- `Vertical`: una columna de arriba abajo.
- `Horizontal`: una fila de izquierda a derecha.
- `ItemSpacing`: separación entre elementos. `CollectionView` no tiene `Spacing` directamente.
- Sin `ItemsLayout` explícito, se usa una lista vertical por defecto.

##### `GridItemsLayout`: varias columnas o filas

[Volver al índice](#indice)

```xml
<CollectionView.ItemsLayout>
    <GridItemsLayout Orientation="Vertical"
                     Span="5"
                     HorizontalItemSpacing="10"
                     VerticalItemSpacing="10" />
</CollectionView.ItemsLayout>
```

**`Span` es el número de elementos en la dirección perpendicular al desplazamiento:**

| Orientación | `Span="5"` significa |
|---|---|
| `Vertical` | 5 columnas; se van creando filas. |
| `Horizontal` | 5 filas; se van creando columnas. |

Con **10 elementos, orientación vertical y `Span="5"`**, obtenemos cinco columnas y dos filas.
No se declara `RowDefinitions`: las filas se generan según los datos.
`Span` no es `Grid.ColumnSpan` ni indica cuántas columnas ocupa una tarjeta.

<a id="tablas-multiplicar"></a>

#### Ejemplo: diez tablas, cinco columnas y dos filas

[Volver al índice](#indice)

**1. Modelo · `Models/TablaMultiplicar.cs`**

Cada objeto representa una tarjeta completa, no una operación individual.

```csharp
namespace D01_AltaSocios.Models;

public class TablaMultiplicar
{
    public string Titulo { get; }
    public string Operaciones { get; }

    public TablaMultiplicar(int numero)
    {
        Titulo = $"Tabla del {numero}";
        List<string> lineas = new List<string>();

        for (int multiplicador = 1; multiplicador <= 10; multiplicador++)
        {
            lineas.Add($"{numero} × {multiplicador} = {numero * multiplicador}");
        }

        Operaciones = string.Join("\n", lineas);
    }
}
```

`string.Join("\n", lineas)` une las operaciones con saltos de línea.
Estas propiedades solo tienen `get`: se asignan en el constructor y se consultan desde la plantilla.

**2. Datos · dentro del constructor de `Repaso`, después de `InitializeComponent()`**

Añade al archivo los `using` de `System.Collections.ObjectModel` y `D01_AltaSocios.Models`.

```csharp
ObservableCollection<TablaMultiplicar> tablas =
    new ObservableCollection<TablaMultiplicar>();

for (int numero = 1; numero <= 10; numero++)
{
    tablas.Add(new TablaMultiplicar(numero));
}

operaciones.ItemsSource = tablas;
```

El bucle de la página crea diez tarjetas; el constructor de cada tarjeta genera sus diez operaciones.
Si más adelante quieres modificar `tablas` desde otros métodos, declárala como campo de la página.

**3. Interfaz · `CollectionView` dentro de la fila `*` del Grid principal**

```xml
<CollectionView Grid.Row="1"
                x:Name="operaciones"
                SelectionMode="None"
                VerticalScrollBarVisibility="Always">
    <CollectionView.ItemsLayout>
        <GridItemsLayout Orientation="Vertical"
                         Span="5"
                         HorizontalItemSpacing="10"
                         VerticalItemSpacing="10" />
    </CollectionView.ItemsLayout>

    <CollectionView.ItemTemplate>
        <DataTemplate>
            <Border Padding="10"
                    Stroke="Gray"
                    StrokeThickness="1"
                    StrokeShape="RoundRectangle 6">
                <VerticalStackLayout Spacing="8">
                    <Label Text="{Binding Titulo}"
                           FontAttributes="Bold"
                           HorizontalTextAlignment="Center" />
                    <Label Text="{Binding Operaciones}" />
                </VerticalStackLayout>
            </Border>
        </DataTemplate>
    </CollectionView.ItemTemplate>
</CollectionView>
```

La página debe tener un Grid principal con `RowDefinitions="Auto,*"`: título en fila 0, lista en fila 1. Conserva los recursos fuera de ese Grid, en `ContentPage.Resources`.

```text
CollectionView → coloca diez tarjetas en cinco columnas
DataTemplate  → dibuja una tarjeta
Stack vertical dentro de la tarjeta → título encima de operaciones
```

No uses `IsGrouped` ni `GroupHeaderTemplate` en este ejemplo: cada tabla es un elemento, no un grupo.
Las cinco columnas se mantienen aunque estreches la ventana; no se adaptan automáticamente.

<a id="desplazamiento-coleccion"></a>

#### Contenedor y desplazamiento

[Volver al índice](#indice)

- `CollectionView` ya tiene desplazamiento: no necesita un `ScrollView` alrededor.
- Usa un `Grid` principal que ocupe la página: filas `Auto` para la cabecera y los botones, y una fila `*` para la lista. Evita la pila vertical exterior. `HeightRequest` puede servir para diagnosticar un problema de altura.
- `VerticalScrollBarVisibility`: `Default` depende de la plataforma, `Always` solicita mostrar la barra, `Never` la oculta sin quitar el desplazamiento.
- `ContentView` es un contenedor de un único contenido; no genera una lista automáticamente.
- `BindableLayout` permite repetir plantillas dentro de un layout existente; no tiene scroll ni virtualización propios. Es útil para colecciones pequeñas.
- `CollectionView` está diseñada para listas/cuadrículas desplazables y puede virtualizar elementos.

**Para practicar:** [Día 3 · Lista de socios](../talleres/D03-lista-socios/README.md).

[Volver al índice](#indice)

<a id="repaso-dia-1"></a>

## Repaso del Día 1: código completo

[Volver al índice](#indice)

Versión de repaso del proyecto `proyectos/D01-AltaSocios`, con la ampliación de teclado.
Se han ordenado la indentación y los espacios y corregido una errata del texto informativo; la lógica es la del proyecto.
Estos bloques son documentación, no se sincronizan automáticamente con los archivos.

### Índice del día 1

[Volver al índice](#indice)

1. [AppShell.xaml · Abrir la página de Pages](#d01-shell)
2. [AltaDeSocios.xaml · Interfaz y conexiones](#d01-xaml)
3. [Socio.cs · Datos y constructor](#d01-modelo)
4. [AltaDeSocios.xaml.cs · Eventos y lógica](#d01-csharp)
5. [Mapa de conceptos y pruebas](#d01-recordatorios)

**Recorrido:** `App` crea una ventana con `AppShell` → Shell abre `AltaDeSocios` → los eventos llaman a C# → C# crea objetos `Socio` y los añade a la lista.

<a id="d01-shell"></a>

### 1. `AppShell.xaml`

[Volver al índice](#indice)

`pages` es un alias de namespace, no una carpeta escrita como ruta. Hay que declarar el alias **y** usarlo en el `DataTemplate`.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<Shell x:Class="D01_AltaSocios.AppShell"
       xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
       xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
       xmlns:pages="clr-namespace:D01_AltaSocios.Pages"
       Title="Club Deportivo">

    <ShellContent Title="Alta de socios"
                  ContentTemplate="{DataTemplate pages:AltaDeSocios}"
                  Route="AltaDeSocios" />
</Shell>
```

**Recordatorio:** `DataTemplate` referencia una clase; `Route` identifica un destino de navegación. Ninguno es una ruta del disco. `MainPage` ya no interviene en este arranque.

[Volver al índice del día 1](#repaso-dia-1)

<a id="d01-xaml"></a>

### 2. `Pages/AltaDeSocios.xaml`

[Volver al índice](#indice)

**Estructura:** `ScrollView` para desplazarse → pila vertical para los bloques → `Grid` para alinear campos → pila horizontal para los botones.

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage x:Class="D01_AltaSocios.Pages.AltaDeSocios"
             xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             Title="AltaDeSocios">
    <ScrollView>
        <VerticalStackLayout Padding="30,0"
                             Spacing="20"
                             MaximumWidthRequest="800">
            <Label FontSize="28"
                   Text="Nuevo socio"
                   HorizontalTextAlignment="Center" />
            <Label Text="Introduce el nombre y la edad para inscribir a un socio en el club." />

            <!-- Auto: tamaño del contenido. *: espacio restante. -->
            <Grid RowDefinitions="Auto,Auto,Auto,Auto"
                  RowSpacing="10"
                  ColumnDefinitions="Auto,*"
                  ColumnSpacing="20">
                <Label Grid.Column="0"
                       Text="Nombre"
                       VerticalOptions="Center" />
                <Entry Grid.Column="1"
                       x:Name="nombre"
                       TextChanged="nombre_TextChanged"
                       MaxLength="40"
                       Placeholder="Nombre y apellidos"
                       ReturnType="Next"
                       Completed="nombre_Completed" />

                <Label Grid.Column="1"
                       Grid.Row="1"
                       Text="0 / 40 caracteres"
                       x:Name="numCaracteres" />

                <Label Grid.Column="0"
                       Grid.Row="2"
                       Text="Edad"
                       VerticalOptions="Center" />
                <Entry Grid.Column="1"
                       Grid.Row="2"
                       x:Name="edad"
                       Keyboard="Numeric"
                       Placeholder="Entre 16 y 99 años"
                       ReturnType="Done"
                       Completed="edad_Completed" />

                <!-- IsVisible oculta; IsEnabled solo deshabilita. -->
                <Label Grid.Column="0"
                       Grid.Row="3"
                       Grid.ColumnSpan="2"
                       x:Name="mensajeError"
                       Text="La edad debe ser un número entero entre 16 y 99 años"
                       TextColor="Red"
                       IsVisible="False" />
            </Grid>

            <HorizontalStackLayout Spacing="10">
                <Button Text="Dar de alta"
                        x:Name="darDeAlta"
                        Clicked="darDeAlta_Clicked" />
                <!-- Limpiar se conecta con += en el constructor. -->
                <Button Text="Limpiar"
                        x:Name="limpiar" />
            </HorizontalStackLayout>

            <Label Text="Altas de esta sesión: 0"
                   x:Name="totalAltas" />
            <Label Text="Todavía no has dado de alta a ningún socio."
                   x:Name="ultimoSocio" />
            <Label Text="Datos de ejemplo, solo en memoria. Al reiniciar la app se reinician las altas." />
        </VerticalStackLayout>
    </ScrollView>
</ContentPage>
```

**Puntos clave:**

- `x:Name` permite acceder al control desde C#; `Text` es el contenido, no el identificador.
- Las filas y columnas empiezan en 0. Si omites `Grid.Row`, vale 0.
- `ColumnSpacing` separa columnas; `ColumnDefinition` no tiene `Margin`.
- Si defines columnas con etiquetas, usa `ColumnDefinition Width="..."`, no `RowDefinition Height="..."`.
- `ReturnType` orienta en el teclado virtual; `Completed` conecta el método que hace el trabajo.
- `Keyboard="Numeric"` no garantiza que el contenido sea un entero válido.

[Ver su C#](#d01-csharp) · [Volver al índice del día 1](#repaso-dia-1)

<a id="d01-modelo"></a>

### 3. `Models/Socio.cs`

[Volver al índice](#indice)

Esta versión usa el constructor con parámetros que añadiste al proyecto.

```csharp
namespace D01_AltaSocios.Models
{
    internal class Socio
    {
        public string Nombre { get; set; } = string.Empty;
        public int Edad { get; set; }

        public Socio(string Nombre, int Edad)
        {
            this.Nombre = Nombre;
            this.Edad = Edad;
        }
    }
}
```

- Las propiedades van **dentro de la clase** y guardan datos, no controles.
- `this.Nombre` es la propiedad del objeto; `Nombre` es el parámetro recibido.
- `internal` permite usar esta clase dentro del mismo ensamblado; basta para este proyecto.
- Al declarar este constructor, ya no se genera automáticamente uno vacío: aquí usamos `new Socio(nombreSocio, edadSocio)`.
- Sin ningún constructor declarado, C# proporcionaría uno sin parámetros. El inicializador `{ Nombre = ..., Edad = ... }` asigna propiedades después de construir el objeto.

[Volver al índice del día 1](#repaso-dia-1)

<a id="d01-csharp"></a>

### 4. `Pages/AltaDeSocios.xaml.cs`

[Volver al índice](#indice)

**Lectura recomendada:** constructor → eventos pequeños → `IntentarAltaAsync`.
La lista es un campo de la página: no se crea de nuevo en cada pulsación.

```csharp
using D01_AltaSocios.Models;
using System.Threading.Tasks;

namespace D01_AltaSocios.Pages;

public partial class AltaDeSocios : ContentPage
{
    private readonly List<Socio> socios = new List<Socio>();

    public AltaDeSocios()
    {
        InitializeComponent();

        // Una sola conexión: no repetir también Clicked en XAML.
        limpiar.Clicked += Limpiar_Clicked;
    }

    private void Limpiar_Clicked(object? sender, EventArgs e)
    {
        nombre.Text = string.Empty;
        edad.Text = string.Empty;
        mensajeError.IsVisible = false;
        nombre.Focus();
    }

    private async void darDeAlta_Clicked(object sender, EventArgs e)
    {
        await IntentarAltaAsync();
    }

    private async Task IntentarAltaAsync()
    {
        // Impedir otro intento mientras esperamos la confirmación.
        if (!darDeAlta.IsEnabled)
        {
            return;
        }

        // Comprobar el Entry, no el Text del botón.
        if (string.IsNullOrWhiteSpace(nombre.Text))
        {
            mensajeError.Text = "Escribe el nombre del socio";
            mensajeError.IsVisible = true;
            return;
        }

        // El bool indica éxito; out entrega el entero convertido.
        if (!int.TryParse(edad.Text, out int edadSocio))
        {
            mensajeError.Text = "La edad debe ser un número entero";
            mensajeError.IsVisible = true;
            return;
        }
        else if (edadSocio < 16 || edadSocio > 99)
        {
            mensajeError.Text = "La edad debe estar entre 16 y 99 años";
            mensajeError.IsVisible = true;
            return;
        }

        string nombreSocio = nombre.Text.Trim();

        foreach (Socio socio in socios)
        {
            if (string.Equals(socio.Nombre, nombreSocio,
                              StringComparison.OrdinalIgnoreCase))
            {
                mensajeError.Text = "Ese socio ya está dado de alta";
                mensajeError.IsVisible = true;
                return;
            }
        }

        mensajeError.IsVisible = false;
        darDeAlta.IsEnabled = false;

        try
        {
            bool confirmado = await DisplayAlert(
                "Confirmar alta",
                $"Nombre: {nombreSocio}\nEdad: {edadSocio}",
                "Sí, dar de alta",
                "Cancelar");

            if (!confirmado)
            {
                return;
            }

            // Crear y guardar solo después de aceptar.
            Socio nuevoSocio = new Socio(nombreSocio, edadSocio);
            socios.Add(nuevoSocio);

            totalAltas.Text = $"Altas de esta sesión: {socios.Count}";
            ultimoSocio.Text = $"Último socio: {nuevoSocio.Nombre}, {nuevoSocio.Edad}";
        }
        finally
        {
            // También se ejecuta al cancelar mediante return.
            darDeAlta.IsEnabled = true;
        }
    }

    private void nombre_TextChanged(object sender, TextChangedEventArgs e)
    {
        int cantidad = e.NewTextValue?.Length ?? 0;
        numCaracteres.Text = $"{cantidad} / 40 caracteres";
    }

    private void nombre_Completed(object sender, EventArgs e)
    {
        edad.Focus();
    }

    private async void edad_Completed(object sender, EventArgs e)
    {
        await IntentarAltaAsync();
    }
}
```

**Notas sobre las conexiones:** esta es tu versión final guardada: Limpiar está conectado con `+=`, mientras Dar de alta está conectado en XAML. Si prefieres conectar Limpiar en XAML, añade `Clicked="Limpiar_Clicked"` al botón y elimina el `+=`. Nunca mantengas las dos conexiones para el mismo manejador.

[Volver a la interfaz XAML](#d01-xaml) · [Volver al índice del día 1](#repaso-dia-1)

<a id="d01-recordatorios"></a>

### 5. Puntos que nos costaron y cómo reconocerlos

[Volver al índice](#indice)

| Punto | Recordatorio |
|---|---|
| `partial` | Tu C# y el código generado a partir del XAML forman una misma clase. No declares otra clase para añadir la lista. |
| `: ContentPage` | La clase hereda las capacidades de una página MAUI. `Socio` no es una página. |
| Lista fuera de los métodos | Conserva las altas mientras vive esta página. `readonly` impide sustituir la lista, no añadir socios. |
| `IsEnabled` frente a `IsVisible` | El primero permite interacción; el segundo controla si se muestra el control. |
| `return` | Sale del método; evita confirmar o guardar cuando falla una validación. |
| `TryParse` y `out` | Convertir con éxito no significa cumplir el rango de edad. Son dos comprobaciones. |
| `?.Length ?? 0` | Longitud del nuevo texto; si falta el texto, usa 0. `OldTextValue` contiene el texto anterior completo. |
| `Trim` y comparación | Quitar espacios exteriores y comparar con `OrdinalIgnoreCase` permite detectar `" Ana "` como duplicado de `"ANA"`. |
| `async void` | Para manejadores de eventos como `Clicked` y `Completed`. Usar `Task` en su firma provocó el error de compilación. |
| `async Task` | Para el método reutilizable `IntentarAltaAsync`; botón y Edad esperan el mismo trabajo con `await`. |
| `await` | Espera la respuesta de la confirmación sin bloquear la interfaz. |
| `try` / `finally` | Restablece el botón incluso al salir con `return`. No es un `catch`: no está capturando excepciones. |
| Objeto frente a formulario | `nuevoSocio` guarda los datos validados; editar los Entry no modifica automáticamente ese objeto ni el resumen. |
| `Add` / `Count` | Añadir a la lista / obtener cuántos socios contiene. Cerrar la app pierde estos datos en memoria. |
| Limpiar | Al vaciar Nombre se dispara `TextChanged`; no hay que poner a cero el contador manualmente. No borra altas ni resumen. |
| `NotImplementedException` | Un manejador autogenerado con `throw new NotImplementedException()` falla al ejecutarse: sustituye ese marcador por la lógica. |
| `ReturnType` / `Completed` | Intención visual de la tecla / evento para ejecutar código. En Windows, Tab también puede disparar `Completed`. |

**Prueba de repaso:** alta válida → cancelar → aceptar → duplicado con otras mayúsculas → editar sin guardar → limpiar → Intro en Nombre y Edad → reiniciar.

**Tema claro (opcional):** consulta [Forzar el tema claro al arrancar](#chuleta-tema) para ver dónde colocar `UserAppTheme = AppTheme.Light;` y cómo volver al tema del sistema.

[Volver al índice del día 1](#repaso-dia-1) · [Volver al índice general](#indice)

<a id="proyectos-talleres"></a>

## Proyectos y talleres

[Volver al índice](#indice)

| Día | Tema | Recursos |
|---|---|---|
| 1 | Alta de socios | [Proyecto](../proyectos/D01-AltaSocios/D01-AltaSocios.sln) · [Taller](../talleres/D01-alta-socios/README.md) · [Código comentado](#repaso-dia-1) |
| 2 | Ficha, estilos y tema | [Proyecto](../proyectos/D02-FichaDeSocio/D02-FichaDeSocio.sln) · [Taller](../talleres/D02-ficha-estilo/README.md) |
| 3 | Lista de socios y selección | [Proyecto](../proyectos/D03-ListaDeSocios/D03-ListaDeSocios.sln) · [Taller](../talleres/D03-lista-socios/README.md) |
| 4 | Navegación | [Taller](../talleres/D04-navegacion/README.md) |
| 5 | Registro de bienestar | [Taller](../talleres/D05-registro-bienestar/README.md) |
| 6 | Persistencia | [Taller](../talleres/D06-persistencia/README.md) |
| 7 | Simulacro | [Taller](../talleres/D07-simulacro/README.md) |

[Volver al índice](#indice)
