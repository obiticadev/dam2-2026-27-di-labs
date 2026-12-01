namespace Ej5_Diario_de_Bienestar;

public partial class App : Application
{
	public App()
	{
		InitializeComponent();
	}

	protected override Window CreateWindow(IActivationState? activationState)
	{
		return new Window(new AppShell()) { Title = "DiarioBienestar" };
	}
}