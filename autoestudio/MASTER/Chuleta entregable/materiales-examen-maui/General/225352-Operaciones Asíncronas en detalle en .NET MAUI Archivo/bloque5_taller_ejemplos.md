Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque5_taller_ejemplos.html

☰ Apartados del Bloque



Bloque 5 · 2º DAM

◀ Ocultar

## Buenas prácticas y reto final

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Apartados de este bloque

* [5.1
  Los 5 anti-patrones que debes evitar](#sec-5-1)
* [5.2
  CancellationToken y Task.WhenAll](#sec-5-2)
* [5.3
  Laboratorio: Secuencial vs WhenAll](#sec-5-3)
* [5.4
  Reto final: App Offline-First](#sec-5-4)
* [5.5
  Autoevaluación final del curso](#sec-5-5)

Desarrollo de Interfaces · 2º DAM  
Bloque 5 · Cierre y Proyecto Final





[Inicio del curso](contenido.md)
›
Bloque 5 · Buenas prácticas y reto final


Bloque 5 de 5 · Calidad profesional y proyecto integrador

# Buenas prácticas, paralelismo y reto final

Consolida lo aprendido evitando los errores más frecuentes en `async/await`,
acelerando cargas múltiples con `Task.WhenAll` y resolviendo el proyecto
integrador **Offline-First** con API REST, SQLite y JSON.



5.1

## Los 5 anti-patrones que debes evitar en .NET MAUI

Escribir `async` y `await` no garantiza por sí solo que una
aplicación sea estable. Revisa esta tabla de referencia antes de entregar cualquier práctica:

| Anti-patrón | Código problemático | Solución recomendada |
| --- | --- | --- |
| **1. Bloqueo síncrono** Provoca *deadlock* en la UI | ❌ Evitar  `var datos = ObtenerAsync().Result;`  `GuardarAsync().Wait();` | ✅ Correcto  `var datos = await ObtenerAsync();`  `await GuardarAsync();` |
| **2. Abuso de `async void`** Excepciones no capturables | ❌ Evitar  `private async void CargarDatos()`  (en métodos auxiliares propios) | ✅ Correcto  `private async Task CargarDatosAsync()`  Solo usa `async void` en eventos UI (`Clicked`, `OnAppearing`). |
| **3. Tocar la UI desde otro hilo** Lanza excepción de hilo | ❌ Evitar  `Task.Run(() => lblEstado.Text = "OK");` | ✅ Correcto  `await MainThread.InvokeOnMainThreadAsync(() => lblEstado.Text = "OK");` |
| **4. Ignorar la cancelación** Resultados desordenados | ❌ Evitar  Lanzar peticiones HTTP en cada tecla de un `SearchBar` sin cancelar las previas. | ✅ Correcto  Pasar un `CancellationToken` y cancelar el `CancellationTokenSource` anterior. |
| **5. Esperas secuenciales innecesarias** Duplica el tiempo de carga | ❌ Evitar  `var a = await ApiAAsync();`  `var b = await ApiBAsync();` | ✅ Correcto  `await Task.WhenAll(tA, tB);`  Ambas tareas se ejecutan a la vez. |

5.2

## Cancelación de búsquedas y ejecución paralela (`Task.WhenAll`)

### 1. Buscador en tiempo real con `CancellationTokenSource`

Si el usuario escribe rápido en un `SearchBar`, cancelamos la consulta anterior
antes de iniciar la nueva:

CatalogoPage.xaml.cs · Cancelación de consultas
Copiar

```
private CancellationTokenSource? _ctsBusqueda;

private async void OnTextoBusquedaChanged(object sender, TextChangedEventArgs e)
{
    // Cancelamos la búsqueda anterior si seguía en curso
    _ctsBusqueda?.Cancel();
    _ctsBusqueda?.Dispose();
    _ctsBusqueda = new CancellationTokenSource();
    CancellationToken token = _ctsBusqueda.Token;

    try
    {
        // Pequeño retardo (debounce) de 300 ms
        await Task.Delay(300, token);
        var resultados = await _apiService.BuscarAsync(e.NewTextValue, token);
        listaResultados.ItemsSource = resultados;
    }
    catch (OperationCanceledException)
    {
        // Cancelación esperada: el usuario siguió escribiendo
    }
}
```

### 2. Carga simultánea con `Task.WhenAll`

Cuando una pantalla necesita datos independientes (perfil, pedidos y configuración), inícialos todos a la
vez y espéralos juntos:

DashboardPage.xaml.cs · Paralelismo con WhenAll
Copiar

```
private async Task CargarDashboardAsync()
{
    // 1. Arrancamos las 3 tareas sin poner 'await' todavía
    Task<Usuario> tareaUsuario = _api.ObtenerPerfilAsync();
    Task<List<Pedido>> tareaPedidos = _db.ObtenerPedidosAsync();
    Task<Config> tareaConfig = _json.CargarConfigAsync();

    // 2. Esperamos a que terminen todas en paralelo
    await Task.WhenAll(tareaUsuario, tareaPedidos, tareaConfig);

    // 3. Recogemos los resultados ya completados
    lblNombre.Text = (await tareaUsuario).Nombre;
    pedidosView.ItemsSource = await tareaPedidos;
}
```

5.3

## Laboratorio interactivo: Secuencial vs `Task.WhenAll`

Compara el tiempo total de arranque de una pantalla que consulta tres fuentes distintas (API REST, SQLite y JSON)
ejecutándolas una detrás de otra frente a lanzarlas en paralelo con `Task.WhenAll`:

🐢 Ejecutar Secuencial (await × 3)

⚡ Ejecutar con Task.WhenAll()

Tiempo: 0.00 s

🌐 1. API REST · ObtenerPerfilAsync() (900 ms)
En espera

🗄️ 2. SQLite · ObtenerPedidosAsync() (700 ms)
En espera

📄 3. Fichero JSON · CargarConfigAsync() (500 ms)
En espera

Pulsa cualquiera de los dos botones para medir la diferencia real en el hilo de interfaz.

5.4

## Reto final integrador: App «Gestor de Pedidos Offline-First»

Proyecto Final · 2º DAM
Integra los Bloques 1, 2, 3, 4 y 5

Construye una pantalla `PedidosPage` en .NET MAUI capaz de trabajar tanto con
conexión a Internet como en modo sin conexión (**Offline-First**), cumpliendo los siguientes
requisitos técnicos:

* **1. Carga inicial inmediata desde SQLite:** Al entrar en la página (`OnAppearing`), muestra al instante los pedidos guardados en `tienda.db3` mediante `SQLiteAsyncConnection`.
* **2. Sincronización con API REST:** Al pulsar el botón *«Sincronizar nube»*, descarga el listado actualizado desde un endpoint JSON con `HttpClient`, guarda los registros en SQLite y actualiza el `CollectionView`.
* **3. Feedback visual y tolerancia a fallos:** Activa un `ActivityIndicator`, deshabilita el botón mientras sincroniza y, si falla la red (`HttpRequestException`), muestra un aviso amigable manteniendo visibles los datos locales en SQLite.
* **4. Exportación JSON asíncrona:** Incluye un botón *«Exportar copia JSON»* que serialice la lista actual en `FileSystem.AppDataDirectory/pedidos_backup.json` usando `JsonSerializer.SerializeAsync`.

👁️ Ver arquitectura y solución guía en C#

PedidosPage.xaml.cs · Solución completa Offline-First
Copiar

```
using System.Text.Json;

public partial class PedidosPage : ContentPage
{
    private readonly HttpClient _http = new() { Timeout = TimeSpan.FromSeconds(10) };
    private readonly DatabaseService _db = new();
    private List<Pedido> _pedidosActuales = new();

    public PedidosPage()
    {
        InitializeComponent();
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        // 1. Mostramos primero la caché local de SQLite sin esperar a la red
        _pedidosActuales = await _db.ObtenerPedidosAsync();
        pedidosCollection.ItemsSource = _pedidosActuales;
    }

    private async void OnSincronizarClicked(object sender, EventArgs e)
    {
        btnSincronizar.IsEnabled = false;
        spinnerSync.IsVisible = spinnerSync.IsRunning = true;

        try
        {
            // 2. Descargamos de la API REST
            var remotos = await _http.GetFromJsonAsync<List<Pedido>>("https://api.ejemplo.com/pedidos");
            if (remotos != null)
            {
                await _db.ReemplazarPedidosAsync(remotos);
                _pedidosActuales = await _db.ObtenerPedidosAsync();
                pedidosCollection.ItemsSource = _pedidosActuales;
            }
        }
        catch (HttpRequestException)
        {
            await DisplayAlert("Modo sin conexión",
                "No se pudo contactar con el servidor. Se mantienen los datos locales.", "Entendido");
        }
        finally
        {
            spinnerSync.IsVisible = spinnerSync.IsRunning = false;
            btnSincronizar.IsEnabled = true;
        }
    }

    private async void OnExportarBackupClicked(object sender, EventArgs e)
    {
        string ruta = Path.Combine(FileSystem.AppDataDirectory, "pedidos_backup.json");
        await using FileStream fs = File.Create(ruta);
        await JsonSerializer.SerializeAsync(fs, _pedidosActuales, new JsonSerializerOptions { WriteIndented = true });
        await DisplayAlert("Copia exportada", $"Guardado en:
{ruta}", "OK");
    }
}
```

5.5

## Autoevaluación final del curso

Comprueba tu dominio global de la programación asíncrona en .NET MAUI:

1. Necesitas ejecutar tres consultas independientes: `TareaA()` (1,2 s), `TareaB()` (0,8 s) y `TareaC()` (0,5 s). ¿Qué ocurre si las lanzas con `await Task.WhenAll(TareaA(), TareaB(), TareaC())`?

A) Tardarán 2,5 segundos en total porque siempre se ejecutan una detrás de otra.
B) Se inician concurrentemente y el tiempo total será aproximadamente el de la tarea más larga (~1,2 s).
C) Se cancelan automáticamente las dos más rápidas al terminar la primera.

2. ¿Qué excepción estándar debes capturar cuando una operación asíncrona se detiene intencionadamente mediante un `CancellationToken`?

A) `OperationCanceledException` (o su subclase `TaskCanceledException`)
B) `NullReferenceException`
C) `SQLiteException`

3. ¿Cuál de las siguientes firmas es la correcta para un método auxiliar reutilizable que guarda un pedido en SQLite?

A) `public async void GuardarPedido(Pedido p)`
B) `public void GuardarPedido(Pedido p) => _db.InsertAsync(p).Wait();`
C) `public async Task<int> GuardarPedidoAsync(Pedido p)`


[← Bloque 4 · Ficheros y bases de datos SQLite](bloque4_ficheros_sqlite.md)
[🏠 Finalizar y volver al índice general](contenido.md)