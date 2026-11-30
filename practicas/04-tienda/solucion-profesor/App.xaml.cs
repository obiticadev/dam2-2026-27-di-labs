namespace TiendaApp
{
    public partial class App : Application
    {
        // Instancia del servicio de clientes como una propiedad estática
        public static ServicioClientes ServicioClientes { get; private set; }
        public App()
        {
            InitializeComponent();
            ServicioClientes = new ServicioClientes();

            MainPage = new AppShell();
        }
    }
}
