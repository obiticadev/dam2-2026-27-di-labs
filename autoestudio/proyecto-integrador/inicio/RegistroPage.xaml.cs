namespace Autoestudio.Integrador;

// Etapa 35–55. Reutiliza E8 (Slider/Stepper/ProgressBar) + E1 (leer y construir).
// Novedad: el Picker contiene objetos Cliente (ItemDisplayBinding ya está en la vista).
public partial class RegistroPage : ContentPage
{
    public RegistroPage() => InitializeComponent();

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // TODO · async void + await Sesion.EjecutarAsync(Estado, () => { …; return Task.CompletedTask; }):
        // 1 · Guid? anterior = (ClienteElegido.SelectedItem as Cliente)?.Id;   (conservar la elección al volver)
        // 2 · ClienteElegido.ItemsSource = Sesion.Almacen.Clientes;
        // 3 · ClienteElegido.SelectedItem = Sesion.Almacen.Clientes.FirstOrDefault(c => c.Id == anterior);
        // 4 · GuardarBoton.IsEnabled = Sesion.Almacen.Clientes.Count > 0;  y un mensaje si no hay clientes.
        //     (añade using Autoestudio.Datos;)
    }

    private void CambiarActividad(object sender, ValueChangedEventArgs e)
    {
        // TODO · Igual que E8: protección null → ValorActividad.Text y BarraActividad.Progress = e.NewValue / 10.0.
    }

    private void CambiarEnergia(object sender, ValueChangedEventArgs e) { /* TODO · ValorEnergia.Text con {e.NewValue:F0}. */ }

    private void Guardar(object sender, EventArgs e)
    {
        // TODO · async void + EjecutarAsync:
        // 1 · if (ClienteElegido.SelectedItem is not Cliente cliente) { mensaje; return; }
        // 2 · var propuesta = Sesion.Almacen.Propuesta();
        // 3 · propuesta.Registros.Add(new RegistroDiario { ClienteId = cliente.Id, Fecha = Fecha.Date,
        //         Nota = Nota.Text?.Trim() ?? "", Actividad = Actividad.Value, Energia = Energia.Value });
        // 4 · await Sesion.Almacen.GuardarAsync(propuesta);   (Validar rechaza la nota vacía)
        // 5 · Nota.Text = ""; mensaje de éxito SOLO después del await.
        Estado.Text = "Completa Guardar; no confirmes éxito antes de escribir.";
    }
}
