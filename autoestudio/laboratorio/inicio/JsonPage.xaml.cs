namespace Autoestudio.Lab;

// E7 · Ejemplo hermano: ejemplos/E7-lecturas-json.md
// Primero ArchivoJson en Logica.cs (Serializar/Deserializar); después esta página.
public partial class JsonPage : ContentPage
{
    // TODO E7: campos que vas a necesitar
    //   private readonly string ruta = Path.Combine(Rutas.Datos, "registros-lab.json");
    //   private static readonly string Clave = $"autoestudio.registros.{typeof(App).Assembly.GetName().Name}";
    //   private bool archivoBloqueado;   // true tras una carga fallida: impide sobrescribir el archivo dañado

    public JsonPage() { InitializeComponent(); Ruta.Text = "E7: ruta registros-lab.json en AppData."; }

    // Sugerencia: escribe un método privado Reemplazar(List<RegistroDiario>) con Clear + Add + VistaJson.Text,
    // y úsalo desde las dos cargas.

    private void GuardarArchivo(object sender, EventArgs e)
    {
        // TODO E7 · async void.
        // 1 · Si archivoBloqueado → mensaje + return.
        // 2 · Si el archivo existe → confirmar.
        // 3 · try { await ArchivoJson.GuardarAsync(ruta, DatosLab.Registros.ToList()); } catch (IOException ...) { ... }
        Estado.Text = "Completa GuardarArchivo.";
    }

    private void CargarArchivo(object sender, EventArgs e)
    {
        // TODO E7 · async void.
        // 1 · Confirmar.   2 · archivoBloqueado = true;
        // 3 · try { var registros = await ArchivoJson.CargarAsync(ruta); Reemplazar(registros); archivoBloqueado = false; }
        // 4 · catch (JsonException / InvalidDataException / IOException) → mensaje; la memoria no se toca.
        Estado.Text = "Completa CargarArchivo.";
    }

    private void GuardarPreferencias(object sender, EventArgs e)
    {
        // TODO E7 · string json = ArchivoJson.Serializar(DatosLab.Registros.ToList());  → Preferences.Set(Clave, json);
        //           Solo para una muestra pequeña: si json supera ~4000 bytes, avisa y usa el archivo.
        Estado.Text = "Completa GuardarPreferencias; solo una muestra pequeña.";
    }

    private void CargarPreferencias(object sender, EventArgs e)
    {
        // TODO E7 · Preferences.Get(Clave, "[]") → ArchivoJson.Deserializar → Reemplazar. try/catch igual que el archivo.
        Estado.Text = "Completa CargarPreferencias.";
    }
}
