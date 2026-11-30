using Microsoft.Maui.Controls;

namespace TrivialGeografico
{
    public partial class MainPage : ContentPage
    {
        int count = 0;
        public MainPage()
        {
            InitializeComponent();
        }

        private async void OnPaisesClicked(object sender, EventArgs e)
        {
            await Navigation.PushAsync(new PaisesPage());
        }

        private async void OnCapitalesClicked(object sender, EventArgs e)
        {
            await Navigation.PushAsync(new CapitalesPage());
        }
    }
}
