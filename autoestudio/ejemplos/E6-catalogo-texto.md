# Ejemplo E6 · Catálogo de libros en un archivo de texto

[Índice de ejemplos](README.md) · Desbloquea [E6](../ejercicios/06-archivo-texto/README.md).

## Qué hace

Guarda el catálogo en `libros.txt`, **una línea por libro** con campos separados por `|`, y lo recupera. Las líneas dañadas se cuentan y se saltan, sin romper la carga. Si la lectura falla, los libros en memoria no se pierden.

```text
Niebla|Unamuno|Novela|240|False
La Regenta|Clarín|Novela|720|True
```

## Lógica de archivo (clase estática, sin interfaz)

```csharp
public static class ArchivoLibros
{
    public static void Guardar(string ruta, IEnumerable<Libro> libros)
    {
        var lineas = new List<string>();
        foreach (Libro l in libros)
        {
            // Validar ANTES de escribir: un | dentro de un campo rompería la línea.
            if ($"{l.Titulo}{l.Autor}{l.Genero}".IndexOfAny(new[] { '|', '\r', '\n' }) >= 0)
                throw new InvalidDataException($"«{l.Titulo}» contiene | o saltos de línea.");
            lineas.Add($"{l.Titulo}|{l.Autor}|{l.Genero}|{l.Paginas}|{l.Prestado}");
        }
        File.WriteAllLines(ruta, lineas);       // Sobrescribe. Con 0 libros escribe un archivo vacío, y es correcto.
    }

    public static (List<Libro> Libros, int Omitidas) Cargar(string ruta)
    {
        var libros = new List<Libro>();
        int omitidas = 0;
        if (!File.Exists(ruta)) return (libros, 0);   // Primera vez: no es un error

        foreach (string linea in File.ReadAllLines(ruta))
        {
            string[] c = linea.Split('|');
            // Comprobar el número de campos y CADA conversión antes de crear el objeto.
            if (c.Length != 5
                || string.IsNullOrWhiteSpace(c[0])
                || !int.TryParse(c[3], out int paginas)
                || !bool.TryParse(c[4], out bool prestado))
            {
                omitidas++;
                continue;                       // Saltar la línea mala, seguir con las demás
            }
            libros.Add(new Libro { Titulo = c[0], Autor = c[1], Genero = c[2], Paginas = paginas, Prestado = prestado });
        }
        return (libros, omitidas);
    }
}
```

## Página

```csharp
private readonly string ruta = Path.Combine(FileSystem.AppDataDirectory, "libros.txt");

private void Guardar(object sender, EventArgs e)
{
    try
    {
        ArchivoLibros.Guardar(ruta, Almacen.Libros);
        Estado.Text = $"Guardados {Almacen.Libros.Count} libros en {ruta}.";
    }
    catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException)
    {
        Estado.Text = $"No se ha guardado: {ex.Message}";
    }
}

private void Cargar(object sender, EventArgs e)
{
    try
    {
        var (leidos, omitidas) = ArchivoLibros.Cargar(ruta);   // 1 · Leer a una lista TEMPORAL
        Almacen.Libros.Clear();                                // 2 · Solo si la lectura fue bien…
        foreach (var libro in leidos) Almacen.Libros.Add(libro); // …sustituir la memoria
        Estado.Text = $"Cargados {leidos.Count}; omitidas {omitidas}.";
    }
    catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
    {
        Estado.Text = $"No se ha cargado; la memoria sigue igual: {ex.Message}";
    }
}
```

## Por qué está escrito así

- **Guardar = colección → líneas → un único `WriteAllLines`.** Preparar todas las líneas antes permite fallar *antes* de tocar el disco.
- **`WriteAllLines` sobrescribe**: guardar dos veces no duplica. Guardar una lista vacía también es un estado válido.
- **Cargar = líneas → `Split` → comprobar → objeto.** `TryParse` y `Length` protegen de líneas incompletas o modificadas a mano.
- **Temporal primero, `Clear` después**: si `ReadAllLines` lanza una excepción, todavía no has borrado nada.
- **`Clear` + `Add`, no `Almacen.Libros = leidos`**: la lista de la interfaz está enlazada a *esa* instancia; si la sustituyes, la pantalla seguiría mostrando la antigua.
- **`catch` con tipos concretos**: capturas los fallos esperables de E/S; un error de programación no queda escondido.

## Traducción a tu ejercicio

| En el ejemplo | En E6 |
|---|---|
| Separador `\|` | Separador `#` |
| 5 campos | 6 campos: nombre, apellidos, ciudad, correo, comentarios, VIP |
| `int.TryParse` + `bool.TryParse` | Solo `bool.TryParse` (VIP) |
| Título obligatorio | Nombre, apellidos y correo obligatorios; correo no repetido |
| `FileSystem.AppDataDirectory` | `Rutas.Datos` (ya preparado en `soporte/`) |
| `ArchivoLibros` | `ArchivoTexto` en `Logica.cs` |

E6 añade una confirmación (`DisplayAlert`) antes de sobrescribir y antes de cargar: aplica lo que viste en el borrado de E3.
