using System;

namespace TrivialGeografico;

public partial class CapitalesPage : ContentPage
{
    private string[] Capitales;
    private string[] Paises;
    private List<int> indicesUsados;
    private Random random;
    private int aciertos;
    private int fallos;
    private int preguntasRespondidas;

    public CapitalesPage()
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
        List<string> opciones = GenerarOpcionesPaises(indice);

        PreguntaLabel.Text = $"¿De qué país es la capital {Capitales[indice]}?";
        Opcion1.Text = opciones[0];
        Opcion2.Text = opciones[1];
        Opcion3.Text = opciones[2];
        Opcion4.Text = opciones[3];

        // Habilitar las opciones para la nueva pregunta
        HabilitarOpciones(true);

        // Deshabilitar el botón "Siguiente" hasta que se haya respondido
        BotonSiguiente.IsEnabled = false;
    }

    private int ObtenerIndiceAleatorio()
    {
        int indice;
        do
        {
            indice = random.Next(0, Capitales.Length);
        } while (indicesUsados.Contains(indice));

        indicesUsados.Add(indice);
        return indice;
    }

    private List<string> GenerarOpcionesPaises(int indiceCorrecto)
    {
        List<string> opciones = new List<string> { Paises[indiceCorrecto] };

        while (opciones.Count < 4)
        {
            int indiceAleatorio = random.Next(0, Paises.Length);
            if (indiceAleatorio != indiceCorrecto && !opciones.Contains(Paises[indiceAleatorio]))
            {
                opciones.Add(Paises[indiceAleatorio]);
            }
        }

        opciones.Sort(); // Ordenar las opciones alfabéticamente
        return opciones;
    }

    private void OnOpcionClicked(object sender, EventArgs e)
    {
        // Deshabilitar las opciones una vez que el usuario ha hecho su selección
        HabilitarOpciones(false);

        Button boton = (Button)sender;
        string respuestaSeleccionada = boton.Text;
        int indiceCorrecto = indicesUsados[indicesUsados.Count - 1];

        if (respuestaSeleccionada == Paises[indiceCorrecto])
        {
            DisplayAlert("Correcto", "¡Has acertado!, pulsa Siguiente capital para continuar.", "OK");
            aciertos++;
        }
        else
        {
            DisplayAlert("Incorrecto", $"El país correcto es {Paises[indiceCorrecto]}, pulsa Siguiente capital para continuar.", "OK");
            fallos++;
        }

        preguntasRespondidas++;

        // Habilitar el botón "Siguiente" después de que se ha respondido
        BotonSiguiente.IsEnabled = true;
    }

    private void OnSiguienteClicked(object sender, EventArgs e)
    {
        MostrarNuevaPregunta();
    }

    // Método para habilitar o deshabilitar los botones de opciones
    private void HabilitarOpciones(bool habilitar)
    {
        Opcion1.IsEnabled = habilitar;
        Opcion2.IsEnabled = habilitar;
        Opcion3.IsEnabled = habilitar;
        Opcion4.IsEnabled = habilitar;
    }

}