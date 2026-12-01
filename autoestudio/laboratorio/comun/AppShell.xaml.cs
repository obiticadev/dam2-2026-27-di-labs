using Autoestudio.Lab;

namespace Autoestudio;

public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();
        Routing.RegisterRoute("detalle", typeof(DetallePage));
    }
}
