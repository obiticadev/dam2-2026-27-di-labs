using D03_ListaDeSocios.Clases;
using System.Collections.ObjectModel;
using System.Threading.Tasks;

namespace D03_ListaDeSocios.Pages;

public partial class ListaDeSocios : ContentPage
{
    private ObservableCollection<Socio> listaSocios = new ObservableCollection<Socio>();
    private Socio? socioSeleciconado;
	public ListaDeSocios()
	{
		InitializeComponent();
        listaDinamica.ItemsSource = listaSocios;
	}

    private void nuevoSocio_Clicked(object sender, EventArgs e)
    {

    }

    private void cargarEjemplos_Clicked(object sender, EventArgs e)
    {
        if (listaSocios.Count > 0)
        {
            return;   
        }

        listaSocios.Add(new Socio("Paco", 26));
        listaSocios.Add(new Socio("Lucía", 24) { EsVIP = true });
    }

    private async void abrirFicha_Clicked(object sender, EventArgs e)
    {
        if (socioSeleciconado == null)
        {
            return;
        }

        var ficha = new FichaSocio();
        ficha.BindingContext = socioSeleciconado;

        await Navigation.PushAsync(ficha);
    }

    private void editarSeleccionado_Clicked(object sender, EventArgs e)
    {

    }

    private void borrarSeleccionado_Clicked(object sender, EventArgs e)
    {

    }

    private void listaDinamica_SelectionChanged(object sender, SelectionChangedEventArgs e)
    {
        socioSeleciconado = e.CurrentSelection.FirstOrDefault() as Socio;

        seleccion.Text = socioSeleciconado == null ? "Ningún socio selecionado." : $"Seleccionado: {socioSeleciconado.Nombre}";
        bool haySeleccion = socioSeleciconado != null;

        abrirFicha.IsEnabled = true;
        editarSeleccionado.IsEnabled = true;
        borrarSeleccionado.IsEnabled = true;
    }
}
