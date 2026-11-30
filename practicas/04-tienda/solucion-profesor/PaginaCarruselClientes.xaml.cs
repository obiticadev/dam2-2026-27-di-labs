using System.Collections.Generic;
using Microsoft.Maui.Controls;

namespace TiendaApp
{
    public partial class PaginaCarruselClientes : ContentPage
    {
        private List<Cliente> _clientes;

        public PaginaCarruselClientes()
        {
            InitializeComponent();
        }

        protected override void OnAppearing()
        {
            base.OnAppearing();
            CarouselClientes.ItemsSource = new List<Cliente>(); // Inicializar en blanco
            CargarClientes(); // Recarga los clientes cuando la página aparece
        }

        private void CargarClientes()
        {
            // Obtener todos los clientes desde el servicio
            _clientes = App.ServicioClientes.ObtenerClientes();
            CarouselClientes.ItemsSource = _clientes;
            CarouselClientes.Position = 0; // Reinicia la posición al primero
            ActualizarEstadoBotones();
        }

        private void OnAnteriorClicked(object sender, EventArgs e)
        {
            if (CarouselClientes.Position > 0)
            {
                CarouselClientes.Position--;
                ActualizarEstadoBotones();
            }
        }

        private void OnSiguienteClicked(object sender, EventArgs e)
        {
            if (CarouselClientes.Position < _clientes.Count - 1)
            {
                CarouselClientes.Position++;
                ActualizarEstadoBotones();
            }
        }

        private void ActualizarEstadoBotones()
        {
            // Deshabilitar el botón de anterior si estamos en el primer cliente, y siguiente si estamos en el último
            ButtonAnterior.IsEnabled = CarouselClientes.Position > 0;
            ButtonSiguiente.IsEnabled = CarouselClientes.Position < _clientes.Count - 1;
        }
    }
}
