using Registro = Ej5_Diario_de_Bienestar.Models.RegistroDiario;
using Ej5_Diario_de_Bienestar.Services;

namespace Ej5_Diario_de_Bienestar.Pages;

public partial class RegistroDiario : ContentPage
{
    public RegistroDiario()
    {
        InitializeComponent();
        LimpiarFormulario();
    }

    private void OnActividadCambiada(object? sender, ValueChangedEventArgs e)
    {
    }

    private void OnEnergiaCambiada(object? sender, ValueChangedEventArgs e)
    {
    }

    private async void OnGuardarClicked(object? sender, EventArgs e)
    {
    }

    private void LimpiarFormulario()
    {
    }
}
