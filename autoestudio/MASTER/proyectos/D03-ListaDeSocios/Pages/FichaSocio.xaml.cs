using System.Threading.Tasks;

namespace D03_ListaDeSocios.Pages;

public partial class FichaSocio : ContentPage
{
	public FichaSocio()
	{
		InitializeComponent();
	}

    private async void volver_Clicked(object sender, EventArgs e)
    {
        await Navigation.PopAsync();
    }
}
