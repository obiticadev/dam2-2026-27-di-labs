using System;
using System.Collections.ObjectModel;
using System.Linq;
using Microsoft.Maui.Controls;

namespace TiendaApp
{
    public partial class PaginaClientes : ContentPage
    {
        private ObservableCollection<Cliente> _clientes;
        public ObservableCollection<Cliente> Clientes
        {
            get => _clientes;
            set
            {
                if (_clientes != value)
                {
                    _clientes = value;
                    OnPropertyChanged();
                }
            }
        }

        private ObservableCollection<Cliente> _clientesFiltrados;
        public ObservableCollection<Cliente> ClientesFiltrados
        {
            get => _clientesFiltrados;
            set
            {
                if (_clientesFiltrados != value)
                {
                    _clientesFiltrados = value;
                    OnPropertyChanged();
                }
            }
        }

        private Cliente _clienteSeleccionado;
        public Cliente ClienteSeleccionado
        {
            get => _clienteSeleccionado;
            set
            {
                if (_clienteSeleccionado != value)
                {
                    _clienteSeleccionado = value;
                    OnPropertyChanged();
                    ActualizarEstadoBotones();
                }
            }
        }

        public PaginaClientes()
        {
            InitializeComponent();
        }

        protected override void OnAppearing()
        {
            base.OnAppearing();
            BindingContext = this; // Establece el contexto de datos en el constructor
            CargarClientes();
        }

        private void CargarClientes()
        {
            // Obtener la lista de clientes y ordenarlos por apellidos y nombre
            var clientes = App.ServicioClientes.ObtenerClientes()
                .OrderBy(c => c.Apellidos)
                .ThenBy(c => c.Nombre)
                .ToList();

            Clientes = new ObservableCollection<Cliente>(clientes);
            ClientesFiltrados = new ObservableCollection<Cliente>(clientes); // Inicializar con la lista completa
            ClienteSeleccionado = Clientes.FirstOrDefault(); // Selecciona el primer cliente por defecto
        }

        private void OnSearchTextChanged(object sender, TextChangedEventArgs e)
        {
            FiltrarClientes(e.NewTextValue);
        }

        private void FiltrarClientes(string searchText)
        {
            if (string.IsNullOrWhiteSpace(searchText))
            {
                // Si no hay texto de búsqueda, mostrar todos los clientes
                ClientesFiltrados = new ObservableCollection<Cliente>(Clientes);
            }
            else
            {
                // Filtrar clientes
                var clientesFiltrados = Clientes
                    .Where(c => c.Nombre.Contains(searchText, StringComparison.OrdinalIgnoreCase) ||
                                 c.Apellidos.Contains(searchText, StringComparison.OrdinalIgnoreCase) ||
                                 c.Ciudad.Contains(searchText, StringComparison.OrdinalIgnoreCase) ||
                                 c.Correo.Contains(searchText, StringComparison.OrdinalIgnoreCase))
                    .OrderBy(c => c.Apellidos)
                    .ThenBy(c => c.Nombre) // Re-aplicar orden después del filtrado
                    .ToList();

                ClientesFiltrados = new ObservableCollection<Cliente>(clientesFiltrados);
            }

            // Resetear la selección si no hay resultados
            if (!ClientesFiltrados.Any())
            {
                ClienteSeleccionado = null;
            }
            else
            {
                ClienteSeleccionado = ClientesFiltrados.FirstOrDefault();
            }
        }

        private void OnAnteriorClicked(object sender, EventArgs e)
        {
            int posicion = ClientesFiltrados.IndexOf(ClienteSeleccionado);
            if (posicion > 0)
            {
                ClienteSeleccionado = ClientesFiltrados[posicion - 1];
            }
        }

        private void OnSiguienteClicked(object sender, EventArgs e)
        {
            int posicion = ClientesFiltrados.IndexOf(ClienteSeleccionado);
            if (posicion < ClientesFiltrados.Count - 1)
            {
                ClienteSeleccionado = ClientesFiltrados[posicion + 1];
            }
        }

        private void ActualizarEstadoBotones()
        {
            ButtonAnterior.IsEnabled = ClientesFiltrados.IndexOf(ClienteSeleccionado) > 0;
            ButtonSiguiente.IsEnabled = ClientesFiltrados.IndexOf(ClienteSeleccionado) < ClientesFiltrados.Count - 1;

            // Desplazar automáticamente al cliente seleccionado
            if (ClienteSeleccionado != null)
            {
                var index = ClientesFiltrados.IndexOf(ClienteSeleccionado);
                CollectionClientes.ScrollTo(index); // Desplazar a la posición del cliente seleccionado
            }
        }
    }
}
