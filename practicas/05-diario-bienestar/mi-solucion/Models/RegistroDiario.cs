namespace Ej5_Diario_de_Bienestar.Models;

public class RegistroDiario
{
    public DateTime Fecha { get; set; }
    public string Nota { get; set; } = string.Empty;
    public int NivelActividad { get; set; }
    public int NivelEnergia { get; set; }
}
