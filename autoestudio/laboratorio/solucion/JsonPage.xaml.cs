using System.Text.Json;
using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class JsonPage : ContentPage
{
    private readonly string ruta = Path.Combine(Rutas.Datos, "registros-lab.json");
    private static readonly string Clave = $"autoestudio.registros.{typeof(App).Assembly.GetName().Name}";
    private bool archivoBloqueado;
    private bool preferenciasBloqueadas;
    private bool ocupado;
    public JsonPage()
    {
        InitializeComponent();
        Ruta.Text = ruta;
    }

    private async Task Ejecutar(Func<Task> accion)
    {
        if (ocupado) return;
        ocupado = true;
        try { await accion(); }
        catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException or JsonException or ArgumentException)
        { Estado.Text = $"Operación fallida; no se ha sustituido la colección: {ex.Message}"; }
        finally { ocupado = false; }
    }

    private void Reemplazar(List<RegistroDiario> registros)
    {
        DatosLab.Registros.Clear();
        foreach (var registro in registros) DatosLab.Registros.Add(registro);
        VistaJson.Text = ArchivoJson.Serializar(registros);
        Estado.Text = $"Recuperados {registros.Count} registros. Ve a E8 para consultarlos.";
    }

    private async void GuardarArchivo(object sender, EventArgs e) => await Ejecutar(async () =>
    {
        if (archivoBloqueado) { Estado.Text = "Archivo bloqueado tras una carga fallida: corrígelo y vuelve a cargar."; return; }
        if (File.Exists(ruta) && !await DisplayAlert("Guardar", "¿Sustituir el JSON existente con los registros en memoria?", "Guardar", "Cancelar")) return;
        await ArchivoJson.GuardarAsync(ruta, DatosLab.Registros.ToList());
        VistaJson.Text = ArchivoJson.Serializar(DatosLab.Registros.ToList());
        Estado.Text = "JSON guardado en archivo.";
    });

    private async void CargarArchivo(object sender, EventArgs e) => await Ejecutar(async () =>
    {
        if (!await DisplayAlert("Cargar", "¿Sustituir los registros en memoria por el archivo?", "Cargar", "Cancelar")) return;
        archivoBloqueado = true; // Solo se desbloquea con una carga completa válida.
        var registros = await ArchivoJson.CargarAsync(ruta);
        Reemplazar(registros);
        archivoBloqueado = false;
    });

    private async void GuardarPreferencias(object sender, EventArgs e) => await Ejecutar(async () =>
    {
        if (preferenciasBloqueadas) { Estado.Text = "Preferences bloqueadas: corrige o retira la clave dañada y vuelve a cargar."; return; }
        if (Preferences.ContainsKey(Clave) && !await DisplayAlert("Guardar", "¿Sustituir la copia de Preferences?", "Guardar", "Cancelar")) return;
        string json = ArchivoJson.Serializar(DatosLab.Registros.ToList());
        // Límite deliberadamente conservador para esta demostración de datos pequeños.
        if (System.Text.Encoding.UTF8.GetByteCount(json) > 4000)
        { Estado.Text = "Muestra demasiado grande para esta práctica de Preferences. Usa el archivo."; return; }
        Preferences.Set(Clave, json);
        VistaJson.Text = json;
        Estado.Text = "JSON guardado en Preferences; no se ha modificado el archivo.";
    });

    private async void CargarPreferencias(object sender, EventArgs e) => await Ejecutar(async () =>
    {
        if (!await DisplayAlert("Cargar", "¿Sustituir los registros en memoria por Preferences?", "Cargar", "Cancelar")) return;
        preferenciasBloqueadas = true;
        Reemplazar(ArchivoJson.Deserializar(Preferences.Get(Clave, "[]")));
        preferenciasBloqueadas = false;
    });
}
