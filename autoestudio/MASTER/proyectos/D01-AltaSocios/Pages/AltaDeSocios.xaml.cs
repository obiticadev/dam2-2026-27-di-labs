namespace D01_AltaSocios.Pages;
using D01_AltaSocios.Models;
using System.Threading.Tasks;

public partial class AltaDeSocios : ContentPage
{
    private readonly List<Socio> socios = new List<Socio>();
    
	public AltaDeSocios()
	{
		InitializeComponent();
        limpiar.Clicked += Limpiar_Clicked;
	}

    private void Limpiar_Clicked(object? sender, EventArgs e)
    {
        nombre.Text = string.Empty;
        edad.Text = string.Empty;
        mensajeError.IsVisible = false;
        nombre.Focus();
    }
    private async void darDeAlta_Clicked(object sender, EventArgs e)
    {
        await IntentarAltaAsync();
    }
    private async Task IntentarAltaAsync()
    {
        if (!darDeAlta.IsEnabled)
        {
            return;
        }
        if (string.IsNullOrWhiteSpace(nombre.Text))
        {
            mensajeError.Text = "Escribe el nombre del socio";
            mensajeError.IsVisible = true;
            return;
        }
        if (!int.TryParse(edad.Text, out int edadSocio))
        {
            mensajeError.Text = "La edad debe ser un número entero";
            mensajeError.IsVisible = true;
            return;
        } else if (edadSocio < 16 || edadSocio > 99)
        {
            mensajeError.Text = "La edad debe estar entre 16 y 99 años";
            mensajeError.IsVisible = true;
            return;
        }
        string nombreSocio = nombre.Text.Trim();

        foreach (Socio socio in socios)
        {
            if (string.Equals(socio.Nombre, nombreSocio, StringComparison.OrdinalIgnoreCase))
            {
                mensajeError.Text = "Ese socio ya está dado de alta";
                mensajeError.IsVisible = true;
                return;
            }
        }
            mensajeError.IsVisible = false;

        

        darDeAlta.IsEnabled = false;

        try
        {
            bool confirmado = await DisplayAlert(
                "Confirmar alta",
                $"Nombre: {nombreSocio}\nEdad: {edadSocio}",
                "Sí, dar de alta",
                "Cancelar");

            if (!confirmado)
            {
                return;
            }

            Socio nuevoSocio = new Socio(nombreSocio, edadSocio);
            socios.Add(nuevoSocio);

            totalAltas.Text = $"Altas de esta sesión: {socios.Count}";
            ultimoSocio.Text = $"Último socio: {nuevoSocio.Nombre}, {nuevoSocio.Edad}";

        }
        finally
        {
            darDeAlta.IsEnabled = true;
        }

    }


    private void nombre_TextChanged(object sender, TextChangedEventArgs e)
    {
        int cantidad = e.NewTextValue?.Length ?? 0;
        numCaracteres.Text = $"{cantidad} / 40 caracteres";
        
    }

    private void nombre_Completed(object sender, EventArgs e)
    {
        edad.Focus();
    }

    private async void edad_Completed(object sender, EventArgs e)
    {
        await IntentarAltaAsync();
    }
}
