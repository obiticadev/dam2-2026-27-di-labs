// Dobles mínimos de los controles MAUI que usan los fragmentos.
using System.Reflection;
public class Label { public string Text { get; set; } = ""; }
public class Button { public string Text { get; set; } = ""; public bool IsEnabled { get; set; } = true; public bool IsVisible { get; set; } = true; }

public partial class MainPage
{
    public Label display = new() { Text = "0" };
    void Llamar(string metodo, string texto) =>
        GetType().GetMethod(metodo, BindingFlags.NonPublic | BindingFlags.Instance)!
            .Invoke(this, new object[] { new Button { Text = texto }, EventArgs.Empty });
    // Pulsa una secuencia separada por espacios: "7 M+ C 5 + MR ="
    public string Pulsar(string teclas)
    {
        foreach (string t in teclas.Split(' '))
            Llamar(t switch
            {
                "+" or "-" or "*" or "/" => "OnOperadorClicked",
                "=" => "OnIgualClicked",
                "C" => "OnLimpiarClicked",
                "M+" or "M-" or "MR" or "MC" => "OnMemoriaClicked",
                _ => "OnNumeroClicked"
            }, t);
        return display.Text;
    }
}

public static class DatosPaisesCapitales
{
    public static string[] Paises = Array.Empty<string>();
    public static string[] Capitales = Array.Empty<string>();
}

public partial class CapitalesPage
{
    public Label PreguntaLabel = new();
    public Button Opcion1 = new(), Opcion2 = new(), Opcion3 = new(), Opcion4 = new(), BotonSiguiente = new(), BotonReiniciar = new();
    public List<string> Alertas = new();
    void InitializeComponent() { }
    Task DisplayAlert(string titulo, string mensaje, string boton) { Alertas.Add(titulo + ": " + mensaje); return Task.CompletedTask; }
    public Button[] Botones => new[] { Opcion1, Opcion2, Opcion3, Opcion4 };
    public int Actual => actual;
    public int Aciertos => aciertos;
    public int Fallos => fallos;
    public int Respondidas => respondidas;
    public int Pendientes => pendientes.Count;
    public string Correcta => Paises[actual];
    public void Elegir(Button b) => OnOpcionClicked(b, EventArgs.Empty);
    public void Siguiente() => OnSiguienteClicked(this, EventArgs.Empty);
    public void Reiniciar() => OnReiniciarClicked(this, EventArgs.Empty);
}

public class Cliente { public string Correo { get; set; } = ""; public string Nombre { get; set; } = ""; public string Apellidos { get; set; } = ""; }
