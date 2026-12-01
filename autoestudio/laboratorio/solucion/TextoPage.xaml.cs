namespace Autoestudio.Lab;

public partial class TextoPage : ContentPage
{
    private readonly string ruta = Path.Combine(Rutas.Datos, "clientes-lab.txt");
    private bool cargaConOmisiones;
    public TextoPage()
    {
        InitializeComponent();
        Ruta.Text = ruta;
    }

    private async void Guardar(object sender, EventArgs e)
    {
        // Evita destruir datos antiguos sin haberlos cargado o revisado primero.
        if (File.Exists(ruta) && !await DisplayAlert("Sobrescribir archivo",
            cargaConOmisiones ? "La carga omitió líneas. Conserva una copia del archivo antes de continuar. ¿Sobrescribir igualmente?"
                : "Se guardarán los clientes que ves en E3, sustituyendo el archivo existente. ¿Continuar?", "Guardar", "Cancelar")) return;
        try
        {
            ArchivoTexto.Guardar(ruta, DatosLab.Clientes);
            Estado.Text = $"Guardados {DatosLab.Clientes.Count} clientes. También se guarda el vacío.";
            cargaConOmisiones = false;
        }
        catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException)
        { Estado.Text = $"No se ha guardado: {ex.Message}"; }
    }

    private async void Cargar(object sender, EventArgs e)
    {
        if (!await DisplayAlert("Cargar", "Se sustituirán los clientes en memoria. ¿Continuar?", "Cargar", "Cancelar")) return;
        try
        {
            // Leer antes de Clear: si falla el acceso, la memoria permanece intacta.
            var resultado = ArchivoTexto.Cargar(ruta);
            DatosLab.Clientes.Clear();
            foreach (var cliente in resultado.Clientes) DatosLab.Clientes.Add(cliente);
            cargaConOmisiones = resultado.Omitidas > 0;
            Estado.Text = $"Cargados {resultado.Clientes.Count}; líneas omitidas: {resultado.Omitidas}."
                + (File.Exists(ruta) ? "" : " El archivo aún no existe.");
        }
        catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException)
        { Estado.Text = $"No se ha cargado; conserva la memoria actual: {ex.Message}"; }
    }
}
