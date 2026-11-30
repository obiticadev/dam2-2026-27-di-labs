namespace DiarioBienestar
{
    public partial class App : Application
    {
        public App()
        {
            InitializeComponent();
            // Esta es la forma correcta en MAUI. No llanza excepciones en el constructor.
            Application.Current.UserAppTheme = AppTheme.Light; 
            MainPage = new AppShell();
        }
    }
}
