namespace TiendaApp;

public partial class PaginaPrincipal : ContentPage
{
	public PaginaPrincipal()
	{
		InitializeComponent();
		IniciarTemporizador();
    }

    private bool _actualizando;

    private async void IniciarTemporizador()
    {
        _actualizando = true; // Iniciar actualización
        while (_actualizando)
        {
            EtiquetaFechaHora.Text = DateTime.Now.ToString("dd/MM/yyyy HH:mm:ss");
            await Task.Delay(1000);
        }
    }

    protected override void OnDisappearing()
    {
        base.OnDisappearing();
        _actualizando = false; // Detener actualización
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        IniciarTemporizador(); // Reiniciar actualización
    }

}