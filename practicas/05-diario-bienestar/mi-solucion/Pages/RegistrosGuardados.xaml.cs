using Registro = Ej5_Diario_de_Bienestar.Models.RegistroDiario;
using Ej5_Diario_de_Bienestar.Services;

namespace Ej5_Diario_de_Bienestar.Pages;

public partial class RegistrosGuardados : ContentPage
{
    private List<Registro> registros = new();

    public RegistrosGuardados()
    {
        InitializeComponent();
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        CargarLista();
    }

    private void CargarLista()
    {
    }

    private async void OnEliminarClicked(object? sender, EventArgs e)
    {
    }
}
