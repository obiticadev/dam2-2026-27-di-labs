namespace GestionIncidencias;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void OnGuardarClicked(object? sender, EventArgs e)
    {
        var titulo = TituloEntry.Text?.Trim();
        var descripcion = DescripcionEditor.Text?.Trim();
        var prioridad = PrioridadPicker.SelectedItem as string;

        if (string.IsNullOrEmpty(titulo))
        {
            await DisplayAlert("Falta título", "El título es obligatorio.", "OK");
            return;
        }

        if (string.IsNullOrEmpty(prioridad))
        {
            await DisplayAlert("Falta prioridad", "Selecciona una prioridad.", "OK");
            return;
        }

        await DisplayAlert("Incidencia registrada",
            $"Título: {titulo}\nPrioridad: {prioridad}",
            "OK");
    }
}
