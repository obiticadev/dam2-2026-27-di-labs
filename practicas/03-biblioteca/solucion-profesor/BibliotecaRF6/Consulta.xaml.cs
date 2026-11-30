namespace BibliotecaRF6;

public partial class Consulta : ContentPage
{
	public Consulta()
	{
		InitializeComponent();
	}

    private void OnRadioButtonCheckedChanged(object sender, CheckedChangedEventArgs e)
    {
        var selectedRadioButton = sender as RadioButton;

        if (selectedRadioButton != null && selectedRadioButton.IsChecked)
        {
            // Limpiar el ListView de títulos y la imagen de la portada
            lvTitulo.ItemsSource = null;
            ImagenPortada.Source = null;

            string selectedOption = selectedRadioButton.Content.ToString();

            // Limpiar y cargar los datos según la opción seleccionada
            if (selectedOption == "Autor")
            {
                var autores = Biblioteca.Libros.Values.Select(libro => libro.Autor).Distinct().ToList();
                lvAutorEditorial.ItemsSource = autores;
            }
            else if (selectedOption == "Editorial")
            {
                var editoriales = Biblioteca.Libros.Values.Select(libro => libro.Editorial).Distinct().ToList();
                lvAutorEditorial.ItemsSource = editoriales;
            }
        }
    }


    private void lvAutorEditorial_ItemSelected(object sender, SelectedItemChangedEventArgs e)
    {
        if (e.SelectedItem != null)
        {
            string selectedValue = e.SelectedItem.ToString();

            if (radioButtonAutor.IsChecked)
            {
                // Mostrar los títulos por autor seleccionado
                var titulos = Biblioteca.Libros.Values
                                .Where(libro => libro.Autor == selectedValue)
                                .Select(libro => libro.Titulo)
                                .ToList();
                lvTitulo.ItemsSource = titulos;
            }
            else if (radioButtonEditorial.IsChecked)
            {
                // Mostrar los títulos por editorial seleccionada
                var titulos = Biblioteca.Libros.Values
                                .Where(libro => libro.Editorial == selectedValue)
                                .Select(libro => libro.Titulo)
                                .ToList();
                lvTitulo.ItemsSource = titulos;
            }
        }
    }

    private void lvTitulo_ItemTapped(object sender, ItemTappedEventArgs e)
    {
        if (e.Item != null)
        {
            string tituloSeleccionado = e.Item.ToString();
            var libroSeleccionado = Biblioteca.Libros[tituloSeleccionado];

            // Cargar la imagen de la portada
            ImagenPortada.Source = ImageSource.FromFile(libroSeleccionado.ImagenPortada);
        }
    }


}