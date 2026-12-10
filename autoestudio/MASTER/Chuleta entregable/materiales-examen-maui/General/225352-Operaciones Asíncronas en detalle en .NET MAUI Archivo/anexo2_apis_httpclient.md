Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/anexo2_apis_httpclient.html

☰ Apartados del Anexo II



Anexo II · Avanzado

◀ Ocultar

## APIs REST y HttpClient

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Contenidos del Anexo II

* [A2.1
  Ciclo de vida de HttpClient y sockets](#sec-a2-1)
* [A2.2
  Registro global en MauiProgram.cs](#sec-a2-2)
* [A2.3
  Peticiones GET y POST con JsonSerializer](#sec-a2-3)
* [A2.4
  Timeout y cancelación del usuario](#sec-a2-4)
* [A2.5
  Consumo completo desde ContentPage](#sec-a2-5)

Desarrollo de Interfaces · 2º DAM  
Anexo II · Servicios web y red





[Inicio del curso](contenido.md)
›
Anexo II · Consumo avanzado de APIs REST y HttpClient


Anexo Avanzado II · Red, JSON e Inyección de Dependencias

# Consumo avanzado de APIs REST y registro de `HttpClient`

Cómo conectar tu aplicación .NET MAUI a servicios web externos de forma profesional:
configuración centralizada mediante `AddHttpClient` en
`MauiProgram.cs`, serialización y deserialización JSON con
`System.Text.Json`, control de tiempos límite (*Timeout*) y
gestión limpia de errores de red en `ContentPage`.



A2.1

## Por qué no debes instanciar `new HttpClient()` en cada petición

Gestión de conexiones

Aunque `HttpClient` implementa `IDisposable`, envolverlo
en un bloque `using (var client = new HttpClient())` dentro de cada clic de botón
es uno de los anti-patrones más conocidos en .NET:

* **Agotamiento de sockets (*Socket Exhaustion*):** Cuando se llama a `Dispose()` sobre `HttpClient`, la conexión TCP subyacente no se libera al instante; el sistema operativo la mantiene en estado `TIME_WAIT` durante varios minutos. Si el usuario realiza muchas peticiones seguidas, se agotan los puertos disponibles y aparece `SocketException`.
* **Latencia por negociación TLS/SSL repetida:** Cada nueva instancia obliga a repetir el saludo TCP y el cifrado HTTPS desde cero en lugar de reutilizar el canal abierto.
* **Problemas con cambios de DNS si se usa un único `static HttpClient`:** Mantener una instancia estática eterna soluciona los sockets, pero nunca detecta si el servidor cambió de dirección IP en DNS.

**1. MauiProgram.cs**
Registra `AddHttpClient` en el contenedor de dependencias.

→

**2. IHttpClientFactory**
Administra un pool de `HttpMessageHandler` reutilizables y los rota cada 2 min.

→

**3. Servicio API / Página**
Recibe su `HttpClient` ya configurado por constructor y listo para usar.

Laboratorio interactivo · Pool de sockets TCP
Compara `using new HttpClient()` frente a `AddHttpClient`

Lanzar petición con new HttpClient()
Lanzar petición con AddHttpClient (Factory)
Reiniciar

Haz varias pulsaciones seguidas en ambos botones para observar el estado de los 8 sockets disponibles...

A2.2

## Registro global con `AddHttpClient` en `MauiProgram.cs`

Configuración centralizada

Para utilizar `AddHttpClient` en .NET MAUI añade el paquete NuGet oficial
`Microsoft.Extensions.Http`. Una vez instalado, puedes configurar la URL base, las
cabeceras por defecto (como `Accept: application/json` o `User-Agent`)
y el tiempo de espera global en un único lugar: `MauiProgram.cs`.

| Modalidad de registro | Cómo se configura en `MauiProgram.cs` | Cuándo elegirla |
| --- | --- | --- |
| **Cliente Tipado (*Typed Client*)** Recomendado | `builder.Services.AddHttpClient<CatalogoApiService>(c => ...)` | Encapsula todos los endpoints de una API en una clase de servicio fuertemente tipada que luego inyectas en tus páginas. |
| **Cliente con Nombre (*Named Client*)** | `builder.Services.AddHttpClient("ApiTienda", c => ...)` | Cuando quieres pedir un `HttpClient` directamente mediante `IHttpClientFactory.CreateClient("ApiTienda")` sin crear una clase intermedia. |

C#MauiProgram.cs · Registro de cliente tipado, cliente con nombre y páginas
Copiar

```
using Microsoft.Extensions.Logging;
using AppAsyncMaui.Services;
using AppAsyncMaui.Views;

namespace AppAsyncMaui;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .ConfigureFonts(fonts =>
            {
                fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
            });

        // OPCIÓN 1 (Recomendada): Cliente tipado vinculado a CatalogoApiService
        builder.Services.AddHttpClient<CatalogoApiService>(client =>
        {
            client.BaseAddress = new Uri("https://api.ejemplo-dam.es/v1/");
            client.Timeout = TimeSpan.FromSeconds(15);
            client.DefaultRequestHeaders.Add("Accept", "application/json");
        });

        // OPCIÓN 2: Cliente con nombre (útil si consumes varias APIs distintas)
        builder.Services.AddHttpClient("ApiMeteorologia", client =>
        {
            client.BaseAddress = new Uri("https://api.open-meteo.com/v1/");
            client.Timeout = TimeSpan.FromSeconds(10);
        });

        // Registramos también las páginas para que reciban sus servicios por constructor
        builder.Services.AddTransient<ProductosApiPage>();

#if DEBUG
        builder.Logging.AddDebug();
#endif
        return builder.Build();
    }
}
```

Detalle importante sobre `BaseAddress` y las barras inclinadas (`/`)
Termina siempre `BaseAddress` con barra final (`"https://api.ejemplo-dam.es/v1/"`)
y escribe las rutas relativas **sin barra inicial** (`"productos"`, nunca
`"/productos"`). En .NET, una ruta relativa que empieza por `/`
descarta el segmento `/v1/` de la URL base y apunta directamente a la raíz del dominio.

A2.3

## Peticiones `GET` y `POST` con `JsonSerializer`

System.Text.Json

En .NET moderno el serializador nativo `System.Text.Json` viene integrado sin
dependencias externas. Dado que las APIs REST suelen devolver propiedades en *camelCase*
(`"nombreProducto"`) y en C# utilizamos *PascalCase* (`NombreProducto`),
conviene definir una instancia reutilizable de `JsonSerializerOptions` con
`PropertyNameCaseInsensitive = true`.

C#Models/ProductoDto.cs
Copiar

```
using System.Text.Json.Serialization;

namespace AppAsyncMaui.Models;

public class ProductoDto
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public decimal Precio { get; set; }

    // Mapeo explícito si el JSON usa otro nombre
    [JsonPropertyName("en_stock")]
    public bool EnStock { get; set; }
}
```

JSONRespuesta típica de la API
Copiar

```
[
  {
    "id": 101,
    "nombre": "Teclado Mecánico TKL",
    "precio": 89.95,
    "en_stock": true
  },
  {
    "id": 102,
    "nombre": "Monitor IPS 27\" QHD",
    "precio": 279.00,
    "en_stock": false
  }
]
```

C#Services/CatalogoApiService.cs · GET, POST y JsonSerializer
Copiar

```
using System.Text;
using System.Text.Json;
using AppAsyncMaui.Models;

namespace AppAsyncMaui.Services;

public class CatalogoApiService
{
    private readonly HttpClient _httpClient;

    // Opciones reutilizables para serializar en camelCase y leer sin distinguir mayúsculas
    private static readonly JsonSerializerOptions _jsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    // El contenedor de dependencias inyecta el HttpClient configurado en MauiProgram.cs
    public CatalogoApiService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    // PETICIÓN GET: Obtener lista de productos
    public async Task<List<ProductoDto>> ObtenerProductosAsync(CancellationToken ct = default)
    {
        using HttpResponseMessage response = await _httpClient.GetAsync("productos", ct).ConfigureAwait(false);

        // Lanza HttpRequestException si el código HTTP no es 2xx (ej. 404, 500)
        response.EnsureSuccessStatusCode();

        await using Stream stream = await response.Content.ReadAsStreamAsync(ct).ConfigureAwait(false);
        var lista = await JsonSerializer.DeserializeAsync<List<ProductoDto>>(stream, _jsonOptions, ct).ConfigureAwait(false);

        return lista ?? new List<ProductoDto>();
    }

    // PETICIÓN POST: Enviar un nuevo producto serializado en JSON
    public async Task<ProductoDto?> CrearProductoAsync(ProductoDto nuevo, CancellationToken ct = default)
    {
        string jsonCuerpo = JsonSerializer.Serialize(nuevo, _jsonOptions);
        using var contenido = new StringContent(jsonCuerpo, Encoding.UTF8, "application/json");

        using HttpResponseMessage response = await _httpClient.PostAsync("productos", contenido, ct).ConfigureAwait(false);
        response.EnsureSuccessStatusCode();

        string jsonRespuesta = await response.Content.ReadAsStringAsync(ct).ConfigureAwait(false);
        return JsonSerializer.Deserialize<ProductoDto>(jsonRespuesta, _jsonOptions);
    }
}
```

Atajos integrados en `System.Net.Http.Json`
En proyectos .NET modernos también dispones de los métodos de extensión directos
`_httpClient.GetFromJsonAsync<List<ProductoDto>>("productos", _jsonOptions, ct)` y
`_httpClient.PostAsJsonAsync("productos", nuevo, _jsonOptions, ct)`, que internamente
realizan exactamente la misma serialización y comprobación del flujo JSON en una sola línea.

A2.4

## Cancelación por tiempo límite (*Timeout*) o acción del usuario

Resiliencia en movilidad

En dispositivos móviles con cobertura intermitente, una petición HTTP sin límite de tiempo puede dejar
girando un `ActivityIndicator` indefinidamente. En .NET MAUI puedes combinar
**dos causas de cancelación** en un único `CancellationToken` mediante
`CancellationTokenSource.CreateLinkedTokenSource`:

1. **Cancelación por tiempo límite (*Timeout* por petición):** un `CancellationTokenSource(TimeSpan.FromSeconds(5))` que dispara automáticamente la cancelación si el servidor tarda más de 5 segundos en responder.
2. **Cancelación manual del usuario:** un `CancellationTokenSource` vinculado al botón *«Cancelar»* o al evento `OnDisappearing()` si el usuario abandona la pantalla.

C#Combinación de Timeout de 5 s + Cancelación manual con CreateLinkedTokenSource
Copiar

```
private CancellationTokenSource? _ctsUsuario;

private async void OnSincronizarConTimeoutClicked(object sender, EventArgs e)
{
    _ctsUsuario = new CancellationTokenSource();
    using var ctsTimeout = new CancellationTokenSource(TimeSpan.FromSeconds(5));

    // Vinculamos ambos tokens: si cualquiera de los dos se cancela, el token combinado se cancela
    using var ctsCombinado = CancellationTokenSource.CreateLinkedTokenSource(
        _ctsUsuario.Token,
        ctsTimeout.Token);

    btnSincronizar.IsEnabled = false;
    btnCancelar.IsEnabled = true;

    try
    {
        var productos = await _apiService.ObtenerProductosAsync(ctsCombinado.Token);
        lblEstado.Text = $"Sincronizados {productos.Count} productos.";
    }
    catch (OperationCanceledException)
    {
        // Distinguimos si fue por timeout o porque el usuario pulsó Cancelar
        if (ctsTimeout.IsCancellationRequested)
            lblEstado.Text = "Tiempo límite agotado (5 s). El servidor no respondió a tiempo.";
        else
            lblEstado.Text = "Sincronización cancelada por el usuario.";
    }
    finally
    {
        _ctsUsuario.Dispose();
        _ctsUsuario = null;
        btnSincronizar.IsEnabled = true;
        btnCancelar.IsEnabled = false;
    }
}

private void OnCancelarClicked(object sender, EventArgs e) => _ctsUsuario?.Cancel();
```

Laboratorio interactivo · CreateLinkedTokenSource
Timeout configurado a **3.0 segundos** · Prueba a cancelar antes o esperar

Petición rápida (1.2 s)
Petición lenta (4.5 s → Timeout)
Cancelar usuario

Listo para simular llamadas REST con token combinado (Usuario + Timeout 3 s)...

A2.5

## Consumo completo desde `ContentPage` y diagnóstico de errores

Integración en Code-Behind

Al registrar tanto `CatalogoApiService` como `ProductosApiPage`
en `MauiProgram.cs`, puedes recibir el servicio directamente en el constructor de tu
página y diferenciar los distintos tipos de fallo que ocurren al consumir una API real:

C#Views/ProductosApiPage.xaml.cs · Inyección por constructor y manejo de excepciones
Copiar

```
using System.Text.Json;
using AppAsyncMaui.Models;
using AppAsyncMaui.Services;

namespace AppAsyncMaui.Views;

public partial class ProductosApiPage : ContentPage
{
    private readonly CatalogoApiService _apiService;

    // .NET MAUI inyecta automáticamente CatalogoApiService al navegar a esta página
    public ProductosApiPage(CatalogoApiService apiService)
    {
        InitializeComponent();
        _apiService = apiService;
    }

    private async void OnCargarCatalogoClicked(object sender, EventArgs e)
    {
        // Comprobación rápida previa de conectividad en el dispositivo
        if (Connectivity.Current.NetworkAccess != NetworkAccess.Internet)
        {
            await DisplayAlert("Sin conexión", "Comprueba tu conexión Wi-Fi o datos móviles.", "Aceptar");
            return;
        }

        btnCargar.IsEnabled = false;
        indicador.IsRunning = true;

        try
        {
            List<ProductoDto> productos = await _apiService.ObtenerProductosAsync();
            listaProductos.ItemsSource = productos;
        }
        catch (HttpRequestException ex)
        {
            // Fallo DNS, servidor caído o código HTTP 4xx / 5xx
            await DisplayAlert("Error del servidor", $"Código HTTP: {ex.StatusCode}\n{ex.Message}", "Cerrar");
        }
        catch (JsonException)
        {
            // El servidor devolvió HTML o un formato distinto al modelo ProductoDto
            await DisplayAlert("Error de formato", "La respuesta recibida no tiene el formato JSON esperado.", "Cerrar");
        }
        finally
        {
            indicador.IsRunning = false;
            btnCargar.IsEnabled = true;
        }
    }
}
```

Nota sobre desarrollo local con emulador Android y HTTPS
Si pruebas tu API ASP.NET Core en `localhost` desde el emulador de Android, recuerda que
`localhost` dentro del emulador apunta al propio teléfono virtual; para alcanzar tu PC
de desarrollo debes usar la dirección especial `http://10.0.2.2:puerto/` (y habilitar
tráfico HTTP en desarrollo o confiar en el certificado de desarrollo).


[← Anexo I · Hilos, MainThread y Task.Run](anexo1_hilos_rendimiento.md)
[Anexo III · Asincronismo en patrón MVVM →](anexo3_ampliacion_mvvm.md)