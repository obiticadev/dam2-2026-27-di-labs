using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class BienestarPage : ContentPage
{
    public BienestarPage()
    {
        InitializeComponent();
        Desde.Date = DateTime.Today.AddDays(-6); // Hoy y seis días anteriores = siete fechas.
        Hasta.Date = DateTime.Today;
    }

    protected override void OnAppearing() { base.OnAppearing(); Refrescar(); }

    private void CambiarActividad(object sender, ValueChangedEventArgs e)
    {
        // Los eventos de XAML pueden dispararse durante InitializeComponent.
        if (BarraActividad is null || ValorActividad is null) return;
        BarraActividad.Progress = e.NewValue / 10.0;
        ValorActividad.Text = $"{e.NewValue:F1}";
    }
    private void CambiarEnergia(object sender, ValueChangedEventArgs e)
    { if (ValorEnergia is not null) ValorEnergia.Text = $"{e.NewValue:F0}"; }

    private void Anadir(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(Nota.Text)) { Estado.Text = "Escribe una nota."; return; }
        DatosLab.Registros.Add(new RegistroDiario
        { Fecha = Fecha.Date, Nota = Nota.Text.Trim(), Actividad = Actividad.Value, Energia = Energia.Value });
        Nota.Text = "";
        Refrescar();
        Estado.Text = "Añadido en memoria. E7 permite guardarlo.";
    }

    private async void Muestra(object sender, EventArgs e)
    {
        if (!await DisplayAlert("Muestra ficticia", "¿Sustituir los registros en memoria por dos registros de hoy?", "Sustituir", "Cancelar")) return;
        DatosLab.Registros.Clear();
        DatosLab.Registros.Add(new() { Nota = "Muestra A", Actividad = 4, Energia = 2 });
        DatosLab.Registros.Add(new() { Nota = "Muestra B", Actividad = 8, Energia = 4 });
        Desde.Date = Hasta.Date = DateTime.Today;
        Refrescar();
    }

    private void Calcular(object sender, EventArgs e) => Refrescar();
    private void Refrescar()
    {
        try
        {
            var visibles = Consultas.EnRango(DatosLab.Registros, Desde.Date, Hasta.Date);
            Lista.ItemsSource = visibles;
            if (visibles.Count == 0) { Promedio.Text = "Sin datos"; BarraMedia.Progress = 0; return; }
            double actividad = visibles.Average(r => r.Actividad);
            double energia = visibles.Average(r => r.Energia);
            Promedio.Text = $"Actividad: {actividad:F1} · Energía: {energia:F1}";
            BarraMedia.Progress = actividad / 10.0;
        }
        catch (ArgumentException ex) { Estado.Text = ex.Message; Lista.ItemsSource = null; Promedio.Text = "Rango inválido"; BarraMedia.Progress = 0; }
    }

    private async void Eliminar(object sender, SelectionChangedEventArgs e)
    {
        if (e.CurrentSelection.FirstOrDefault() is not RegistroDiario registro) return;
        Lista.SelectedItem = null;
        if (!await DisplayAlert("Borrar registro", registro.Nota, "Borrar", "Cancelar")) return;
        // Borrar por identidad, no por una referencia procedente de otra deserialización.
        var original = DatosLab.Registros.FirstOrDefault(r => r.Id == registro.Id);
        if (original is not null) DatosLab.Registros.Remove(original);
        Refrescar();
        Estado.Text = "Registro borrado en memoria. Guarda en E7 para persistirlo.";
    }
}
