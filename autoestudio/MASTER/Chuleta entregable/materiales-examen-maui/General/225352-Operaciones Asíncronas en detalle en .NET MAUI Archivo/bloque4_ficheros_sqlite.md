Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque4_ficheros_sqlite.html

☰ Apartados del Bloque



Bloque 4 · 2º DAM

◀ Ocultar

## Ficheros y bases de datos SQLite

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Apartados de este bloque

* [4.1
  Lectura y escritura de ficheros y JSON](#sec-4-1)
* [4.2
  Recursos empaquetados (MauiAsset)](#sec-4-2)
* [4.3
  SQLite asíncrono con sqlite-net-pcl](#sec-4-3)
* [4.4
  Laboratorio CRUD SQLite y JSON](#sec-4-4)
* [4.5
  Conexión con CollectionView en UI](#sec-4-5)
* [4.6
  Autoevaluación rápida](#sec-4-6)

Desarrollo de Interfaces · 2º DAM  
Bloque 4 · Persistencia Local





[Inicio del curso](contenido.md)
›
Bloque 4 · Ficheros locales y bases de datos SQLite


Bloque 4 de 5 · Persistencia local sin bloquear la UI

# Persistencia asíncrona: Ficheros locales y SQLite

Cómo guardar y leer archivos de texto o JSON en el almacenamiento privado de la app y cómo realizar operaciones
CRUD completas sobre una base de datos local SQLite utilizando `SQLiteAsyncConnection`.



4.1

## Lectura y escritura asíncrona de ficheros y JSON

En una aplicación multiplataforma (.NET MAUI funciona en Windows, Android, iOS y macOS), nunca debes escribir rutas
fijas como `"C:\datos\notas.txt"`. En su lugar, usamos la clase
**`FileSystem`** para obtener directorios válidos en cualquier dispositivo:

FileSystem.AppDataDirectory

#### Datos privados persistentes

Carpeta interna donde guardar ficheros JSON, configuraciones o la base de datos `.db3`.
Permanece mientras la app siga instalada.

FileSystem.CacheDirectory

#### Archivos temporales

Espacio para cachés o exportaciones provisionales que el sistema operativo puede limpiar si necesita liberar
almacenamiento.

System.Text.Json

#### Serialización asíncrona

Permite convertir listas de objetos C# directamente a un flujo de archivo (`FileStream`)
con `SerializeAsync` y `DeserializeAsync`.

Servicios/JsonStorageService.cs · Guardar y leer listas en JSON
Copiar

```
using System.Text.Json;

public class JsonStorageService
{
    private readonly string _rutaArchivo =
        Path.Combine(FileSystem.AppDataDirectory, "tareas.json");

    public async Task GuardarTareasAsync(List<TareaItem> tareas)
    {
        // 'await using' cierra y libera el flujo de fichero de forma asíncrona
        await using FileStream flujo = File.Create(_rutaArchivo);

        var opciones = new JsonSerializerOptions { WriteIndented = true };
        await JsonSerializer.SerializeAsync(flujo, tareas, opciones);
    }

    public async Task<List<TareaItem>> CargarTareasAsync()
    {
        if (!File.Exists(_rutaArchivo))
            return new List<TareaItem>();

        await using FileStream flujo = File.OpenRead(_rutaArchivo);
        var lista = await JsonSerializer.DeserializeAsync<List<TareaItem>>(flujo);
        return lista ?? new List<TareaItem>();
    }
}
```

4.2

## Leer archivos incluidos en el proyecto (`MauiAsset`)

Cuando necesitas distribuir junto con la aplicación un archivo inicial de solo lectura (por ejemplo, un catálogo
base en `Resources/Raw/catalogo_inicial.json`), su acceso es **obligatoriamente
asíncrono** mediante `FileSystem.Current.OpenAppPackageFileAsync()`, porque en
plataformas como Android el recurso reside comprimido dentro del paquete `.apk`:

MainPage.xaml.cs · Lectura de Resources/Raw/catalogo\_inicial.json
Copiar

```
private async Task<string> LeerCatalogoEmpaquetadoAsync()
{
    // Abre el recurso empaquetado en Resources/Raw de forma multiplataforma
    await using Stream stream = await FileSystem.Current.OpenAppPackageFileAsync("catalogo_inicial.json");
    using var lector = new StreamReader(stream);

    return await lector.ReadToEndAsync();
}
```

Recuerda: los archivos `MauiAsset` son de solo lectura
Si quieres que el usuario pueda editar esos datos iniciales, cópialos la primera vez desde
`OpenAppPackageFileAsync` hacia `FileSystem.AppDataDirectory`
y trabaja a partir de ese momento sobre la copia modificable.

4.3

## Bases de datos locales con `SQLiteAsyncConnection`

Para gestionar cientos o miles de registros con búsquedas, filtros y claves primarias, la solución estándar en
.NET MAUI es **SQLite** a través de los paquetes NuGet `sqlite-net-pcl` y
`SQLitePCLRaw.bundle_green`.

Al utilizar **`SQLiteAsyncConnection`** (en lugar de la conexión síncrona),
todas las operaciones de disco se ejecutan sin bloquear el hilo de interfaz:

### 1. Modelo de tabla (`Models/Producto.cs`)

Models/Producto.cs
Copiar

```
using SQLite;

public class Producto
{
    [PrimaryKey, AutoIncrement]
    public int Id { get; set; }

    [MaxLength(100), NotNull]
    public string Nombre { get; set; } = string.Empty;

    public decimal Precio { get; set; }
}
```

### 2. Servicio de base de datos (`DatabaseService.cs`)

Servicios/DatabaseService.cs
Copiar

```
using SQLite;

public class DatabaseService
{
    private SQLiteAsyncConnection? _db;

    private async Task InitAsync()
    {
        if (_db != null) return;

        string rutaDb = Path.Combine(FileSystem.AppDataDirectory, "tienda.db3");
        _db = new SQLiteAsyncConnection(rutaDb);
        await _db.CreateTableAsync<Producto>();
    }

    public async Task<List<Producto>> ObtenerProductosAsync()
    {
        await InitAsync();
        return await _db!.Table<Producto>().ToListAsync();
    }

    public async Task<int> GuardarProductoAsync(Producto item)
    {
        await InitAsync();
        return item.Id != 0
            ? await _db!.UpdateAsync(item)
            : await _db!.InsertAsync(item);
    }

    public async Task<int> EliminarProductoAsync(Producto item)
    {
        await InitAsync();
        return await _db!.DeleteAsync(item);
    }
}
```

Inicialización diferida (`InitAsync()`)
Como un constructor en C# no admite `await`, no creamos la tabla dentro de
`public DatabaseService()`. Llamamos a `await InitAsync()`
al comienzo de cada método público: la primera vez crea el fichero `tienda.db3` y la
tabla; las siguientes veces retorna al instante porque `_db != null`.

4.4

## Laboratorio interactivo: Operaciones CRUD con SQLite y JSON

Prueba este simulador de persistencia asíncrona. Añade productos, elimínalos o exporta la tabla a JSON en
`AppDataDirectory` y observa a la derecha qué sentencia C# se ejecuta con
`await` en cada operación:

🗄️ tienda.db3 · Tabla: Producto
2 registros

+ InsertAsync

🔄 ToListAsync()

💾 Exportar a backup.json

Listo. Conexión SQLiteAsyncConnection preparada.

Código C# ejecutado en tiempo real

```
// Pulsa cualquier acción a la izquierda para inspeccionar
// la llamada asíncrona en C# y su resultado en disco.

List<Producto> lista = await _db.Table<Producto>().ToListAsync();
```

4.5

## Conexión completa con la interfaz (`CollectionView`)

Observa cómo se unen los bloques anteriores en `ProductosPage.xaml.cs`: cargamos los
registros al abrir la ventana en `OnAppearing`, guardamos nuevos elementos con
`try / catch / finally` y refrescamos la lista en pantalla:

ProductosPage.xaml.cs · Integración UI + SQLiteAsyncConnection
Copiar

```
public partial class ProductosPage : ContentPage
{
    private readonly DatabaseService _dbService = new();

    public ProductosPage()
    {
        InitializeComponent();
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await RefrescarListaAsync();
    }

    private async Task RefrescarListaAsync()
    {
        try
        {
            spinnerCarga.IsVisible = spinnerCarga.IsRunning = true;
            productosCollection.ItemsSource = await _dbService.ObtenerProductosAsync();
        }
        catch (Exception ex)
        {
            await DisplayAlert("Error de base de datos", ex.Message, "Cerrar");
        }
        finally
        {
            spinnerCarga.IsVisible = spinnerCarga.IsRunning = false;
        }
    }

    private async void OnAgregarProductoClicked(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(nombreEntry.Text)) return;

        btnAgregar.IsEnabled = false;
        try
        {
            var nuevo = new Producto
            {
                Nombre = nombreEntry.Text.Trim(),
                Precio = decimal.Parse(precioEntry.Text)
            };

            await _dbService.GuardarProductoAsync(nuevo);
            nombreEntry.Text = string.Empty;
            await RefrescarListaAsync();
        }
        catch (Exception ex)
        {
            await DisplayAlert("No se pudo guardar", ex.Message, "OK");
        }
        finally
        {
            btnAgregar.IsEnabled = true;
        }
    }
}
```

4.6

## Comprueba lo aprendido

Pon a prueba tus conocimientos sobre persistencia local asíncrona en .NET MAUI:

1. ¿Qué propiedad multiplataforma de .NET MAUI devuelve la carpeta privada donde debes almacenar una base de datos SQLite (`.db3`) o un fichero JSON editable?

A) `Environment.SystemDirectory`
B) `FileSystem.AppDataDirectory`
C) `FileSystem.Current.OpenAppPackageFileAsync`

2. En un servicio de base de datos con `SQLiteAsyncConnection`, ¿por qué llamamos a `await InitAsync()` dentro de cada método CRUD en lugar de crear la tabla en el constructor?

A) Porque en C# los constructores no pueden ser `async` ni usar `await` para llamar a `CreateTableAsync` sin bloquear el hilo.
B) Porque SQLite borra la tabla automáticamente cada vez que termina un método.
C) Porque `CreateTableAsync` solo funciona dentro de un evento `Clicked`.

3. ¿Cuál es la forma correcta de abrir un fichero JSON inicial incluido dentro de `Resources/Raw` en un proyecto .NET MAUI?

A) `File.ReadAllText("Resources/Raw/datos.json")`
B) `File.Create("datos.json")`
C) `await FileSystem.Current.OpenAppPackageFileAsync("datos.json")`


[← Bloque 3 · Feedback visual y ciclo de vida](bloque3_feedback_ui_ciclo_vida.md)
[Bloque 5 · Buenas prácticas y reto final →](https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque5_buenas_practicas.html)