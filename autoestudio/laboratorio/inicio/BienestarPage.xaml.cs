using Autoestudio.Datos;

namespace Autoestudio.Lab;

// E8 · Ejemplo hermano: ejemplos/E8-diario-lectura.md
// Orden recomendado: CambiarActividad/Energia → Anadir → Consultas.EnRango (Logica.cs) → Refrescar → Eliminar → Muestra.
public partial class BienestarPage : ContentPage
{
    public BienestarPage()
    {
        InitializeComponent();
        Desde.Date = DateTime.Today.AddDays(-6);
        Hasta.Date = DateTime.Today;
    }

    protected override void OnAppearing() { base.OnAppearing(); Refrescar(); }

    private void CambiarActividad(object sender, ValueChangedEventArgs e)
    {
        // TODO E8
        // 1 · if (BarraActividad is null || ValorActividad is null) return;   (puede saltar durante InitializeComponent)
        // 2 · ValorActividad.Text = $"{e.NewValue:F1}";
        // 3 · BarraActividad.Progress = e.NewValue / 10.0;   (ProgressBar va de 0 a 1)
    }

    private void CambiarEnergia(object sender, ValueChangedEventArgs e)
    {
        // TODO E8 · Igual que la actividad, solo el label. El evento ya está conectado en XAML: no añadas +=.
    }

    private void Anadir(object sender, EventArgs e)
    {
        // TODO E8 · LEER Nota (obligatoria) → new RegistroDiario { Fecha = Fecha.Date, Nota, Actividad = Actividad.Value, Energia = Energia.Value }
        //           → DatosLab.Registros.Add → vaciar Nota → Refrescar().
        Estado.Text = "Completa Anadir.";
    }

    private void Muestra(object sender, EventArgs e)
    {
        // TODO E8 · async void; confirmar; Clear; dos registros de hoy (actividad 4 y 8, energía 2 y 4);
        //           Desde = Hasta = hoy; Refrescar(). Medias esperadas: 6 y 3.
        Estado.Text = "Completa Muestra. Medias esperadas: 6 y 3.";
    }

    private void Calcular(object sender, EventArgs e) => Refrescar();

    private void Refrescar()
    {
        // TODO E8
        // try {
        //   1 · var visibles = Consultas.EnRango(DatosLab.Registros, Desde.Date, Hasta.Date);
        //   2 · Lista.ItemsSource = visibles;
        //   3 · Si Count == 0 → Promedio "Sin datos", barra a 0, return.   (Average sobre vacío lanza excepción)
        //   4 · Medias con visibles.Average(r => r.Actividad) y Energia → Promedio.Text y BarraMedia.Progress.
        // } catch (ArgumentException ex) → rango inválido: mensaje, lista vacía, barra a 0.
        if (Promedio is not null) Promedio.Text = "Completa Refrescar.";
    }

    private void Eliminar(object sender, SelectionChangedEventArgs e)
    {
        // TODO E8 · async void.
        // 1 · if (e.CurrentSelection.FirstOrDefault() is not RegistroDiario registro) return;
        // 2 · Lista.SelectedItem = null;   3 · confirmar.
        // 4 · Buscar el ORIGINAL por Id en DatosLab.Registros (FirstOrDefault(r => r.Id == registro.Id)) → Remove → Refrescar().
        Estado.Text = "Completa Eliminar.";
    }
}
