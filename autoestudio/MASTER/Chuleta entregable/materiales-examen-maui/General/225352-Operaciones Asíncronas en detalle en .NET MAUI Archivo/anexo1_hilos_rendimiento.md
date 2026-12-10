Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/anexo1_hilos_rendimiento.html

☰ Apartados del Anexo I



Anexo I · Avanzado

◀ Ocultar

## Hilos, MainThread y Task.Run

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Contenidos del Anexo I

* [A1.1
  Afinidad de hilo (Thread Affinity)](#sec-a1-1)
* [A1.2
  MainThread.InvokeOnMainThreadAsync](#sec-a1-2)
* [A1.3
  Dispatcher y temporizadores de UI](#sec-a1-3)
* [A1.4
  Task.Run: CPU-bound vs. I/O-bound](#sec-a1-4)
* [A1.5
  ConfigureAwait(false) y contexto](#sec-a1-5)

Desarrollo de Interfaces · 2º DAM  
Anexo I · Profundización técnica





[Inicio del curso](contenido.md)
›
Anexo I · Hilos secundarios, MainThread y Task.Run


Anexo Avanzado I · Concurrencia y rendimiento en .NET MAUI

# Hilos secundarios, `MainThread` y `Task.Run`

Profundización técnica para resolver situaciones donde los hilos secundarios entran en escena:
reglas de afinidad de hilo de los controles visuales, retorno seguro al hilo principal mediante
`MainThread` y `Dispatcher`, descarga de cálculos
pesados de CPU con `Task.Run` y gestión del contexto con
`ConfigureAwait(false)`.



A1.1

## Afinidad de hilo (*Thread Affinity*) y excepciones entre hilos

Regla fundamental de UI

Todos los frameworks nativos sobre los que se apoya .NET MAUI (WinUI 3 en Windows, UIKit en iOS/macOS y Android SDK)
aplican el principio de **afinidad de hilo (*Thread Affinity*)**: los elementos visuales
(`Label`, `Button`, `CollectionView`,
`Navigation`) pertenecen en exclusiva al **hilo principal de interfaz (*UI Thread*)**
que los creó.

Si un hilo secundario del *ThreadPool* (por ejemplo, lanzado con `Task.Run`, un evento
de un `System.Timers.Timer` o un callback de puerto serie/Bluetooth) intenta modificar
directamente una propiedad visual, el sistema operativo lanza una excepción en tiempo de ejecución:

* **Windows (WinUI):** `COMException (RPC_E_WRONG_THREAD)` — *«La aplicación llamó a una interfaz que estaba serializada para otro subproceso»*.
* **Android:** `CalledFromWrongThreadException` — *«Only the original thread that created a view hierarchy can touch its views»*.
* **iOS / macOS:** `UIKitThreadAccessException` — advertencia o cierre inmediato al tocar vistas fuera del hilo principal.

Hilo Principal (UI #1)
Crea controles XAML
→
Lanza Task.Run(...)
→
✔ Puede modificar lblEstado.Text

Hilo Worker (Pool #7)
Procesa datos en segundo plano
→
✘ lblEstado.Text = "Fin" → CRASH
→
✔ MainThread.InvokeOnMainThreadAsync(...)

Para diagnosticar en tiempo de ejecución si el código actual se está ejecutando en el hilo de interfaz,
.NET MAUI ofrece la propiedad estática booleana `MainThread.IsMainThread`:

C#Comprobación de hilo actual con MainThread.IsMainThread
Copiar

```
using System.Diagnostics;

private void ActualizarMensajeSeguro(string texto)
{
    if (MainThread.IsMainThread)
    {
        // Ya estamos en el hilo de interfaz: acceso directo seguro
        lblEstado.Text = texto;
    }
    else
    {
        // Estamos en un hilo secundario: encolamos el cambio en el hilo UI
        MainThread.BeginInvokeOnMainThread(() =>
        {
            lblEstado.Text = texto;
        });
    }
}
```

A1.2

## `MainThread.InvokeOnMainThreadAsync`

Sincronización asíncrona con UI

La clase estática `Microsoft.Maui.ApplicationModel.MainThread` es el puente oficial y
multiplataforma para ejecutar acciones en el hilo de interfaz desde cualquier hilo secundario. Frente al antiguo
`BeginInvokeOnMainThread(Action)` (que es *fire-and-forget* y no permite esperar
ni capturar excepciones con `try/catch`), en código moderno se prefiere
`MainThread.InvokeOnMainThreadAsync`.

| Sobrecarga de `MainThread` | Qué recibe y qué devuelve | Caso de uso recomendado |
| --- | --- | --- |
| `InvokeOnMainThreadAsync(Action)` | Recibe una acción síncrona y devuelve `Task`. | Actualizar varios controles (`Label`, `ProgressBar`) y esperar a que se pinten antes de seguir. |
| `InvokeOnMainThreadAsync(Func<Task>)` | Recibe una lambda `async` y devuelve `Task`. | Mostrar un diálogo `await DisplayAlert(...)` o ejecutar una animación `await FadeTo(...)` desde un hilo secundario. |
| `InvokeOnMainThreadAsync<T>(Func<T>)` `InvokeOnMainThreadAsync<T>(Func<Task<T>>)` | Devuelve `Task<T>` con el valor obtenido en la UI. | Pedir confirmación al usuario con `DisplayAlert("¿Continuar?", ..., "Sí", "No")` y recibir el `bool` en el hilo worker. |

C#Ejemplo completo: diálogo de confirmación invocado desde un hilo secundario
Copiar

```
private async void OnProcesarLoteClicked(object sender, EventArgs e)
{
    btnProcesar.IsEnabled = false;

    try
    {
        await Task.Run(async () =>
        {
            // Estamos en un hilo secundario del ThreadPool (IsMainThread == false)
            int registrosConflictivos = AnalizarRegistrosPesados();

            if (registrosConflictivos > 0)
            {
                // Saltamos al hilo UI para preguntar al usuario y esperamos su respuesta
                bool sobrescribir = await MainThread.InvokeOnMainThreadAsync(async () =>
                {
                    return await DisplayAlert(
                        "Conflictos detectados",
                        $"Hay {registrosConflictivos} registros duplicados. ¿Sobrescribir?",
                        "Sí, continuar",
                        "Cancelar");
                });

                if (!sobrescribir) return;
            }

            // Seguimos en el hilo secundario aplicando los cambios
            AplicarCambiosEnMemoria();

            // Volvemos al hilo UI para actualizar la etiqueta final
            await MainThread.InvokeOnMainThreadAsync(() =>
            {
                lblResultado.Text = "Lote procesado y actualizado correctamente.";
            });
        });
    }
    finally
    {
        btnProcesar.IsEnabled = true;
    }
}
```

Laboratorio interactivo · Afinidad de hilo
Compara tocar la UI desde un worker vs. usar `MainThread.InvokeOnMainThreadAsync`

1. Tocar Label directo desde Worker
2. Usar MainThread.InvokeOnMainThreadAsync

Pulsa uno de los botones para observar la traza de hilos (#1 UI vs #8 Worker)...

A1.3

## `Dispatcher` y temporizadores de interfaz (`IDispatcherTimer`)

Despacho vinculado a vista/ventana

Además de la clase estática `MainThread`, todo elemento visual de .NET MAUI
(heredero de `BindableObject`, como `ContentPage`,
`Label` o `Application.Current`) expone la propiedad
`Dispatcher` de tipo `IDispatcher`.

¿En qué se diferencia `Dispatcher` de `MainThread`?

En aplicaciones móviles de una sola ventana hacen prácticamente lo mismo. Sin embargo, en aplicaciones de
**escritorio multi-ventana** (Windows / macOS con varias `Window` abiertas),
cada ventana tiene su propio bucle de mensajes y su propio `IDispatcher`.

Además, `IDispatcher` es una interfaz inyectable en constructores (ideal para pruebas
unitarias o servicios desacoplados) e incluye soporte nativo para **temporizadores seguros de UI**.

Temporizadores seguros: `Dispatcher.CreateTimer()`

Nunca uses `System.Timers.Timer` para actualizar un reloj o contador en pantalla,
porque su evento `Elapsed` se dispara en un hilo secundario y provocará un fallo
de afinidad de hilo.

Con `this.Dispatcher.CreateTimer()`, el evento `Tick`
se ejecuta directamente en el hilo de interfaz de la página.

C#Uso de Dispatcher.DispatchAsync y Dispatcher.CreateTimer()
Copiar

```
public partial class MonitorPage : ContentPage
{
    private IDispatcherTimer? _relojUi;
    private int _segundos = 0;

    public MonitorPage()
    {
        InitializeComponent();

        // Temporizador vinculado al Dispatcher de esta ContentPage (seguro para UI)
        _relojUi = this.Dispatcher.CreateTimer();
        _relojUi.Interval = TimeSpan.FromSeconds(1);
        _relojUi.Tick += (s, e) =>
        {
            _segundos++;
            lblCronometro.Text = $"Tiempo activo: {_segundos} s";
        };
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        _relojUi?.Start();
    }

    protected override void OnDisappearing()
    {
        base.OnDisappearing();
        _relojUi?.Stop(); // Buena práctica: detener el timer al salir de la página
    }

    private async Task ActualizarDesdeOtroHiloConDispatcherAsync(string mensaje)
    {
        if (this.Dispatcher.IsDispatchRequired)
        {
            await this.Dispatcher.DispatchAsync(() => lblEstado.Text = mensaje);
        }
        else
        {
            lblEstado.Text = mensaje;
        }
    }
}
```

A1.4

## `Task.Run`: cálculos intensivos de CPU vs. operaciones de E/S

Rendimiento del hilo UI

Uno de los errores más frecuentes al aprender programación asíncrona en .NET es confundir **asincronía de
Entrada/Salida (*I/O-bound*)** con **trabajo intensivo de procesador (*CPU-bound*)**.
`Task.Run` toma un delegado y lo encola en un hilo secundario del *ThreadPool*
para que la CPU trabaje en paralelo sin detener el dibujado de la ventana.

| Tipo de operación | Ejemplos reales en .NET MAUI | ¿Usar `Task.Run`? |
| --- | --- | --- |
| **I/O-bound (Entrada / Salida)** | `HttpClient.GetAsync`, `File.ReadAllTextAsync`, consultas con `SQLiteAsyncConnection`. | **NO.** Estos métodos ya son asíncronos de forma nativa y no ocupan ningún hilo mientras esperan al disco o la red. Envolverlos en `Task.Run` solo desperdicia un hilo del pool. |
| **CPU-bound (Cálculo intensivo)** | Aplicar filtros a una imagen pixel a pixel, calcular hashes SHA-256 de archivos grandes, ordenar o filtrar 100.000 objetos en memoria, generar un PDF complejo. | **SÍ.** Si se ejecutan directamente en el evento `Clicked`, aunque el método lleve `async`, la CPU quedará ocupada al 100 % en el hilo UI y la ventana se congelará. |

INCORRECTOBloquea la UI aunque sea async
Copiar

```
private async void OnCalcularClicked(object sender, EventArgs e)
{
    indicador.IsRunning = true;

    // ERROR: No hay ningún 'await' real dentro;
    // este bucle de CPU se ejecuta en el hilo UI
    // y congela la animación del ActivityIndicator.
    long total = ContarPrimosHasta(15_000_000);

    lblResultado.Text = $"Primos: {total}";
    indicador.IsRunning = false;
}
```

CORRECTODescarga CPU con Task.Run y retorna
Copiar

```
private async void OnCalcularClicked(object sender, EventArgs e)
{
    btnCalcular.IsEnabled = false;
    indicador.IsRunning = true;

    try
    {
        // Ejecuta el cálculo pesado en un hilo del pool
        // y devuelve el resultado al hilo UI tras el await
        long total = await Task.Run(() => ContarPrimosHasta(15_000_000));

        // Aquí ya estamos de vuelta en el hilo UI
        lblResultado.Text = $"Primos encontrados: {total:N0}";
    }
    finally
    {
        indicador.IsRunning = false;
        btnCalcular.IsEnabled = true;
    }
}
```

Patrón limpio: devolver el resultado en lugar de tocar controles dentro de `Task.Run`
Observa en el bloque derecho que la lambda pasada a `Task.Run(() => ContarPrimosHasta(...))`
**no toca ningún control visual**; simplemente calcula y devuelve un `long`.
Al esperar con `await` desde el manejador de evento de la página, C# retoma automáticamente la
ejecución en el hilo principal en la línea siguiente, permitiéndote escribir `lblResultado.Text = ...`
sin necesidad de llamadas extra a `MainThread`.

Laboratorio interactivo · CPU-bound y Task.Run
Observa el indicador de latido del hilo UI durante un cálculo intensivo

Hilo UI fluido (60 FPS)

Cálculo CPU en hilo UI (congela 1.5 s)
Cálculo CPU con await Task.Run(...)

Listo para lanzar prueba de cálculo intensivo...

A1.5

## `ConfigureAwait(false)` y el `SynchronizationContext`

Optimización en capas internas

Cuando ejecutas `await tarea;` en un proyecto .NET MAUI, el compilador consulta el
`SynchronizationContext` actual (el contexto del hilo de interfaz). Por defecto,
`await tarea` equivale a `await tarea.ConfigureAwait(true)`:
significa que, al terminar la tarea, la continuación se vuelve a encolar obligatoriamente en el hilo de interfaz.

Si escribes `await tarea.ConfigureAwait(false)`, le indicas al runtime de .NET que
**no necesitas volver al hilo de interfaz** para ejecutar las líneas posteriores; la continuación puede
ejecutarse directamente en el mismo hilo del *ThreadPool* en el que completó la operación.

✔ Cuándo SÍ usar `ConfigureAwait(false)`

* Dentro de **clases de servicio, repositorios o bibliotecas** (`AgendaDatabase`, `ApiService`, parsers) que no conocen ni tocan controles de UI.
* Cuando encadenas varios `await` internos de red/disco/JSON antes de devolver un resultado final a la vista: evitas saltos innecesarios al hilo UI en cada paso intermedio.
* Previene bloqueos muertos (*deadlocks*) si alguna vez código legado llama síncronamente a tu librería.

✘ Cuándo NO debes usar `ConfigureAwait(false)`

* **Nunca en el Code-Behind (`.xaml.cs`)** si después del `await` vas a leer o modificar un control visual (`lblEstado.Text`, `DisplayAlert`, `Navigation`).
* Si pones `await servicio.CargarAsync().ConfigureAwait(false);` dentro de `OnCargarClicked`, la línea siguiente correrá en un hilo secundario y lanzará excepción de afinidad de hilo.

C#Combinación profesional: ConfigureAwait(false) en el servicio + await normal en la UI
Copiar

```
// 1. CAPA DE SERVICIO / DATOS (sin referencias a controles visuales)
public class InformeService
{
    public async Task<string> GenerarResumenDesdeFicheroAsync(string ruta)
    {
        // No necesitamos el hilo UI entre lectura y procesamiento: usamos ConfigureAwait(false)
        string crudo = await File.ReadAllTextAsync(ruta).ConfigureAwait(false);

        string[] lineas = crudo.Split('\n', StringSplitOptions.RemoveEmptyEntries);
        return $"Total de registros procesados: {lineas.Length}";
    }
}

// 2. CAPA DE INTERFAZ (ContentPage.xaml.cs)
private async void OnGenerarInformeClicked(object sender, EventArgs e)
{
    string ruta = Path.Combine(FileSystem.AppDataDirectory, "ventas.csv");

    // Aquí NO ponemos ConfigureAwait(false), porque el evento fue iniciado en el hilo UI
    // y queremos que 'lblResumen.Text' se ejecute de vuelta en el hilo UI.
    string resumen = await _informeService.GenerarResumenDesdeFicheroAsync(ruta);

    lblResumen.Text = resumen; // ✔ Garantizado en el hilo UI
}
```

Resumen de oro sobre `ConfigureAwait(false)`
El uso de `ConfigureAwait(false)` afecta únicamente al **método actual** donde se escribe
ese `await`, no al método que lo llamó desde arriba. Por eso puedes usarlo libremente dentro
de tus clases de servicio y datos, mientras que en tus páginas `ContentPage` mantienes
el `await` estándar para regresar automáticamente al hilo de interfaz.


[← Bloque 6 · Taller de ejemplos prácticos](bloque6_ejemplos_comentados.md)
[Anexo II · Consumo avanzado de APIs REST →](anexo2_apis_httpclient.md)