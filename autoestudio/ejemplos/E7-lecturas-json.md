# Ejemplo E7 · Lecturas guardadas en JSON

[Índice de ejemplos](README.md) · Desbloquea [E7](../ejercicios/07-json/README.md).

## Qué hace

Guarda la lista de lecturas en `lecturas.json` y la recupera. La escritura pasa por un **archivo temporal**, así que un fallo a mitad no deja el JSON corrupto. Un JSON dañado no borra lo que hay en memoria. Como extra, guarda una copia pequeña en `Preferences`.

```json
[
  { "Id": "4b9f…", "LibroId": "a1c2…", "Fecha": "2026-11-30T00:00:00", "Comentario": "Capítulo 3", "Avance": 35, "Valoracion": 4 }
]
```

## Lógica (sin interfaz)

```csharp
using System.Text.Json;

public static class ArchivoLecturas
{
    private static readonly JsonSerializerOptions Opciones = new() { WriteIndented = true };

    public static string Serializar(List<Lectura> lecturas) => JsonSerializer.Serialize(lecturas, Opciones);

    public static List<Lectura> Deserializar(string json)
    {
        // "null" es JSON válido, pero no es una lista: no se acepta.
        var lecturas = JsonSerializer.Deserialize<List<Lectura>>(json)
            ?? throw new InvalidDataException("Se esperaba una lista de lecturas.");
        // Que se pueda leer no significa que los datos tengan sentido: comprobar rangos.
        if (lecturas.Any(l => l is null || l.Avance < 0 || l.Avance > 100 || l.Valoracion < 1 || l.Valoracion > 5))
            throw new InvalidDataException("Hay lecturas fuera de rango.");
        return lecturas;
    }

    public static async Task GuardarAsync(string ruta, List<Lectura> lecturas)
    {
        string temporal = ruta + ".tmp";                         // Misma carpeta que el destino
        await File.WriteAllTextAsync(temporal, Serializar(lecturas));
        File.Move(temporal, ruta, overwrite: true);              // Solo se sustituye si la escritura terminó
    }

    public static async Task<List<Lectura>> CargarAsync(string ruta) =>
        File.Exists(ruta) ? Deserializar(await File.ReadAllTextAsync(ruta)) : new();
}
```

## Página

```csharp
private readonly string ruta = Path.Combine(FileSystem.AppDataDirectory, "lecturas.json");

private async void Guardar(object sender, EventArgs e)       // Evento: async void
{
    try
    {
        await ArchivoLecturas.GuardarAsync(ruta, Almacen.Lecturas.ToList()); // ToList: foto fija de la colección
        Estado.Text = "Lecturas guardadas.";
    }
    catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
    {
        Estado.Text = $"No se ha guardado: {ex.Message}";
    }
}

private async void Cargar(object sender, EventArgs e)
{
    try
    {
        List<Lectura> leidas = await ArchivoLecturas.CargarAsync(ruta); // Temporal…
        Almacen.Lecturas.Clear();                                       // …y solo entonces sustituir
        foreach (var l in leidas) Almacen.Lecturas.Add(l);
        Estado.Text = $"Recuperadas {leidas.Count} lecturas.";
    }
    catch (Exception ex) when (ex is JsonException or InvalidDataException or IOException)
    {
        Estado.Text = $"Archivo dañado; la memoria no se ha tocado: {ex.Message}";
    }
}

// Variante Preferences: solo para datos PEQUEÑOS (ajustes, una muestra), no para un historial que crece.
private const string Clave = "biblioteca.lecturas";

private void GuardarPreferencias(object sender, EventArgs e) =>
    Preferences.Set(Clave, ArchivoLecturas.Serializar(Almacen.Lecturas.ToList()));

private void CargarPreferencias(object sender, EventArgs e)
{
    try
    {
        var leidas = ArchivoLecturas.Deserializar(Preferences.Get(Clave, "[]")); // "[]" si no existe
        Almacen.Lecturas.Clear();
        foreach (var l in leidas) Almacen.Lecturas.Add(l);
    }
    catch (Exception ex) when (ex is JsonException or InvalidDataException)
    {
        Estado.Text = $"Copia en Preferences dañada: {ex.Message}";
    }
}
```

## Por qué está escrito así

- **`Serialize` / `Deserialize<List<T>>`**: JSON guarda propiedades públicas por su nombre. Los `Guid` viajan como texto y se recuperan iguales.
- **Deserializar crea objetos nuevos**: los objetos cargados no son los mismos que había en memoria. Para borrar o relacionar, se compara por `Id`, no por referencia.
- **`?? throw`**: convierte el caso `null` en un error con un mensaje claro.
- **Temporal + `Move`**: si la app se cierra a mitad de escribir, el JSON anterior sigue entero.
- **`async void` solo en manejadores de evento**; los métodos propios devuelven `Task` para poder esperarlos con `await`.
- **No usar `.Result` ni `.Wait()`**: bloquearían el hilo de la interfaz.

## Traducción a tu ejercicio

| En el ejemplo | En E7 |
|---|---|
| `Lectura` | `RegistroDiario` |
| `ArchivoLecturas` | `ArchivoJson` en `Logica.cs` |
| Avance 0–100, Valoración 1–5 | Actividad 0–10, Energía 1–5; Id no vacío ni repetido |
| `lecturas.json` | `registros-lab.json` en `Rutas.Datos` |
| `Almacen.Lecturas` | `DatosLab.Registros` |
| Clave `biblioteca.lecturas` | Clave con el nombre de ensamblado (ver enunciado) |

E7 añade además un **bloqueo de guardado** tras una carga fallida, para no sobrescribir el archivo dañado con una memoria que quizá esté incompleta.
