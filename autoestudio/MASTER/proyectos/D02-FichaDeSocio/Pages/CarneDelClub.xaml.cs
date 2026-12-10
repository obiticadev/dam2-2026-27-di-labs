namespace D02_FichaDeSocio.Pages;

using System.Collections.ObjectModel;
using D02_FichaDeSocio.Modals;

public partial class CarneDelClub : ContentPage
{
    ObservableCollection<Socio> socios = new ObservableCollection<Socio>();
    public CarneDelClub()
    {
        InitializeComponent();
        socios.Add(new Socio("Ana Ruiz", 28));
        start();
    }

    public void start()
    {
        nombre.Text = socios[0].Nombre;
        edad.Text = $"{socios[0].Edad} años";
        tipoDeSocio.Text = $"Socio {(socios[0].esVIP == false ? "normal" : "VIP")}";
        acceso.Text = $"Acceso a la sala {(socios[0].esVIP == false ? "de entrenamiento" : " y reserva preferente de pista")}";
        carta.Style = socios[0].esVIP ? (Style)Resources["FichaVIP"] : (Style)Resources["FichaBase"];
    }

    private void ActivarVIP_Clicked(object sender, EventArgs e)
    {
        socios[0].esVIP = !socios[0].esVIP;
        start();
    }

    private void BloquearEdicion_Clicked(object sender, EventArgs e)
    {
        nombreDelCarne.IsEnabled = !nombreDelCarne.IsEnabled;
        aplicarCambios.IsEnabled = nombreDelCarne.IsEnabled;
    }

    private void aplicarCambios_Clicked(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(nombreDelCarne.Text))
        {
            mensajeErrorNombreDelCarne.IsVisible = true;
            return;
        }
        mensajeErrorNombreDelCarne.IsVisible = false;

        socios[0].Nombre = nombreDelCarne.Text.Trim();
        start();

    }

    private void cambiarColor_Clicked(object sender, EventArgs e)
    {
        var app = Application.Current;

        if (app == null)
            return;

        Color actual = (Color)app.Resources["ColorClub"];

        app.Resources["ColorClub"] =
            actual.Equals(Color.FromArgb("#512BD4"))
                ? Color.FromArgb("#006B5E")
                : Color.FromArgb("#512BD4");
    }

    private void colorSistema_Clicked(object sender, EventArgs e)
    {
        var app = Application.Current;
        if (app == null)
        {
            return;
        }

        app.UserAppTheme = app.UserAppTheme == AppTheme.Light ? AppTheme.Dark : AppTheme.Light;
    }
}
