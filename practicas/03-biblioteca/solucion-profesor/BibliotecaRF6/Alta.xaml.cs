namespace BibliotecaRF6;

public partial class Alta : ContentPage
{
    SortedDictionary<string, Libro> biblioteca = new SortedDictionary<string, Libro>();

    public Alta()
	{
		InitializeComponent();
	}

    private void Guardar_Clicked(object sender, EventArgs e)
    {
        string tituloLibro = titulo.Text;
        string autorLibro = autor.Text;
        string editorialLibro = editorial.Text;

        if (string.IsNullOrEmpty(tituloLibro) || string.IsNullOrEmpty(autorLibro) || string.IsNullOrEmpty(editorialLibro) || rutaImagenPortada == null)
        {
            DisplayAlert("Error", "Por favor, completa todos los campos y selecciona una imagen.", "OK");
            return;
        }

        if (!Biblioteca.Libros.ContainsKey(tituloLibro))
        {
            // Crear un nuevo libro con los datos ingresados
            Libro nuevoLibro = new Libro
            {
                Titulo = tituloLibro,
                Autor = autorLibro,
                Editorial = editorialLibro,
                ImagenPortada = rutaImagenPortada // Usar la ruta almacenada
            };

            // Agregar el libro a la colección
            Biblioteca.Libros.Add(tituloLibro, nuevoLibro);

            DisplayAlert("Éxito", "Libro guardado correctamente.", "OK");

            // Limpiar los campos después de guardar
            LimpiarCampos();
        }
        else
        {
            DisplayAlert("Error", "Ya existe un libro con este título.", "OK");
        }

        //TEMPORAL
        //mostrarDatos();
    }

    /*async void mostrarDatos()
    {
        // Mostrar temporalmente el contenido de la colección de libros
        string mensajeLibros = "Libros almacenados:\n";
        foreach (var libro in Biblioteca.Libros.Values)
        {
            mensajeLibros += $"Título: {libro.Titulo}, Autor: {libro.Autor}, Editorial: {libro.Editorial}, Portada: {libro.ImagenPortada}\n";
        }

        await DisplayAlert("Colección de Libros", mensajeLibros, "OK");

    }*/


    private void Limpiar_Clicked(object sender, EventArgs e)
    {
        LimpiarCampos();
    }

    private void LimpiarCampos()
    {
        titulo.Text = string.Empty;
        autor.Text = string.Empty;
        editorial.Text = string.Empty;
        SelectedImage.Source = null;
    }

    private string rutaImagenPortada;

    private async void Seleccionar_Clicked(object sender, EventArgs e)
    {
        try
        {
            // Usar FilePicker para seleccionar un archivo de imagen
            var result = await FilePicker.PickAsync(new PickOptions
            {
                PickerTitle = "Selecciona una imagen", // Título del cuadro de diálogo
                FileTypes = FilePickerFileType.Images // Filtrar solo imágenes
            });

            if (result != null)
            {
                // Obtener la ruta del archivo seleccionado
                rutaImagenPortada = result.FullPath; // Guardar la ruta completa de la imagen

                var stream = await result.OpenReadAsync();
                // Mostrar la imagen seleccionada en el control Image
                SelectedImage.Source = ImageSource.FromStream(() => stream);
            }
        }
        catch (Exception ex)
        {
            // Manejar cualquier error, como si el usuario cancela la selección
            await DisplayAlert("Error", $"Hubo un problema al seleccionar la imagen: {ex.Message}", "OK");
        }
    }

}