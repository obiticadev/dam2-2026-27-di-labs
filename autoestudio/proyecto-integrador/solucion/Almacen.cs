using System.Collections.ObjectModel;
using System.Text.Json;
using Autoestudio.Datos;

namespace Autoestudio.Integrador;

public class Almacen
{
    public string Ruta { get; }
    public bool Preparado { get; private set; }
    public ObservableCollection<Cliente> Clientes { get; } = new();
    public ObservableCollection<RegistroDiario> Registros { get; } = new();
    private static readonly JsonSerializerOptions Opciones = new() { WriteIndented = true };

    public Almacen(string ruta) => Ruta = ruta;

    public Documento Propuesta() => new() { Clientes = Clientes.ToList(), Registros = Registros.ToList() };

    public async Task CargarAsync()
    {
        Preparado = false;
        // No marca Preparado ni vacía las colecciones hasta terminar una carga válida.
        Documento documento = File.Exists(Ruta)
            ? JsonSerializer.Deserialize<Documento>(await File.ReadAllTextAsync(Ruta))
                ?? throw new InvalidDataException("El JSON no contiene un documento.")
            : new();
        Validar(documento);
        Aplicar(documento);
        Preparado = true;
    }

    public async Task GuardarAsync(Documento propuesta)
    {
        if (!Preparado) throw new InvalidOperationException("Carga el archivo antes de guardar. Una carga dañada no debe convertirse en un guardado vacío.");
        Validar(propuesta);
        string temporal = Ruta + ".tmp";
        await File.WriteAllTextAsync(temporal, JsonSerializer.Serialize(propuesta, Opciones));
        File.Move(temporal, Ruta, overwrite: true);
        // Primero disco, después interfaz: un fallo de escritura no confirma cambios en memoria.
        Aplicar(propuesta);
    }

    private void Aplicar(Documento documento)
    {
        Clientes.Clear();
        foreach (var cliente in documento.Clientes) Clientes.Add(cliente);
        Registros.Clear();
        foreach (var registro in documento.Registros) Registros.Add(registro);
    }

    public static void Validar(Documento documento)
    {
        if (documento.Clientes is null || documento.Registros is null)
            throw new InvalidDataException("Faltan las listas Clientes o Registros.");
        if (documento.Clientes.Any(c => c is null || c.Id == Guid.Empty || string.IsNullOrWhiteSpace(c.Nombre)
            || string.IsNullOrWhiteSpace(c.Apellidos) || string.IsNullOrWhiteSpace(c.Correo)
            || c.Ciudad is null || c.Comentarios is null))
            throw new InvalidDataException("Cada cliente necesita Id, nombre, apellidos y correo.");
        if (documento.Clientes.Select(c => c.Id).Distinct().Count() != documento.Clientes.Count
            || documento.Clientes.Select(c => c.Correo.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).Count() != documento.Clientes.Count)
            throw new InvalidDataException("Hay clientes con Id o correo duplicado.");
        var ids = documento.Clientes.Select(c => c.Id).ToHashSet();
        if (documento.Registros.Any(r => r is null || r.Id == Guid.Empty || !ids.Contains(r.ClienteId)
            || string.IsNullOrWhiteSpace(r.Nota) || !double.IsFinite(r.Actividad) || r.Actividad < 0 || r.Actividad > 10
            || !double.IsFinite(r.Energia) || r.Energia < 1 || r.Energia > 5)
            || documento.Registros.Select(r => r.Id).Distinct().Count() != documento.Registros.Count)
            throw new InvalidDataException("Registro inválido: comprueba cliente, Id, nota y rangos 0–10 / 1–5.");
    }
}
