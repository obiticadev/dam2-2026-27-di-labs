using Autoestudio.Datos;

namespace Autoestudio.Integrador;

public partial class RegistroPage : ContentPage
{
    public RegistroPage() => InitializeComponent();
    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await Sesion.EjecutarAsync(Estado, () =>
        {
            Guid? anterior = (ClienteElegido.SelectedItem as Cliente)?.Id;
            ClienteElegido.ItemsSource = Sesion.Almacen.Clientes;
            ClienteElegido.SelectedItem = Sesion.Almacen.Clientes.FirstOrDefault(c => c.Id == anterior);
            GuardarBoton.IsEnabled = Sesion.Almacen.Clientes.Count > 0;
            Estado.Text = GuardarBoton.IsEnabled ? "Elige un cliente y completa la nota." : "Primero crea un cliente.";
            return Task.CompletedTask;
        });
    }
    private void CambiarActividad(object sender, ValueChangedEventArgs e)
    {
        if (BarraActividad is null || ValorActividad is null) return;
        BarraActividad.Progress = e.NewValue / 10.0; ValorActividad.Text = $"{e.NewValue:F1}";
    }
    private void CambiarEnergia(object sender, ValueChangedEventArgs e)
    { if (ValorEnergia is not null) ValorEnergia.Text = $"{e.NewValue:F0}"; }
    private async void Guardar(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
    {
        if (ClienteElegido.SelectedItem is not Cliente cliente) { Estado.Text = "Selecciona un cliente."; return; }
        GuardarBoton.IsEnabled = false;
        try
        {
            var propuesta = Sesion.Almacen.Propuesta();
            propuesta.Registros.Add(new RegistroDiario
            {
                ClienteId = cliente.Id, Fecha = Fecha.Date, Nota = Nota.Text?.Trim() ?? "",
                Actividad = Actividad.Value, Energia = Energia.Value
            });
            await Sesion.Almacen.GuardarAsync(propuesta);
            Nota.Text = ""; Estado.Text = "Atención guardada. Ya aparece en Historial.";
        }
        finally { GuardarBoton.IsEnabled = Sesion.Almacen.Clientes.Count > 0; }
    });
}
