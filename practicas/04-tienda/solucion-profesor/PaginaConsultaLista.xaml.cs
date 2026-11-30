namespace TiendaApp;

public partial class PaginaConsultaLista : ContentPage
{
    public List<Cliente> Clientes { get; set; } // Lista original de clientes
    public List<Cliente> ClientesFiltrados { get; set; } // Lista filtrada de clientes

    public PaginaConsultaLista()
    {
        InitializeComponent();
        //CargarClientes();
        //BindingContext = this; // Establecer el contexto de datos
        //CargarCiudades();
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        CargarClientes(); // Recarga los clientes cuando la página aparece
        BindingContext = this; // Establecer el contexto de datos
        CargarCiudades();
    }

    private void CargarClientes()
    {
        // Obtener todos los clientes desde el servicio
        Clientes = App.ServicioClientes.ObtenerClientes();

        // Ordenar manualmente los clientes por apellidos y nombre
        Clientes.Sort(CompararClientesPorApellidosYNombre);

        ClientesFiltrados = Clientes; // Inicialmente, todos los clientes están filtrados
        CollectionViewClientes.ItemsSource = ClientesFiltrados; // Establecer la fuente de datos
    }

    // Método que define cómo comparar dos clientes
    private int CompararClientesPorApellidosYNombre(Cliente c1, Cliente c2)
    {
        int resultado = string.Compare(c1.Apellidos, c2.Apellidos, StringComparison.OrdinalIgnoreCase);
        if (resultado == 0)
        {
            // Si los apellidos son iguales, comparar por nombre
            resultado = string.Compare(c1.Nombre, c2.Nombre, StringComparison.OrdinalIgnoreCase);
        }
        return resultado;
    }
    /* usando expresiones lambda seria esto en lugar de los dos metodos anteriores
    private void CargarClientes()
    {
        // Obtener todos los clientes desde el servicio
        Clientes = App.ServicioClientes.ObtenerClientes()
                .OrderBy(c => c.Apellidos)
                .ThenBy(c => c.Nombre)
                .ToList(); // Ordenar por apellidos y luego por nombre

        ClientesFiltrados = Clientes; // Inicialmente, todos los clientes están filtrados
        CollectionViewClientes.ItemsSource = ClientesFiltrados; // Establecer la fuente de datos
    }

    */

    private void CargarCiudades()
    {
        // Obtener ciudades únicas y establecerlas en el Picker
        var ciudades = Clientes.Select(c => c.Ciudad).Distinct().ToList();

        // Agregar "Todas"
        ciudades.Insert(0, "Todas");

        PickerCiudad.ItemsSource = ciudades;
    }

    private void PickerCiudad_SelectedIndexChanged(object sender, EventArgs e)
    {
        FiltrarClientes();
    }

    private void PickerVIP_SelectedIndexChanged(object sender, EventArgs e)
    {
        FiltrarClientes();
    }

    private void FiltrarClientes()
    {
        // Obtener ciudad seleccionada
        var ciudadSeleccionada = PickerCiudad.SelectedItem as string;
        var esVIPSeleccionado = PickerVIP.SelectedItem as string;

        // Filtrar clientes
        var clientesFiltrados = Clientes.AsQueryable();

        // Manejar la selección de ciudad
        if (ciudadSeleccionada != "Todas")
        {
            clientesFiltrados = clientesFiltrados.Where(c => c.Ciudad == ciudadSeleccionada);
        }

        // Filtrar por VIP
        if (esVIPSeleccionado == "VIP")
        {
            clientesFiltrados = clientesFiltrados.Where(c => c.EsVIP);
        }
        else if (esVIPSeleccionado == "No VIP")
        {
            clientesFiltrados = clientesFiltrados.Where(c => !c.EsVIP);
        }

        ClientesFiltrados = clientesFiltrados.ToList(); // Actualizar la lista filtrada
        CollectionViewClientes.ItemsSource = ClientesFiltrados; // Actualizar la fuente de datos
    }

}