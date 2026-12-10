Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/302053/mod_resource/content/2/RA2%20CE%20a%29%20Comprensi%C3%B3n%20y%20justi%EF%AC%81caci%C3%B3n%20del%20modelo%20declarativo.html

# **RA2 CE a) Comprensión y justiﬁcación del modelo declarativo**.

Se
valora que sepas explicar, con ejemplos del propio proyecto, las
ventajas de separar la vista de la lógica, la reutilización de
estilos y el uso de recursos. Para defender con éxito este criterio
de evaluación (ya sea en una memoria escrita o en una exposición
oral), puedes
estructurar tu explicación en torno a los **cuatro
ejes de la rúbrica**,
acompañando cada concepto teórico con fragmentos exactos de
`App.xaml`,
`MainPage.xaml`
y `MainPage.xaml.cs`.

## 

## 1. Justificación del modelo declarativo (XAML frente a C#)

El
modelo declarativo de **XAML** permite describir *qué*
elementos componen la interfaz y cómo se organizan jerárquicamente,
delegando en el motor de .NET MAUI el *cómo* instanciar y
renderizar los controles nativos de cada sistema operativo (Android,
iOS, Windows o macOS).

* **Claridad
  estructural y jerarquía visual:**
  En `MainPage.xaml`,
  la anidación de etiquetas refleja directamente el árbol visual de
  la pantalla: `ContentPage`
  contiene un `VerticalStackLayout`,
  que a su vez agrupa los `Label`,
  el contenedor `Border`
  (la tarjeta) y el `HorizontalStackLayout`
  de los botones.

  * **Reducción
    de código repetitivo (*****boilerplate*****):**
    Definir la tarjeta con bordes redondeados (`<Border
    ... Padding="20" StrokeShape="RoundRectangle 12">`)
    ocupa unas pocas líneas declarativas en XAML. Construir esa misma
    jerarquía de forma imperativa en C# obligaría a instanciar
    manualmente cada objeto, configurar sus propiedades una a una y
    añadirlos a las colecciones `.Children`,
    ocultando la estructura visual del diseño.

## 2. Ventajas de separar la vista de la lógica

El
proyecto aplica el patrón de separación de responsabilidades
dividiendo la interfaz (`App.xaml`
y `MainPage.xaml`)
del comportamiento (`MainPage.xaml.cs`):

* **Desacoplamiento
  entre lógica y controles concretos:**
  En `MainPage.xaml.cs`,
  los métodos `AlPulsarTemaClaro`
  y `AlPulsarTemaOscuro`
  **no
  manipulan directamente los controles visuales**
  (no existen instrucciones acopladas como `EtiquetaTitulo.TextColor
  = ...`
  o `Tarjeta.BackgroundColor
  = ...`).
  La lógica se limita a actualizar valores en el diccionario global
  `Application.Current.Resources`,
  y es la vista la que reacciona de forma autónoma.

  * **Mantenibilidad
    sin riesgo de errores:**
    Puedes rediseñar por completo `MainPage.xaml`
    (añadir diez nuevos `Label`,
    cambiar el `Border`
    por un `Grid`
    o sustituir los `Button`
    por un control `Switch`)
    sin modificar una sola línea de C#, siempre que se mantenga la
    suscripción a las claves de recursos y los eventos `Clicked`.

    * **Colaboración
      en equipo:**
      Un diseñador de interfaces puede trabajar sobre los archivos `.xaml`
      ajustando márgenes, fuentes o paletas de color mientras un
      programador desarrolla la lógica en `.xaml.cs`
      sin interferir entre sí.

## 3. Reutilización de estilos y centralización visual

Centralizar
la apariencia evita duplicar configuraciones en cada pantalla y
garantiza coherencia visual en toda la aplicación (*Single Source
of Truth*):

* **Diccionarios
  combinados (**`MergedDictionaries`**):**
  En `App.xaml`
  se integran `Resources/Styles/Colors.xaml`
  y `Resources/Styles/Styles.xaml`,
  lo que permite heredar los estilos base de .NET MAUI y extenderlos
  con nuestras propias definiciones globales.

  * **Reutilización
    semántica de claves:**
    En lugar de escribir códigos hexadecimales fijos (`#1A1A1A`
    o `#555555`)
    en cada control de `MainPage.xaml`,
    se asignan roles semánticos (`ColorTextoPrincipal`
    para títulos y `ColorTextoSecundario`
    para subtítulos y bordes). Si mañana decides cambiar el color
    corporativo de los botones, basta con modificar `ColorFondoBoton`
    en un único lugar para que ambos botones (`Tema
    Claro`
    y `Tema
    Oscuro`)
    cambien a la vez.

*(**S**i
quieres llevar este punto un paso más allá, puedes mencionar que en*`App.xaml`*también es posible agrupar propiedades repetidas —como*`WidthRequest="140"`*,*`BackgroundColor`*y* `TextColor`*en los dos botones— dentro de una etiqueta* `<Style
TargetType="Button">`*para no repetirlas en* `MainPage.xaml`*).*

## 4. Uso de recursos: `StaticResource` vs. `DynamicResource`

La
elección de `DynamicResource`
es la pieza clave que hace posible el cambio de tema en tiempo real
sin reiniciar la aplicación:

| **Característica** | **StaticResource** | **DynamicResource (usado en el proyecto)** |
| --- | --- | --- |
| **Momento de evaluación** | Se resuelve **una sola vez** al cargar el XAML. | Mantiene una **suscripción activa** durante toda la vida de la vista. |
| **Reacción a cambios en C#** | Ignora modificaciones posteriores en `Application.Resources`. | Actualiza la propiedad visual **al instante** al cambiar el diccionario. |
| **Caso de uso ideal** | Constantes fijas (márgenes, tamaños de fuente invariables). | Temas claro/oscuro, accesibilidad o personalización en ejecución. |

**Trazabilidad
completa en el código del proyecto:**

1. **Definición
   inicial (**`App.xaml`**):**
   Se declaran las 8 claves globales (`ColorFondoPagina`,
   `ColorFondoTarjeta`,
   `ColorTextoPrincipal`,
   `ColorTextoSecundario`,
   `ColorFondoBoton`,
   `ColorTextoBoton`,
   `ColorFondoBarraNavegacion`
   y `ColorTextoBarraNavegacion`)
   con los valores iniciales del tema claro.

   - **Suscripción
     en la vista (**`MainPage.xaml`**):**
     Todas las propiedades de color se enlazan mediante `{DynamicResource
     ...}`.
     Destaca el uso de `<Shell.TitleView>`
     con un `Label`
     vinculado a `ColorTextoBarraNavegacion`,
     resolviendo la limitación nativa de `Shell.TitleColor`
     para que la barra superior también cambie su color de texto
     dinámicamente.

     - **Mutación
       en tiempo de ejecución (**`MainPage.xaml.cs`**):**
       Al pulsar cualquiera de los botones, el manejador accede a
       `Application.Current?.Resources`
       y sobrescribe cada clave (por ejemplo, `recursos["ColorFondoPagina"]
       = Color.FromArgb("#121212");`),
       disparando la notificación automática a todos los controles
       suscritos.