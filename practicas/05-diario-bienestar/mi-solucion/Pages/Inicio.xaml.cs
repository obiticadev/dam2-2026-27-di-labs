namespace Ej5_Diario_de_Bienestar.Pages;

public partial class Inicio : ContentPage
{
    public Inicio()
    {
        InitializeComponent();

        labelSaludo.Text = $"¡Bienvenido, {Environment.UserName}!";
    }
}
