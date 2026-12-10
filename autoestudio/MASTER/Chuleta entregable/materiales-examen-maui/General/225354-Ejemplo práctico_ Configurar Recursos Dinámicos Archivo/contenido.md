Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301983/mod_resource/content/1/recursodinamico.html

# StaticResource vs. DynamicResource en .NET MAUI

Cómo funcionan por dentro y cómo actualizar múltiples controles a la vez sin usar `x:Name`.



## 1. Diferencia entre Recurso Estático y Dinámico

En .NET MAUI, los recursos son valores reutilizables (colores, tamaños de fuente, estilos) guardados en un **Diccionario de Recursos** (Resources). La diferencia radica en **cuándo** y **cuántas veces** lee el control ese valor:

### 📌 StaticResource (Estático)

* **Lectura única:** Consulta el diccionario solo una vez, al construirse la página.
* **Sin suscripción:** Una vez copiado el valor, el control se desentiende del diccionario.
* **Si cambias el recurso en C#:** El control **NO** se entera y mantiene su aspecto inicial.
* **Uso ideal:** Valores fijos que nunca cambiarán (márgenes estándar, colores de marca fijos).

### ⚡ DynamicResource (Dinámico)

* **Suscripción activa:** Crea un enlace permanente entre el diccionario y el control.
* **Escucha cambios:** Si el valor en el diccionario se sobrescribe en tiempo de ejecución, MAUI avisa al control.
* **Si cambias el recurso en C#:** Todos los controles enlazados se repintan al instante.
* **Uso ideal:** Temas Claro/Oscuro, modo alto contraste, tamaños de letra accesibles o estados globales.

StaticResource (Lee 1 sola vez)
DynamicResource (Suscripción activa)


Resources
["ColorTema"]

Solo al iniciar

Botón Estático
Aunque Resources cambie a verde, el botón sigue azul.



Resources
["ColorTema"]

Escucha cambios

Botón Dinámico
Al cambiar Resources en C#, el botón cambia al instante.

Animación 1: Ambos diccionarios cambian de azul a verde, pero solo el control con DynamicResource reacciona al cambio.

## 2. Configurar un Recurso Dinámico sobre Varios Controles

El verdadero potencial de DynamicResource aparece cuando tienes **múltiples controles distintos** (botones, etiquetas, marcos, barras de progreso) apuntando a la misma clave. Al modificar esa clave una sola vez en C#, se produce un efecto de **difusión (broadcast)** que actualiza toda la interfaz simultáneamente.

1. Código C# (1 sola línea)
Resources["ColorAcento"]
= Colors.Green;





2. Diccionario
Key: "ColorAcento"
Notifica a suscriptores







Button (BackgroundColor)


Border (Stroke)


Label (TextColor)




ProgressBar (ProgressColor)

Animación 2: Una sola asignación en C# actualiza propiedades distintas (fondo, borde, texto y barra) en cuatro controles diferentes sin usar x:Name.

## 3. Implementación Completa en .NET MAUI

A continuación tienes un ejemplo funcional donde **4 controles distintos** comparten dos recursos dinámicos (ColorAcento y TamanoTexto) y se actualizan todos a la vez desde un botón.

### Paso 1: Declarar y enlazar en XAML (MainPage.xaml)

Fíjate en que **ninguno** de los controles de destino tiene x:Name. Todos usan {DynamicResource ...}.

```
<ContentPage xmlns="http://microsoft.com"
             xmlns:x="http://microsoft.com"
             x:Class="MiApp.MainPage">

    <!-- 1. DECLARACIÓN DE LOS RECURSOS EN LA PÁGINA -->
    <ContentPage.Resources>
        <Color x:Key="ColorAcento">#2563EB</Color>
        <x:Double x:Key="TamanoTexto">16</x:Double>
    </ContentPage.Resources>

    <VerticalStackLayout Spacing="18" Padding="25" VerticalOptions="Center">

        <!-- CONTROL 1: Etiqueta que cambia color y tamaño de letra -->
        <Label Text="Panel de Configuración Activo"
               FontAttributes="Bold"
               TextColor="{DynamicResource ColorAcento}"
               FontSize="{DynamicResource TamanoTexto}" />

        <!-- CONTROL 2: Marco (Border) cuyo borde usa el recurso -->
        <Border Stroke="{DynamicResource ColorAcento}"
                StrokeThickness="3"
                StrokeShape="RoundRectangle 10"
                Padding="15">
            <Label Text="Este borde y el texto de arriba están sincronizados."
                   FontSize="{DynamicResource TamanoTexto}" />
        </Border>

        <!-- CONTROL 3: Barra de progreso que toma el color de acento -->
        <ProgressBar Progress="0.75"
                     ProgressColor="{DynamicResource ColorAcento}" />

        <!-- CONTROL 4: Botón principal de acción -->
        <Button Text="Guardar Cambios"
                BackgroundColor="{DynamicResource ColorAcento}"
                TextColor="White"
                FontSize="{DynamicResource TamanoTexto}" />

        <BoxView HeightRequest="1" Color="LightGray" Margin="0,10" />

        <!-- BOTONES DISPARADORES PARA PROBAR EL CAMBIO -->
        <HorizontalStackLayout Spacing="10" HorizontalOptions="Center">
            <Button Text="Tema Verde + Grande" Clicked="OnTemaVerdeClicked" />
            <Button Text="Tema Azul + Normal" Clicked="OnTemaAzulClicked" />
        </HorizontalStackLayout>

    </VerticalStackLayout>
</ContentPage>
```

### Paso 2: Modificar el diccionario desde C# (MainPage.xaml.cs)

En el código detrás solo tienes que asignar el nuevo valor usando la misma clave (x:Key). .NET MAUI busca qué controles estaban escuchando esa clave y los actualiza al instante.

```
namespace MiApp;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void OnTemaVerdeClicked(object sender, EventArgs e)
    {
        // Actualiza los 4 controles a la vez
        Resources["ColorAcento"] = Color.FromArgb("#16A34A");
        Resources["TamanoTexto"] = 20.0; // Debe ser double (x:Double)
    }

    private void OnTemaAzulClicked(object sender, EventArgs e)
    {
        // Restaura los 4 controles a su estado original
        Resources["ColorAcento"] = Color.FromArgb("#2563EB");
        Resources["TamanoTexto"] = 16.0;
    }
}
```

### 💡 Consejo extra: Hacerlo global para toda la app

Si quieres que esos recursos funcionen en **todas las páginas** de tu aplicación y no solo en MainPage:

1. Mueve las etiquetas <Color> y <x:Double> dentro de <Application.Resources> en el archivo **App.xaml**.
2. En C#, cambia Resources["ColorAcento"] por Application.Current.Resources["ColorAcento"].