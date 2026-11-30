namespace TrivialGeografico;

public partial class PaisesPage : ContentPage
{
    private string[] Capitales;
    private string[] Paises;
    private List<int> indicesUsados;
    private Random random;
    private int aciertos;
    private int fallos;
    private int preguntasRespondidas;

    public PaisesPage()
    {
        InitializeComponent();
        InicializarDatos();
        indicesUsados = new List<int>();
        random = new Random();
        aciertos = 0;
        fallos = 0;
        preguntasRespondidas = 0;
        MostrarNuevaPregunta();
    }

    private void InicializarDatos()
    {
        Capitales = DatosPaisesCapitales.Capitales;
        Paises = DatosPaisesCapitales.Paises;
    }

    private void MostrarNuevaPregunta()
    {
        if (preguntasRespondidas >= 10)
        {
            DisplayAlert("Juego terminado", $"Aciertos: {aciertos}, Fallos: {fallos}", "OK");
            return;
        }

        int indice = ObtenerIndiceAleatorio();
        List<string> opciones = GenerarOpcionesCapitales(indice);

        PreguntaLabel.Text = $"¿Cuál es la capital de {Paises[indice]}?";
        Opcion1.Text = opciones[0];
        Opcion2.Text = opciones[1];
        Opcion3.Text = opciones[2];
        Opcion4.Text = opciones[3];

        // Habilitar los botones de opciones para una nueva pregunta
        HabilitarOpciones(true);

        // Deshabilitar el botón "Siguiente" hasta que se haya respondido
        BotonSiguiente.IsEnabled = false;
    }

    private int ObtenerIndiceAleatorio()
    {
        int indice;

        do
        {
            indice = random.Next(0, Paises.Length);
        } while (indicesUsados.Contains(indice));

        indicesUsados.Add(indice);
        return indice;
    }

    private List<string> GenerarOpcionesCapitales(int indiceCorrecto)
    {
        List<string> opciones = new List<string> { Capitales[indiceCorrecto] };

        while (opciones.Count < 4)
        {
            int indiceAleatorio = random.Next(0, Capitales.Length);

            if (indiceAleatorio != indiceCorrecto && !opciones.Contains(Capitales[indiceAleatorio]))
            {
                opciones.Add(Capitales[indiceAleatorio]);
            }
        }
        opciones.Sort(); // Ordenar las opciones alfabéticamente
        return opciones;
    }

    private void OnOpcionClicked(object sender, EventArgs e)
    {
        // Deshabilitar los botones de las opciones después de que se haga clic
        HabilitarOpciones(false);

        Button boton = (Button)sender;
        string respuestaSeleccionada = boton.Text;
        int indiceCorrecto = indicesUsados[indicesUsados.Count - 1];

        if (respuestaSeleccionada == Capitales[indiceCorrecto])
        {
            DisplayAlert("Correcto", "¡Has acertado!, pulsa Siguiente país para continuar", "OK");
            aciertos++;
        }
        else
        {
            DisplayAlert("Incorrecto", $"La capital correcta es {Capitales[indiceCorrecto]}, pulsa Siguiente país para continuar", "OK");
            fallos++;
        }

        preguntasRespondidas++;

        // Habilitar el botón "Siguiente" después de responder
        BotonSiguiente.IsEnabled = true;
    }

    private void OnSiguienteClicked(object sender, EventArgs e)
    {
        MostrarNuevaPregunta();
    }

    // Método para habilitar o deshabilitar los botones de las opciones
    private void HabilitarOpciones(bool habilitar)
    {
        Opcion1.IsEnabled = habilitar;
        Opcion2.IsEnabled = habilitar;
        Opcion3.IsEnabled = habilitar;
        Opcion4.IsEnabled = habilitar;
    }
}
