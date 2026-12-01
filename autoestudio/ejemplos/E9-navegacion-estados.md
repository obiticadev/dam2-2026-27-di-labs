# Ejemplo E9 · Navegación Shell y estados visuales

[Índice de ejemplos](README.md) · Desbloquea [E9](../ejercicios/09-shell-feedback/README.md).

## Qué hace

Una app de biblioteca con menú lateral (Flyout): **Inicio**, **Catálogo** y **Lecturas**. Inicio muestra un resumen que se actualiza cada vez que vuelves a ella. Desde Inicio se puede abrir una página de **detalle** que se apila encima (con botón Atrás). El botón **Prestar** cambia de color con el ratón encima, al pulsarlo y cuando está deshabilitado.

## AppShell.xaml

```xml
<Shell ... xmlns:p="clr-namespace:Biblioteca.Pages" FlyoutBehavior="Flyout">
    <!-- Route = nombre con el que se navega. "//" en GoToAsync = ir a una sección raíz. -->
    <FlyoutItem Title="Inicio" Route="inicio">
        <ShellContent ContentTemplate="{DataTemplate p:InicioPage}" />
    </FlyoutItem>
    <FlyoutItem Title="Catálogo" Route="catalogo">
        <ShellContent ContentTemplate="{DataTemplate p:CatalogoPage}" />
    </FlyoutItem>
    <FlyoutItem Title="Lecturas" Route="lecturas">
        <ShellContent ContentTemplate="{DataTemplate p:LecturasPage}" />
    </FlyoutItem>
</Shell>
```

```csharp
public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();
        // Páginas que NO están en el menú: se registran para poder apilarlas.
        Routing.RegisterRoute("ficha", typeof(FichaPage));
    }
}
```

## InicioPage: OnAppearing y navegación

```csharp
public partial class InicioPage : ContentPage
{
    private int visitas;

    public InicioPage() => InitializeComponent();   // Se ejecuta UNA vez

    protected override void OnAppearing()           // Se ejecuta CADA vez que la página se muestra
    {
        base.OnAppearing();
        visitas++;
        // Solo LEER el estado compartido. Nada de volver a crear o añadir datos aquí.
        Resumen.Text = $"Visitas: {visitas} · Libros: {Almacen.Libros.Count} · Lecturas: {Almacen.Lecturas.Count}";
    }

    private async void IrCatalogo(object sender, EventArgs e) =>
        await Shell.Current.GoToAsync("//catalogo"); // Absoluta: cambia de sección del menú

    private async void VerFicha(object sender, EventArgs e) =>
        await Shell.Current.GoToAsync("ficha");      // Relativa: apila encima, con Atrás
}
```

## Estados visuales en XAML (versión declarativa)

```xml
<Button x:Name="Prestar" Text="Prestar" Clicked="PrestarLibro">
    <VisualStateManager.VisualStateGroups>
        <VisualStateGroupList>
            <VisualStateGroup x:Name="CommonStates">     <!-- Nombre fijo que MAUI reconoce -->
                <VisualState x:Name="Normal">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="#2B4C7E" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="PointerOver">       <!-- Ratón encima (escritorio) -->
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="#1F3A63" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="Pressed">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="#15294A" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="Disabled">          <!-- Se activa solo con IsEnabled = false -->
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="#8A8F98" /></VisualState.Setters>
                </VisualState>
            </VisualStateGroup>
        </VisualStateGroupList>
    </VisualStateManager.VisualStateGroups>
</Button>
<Button Text="Activar / desactivar Prestar" Clicked="Alternar" />
```

```csharp
private void Alternar(object sender, EventArgs e) => Prestar.IsEnabled = !Prestar.IsEnabled;
```

## Por qué está escrito así

- **Constructor frente a `OnAppearing`**: lo que se hace una sola vez (conectar `ItemsSource`, preparar estilos) va en el constructor. Lo que debe reflejar cambios hechos en otras páginas va en `OnAppearing`.
- **`//ruta` frente a `ruta`**: con `//` cambias de sección del menú; sin ella apilas una página registrada con `RegisterRoute`.
- **`GoToAsync` es asíncrono**: el manejador es `async void` y se espera con `await`.
- **Estados en el `Button`**: tiene estados `PointerOver`, `Pressed` y `Disabled`; un `Label` no tiene «pulsado». MAUI cambia de estado solo; tú defines cómo se ve cada uno.
- **Hover ≠ selección**: el hover desaparece al mover el ratón; la selección de una lista se mantiene.

## Traducción a tu ejercicio

| En el ejemplo | En E9 |
|---|---|
| AppShell con tres secciones | Ya proporcionado en `laboratorio/comun/AppShell.xaml` |
| `//catalogo` | `//clientes` |
| `ficha` | `detalle` (ya registrada) |
| `visitas` | `apariciones` |
| Estados en XAML | Estados en C#: la vista es compartida, así que los añades desde el constructor (la [solución](../laboratorio/solucion/NavegacionPage.xaml.cs) muestra esa versión) |
| `Prestar` | `Operacion` |
