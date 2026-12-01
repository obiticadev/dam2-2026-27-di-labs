using System.Collections.ObjectModel;
using Autoestudio.Datos;

namespace Autoestudio.Lab;

// Misma instancia para E3, E5 y E6. Nunca se rellena de nuevo al cambiar de página.
public static class DatosLab
{
    public static ObservableCollection<Cliente> Clientes { get; } = new()
    {
        new() { Nombre = "Ana", Apellidos = "Ruiz", Ciudad = "Madrid", Correo = "ana@ejemplo.test", Vip = true },
        new() { Nombre = "Luis", Apellidos = "Gil", Ciudad = "Alcalá", Correo = "luis@ejemplo.test" },
        new() { Nombre = "Eva", Apellidos = "Ruiz", Ciudad = "Madrid", Correo = "eva@ejemplo.test" }
    };

    public static ObservableCollection<RegistroDiario> Registros { get; } = new();
}
