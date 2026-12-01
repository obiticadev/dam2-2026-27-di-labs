namespace Autoestudio.Lab;

// E6 · Ejemplo hermano: ejemplos/E6-catalogo-texto.md
// Primero ArchivoTexto en Logica.cs; después esta página llama a esos métodos.
public partial class TextoPage : ContentPage
{
    // TODO E6: private readonly string ruta = Path.Combine(Rutas.Datos, "clientes-lab.txt");

    public TextoPage()
    {
        InitializeComponent();
        Ruta.Text = "E6: aquí debe aparecer la ruta real."; // TODO E6: Ruta.Text = ruta;
    }

    private void Guardar(object sender, EventArgs e)
    {
        // TODO E6 · Cambia a async void.
        // 1 · Si File.Exists(ruta): confirmar sobrescritura con await DisplayAlert → si cancela, return.
        // 2 · try { ArchivoTexto.Guardar(ruta, DatosLab.Clientes); Estado.Text = "Guardados N"; }
        // 3 · catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException)
        //       { Estado.Text = $"No se ha guardado: {ex.Message}"; }
        //    Guardar con 0 clientes es válido: escribe un archivo vacío.
        Estado.Text = "Completa Guardar y ArchivoTexto.Guardar.";
    }

    private void Cargar(object sender, EventArgs e)
    {
        // TODO E6 · Cambia a async void.
        // 1 · Confirmar con DisplayAlert (sustituye la memoria).
        // 2 · try { var resultado = ArchivoTexto.Cargar(ruta);      ← primero a un TEMPORAL
        //          DatosLab.Clientes.Clear(); foreach → Add;        ← solo si la lectura fue bien
        //          Estado: cargados y omitidas }
        // 3 · catch (IOException / InvalidDataException / UnauthorizedAccessException) → la memoria queda intacta.
        Estado.Text = "Completa Cargar; conserva la memoria actual si falla la lectura.";
    }
}
