using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class ClientesPage : ContentPage
{
    private Cliente? seleccionado;
    public ClientesPage()
    {
        InitializeComponent();
        Lista.ItemsSource = DatosLab.Clientes;
    }

    private Cliente? LeerFormulario(Guid? id = null)
    {
        if (string.IsNullOrWhiteSpace(Nombre.Text) || string.IsNullOrWhiteSpace(Apellidos.Text)
            || string.IsNullOrWhiteSpace(Correo.Text))
        {
            Estado.Text = "Nombre, apellidos y correo son obligatorios.";
            return null;
        }
        string correo = Correo.Text.Trim();
        if (DatosLab.Clientes.Any(c => c.Id != id && string.Equals(c.Correo, correo, StringComparison.OrdinalIgnoreCase)))
        {
            Estado.Text = "Ese correo ya pertenece a otro cliente.";
            return null;
        }
        return new Cliente
        {
            Id = id ?? Guid.NewGuid(), Nombre = Nombre.Text.Trim(), Apellidos = Apellidos.Text.Trim(),
            Ciudad = Ciudad.Text?.Trim() ?? "", Correo = correo, Vip = Vip.IsChecked,
            Comentarios = seleccionado?.Comentarios ?? ""
        };
    }

    private void Anadir(object sender, EventArgs e)
    {
        Cliente? nuevo = LeerFormulario();
        if (nuevo is null) return;
        DatosLab.Clientes.Add(nuevo);
        LimpiarFormulario();
        Estado.Text = "Cliente añadido en memoria. Guarda desde E6 si quieres conservarlo.";
    }

    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
        if (seleccionado is null) return;
        Nombre.Text = seleccionado.Nombre;
        Apellidos.Text = seleccionado.Apellidos;
        Ciudad.Text = seleccionado.Ciudad;
        Correo.Text = seleccionado.Correo;
        Vip.IsChecked = seleccionado.Vip;
        Estado.Text = "Cliente seleccionado. Puedes modificarlo o borrarlo.";
    }

    private void Modificar(object sender, EventArgs e)
    {
        if (seleccionado is null) { Estado.Text = "Selecciona primero un cliente."; return; }
        Cliente? actualizado = LeerFormulario(seleccionado.Id);
        if (actualizado is null) return;
        int indice = DatosLab.Clientes.IndexOf(seleccionado);
        if (indice < 0) { LimpiarFormulario(); Estado.Text = "El cliente ya no está en la colección."; return; }
        // Notificación de sustitución: no necesita INotifyPropertyChanged en este ejercicio.
        DatosLab.Clientes[indice] = actualizado;
        LimpiarFormulario();
        Estado.Text = "Cliente modificado sin crear un duplicado.";
    }

    private async void Borrar(object sender, EventArgs e)
    {
        if (seleccionado is null) { Estado.Text = "Selecciona primero un cliente."; return; }
        Cliente objetivo = seleccionado;
        if (!await DisplayAlert("Borrar cliente", $"¿Borrar a {objetivo.NombreCompleto}?", "Borrar", "Cancelar")) return;
        DatosLab.Clientes.Remove(objetivo);
        LimpiarFormulario();
        Estado.Text = "Cliente borrado en memoria. Recuerda guardar desde E6.";
    }

    private void Limpiar(object sender, EventArgs e) => LimpiarFormulario();
    private void LimpiarFormulario()
    {
        seleccionado = null; // No dejar una referencia vieja tras deseleccionar.
        Lista.SelectedItem = null;
        Nombre.Text = Apellidos.Text = Ciudad.Text = Correo.Text = "";
        Vip.IsChecked = false;
    }
}
