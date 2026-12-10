Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/anexo3_ampliacion_mvvm.html

☰ Apartados del Anexo III



Anexo III · Avanzado

◀ Ocultar

## Asincronismo en MVVM

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Contenidos del Anexo III

* [A3.1
  Del Code-Behind al patrón MVVM](#sec-a3-1)
* [A3.2
  Comandos asíncronos con [RelayCommand]](#sec-a3-2)
* [A3.3
  Estado de carga con IsBusy e IsNotBusy](#sec-a3-3)
* [A3.4
  Ejemplo completo: ViewModel + XAML](#sec-a3-4)
* [A3.5
  Buenas prácticas y errores frecuentes](#sec-a3-5)

Desarrollo de Interfaces · 2º DAM  
Anexo III · Arquitectura MVVM





[Inicio del curso](contenido.md)
›
Anexo III · Traslado al patrón MVVM ([RelayCommand] e IsBusy)


Anexo Avanzado III · Arquitectura limpia en .NET MAUI

# Traslado de operaciones asíncronas al patrón MVVM (`[RelayCommand]` e `IsBusy`)

Cómo migrar los manejadores `async void` del *Code-Behind* hacia
*ViewModels* desacoplados utilizando `CommunityToolkit.Mvvm`:
generación automática de `IAsyncRelayCommand`, protección nativa frente a
doble pulsación, cancelación declarativa y enlace de datos (`{Binding IsBusy}`).



A3.1

## Del *Code-Behind* al patrón MVVM en operaciones asíncronas

Desacoplamiento Vista / Lógica

En los bloques principales del curso hemos escrito la lógica asíncrona directamente en los eventos
`Clicked` del archivo `.xaml.cs` para centrarnos
en la mecánica de `async/await`, `Task` y los controles visuales.
En proyectos profesionales de .NET MAUI, esa responsabilidad se traslada al **ViewModel** mediante
el paquete oficial de Microsoft `CommunityToolkit.Mvvm`.

#### 1. View (.xaml) UI

No conoce cómo se obtienen los datos. Enlaza botones a comandos (`Command="{Binding CargarCommand}"`)
y controles visuales a propiedades (`IsRunning="{Binding IsBusy}"`).

#### 2. ViewModel (.cs) Estado

Hereda de `ObservableObject`. Expone propiedades reactivas con
`[ObservableProperty]` y acciones asíncronas con
`[RelayCommand]`.

#### 3. Service / Model Datos

Ejecuta el acceso real a SQLite, ficheros o `HttpClient` con
`ConfigureAwait(false)` y devuelve DTOs o entidades puras.

| Aspecto técnico | Enfoque Code-Behind (`.xaml.cs`) | Enfoque MVVM (`CommunityToolkit.Mvvm`) |
| --- | --- | --- |
| **Firma del disparador** | `private async void OnCargarClicked(...)` | `[RelayCommand] private async Task CargarAsync()` (devuelve `Task` real, nunca `void`). |
| **Control de doble clic** | Manual: poner `btn.IsEnabled = false;` al inicio y `true` en `finally`. | **Automático:** `IAsyncRelayCommand` deshabilita el botón enlazado mientras la tarea está en ejecución. |
| **Indicador de carga** | Asignación imperativa: `spinner.IsRunning = true;` | Declarativo: `IsBusy = true;` notifica automáticamente a la vista vía `INotifyPropertyChanged`. |
| **Pruebas unitarias** | Difícil de probar sin instanciar la ventana gráfica. | 100 % testeable ejecutando `await vm.CargarCommand.ExecuteAsync(null);` desde xUnit/NUnit. |

A3.2

## Comandos asíncronos con `[RelayCommand]` (`IAsyncRelayCommand`)

Source Generators

Para que los generadores de código fuente (*Source Generators*) de `CommunityToolkit.Mvvm`
puedan crear las propiedades y comandos en tiempo de compilación, la clase del *ViewModel* debe declararse
con el modificador `partial` y heredar de `ObservableObject`.

Al decorar un método `async Task` con `[RelayCommand]`, el compilador
genera automáticamente una propiedad pública eliminando el prefijo `On` (si lo hubiera)
y sustituyendo el sufijo `Async` por `Command`:

| Método escrito en el ViewModel | Propiedad generada automáticamente | Comportamiento integrado |
| --- | --- | --- |
| `[RelayCommand] private async Task SincronizarAsync()` | `IAsyncRelayCommand SincronizarCommand` | Deshabilita el botón mientras se ejecuta (`AllowConcurrentExecutions = false` por defecto). |
| `[RelayCommand] private async Task EliminarTareaAsync(Tarea item)` | `IAsyncRelayCommand<Tarea> EliminarTareaCommand` | Recibe el objeto seleccionado desde `CommandParameter="{Binding .}"` en XAML. |
| `[RelayCommand(IncludeCancelCommand = true)] private async Task DescargarAsync(CancellationToken ct)` | `IAsyncRelayCommand DescargarCommand` `ICommand DescargarCancelCommand` | ¡Crea **dos comandos**! Uno inicia la descarga inyectando el `CancellationToken` y el otro la cancela sin escribir ningún `CancellationTokenSource` manual. |

Magia limpia: `[RelayCommand(IncludeCancelCommand = true)]`
Fíjate en la tercera fila de la tabla: si tu método asíncrono acepta un parámetro `CancellationToken ct`
y activas `IncludeCancelCommand = true`, el toolkit administra internamente el
`CancellationTokenSource`, habilita `DescargarCancelCommand`
solo mientras la tarea está corriendo y lo vuelve a deshabilitar al terminar o cancelarse.

A3.3

## Gestión de estado visual con `[ObservableProperty]` e `IsBusy`

Binding reactivo en UI

Cuando una pantalla tiene **varios botones o acciones** (por ejemplo: *Sincronizar*,
*Guardar cambios* y *Borrar todo*), el bloqueo automático de un único comando no impide que el usuario
pulse otro botón distinto mientras el primero sigue trabajando. Para coordinar toda la vista se utiliza una
propiedad booleana compartida `IsBusy` junto con su inversa `IsNotBusy`:

C#Patrón estándar de IsBusy e IsNotBusy en un ViewModel base
Copiar

```
using CommunityToolkit.Mvvm.ComponentModel;

namespace AppAsyncMaui.ViewModels;

public partial class BaseViewModel : ObservableObject
{
    // Genera automáticamente la propiedad pública 'IsBusy'
    // y notifica también cuando cambia 'IsNotBusy'
    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(IsNotBusy))]
    private bool _isBusy;

    [ObservableProperty]
    private string _mensajeEstado = "Listo";

    public bool IsNotBusy => !IsBusy;
}
```

En la vista XAML, esta pareja de propiedades permite controlar simultáneamente cuatro elementos sin escribir ni una
sola línea de código en `.xaml.cs`:

* `<ActivityIndicator IsRunning="{Binding IsBusy}" IsVisible="{Binding IsBusy}" />` — muestra y anima el indicador de carga.
* `<RefreshView IsRefreshing="{Binding IsBusy}" Command="{Binding CargarTareasCommand}">` — sincroniza el gesto *pull-to-refresh* de la lista.
* `<Button Text="Guardar" Command="{Binding GuardarCommand}" IsEnabled="{Binding IsNotBusy}" />` — bloquea botones secundarios mientras hay una operación en curso.
* `<Label Text="{Binding MensajeEstado}" />` — informa del progreso o del resultado final.

A3.4

## Ejemplo completo: ViewModel, XAML y Code-Behind limpio

Arquitectura completa

Observa cómo se conectan las tres piezas (*ViewModel*, *XAML* y *Code-Behind*) en una pantalla
real de gestión de tareas que consulta un servicio asíncrono, actualiza una `ObservableCollection<Tarea>`
y permite cancelar la operación en curso:

C#ViewModels/TareasViewModel.cs
Copiar

```
using System.Collections.ObjectModel;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using AppAsyncMaui.Models;
using AppAsyncMaui.Services;

namespace AppAsyncMaui.ViewModels;

public partial class TareasViewModel : BaseViewModel
{
    private readonly ITareasService _tareasService;

    public ObservableCollection<Tarea> Tareas { get; } = new();

    [ObservableProperty]
    private string _nuevoTitulo = string.Empty;

    public TareasViewModel(ITareasService tareasService)
    {
        _tareasService = tareasService;
    }

    // Genera 'CargarTareasCommand' y 'CargarTareasCancelCommand'
    [RelayCommand(IncludeCancelCommand = true)]
    private async Task CargarTareasAsync(CancellationToken ct)
    {
        if (IsBusy) return;

        IsBusy = true;
        MensajeEstado = "Consultando tareas en el servidor...";

        try
        {
            List<Tarea> datos = await _tareasService.ObtenerTodasAsync(ct);

            Tareas.Clear();
            foreach (var tarea in datos)
            {
                Tareas.Add(tarea);
            }

            MensajeEstado = $"Se cargaron {Tareas.Count} tareas correctamente.";
        }
        catch (OperationCanceledException)
        {
            MensajeEstado = "Carga cancelada por el usuario.";
        }
        catch (Exception ex)
        {
            MensajeEstado = $"Error al cargar: {ex.Message}";
        }
        finally
        {
            IsBusy = false;
        }
    }

    // Genera 'AgregarTareaCommand', vinculado a IsNotBusy
    [RelayCommand(CanExecute = nameof(IsNotBusy))]
    private async Task AgregarTareaAsync()
    {
        if (string.IsNullOrWhiteSpace(NuevoTitulo)) return;

        IsBusy = true;
        try
        {
            var creada = await _tareasService.CrearAsync(NuevoTitulo.Trim());
            Tareas.Insert(0, creada);
            NuevoTitulo = string.Empty;
            MensajeEstado = "Tarea añadida.";
        }
        finally
        {
            IsBusy = false;
        }
    }
}
```

XAMLViews/TareasPage.xaml
Copiar

```
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:vm="clr-namespace:AppAsyncMaui.ViewModels"
             x:Class="AppAsyncMaui.Views.TareasPage"
             x:DataType="vm:TareasViewModel"
             Title="Tareas MVVM">

  <VerticalStackLayout Padding="20" Spacing="12">

    <HorizontalStackLayout Spacing="10">
      <Button Text="Sincronizar"
              Command="{Binding CargarTareasCommand}" />

      <!-- Se habilita solo mientras CargarTareasCommand corre -->
      <Button Text="Cancelar"
              Command="{Binding CargarTareasCancelCommand}"
              BackgroundColor="#DC2626" />

      <ActivityIndicator IsRunning="{Binding IsBusy}"
                         IsVisible="{Binding IsBusy}" />
    </HorizontalStackLayout>

    <Label Text="{Binding MensajeEstado}"
           FontAttributes="Italic" />

    <CollectionView ItemsSource="{Binding Tareas}" />

  </VerticalStackLayout>
</ContentPage>
```

C#Views/TareasPage.xaml.cs · Code-Behind mínimo
Copiar

```
using AppAsyncMaui.ViewModels;

namespace AppAsyncMaui.Views;

public partial class TareasPage : ContentPage
{
    public TareasPage(TareasViewModel viewModel)
    {
        InitializeComponent();
        // Toda la lógica asíncrona vive en el ViewModel
        BindingContext = viewModel;
    }
}
```

Registro en MauiProgram.cs
Recuerda registrar tanto el servicio como el *ViewModel* y la página:
  
`builder.Services.AddSingleton<ITareasService, TareasService>();`
  
`builder.Services.AddTransient<TareasViewModel>();`
  
`builder.Services.AddTransient<TareasPage>();`

Laboratorio interactivo · Bindings MVVM en tiempo real
Observa cómo cambian automáticamente `IsBusy`, `IsNotBusy` y el estado de los comandos

IsBusy
false

IsNotBusy
true

CancelCommand.CanExecute
false

CargarTareasCommand
AgregarTareaCommand (IsNotBusy)
CargarTareasCancelCommand

[MensajeEstado]: Listo. Pulsa CargarTareasCommand (tarda 2.4 s) e intenta pulsar otros botones o Cancelar.

A3.5

## Buenas prácticas y errores frecuentes en MVVM asíncrono

Calidad de código

1. **Sincronizar `CanExecute` cuando cambia `IsBusy`:**
   Si decoras otro comando con `[RelayCommand(CanExecute = nameof(IsNotBusy))]`,
   añade también `[NotifyCanExecuteChangedFor(nameof(AgregarTareaCommand))]` sobre el campo
   `_isBusy` para que la interfaz reevalúe automáticamente si el botón debe habilitarse o deshabilitarse.
2. **No referenciar controles ni `DisplayAlert` directamente en el ViewModel:**
   Un *ViewModel* limpio nunca debe importar `Microsoft.Maui.Controls` para manipular
   un `Label` o invocar `this.DisplayAlert(...)` (de hecho, no hereda de `Page`).
   Si necesitas pedir confirmación al usuario, inyecta una interfaz propia `IDialogService` que envuelva
   `Shell.Current.DisplayAlert(...)`.
3. **Cargar datos al aparecer la página sin usar `async void` en el constructor:**
   Nunca lances una operación larga sin esperar dentro del constructor del *ViewModel*. En su lugar,
   en XAML usa `EventToCommandBehavior` (de `CommunityToolkit.Maui`)
   conectado al evento `Appearing` de la `ContentPage` para disparar
   `CargarTareasCommand` de forma declarativa.
4. **Modificar `ObservableCollection<T>` siempre en el hilo principal:**
   Si tu método del *ViewModel* utiliza `ConfigureAwait(false)` en una llamada intermedia,
   asegúrate de regresar al hilo principal (`MainThread.InvokeOnMainThreadAsync`) antes de llamar
   a `Tareas.Add(...)` o `Tareas.Clear()`, ya que la colección lanza
   eventos `CollectionChanged` directamente hacia el `CollectionView`.

Cierre de los Anexos Avanzados
Con este tercer anexo completas la transición desde los fundamentos de `async/await` en
*Code-Behind* hasta una arquitectura profesional en .NET MAUI basada en inyección de dependencias,
`IHttpClientFactory`, control explícito de hilos con `MainThread` y
comandos reactivos en MVVM.


[← Anexo II · Consumo avanzado de APIs REST](anexo2_apis_httpclient.md)
[Volver al índice general del curso 🏠](contenido.md)