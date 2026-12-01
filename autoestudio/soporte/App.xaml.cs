using Microsoft.Maui.ApplicationModel;

namespace Autoestudio;

public partial class App : Application
{
    public App()
    {
        InitializeComponent();
        UserAppTheme = AppTheme.Light;
    }

    protected override Window CreateWindow(IActivationState? activationState) =>
        new(new AppShell()) { Width = 1180, Height = 820, MinimumWidth = 900, MinimumHeight = 650 };
}
