using Registro = Ej5_Diario_de_Bienestar.Models.RegistroDiario;
using Ej5_Diario_de_Bienestar.Services;

namespace Ej5_Diario_de_Bienestar.Pages;

public partial class Estadisticas : ContentPage
{
    private List<Registro> registros = new();

    public Estadisticas()
    {
        InitializeComponent();
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
    }

    private async void OnCalcularClicked(object? sender, EventArgs e)
    {
    }

    private void Calcular()
    {
    }
}
