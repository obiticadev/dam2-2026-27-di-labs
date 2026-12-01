using Autoestudio.Datos;

namespace Autoestudio.Integrador;

public partial class ClientesPage : ContentPage
{
    private Cliente? seleccionado;
    public ClientesPage()
    {
        InitializeComponent();
        Lista.ItemsSource = Sesion.Almacen.Clientes;
    }
    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await Sesion.EjecutarAsync(Estado, () => { LimpiarFormulario(); return Task.CompletedTask; });
    }
    private Cliente Leer(Guid? id = null)
    {
        // La validación común del almacén rechaza obligatorios y correos duplicados.
        return new Cliente
        {
            Id = id ?? Guid.NewGuid(), Nombre = Nombre.Text?.Trim() ?? "", Apellidos = Apellidos.Text?.Trim() ?? "",
            Correo = Correo.Text?.Trim() ?? "", Ciudad = Ciudad.Text?.Trim() ?? "", Vip = Vip.IsChecked,
            Comentarios = seleccionado?.Comentarios ?? ""
        };
    }
    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
        BotonModificar.IsEnabled = BotonBorrar.IsEnabled = seleccionado is not null;
        if (seleccionado is null) return;
        Nombre.Text = seleccionado.Nombre; Apellidos.Text = seleccionado.Apellidos;
        Ciudad.Text = seleccionado.Ciudad; Correo.Text = seleccionado.Correo; Vip.IsChecked = seleccionado.Vip;
    }
    private async void Anadir(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
    {
        var propuesta = Sesion.Almacen.Propuesta();
        propuesta.Clientes.Add(Leer());
        await Sesion.Almacen.GuardarAsync(propuesta);
        LimpiarFormulario(); Estado.Text = "Cliente añadido y guardado.";
    });
    private async void Modificar(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
    {
        if (seleccionado is null) { Estado.Text = "Selecciona un cliente."; return; }
        var propuesta = Sesion.Almacen.Propuesta();
        int indice = propuesta.Clientes.FindIndex(c => c.Id == seleccionado.Id);
        if (indice < 0) { LimpiarFormulario(); Estado.Text = "Selección caducada. Selecciona de nuevo."; return; }
        propuesta.Clientes[indice] = Leer(seleccionado.Id);
        await Sesion.Almacen.GuardarAsync(propuesta);
        LimpiarFormulario(); Estado.Text = "Cliente modificado y guardado; su Id no cambia.";
    });
    private async void Borrar(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
    {
        if (seleccionado is null) return;
        Cliente objetivo = seleccionado;
        if (Sesion.Almacen.Registros.Any(r => r.ClienteId == objetivo.Id))
        { Estado.Text = "Este cliente tiene registros asociados. Borra primero esos registros."; return; }
        if (!await DisplayAlert("Borrar cliente", objetivo.NombreCompleto, "Borrar", "Cancelar")) return;
        var propuesta = Sesion.Almacen.Propuesta();
        propuesta.Clientes.RemoveAll(c => c.Id == objetivo.Id);
        await Sesion.Almacen.GuardarAsync(propuesta);
        LimpiarFormulario(); Estado.Text = "Cliente borrado y archivo actualizado, incluso si ya no quedan clientes.";
    });
    private void Limpiar(object sender, EventArgs e) => LimpiarFormulario();
    private void LimpiarFormulario()
    {
        seleccionado = null; Lista.SelectedItem = null;
        Nombre.Text = Apellidos.Text = Ciudad.Text = Correo.Text = ""; Vip.IsChecked = false;
        BotonModificar.IsEnabled = BotonBorrar.IsEnabled = false;
    }
}
