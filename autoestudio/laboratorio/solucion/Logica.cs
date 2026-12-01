using System.Text.Json;
using Autoestudio.Datos;

namespace Autoestudio.Lab;

// Sin dependencias MAUI: se puede probar con una aplicación de consola.
public static class ArchivoTexto
{
    public static void Guardar(string ruta, IEnumerable<Cliente> clientes)
    {
        var lineas = new List<string>();
        foreach (Cliente c in clientes)
        {
            string[] campos = { c.Nombre, c.Apellidos, c.Ciudad, c.Correo, c.Comentarios };
            if (campos.Any(campo => campo.IndexOfAny(new[] { '#', '\r', '\n' }) >= 0))
                throw new InvalidDataException("El texto delimitado no admite # ni saltos de línea en los campos.");
            lineas.Add($"{c.Nombre}#{c.Apellidos}#{c.Ciudad}#{c.Correo}#{c.Comentarios}#{c.Vip}");
        }
        // WriteAllLines sobrescribe: evita duplicados y permite persistir una lista vacía.
        File.WriteAllLines(ruta, lineas);
    }

    public static (List<Cliente> Clientes, int Omitidas) Cargar(string ruta)
    {
        var clientes = new List<Cliente>();
        int omitidas = 0;
        if (!File.Exists(ruta)) return (clientes, 0);
        foreach (string linea in File.ReadAllLines(ruta))
        {
            string[] campos = linea.Split('#');
            if (campos.Length != 6 || !bool.TryParse(campos[5], out bool vip)
                || string.IsNullOrWhiteSpace(campos[0]) || string.IsNullOrWhiteSpace(campos[1])
                || string.IsNullOrWhiteSpace(campos[3])
                || clientes.Any(c => string.Equals(c.Correo, campos[3].Trim(), StringComparison.OrdinalIgnoreCase)))
            {
                omitidas++;
                continue;
            }
            clientes.Add(new Cliente
            {
                Nombre = campos[0].Trim(), Apellidos = campos[1].Trim(), Ciudad = campos[2].Trim(),
                Correo = campos[3].Trim(), Comentarios = campos[4], Vip = vip
            });
        }
        return (clientes, omitidas);
    }
}

public static class ArchivoJson
{
    private static readonly JsonSerializerOptions Opciones = new() { WriteIndented = true };

    public static string Serializar(List<RegistroDiario> registros) => JsonSerializer.Serialize(registros, Opciones);

    public static List<RegistroDiario> Deserializar(string json)
    {
        var registros = JsonSerializer.Deserialize<List<RegistroDiario>>(json)
            ?? throw new InvalidDataException("Se esperaba una lista JSON; null no es una lista.");
        if (registros.Any(r => r is null || r.Id == Guid.Empty || r.Nota is null
                || !double.IsFinite(r.Actividad) || r.Actividad < 0 || r.Actividad > 10
                || !double.IsFinite(r.Energia) || r.Energia < 1 || r.Energia > 5)
            || registros.Select(r => r.Id).Distinct().Count() != registros.Count)
            throw new InvalidDataException("Registros inválidos: revisa identidad y rangos 0–10 / 1–5.");
        return registros;
    }

    public static async Task GuardarAsync(string ruta, List<RegistroDiario> registros)
    {
        // Temporal en la MISMA carpeta. Si serializar/escribir falla no se reemplaza el destino.
        string temporal = ruta + ".tmp";
        await File.WriteAllTextAsync(temporal, Serializar(registros));
        File.Move(temporal, ruta, overwrite: true);
    }

    public static async Task<List<RegistroDiario>> CargarAsync(string ruta) =>
        File.Exists(ruta) ? Deserializar(await File.ReadAllTextAsync(ruta)) : new();
}

public static class Consultas
{
    public static List<Cliente> Filtrar(IEnumerable<Cliente> clientes, string texto, string ciudad, string tipo)
    {
        texto = texto.Trim();
        return clientes.Where(c =>
                (texto.Length == 0 || c.NombreCompleto.Contains(texto, StringComparison.OrdinalIgnoreCase))
                && (ciudad == "Todas" || c.Ciudad == ciudad)
                && (tipo == "Todos" || (tipo == "VIP" ? c.Vip : !c.Vip)))
            .OrderBy(c => c.Apellidos).ThenBy(c => c.Nombre).ToList();
    }

    public static List<RegistroDiario> EnRango(IEnumerable<RegistroDiario> registros, DateTime desde, DateTime hasta)
    {
        if (desde.Date > hasta.Date) throw new ArgumentException("Desde no puede ser posterior a Hasta.");
        return registros.Where(r => r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date)
            .OrderByDescending(r => r.Fecha).ToList();
    }
}
