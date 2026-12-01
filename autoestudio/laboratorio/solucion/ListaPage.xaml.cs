using System.Collections.ObjectModel;
using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class ListaPage : ContentPage
{
    private readonly ObservableCollection<Cliente> clientes = new()
    {
        new() { Nombre = "Ana", Apellidos = "Ruiz" },
        new() { Nombre = "Luis", Apellidos = "Gil" },
        new() { Nombre = "Eva", Apellidos = "Ruiz" }
    };

    public ListaPage()
    {
        InitializeComponent();
        // La asignación directa ya da contexto a cada fila. No requiere BindingContext = this.
        Lista.ItemsSource = clientes;
    }

    private void Anadir(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(Nombre.Text) || string.IsNullOrWhiteSpace(Apellidos.Text))
        {
            Estado.Text = "Nombre y apellidos son obligatorios.";
            return;
        }
        clientes.Add(new Cliente { Nombre = Nombre.Text.Trim(), Apellidos = Apellidos.Text.Trim() });
        Nombre.Text = Apellidos.Text = "";
        Estado.Text = $"{clientes.Count} clientes. Add ha notificado a la lista.";
    }
}
