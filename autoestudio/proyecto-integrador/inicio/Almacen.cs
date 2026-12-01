using System.Collections.ObjectModel;
using Autoestudio.Datos;

namespace Autoestudio.Integrador;

// Etapa 55–75 de la guía (T10). Reutiliza E7: JSON, temporal + Move, validar antes de aplicar.
// Regla de oro: la memoria (Clientes/Registros) solo cambia DESPUÉS de escribir bien en disco.
public class Almacen
{
    public string Ruta { get; }
    public bool Preparado { get; private set; }
    public ObservableCollection<Cliente> Clientes { get; } = new();
    public ObservableCollection<RegistroDiario> Registros { get; } = new();
    public Almacen(string ruta) => Ruta = ruta;

    // Copia de las LISTAS (no de los objetos) sobre la que cada página prepara su cambio.
    public Documento Propuesta() => new() { Clientes = Clientes.ToList(), Registros = Registros.ToList() };

    public Task CargarAsync()
    {
        // TODO final · Cambia a: public async Task CargarAsync()
        // 1 · Preparado = false;
        // 2 · Documento documento = File.Exists(Ruta)
        //         ? JsonSerializer.Deserialize<Documento>(await File.ReadAllTextAsync(Ruta)) ?? throw new InvalidDataException("...")
        //         : new();                                  (sin archivo = primer inicio, documento vacío)
        //     (añade using System.Text.Json;)
        // 3 · Validar(documento);   4 · Aplicar(documento);   5 · Preparado = true;   (SOLO tras cargar bien)
        return Task.CompletedTask;
    }

    public Task GuardarAsync(Documento propuesta)
    {
        // TODO final · Cambia a: public async Task GuardarAsync(Documento propuesta)
        // 1 · if (!Preparado) throw new InvalidOperationException("Carga antes de guardar.");
        // 2 · Validar(propuesta);
        // 3 · string temporal = Ruta + ".tmp";  await File.WriteAllTextAsync(temporal, JsonSerializer.Serialize(propuesta, opciones));
        // 4 · File.Move(temporal, Ruta, overwrite: true);
        // 5 · Aplicar(propuesta);   ← después del disco, nunca antes
        return Task.CompletedTask;
    }

    // Sugerencia: private void Aplicar(Documento d) { Clientes.Clear(); foreach … Add; Registros.Clear(); foreach … Add; }

    public static void Validar(Documento documento)
    {
        // TODO final · Lanza InvalidDataException con un mensaje claro si:
        // 1 · documento.Clientes o documento.Registros es null.
        // 2 · Algún cliente es null, tiene Id vacío o le faltan nombre, apellidos o correo.
        // 3 · Hay Id repetidos o correos repetidos (Distinct(StringComparer.OrdinalIgnoreCase)).
        // 4 · Algún registro: Id vacío/repetido, ClienteId que no existe entre los clientes,
        //     nota vacía, Actividad fuera de 0–10 o Energía fuera de 1–5.
    }
}
