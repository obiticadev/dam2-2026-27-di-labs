using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class FormularioPage : ContentPage
{
    public FormularioPage() => InitializeComponent();

    private void Preparar(object sender, EventArgs e)
    {
        // 1. Leer y normalizar. 2. Validar. 3. Crear. 4. Presentar.
        string nombre = Nombre.Text?.Trim() ?? "";
        if (string.IsNullOrWhiteSpace(nombre))
        {
            Resultado.Text = "Escribe un nombre antes de preparar el cliente.";
            return;
        }
        var cliente = new Cliente
        {
            Nombre = nombre, Ciudad = Ciudad.Text?.Trim() ?? "",
            Correo = Correo.Text?.Trim() ?? "", Vip = Vip.IsChecked
        };
        Resultado.Text = $"{cliente.Nombre} · {cliente.Ciudad} · {cliente.Correo} · VIP: {(cliente.Vip ? "Sí" : "No")}";
    }
}
