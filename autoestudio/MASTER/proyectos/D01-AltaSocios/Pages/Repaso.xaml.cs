using D01_AltaSocios.Models;
using System.Collections.ObjectModel;

namespace D01_AltaSocios.Pages;

public partial class Repaso : ContentPage
{
	public Repaso()
	{
		InitializeComponent();
        ObservableCollection<TablaMultiplicar> tablas = new ObservableCollection<TablaMultiplicar>();

        for(int numero = 1; numero <= 20; numero++)
        {
            tablas.Add(new TablaMultiplicar(numero));
        }
        operaciones.ItemsSource = tablas;
	}


}
