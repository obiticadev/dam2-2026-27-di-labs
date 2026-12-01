using Autoestudio.Datos;

namespace Autoestudio.Lab;

// Firmas preparadas, NO soluciones. Las páginas llaman a estos métodos.
// Esta lógica no usa controles: recibe datos y devuelve datos. Por eso se puede probar sin interfaz.
public static class ArchivoTexto
{
    // E6 · Ejemplo hermano: ejemplos/E6-catalogo-texto.md
    public static void Guardar(string ruta, IEnumerable<Cliente> clientes)
    {
        // TODO E6
        // 1 · var lineas = new List<string>();
        // 2 · foreach (Cliente c in clientes):
        //       si algún campo de texto contiene '#', '\r' o '\n' → throw new InvalidDataException("...");
        //       lineas.Add($"{c.Nombre}#{c.Apellidos}#{c.Ciudad}#{c.Correo}#{c.Comentarios}#{c.Vip}");
        // 3 · File.WriteAllLines(ruta, lineas);   (sobrescribe; con 0 clientes escribe un archivo vacío)
    }

    public static (List<Cliente> Clientes, int Omitidas) Cargar(string ruta)
    {
        // TODO E6
        // 1 · var clientes = new List<Cliente>(); int omitidas = 0;
        // 2 · if (!File.Exists(ruta)) return (clientes, 0);
        // 3 · foreach (string linea in File.ReadAllLines(ruta)):
        //       string[] campos = linea.Split('#');
        //       Línea inválida si: Length != 6, bool.TryParse(campos[5], out bool vip) falla,
        //       nombre/apellidos/correo vacíos, o correo ya cargado → omitidas++; continue;
        //       Si es válida → clientes.Add(new Cliente { ... Trim() ... });
        // 4 · return (clientes, omitidas);
        return (new(), 0);
    }
}

public static class ArchivoJson
{
    // E7 · Ejemplo hermano: ejemplos/E7-lecturas-json.md
    // TODO E7 · Serializar: JsonSerializer.Serialize(registros, opciones con WriteIndented = true). Añade using System.Text.Json;
    public static string Serializar(List<RegistroDiario> registros) => "[]";

    // TODO E7 · Deserializar:
    // 1 · JsonSerializer.Deserialize<List<RegistroDiario>>(json) ?? throw new InvalidDataException(...)
    // 2 · Rechazar (InvalidDataException) si hay null, Id vacío o repetido, Actividad fuera de 0–10, Energía fuera de 1–5.
    public static List<RegistroDiario> Deserializar(string json) => new();

    public static Task GuardarAsync(string ruta, List<RegistroDiario> registros)
    {
        // TODO E7 · Cambia a async Task:
        // 1 · string temporal = ruta + ".tmp";
        // 2 · await File.WriteAllTextAsync(temporal, Serializar(registros));
        // 3 · File.Move(temporal, ruta, overwrite: true);   (el destino solo cambia si la escritura terminó)
        return Task.CompletedTask;
    }

    // TODO E7 · Si el archivo no existe → lista vacía; si existe → Deserializar(await File.ReadAllTextAsync(ruta)).
    public static Task<List<RegistroDiario>> CargarAsync(string ruta) => Task.FromResult(new List<RegistroDiario>());
}

public static class Consultas
{
    // E5 · Ejemplo hermano: ejemplos/E5-buscador.md
    // TODO E5 · Primero con foreach + if (ver pista 2 del enunciado); después con Where(...).OrderBy(...).ThenBy(...).ToList().
    // Cada condición: «si el filtro está en su valor neutro (vacío / Todas / Todos), no restringe».
    // Orden: Apellidos y después Nombre.
    public static List<Cliente> Filtrar(IEnumerable<Cliente> clientes, string texto, string ciudad, string tipo) => new();

    // E8 · Ejemplo hermano: ejemplos/E8-diario-lectura.md
    // TODO E8 · Si desde.Date > hasta.Date → throw new ArgumentException(...).
    //           Where con r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date (ambos incluidos) → OrderByDescending(Fecha).
    public static List<RegistroDiario> EnRango(IEnumerable<RegistroDiario> registros, DateTime desde, DateTime hasta) => new();
}
