Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque6_ejemplos_comentados.html

☰ Apartados del Taller



Bloque 6 · Taller

◀ Ocultar

## Taller de ejemplos prácticos

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Ejemplos y guía del bloque

* [6.1
  Ejemplo 1: Carga con ActivityIndicator](#sec-6-1)
* [6.2
  Ejemplo 2: Progreso con ProgressBar](#sec-6-2)
* [6.3
  Ejemplo 3: Tareas múltiples y cancelación](#sec-6-3)
* [6.4
  Ejemplo 4: Agenda CRUD en SQLite](#sec-6-4)
* [6.5
  Decálogo de buenas prácticas](#sec-6-5)

Desarrollo de Interfaces · 2º DAM  
Bloque 6 · XAML + Code-Behind (.xaml.cs)





[Inicio del curso](contenido.md)
›
Bloque 6 · Taller de ejemplos prácticos comentados


Bloque 6 de 6 · Taller práctico · XAML + Code-Behind

# Taller de ejemplos prácticos comentados

Cuatro implementaciones completas y comentadas paso a paso para copiar, probar y adaptar en tus
aplicaciones `ContentPage` de .NET MAUI, tanto en escritorio como en móvil,
junto con el decálogo final de revisión antes de entregar tus prácticas.



6.1

## Ejemplo 1: Carga básica con botón, `ActivityIndicator` y gestión de errores

Patrón base UI

Este primer ejemplo recoge el esqueleto estándar de cualquier pantalla que realiza una lectura lenta
(un fichero JSON local o una consulta de red): desactiva el botón para impedir dobles clics, muestra un
indicador giratorio mientras dura la espera y garantiza mediante `finally` que la
interfaz siempre recupere su estado operativo, incluso si se produce una excepción.

XAMLCargaBasicaPage.xaml
Copiar

```
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="AppAsyncMaui.Views.CargaBasicaPage"
             Title="Carga Básica Asíncrona">

    <VerticalStackLayout Padding="24" Spacing="16">

        <Button x:Name="btnCargar"
                Text="Cargar catálogo de productos"
                Clicked="OnCargarClicked" />

        <!-- Indicador visual oculto hasta que empieza la tarea -->
        <ActivityIndicator x:Name="indicadorCarga"
                           IsRunning="False"
                           IsVisible="False"
                           Color="#2563EB" />

        <Label x:Name="lblEstado"
               Text="Listo para cargar datos."
               FontAttributes="Italic" />

        <Border Padding="14" StrokeShape="RoundRectangle 10">
            <Label x:Name="lblResultado"
                   Text="Sin datos cargados todavía." />
        </Border>

    </VerticalStackLayout>
</ContentPage>
```

C#CargaBasicaPage.xaml.cs
Copiar

```
namespace AppAsyncMaui.Views;

public partial class CargaBasicaPage : ContentPage
{
    public CargaBasicaPage() => InitializeComponent();

    private async void OnCargarClicked(object sender, EventArgs e)
    {
        // 1. Bloqueamos el botón y activamos el feedback visual
        btnCargar.IsEnabled = false;
        indicadorCarga.IsVisible = true;
        indicadorCarga.IsRunning = true;
        lblEstado.Text = "Leyendo datos del servidor...";

        try
        {
            // 2. Esperamos la operación sin congelar el hilo UI
            string contenido = await ObtenerResumenAsync();

            // 3. Al volver de await seguimos en el hilo UI
            lblResultado.Text = contenido;
            lblEstado.Text = "Carga completada correctamente.";
        }
        catch (Exception ex)
        {
            lblEstado.Text = "Error durante la carga.";
            await DisplayAlert("Aviso", $"No se pudieron cargar los datos:\n{ex.Message}", "Aceptar");
        }
        finally
        {
            // 4. Restauramos SIEMPRE los controles al terminar
            indicadorCarga.IsRunning = false;
            indicadorCarga.IsVisible = false;
            btnCargar.IsEnabled = true;
        }
    }

    private async Task<string> ObtenerResumenAsync()
    {
        await Task.Delay(1800); // Simula lectura de red o disco
        return "• Portátil Pro 15\" (1.199 €)\n• Monitor 27\" 4K (349 €)\n• Teclado Mecánico (89 €)";
    }
}
```

#### 🔍 Anatomía comentada paso a paso

* 1**Preparación antes del `await`:** Deshabilitar `btnCargar.IsEnabled = false` evita que el usuario lance dos peticiones simultáneas si pulsa varias veces seguidas por impaciencia.
* 2**Pausa no bloqueante:** Al llegar a `await ObtenerResumenAsync()`, el método devuelve el control al bucle de mensajes de .NET MAUI. La ventana sigue pudiendo moverse, redimensionarse y animar el `ActivityIndicator`.
* 3**Reanudación segura en la UI:** Cuando `Task<string>` finaliza, la ejecución continúa justo en la línea siguiente dentro del hilo de interfaz, por lo que asignar `lblResultado.Text` es completamente seguro.
* 4**Limpieza garantizada en `finally`:** Tanto si la carga tiene éxito como si salta al bloque `catch`, el `finally` oculta el indicador y reactiva el botón para permitir un reintento.

Vista previa interactiva · Ejemplo 1
Prueba el comportamiento del bloque `try - catch - finally`

Cargar catálogo de productos
Simular fallo de lectura

Listo para cargar datos.

Sin datos cargados todavía.

6.2

## Ejemplo 2: Descarga o procesado por lotes con `ProgressBar` en tiempo real

Progreso determinado

Cuando conocemos cuántos bloques, archivos o registros vamos a procesar, un `ProgressBar`
es mucho más informativo que un indicador indeterminado. En .NET MAUI, la interfaz estándar
`IProgress<double>` (implementada por `Progress<double>`)
recibe el avance desde la tarea en curso y ejecuta automáticamente el callback de actualización en el hilo de interfaz.

XAMLDescargaProgresoPage.xaml
Copiar

```
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="AppAsyncMaui.Views.DescargaProgresoPage"
             Title="Progreso en Tiempo Real">

    <VerticalStackLayout Padding="24" Spacing="16">

        <Button x:Name="btnIniciarDescarga"
                Text="Descargar paquete de recursos (10 bloques)"
                Clicked="OnIniciarDescargaClicked" />

        <!-- ProgressBar admite valores entre 0.0 y 1.0 -->
        <ProgressBar x:Name="barraProgreso"
                     Progress="0"
                     ProgressColor="#059669" />

        <Label x:Name="lblPorcentaje"
               Text="Progreso: 0 %"
               HorizontalOptions="Center"
               FontAttributes="Bold" />

    </VerticalStackLayout>
</ContentPage>
```

C#DescargaProgresoPage.xaml.cs
Copiar

```
namespace AppAsyncMaui.Views;

public partial class DescargaProgresoPage : ContentPage
{
    public DescargaProgresoPage() => InitializeComponent();

    private async void OnIniciarDescargaClicked(object sender, EventArgs e)
    {
        btnIniciarDescarga.IsEnabled = false;
        barraProgreso.Progress = 0;

        // Progress<T> captura el hilo UI al instanciarse
        IProgress<double> notificador = new Progress<double>(valor =>
        {
            barraProgreso.Progress = valor;
            lblPorcentaje.Text = $"Progreso: {valor * 100:F0} %";
        });

        try
        {
            await ProcesarPaquetesAsync(totalBloques: 10, notificador);
            lblPorcentaje.Text = "¡Descarga completada al 100 %!";
        }
        finally
        {
            btnIniciarDescarga.IsEnabled = true;
        }
    }

    private async Task ProcesarPaquetesAsync(int totalBloques, IProgress<double> progreso)
    {
        for (int i = 1; i <= totalBloques; i++)
        {
            await Task.Delay(250); // Simula lectura de cada fragmento
            progreso?.Report((double)i / totalBloques);
        }
    }
}
```

💡 ¿Por qué usar `IProgress<double>` en lugar de tocar `barraProgreso` dentro del método de negocio?
Desacoplas la lógica de descarga de los controles visuales (puedes reutilizar `ProcesarPaquetesAsync`
en otra página o servicio) y evitas errores entre hilos: si `ProcesarPaquetesAsync` ejecutara
partes en un hilo secundario, `Progress<double>` sigue invocando la lambda en el
hilo principal donde fue creado. Recuerda también que `ProgressBar.Progress` trabaja
siempre en el rango `0.0` a `1.0`, no de 0 a 100.

Vista previa interactiva · Ejemplo 2
Simulación de `Progress<double>` en 10 bloques

Descargar paquete de recursos (10 bloques)

Progreso: 0 %

6.3

## Ejemplo 3: Tareas múltiples (`Task.WhenAll` y encadenadas) y cancelación (`CancellationToken`)

Orquestación y control

En aplicaciones reales rara vez ejecutamos una única operación aislada. Este ejemplo reúne los tres escenarios
de coordinación que más aparecen en prácticas de 2º DAM:

* **Tareas independientes en paralelo (`Task.WhenAll`):** cargar a la vez el perfil del usuario, sus notificaciones y la configuración local.
* **Tareas encadenadas (dependientes):** obtener primero un identificador o token en el paso 1 y pasárselo como argumento al paso 2.
* **Cancelación cooperativa (`CancellationTokenSource`):** permitir al usuario abortar una operación larga en cualquier momento mediante un botón *«Cancelar»*.

C#OrquestacionPage.xaml.cs · Paralelismo, encadenamiento y cancelación
Copiar

```
using System.Diagnostics;

namespace AppAsyncMaui.Views;

public partial class OrquestacionPage : ContentPage
{
    private CancellationTokenSource? _cts;

    public OrquestacionPage() => InitializeComponent();

    // CASO A: Tareas independientes ejecutadas en paralelo con Task.WhenAll
    private async void OnCargarParaleloClicked(object sender, EventArgs e)
    {
        var crono = Stopwatch.StartNew();
        lblLog.Text = "Lanzando 3 consultas independientes en paralelo...";

        Task<string> tPerfil = SimularConsultaAsync("Perfil", 1200);
        Task<string> tPedidos = SimularConsultaAsync("Pedidos", 900);
        Task<string> tAjustes = SimularConsultaAsync("Ajustes", 600);

        // Esperamos a que todas terminen; el tiempo total será ~1.200 ms (no 2.700 ms)
        string[] resultados = await Task.WhenAll(tPerfil, tPedidos, tAjustes);

        crono.Stop();
        lblLog.Text = $"Completado en {crono.ElapsedMilliseconds} ms:\n" + string.Join("\n", resultados);
    }

    // CASO B: Tareas encadenadas (el paso 2 necesita el resultado del paso 1)
    private async void OnCargarEncadenadoClicked(object sender, EventArgs e)
    {
        lblLog.Text = "Paso 1: obteniendo ID de cliente...";
        int idCliente = await ObtenerIdClienteAsync();

        lblLog.Text = $"Paso 2: cargando facturas del cliente #{idCliente}...";
        string facturas = await ObtenerFacturasPorClienteAsync(idCliente);

        lblLog.Text = facturas;
    }

    // CASO C: Tarea larga con botón de cancelación (CancellationToken)
    private async void OnIniciarTareaCancelableClicked(object sender, EventArgs e)
    {
        _cts = new CancellationTokenSource();
        btnIniciarLarga.IsEnabled = false;
        btnCancelar.IsEnabled = true;

        try
        {
            for (int paso = 1; paso <= 5; paso++)
            {
                // Lanza OperationCanceledException si el usuario pulsó Cancelar
                _cts.Token.ThrowIfCancellationRequested();
                lblLog.Text = $"Procesando lote {paso} de 5...";
                await Task.Delay(1000, _cts.Token);
            }
            lblLog.Text = "Proceso largo finalizado sin interrupciones.";
        }
        catch (OperationCanceledException)
        {
            lblLog.Text = "Operación cancelada por el usuario.";
        }
        finally
        {
            _cts.Dispose();
            _cts = null;
            btnIniciarLarga.IsEnabled = true;
            btnCancelar.IsEnabled = false;
        }
    }

    private void OnCancelarClicked(object sender, EventArgs e)
    {
        // Solicita la cancelación de forma cooperativa (no mata el hilo bruscamente)
        _cts?.Cancel();
    }

    private async Task<string> SimularConsultaAsync(string nombre, int ms)
    {
        await Task.Delay(ms);
        return $"• {nombre}: OK ({ms} ms)";
    }

    private async Task<int> ObtenerIdClienteAsync()
    {
        await Task.Delay(700);
        return 4082;
    }

    private async Task<string> ObtenerFacturasPorClienteAsync(int id)
    {
        await Task.Delay(800);
        return $"Cliente #{id}: 3 facturas pagadas (Total: 420,50 €)";
    }
}
```

#### 🔍 Claves de diseño del Ejemplo 3

* 1**Cuándo encadenar vs. cuándo paralelizar:** Si la tarea B necesita un dato devuelto por A (`idCliente`), debes encadenar con dos `await` seguidos. Si son independientes, guárdalas en variables `Task<T>` y espéralas juntas con `await Task.WhenAll(...)`.
* 2**Cancelación limpia:** `_cts.Cancel()` no detiene el código a la fuerza; marca el token como cancelado para que métodos como `Task.Delay(..., token)` o `HttpClient.GetAsync(..., token)` salten ordenadamente al `catch (OperationCanceledException)`.

6.4

## Ejemplo 4: Agenda CRUD completa en SQLite local (`SQLiteAsyncConnection`)

Persistencia local completa

Este cuarto ejemplo integra persistencia real con el paquete NuGet `sqlite-net-pcl`:
define el modelo con atributos de tabla, encapsula la conexión asíncrona en una clase de servicio reutilizable
(`AgendaDatabase`) y enlaza las operaciones de alta, listado y borrado directamente a los
eventos de una `ContentPage`.

C#Models/Contacto.cs
Copiar

```
using SQLite;

namespace AppAsyncMaui.Models;

[Table("Contactos")]
public class Contacto
{
    [PrimaryKey, AutoIncrement]
    public int Id { get; set; }

    [MaxLength(100), NotNull]
    public string Nombre { get; set; } = string.Empty;

    [MaxLength(25)]
    public string Telefono { get; set; } = string.Empty;
}
```

C#Data/AgendaDatabase.cs
Copiar

```
using SQLite;
using AppAsyncMaui.Models;

namespace AppAsyncMaui.Data;

public class AgendaDatabase
{
    private SQLiteAsyncConnection? _conexion;

    private async Task InitAsync()
    {
        if (_conexion is not null) return;

        string rutaDb = Path.Combine(FileSystem.AppDataDirectory, "agenda.db3");
        _conexion = new SQLiteAsyncConnection(rutaDb);
        await _conexion.CreateTableAsync<Contacto>();
    }

    public async Task<List<Contacto>> ObtenerTodosAsync()
    {
        await InitAsync();
        return await _conexion!.Table<Contacto>().OrderBy(c => c.Nombre).ToListAsync();
    }

    public async Task<int> GuardarAsync(Contacto item)
    {
        await InitAsync();
        return item.Id != 0
            ? await _conexion!.UpdateAsync(item)
            : await _conexion!.InsertAsync(item);
    }

    public async Task<int> EliminarAsync(Contacto item)
    {
        await InitAsync();
        return await _conexion!.DeleteAsync(item);
    }
}
```

XAMLAgendaPage.xaml
Copiar

```
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:models="clr-namespace:AppAsyncMaui.Models"
             x:Class="AppAsyncMaui.Views.AgendaPage"
             Title="Agenda SQLite Asíncrona">

    <Grid RowDefinitions="Auto,*" Padding="20" RowSpacing="16">

        <VerticalStackLayout Grid.Row="0" Spacing="10">
            <Entry x:Name="txtNombre" Placeholder="Nombre completo" />
            <Entry x:Name="txtTelefono" Placeholder="Teléfono" Keyboard="Telephone" />
            <Button x:Name="btnGuardar" Text="Guardar contacto" Clicked="OnGuardarClicked" />
        </VerticalStackLayout>

        <CollectionView x:Name="listaContactos" Grid.Row="1">
            <CollectionView.ItemTemplate>
                <DataTemplate x:DataType="models:Contacto">
                    <Grid ColumnDefinitions="*,Auto" Padding="10">
                        <VerticalStackLayout>
                            <Label Text="{Binding Nombre}" FontAttributes="Bold" />
                            <Label Text="{Binding Telefono}" TextColor="Gray" />
                        </VerticalStackLayout>
                        <Button Grid.Column="1"
                                Text="Eliminar"
                                CommandParameter="{Binding .}"
                                Clicked="OnEliminarClicked" />
                    </Grid>
                </DataTemplate>
            </CollectionView.ItemTemplate>
        </CollectionView>

    </Grid>
</ContentPage>
```

C#AgendaPage.xaml.cs
Copiar

```
using AppAsyncMaui.Data;
using AppAsyncMaui.Models;

namespace AppAsyncMaui.Views;

public partial class AgendaPage : ContentPage
{
    private readonly AgendaDatabase _db = new();

    public AgendaPage() => InitializeComponent();

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await RefrescarListaAsync();
    }

    private async Task RefrescarListaAsync()
    {
        listaContactos.ItemsSource = await _db.ObtenerTodosAsync();
    }

    private async void OnGuardarClicked(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(txtNombre.Text))
        {
            await DisplayAlert("Validación", "El nombre es obligatorio.", "OK");
            return;
        }

        btnGuardar.IsEnabled = false;
        try
        {
            var nuevo = new Contacto
            {
                Nombre = txtNombre.Text.Trim(),
                Telefono = txtTelefono.Text?.Trim() ?? string.Empty
            };

            await _db.GuardarAsync(nuevo);
            txtNombre.Text = txtTelefono.Text = string.Empty;
            await RefrescarListaAsync();
        }
        finally
        {
            btnGuardar.IsEnabled = true;
        }
    }

    private async void OnEliminarClicked(object sender, EventArgs e)
    {
        if (sender is Button btn && btn.CommandParameter is Contacto contacto)
        {
            bool confirmar = await DisplayAlert("Confirmar", $"¿Eliminar a {contacto.Nombre}?", "Sí", "No");
            if (!confirmar) return;

            await _db.EliminarAsync(contacto);
            await RefrescarListaAsync();
        }
    }
}
```

#### 🔍 Puntos clave de este CRUD asíncrono

* 1**Inicialización diferida (`InitAsync`):** En C# los constructores no pueden ser `async`. Por eso creamos un método privado `InitAsync()` al que llaman todos los métodos públicos de `AgendaDatabase` antes de consultar la tabla.
* 2**Carga inicial en `OnAppearing`:** En lugar de consultar SQLite dentro del constructor de `AgendaPage`, sobrescribimos `protected override async void OnAppearing()` para poblar el `CollectionView` de forma limpia y segura.
* 3**Recuperación del elemento en `CollectionView`:** Vincular `CommandParameter="{Binding .}"` en el botón de cada fila permite obtener directamente el objeto `Contacto` pulsado en Code-Behind sin depender de índices manuales.

6.5

## Decálogo de buenas prácticas para tus entregas en .NET MAUI

Lista de verificación

Antes de dar por terminada cualquier práctica o proyecto de interfaz en .NET MAUI, comprueba estos diez puntos:

1

**Usa `async` de extremo a extremo**
No rompas la cadena asíncrona con `.Result`, `.Wait()` ni `GetAwaiter().GetResult()` en el hilo principal.

2

**Reserva `async void` solo para eventos**
Úsalo únicamente en manejadores como `Clicked`, `TextChanged` u `OnAppearing`. Tus métodos auxiliares deben devolver `Task` o `Task<T>`.

3

**Nombra tus métodos con el sufijo `Async`**
Sigue la convención estándar de .NET (`GuardarAsync`, `CargarDatosAsync`) para identificar de un vistazo qué llamadas requieren `await`.

4

**Ofrece feedback visual inmediato**
Activa un `ActivityIndicator` o `ProgressBar` antes del primer `await` para que el usuario sepa que la app está trabajando.

5

**Evita pulsaciones duplicadas**
Deshabilita el botón lanzador (`IsEnabled = false`) mientras la operación está en curso.

6

**Restaura siempre la UI en `finally`**
Coloca la reactivación de botones y el apagado de indicadores dentro de `finally` para no dejar la pantalla bloqueada tras un error.

7

**No realices I/O en el constructor de la página**
Mantén ligero `InitializeComponent()` y lanza la carga inicial en `OnAppearing()`.

8

**Guarda en `FileSystem.AppDataDirectory`**
Emplea siempre las rutas multiplataforma de MAUI para ficheros y bases de datos SQLite en lugar de rutas fijas de Windows o Android.

9

**Paraleliza solo tareas independientes**
Usa `Task.WhenAll` cuando las consultas no dependan entre sí; encadena con `await` secuenciales cuando una necesite el resultado de la anterior.

10

**Permite cancelar operaciones largas**
Propaga un `CancellationToken` en búsquedas en vivo o descargas extensas y captura `OperationCanceledException` sin mostrarlo como fallo crítico.


[← Bloque 5 · Buenas prácticas y reto final](bloque5_taller_ejemplos.md)
[🏠 Finalizar y volver al índice general](contenido.md)