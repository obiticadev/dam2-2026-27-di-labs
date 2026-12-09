namespace D03_ListaDeSocios
{
    public partial class App : Application
    {
        public App()
        {
            InitializeComponent();
            UserAppTheme = AppTheme.Light;
        }

        protected override Window CreateWindow(IActivationState? activationState)
        {
            var navegacion = new NavigationPage(
                new Pages.ListaDeSocios());

            return new Window(navegacion)
            {
                Title = "Club Deportivo - Socios"
            };
        }
    }
}
