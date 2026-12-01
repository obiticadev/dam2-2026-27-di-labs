namespace Autoestudio.Integrador;

// Etapa 55–75 (navegación). Reutiliza E9: OnAppearing + rutas absolutas del Shell.
public partial class InicioPage : ContentPage
{
    public InicioPage() { InitializeComponent(); Ruta.Text = Sesion.Almacen.Ruta; }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // TODO · Cambia a protected override async void OnAppearing()
        // await Sesion.EjecutarAsync(Estado, () =>
        // {
        //     Resumen.Text = $"{Sesion.Almacen.Clientes.Count} clientes · {Sesion.Almacen.Registros.Count} registros";
        //     return Task.CompletedTask;
        // });
        // EjecutarAsync ya carga el archivo la primera vez y muestra los errores en Estado.
        Resumen.Text = "Integrador pendiente: completa la carga y los eventos.";
    }

    // TODO · async void + await Shell.Current.GoToAsync("//clientes")  (rutas en comun/AppShell.xaml)
    private void IrClientes(object sender, EventArgs e) { }

    // TODO · async void + await Shell.Current.GoToAsync("//registro")
    private void IrRegistro(object sender, EventArgs e) { }
}
