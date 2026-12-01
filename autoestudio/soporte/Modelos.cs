namespace Autoestudio.Datos;

public class Cliente
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Nombre { get; set; } = "";
    public string Apellidos { get; set; } = "";
    public string Ciudad { get; set; } = "";
    public string Correo { get; set; } = "";
    public string Comentarios { get; set; } = "";
    public bool Vip { get; set; }
    public string NombreCompleto => $"{Apellidos}, {Nombre}";
}

public class RegistroDiario
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClienteId { get; set; }
    public DateTime Fecha { get; set; } = DateTime.Today;
    public string Nota { get; set; } = "";
    public double Actividad { get; set; }
    public double Energia { get; set; } = 1;
}

public class Documento
{
    [System.Text.Json.Serialization.JsonRequired]
    public List<Cliente> Clientes { get; set; } = new();
    [System.Text.Json.Serialization.JsonRequired]
    public List<RegistroDiario> Registros { get; set; } = new();
}
