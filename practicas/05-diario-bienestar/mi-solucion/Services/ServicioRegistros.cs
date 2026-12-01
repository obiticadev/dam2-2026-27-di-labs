using System.Text.Json;
using Ej5_Diario_de_Bienestar.Models;

namespace Ej5_Diario_de_Bienestar.Services;

public static class ServicioRegistros
{
    private const string Clave = "registros_diario";

    public static List<RegistroDiario> Cargar()
    {
        string json = Preferences.Get(Clave, string.Empty);

        if (string.IsNullOrWhiteSpace(json))
            return new List<RegistroDiario>();

        try
        {
            return JsonSerializer.Deserialize<List<RegistroDiario>>(json) ?? new List<RegistroDiario>();
        }
        catch (JsonException)
        {
            return new List<RegistroDiario>();
        }
    }

    public static void Guardar(List<RegistroDiario> registros)
    {
        string json = JsonSerializer.Serialize(registros);
        Preferences.Set(Clave, json);
    }

    public static void Agregar(RegistroDiario registro)
    {
        List<RegistroDiario> registros = Cargar();
        registros.Add(registro);
        Guardar(registros);
    }
}
