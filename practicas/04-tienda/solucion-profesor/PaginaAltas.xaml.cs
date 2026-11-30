using System;
using System.Linq;
using TiendaApp;

namespace TiendaApp;

public partial class PaginaAltas : ContentPage
{
    public PaginaAltas()
    {
        InitializeComponent();
        ListViewClientes.ItemsSource = App.ServicioClientes.ObtenerClientesOrdenados();
    }

    private void ListViewClientes_ItemSelected(object sender, SelectedItemChangedEventArgs e)
    {
        if (e.SelectedItem != null)
        {
            var clienteSeleccionado = e.SelectedItem as Cliente;
            CargarDatosCliente(clienteSeleccionado);
            ((ListView)sender).SelectedItem = null; // Deseleccionar el elemento
        }
    }

    private void CargarDatosCliente(Cliente cliente)
    {
        if (cliente != null)
        {
            EntradaNombre.Text = cliente.Nombre;
            EntradaApellidos.Text = cliente.Apellidos;
            EntradaCiudad.Text = cliente.Ciudad;
            EntradaCorreoElectronico.Text = cliente.Correo;
            EntradaComentarios.Text = cliente.Comentarios;
            CheckBoxVIP.IsChecked = cliente.EsVIP;
        }
    }

    private async void Añadir_Clicked(object sender, EventArgs e)
    {
        if (ValidarCampos())
        {
            var correo = EntradaCorreoElectronico.Text;
            if (!App.ServicioClientes.ExisteCliente(correo))
            {
                var nuevoCliente = new Cliente(
                    EntradaNombre.Text,    
                    EntradaApellidos.Text,    
                    EntradaCiudad.Text,
                    EntradaCorreoElectronico.Text,
                    EntradaComentarios.Text,
                    CheckBoxVIP.IsChecked);

                App.ServicioClientes.AgregarCliente(nuevoCliente);
                ActualizarListaClientes();
                await DisplayAlert("Éxito", "Cliente añadido correctamente.", "OK");
                LimpiarCampos();
            }
            else
            {
                await DisplayAlert("Error", "El cliente ya existe.", "OK");
            }
        }
        else
        {
            await DisplayAlert("Error", "Todos los campos deben estar llenos.", "OK");
        }
    }

    private async void Modificar_Clicked(object sender, EventArgs e)
    {
        if (ValidarCampos())
        {
            var correo = EntradaCorreoElectronico.Text;
            var clienteExistente = App.ServicioClientes.ObtenerCliente(correo);
            if (clienteExistente != null)
            {
                clienteExistente.Nombre = EntradaNombre.Text;
                clienteExistente.Apellidos = EntradaApellidos.Text;
                clienteExistente.Ciudad = EntradaCiudad.Text;
                clienteExistente.Comentarios = EntradaComentarios.Text;
                clienteExistente.EsVIP = CheckBoxVIP.IsChecked;

                ActualizarListaClientes();
                await DisplayAlert("Éxito", "Cliente modificado correctamente.", "OK");
                LimpiarCampos();
            }
            else
            {
                await DisplayAlert("Error", "El cliente no existe.", "OK");
            }
        }
        else
        {
            await DisplayAlert("Error", "Todos los campos deben estar llenos.", "OK");
        }
    }

    private async void Borrar_Clicked(object sender, EventArgs e)
    {
        var correo = EntradaCorreoElectronico.Text;
        if (!string.IsNullOrWhiteSpace(correo) && App.ServicioClientes.ExisteCliente(correo))
        {
            App.ServicioClientes.EliminarCliente(correo);
            ActualizarListaClientes();
            await DisplayAlert("Éxito", "Cliente borrado correctamente.", "OK");
            LimpiarCampos();
        }
        else
        {
            await DisplayAlert("Error", "Debe seleccionar un cliente para borrar.", "OK");
        }
    }

    private async void Guardar_Clicked(object sender, EventArgs e)
    {
        if (App.ServicioClientes.Clientes.Count == 0)
        {
            await DisplayAlert("Advertencia", "No hay clientes para guardar.", "OK");
        }
        else
        {
            App.ServicioClientes.GuardarClientesEnArchivo();
            await DisplayAlert("Éxito", "Clientes guardados correctamente.", "OK");
        }
    }

    private void Limpiar_Clicked(object sender, EventArgs e)
    {
        LimpiarCampos();
    }

    private void LimpiarCampos()
    {
        EntradaNombre.Text = string.Empty;
        EntradaApellidos.Text = string.Empty;
        EntradaCiudad.Text = string.Empty;
        EntradaCorreoElectronico.Text = string.Empty;
        EntradaComentarios.Text = string.Empty;
        CheckBoxVIP.IsChecked = false;
    }

    private bool ValidarCampos()
    {
        return !string.IsNullOrWhiteSpace(EntradaNombre.Text) &&
               !string.IsNullOrWhiteSpace(EntradaApellidos.Text) &&
               !string.IsNullOrWhiteSpace(EntradaCiudad.Text) &&
               !string.IsNullOrWhiteSpace(EntradaCorreoElectronico.Text) &&
               !string.IsNullOrWhiteSpace(EntradaComentarios.Text);
    }

    private void ActualizarListaClientes()
    {
        ListViewClientes.ItemsSource = null;
        ListViewClientes.ItemsSource = App.ServicioClientes.ObtenerClientesOrdenados();
    }
}
