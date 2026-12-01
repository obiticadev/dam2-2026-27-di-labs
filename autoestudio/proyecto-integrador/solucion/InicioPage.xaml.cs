namespace Autoestudio.Integrador;

public partial class InicioPage : ContentPage
{
    public InicioPage() { InitializeComponent(); Ruta.Text = Sesion.Almacen.Ruta; }
    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await Sesion.EjecutarAsync(Estado, () =>
        {
            Resumen.Text = $"{Sesion.Almacen.Clientes.Count} clientes · {Sesion.Almacen.Registros.Count} registros";
            Estado.Text = "Datos cargados. Usa el menú o los accesos para comenzar.";
            return Task.CompletedTask;
        });
    }
    private async void IrClientes(object sender, EventArgs e) => await Shell.Current.GoToAsync("//clientes");
    private async void IrRegistro(object sender, EventArgs e) => await Shell.Current.GoToAsync("//registro");
}
