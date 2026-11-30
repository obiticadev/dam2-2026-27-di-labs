namespace BibliotecaRF6
{
    public partial class AppShell : Shell
    {
        public AppShell()
        {
            InitializeComponent();

            // Establecer el color del TabBar
            Shell.SetTabBarBackgroundColor(this, Color.FromArgb("#D2B48C")); // Color de fondo del TabBar
            Shell.SetTabBarTitleColor(this, Colors.White); // Color del texto del TabBar
            Shell.SetTitleColor(this, Colors.White); // Color del texto de la barra de título
        }
    }
}
