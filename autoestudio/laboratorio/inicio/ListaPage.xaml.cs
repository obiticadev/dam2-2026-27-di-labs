using System.Collections.ObjectModel;
using Autoestudio.Datos;

namespace Autoestudio.Lab;

// E2 · Ejemplo hermano: ejemplos/E2-estanteria.md
// Tres piezas: colección observable (aquí) + ItemsSource (constructor) + ItemTemplate (ListaPage.xaml).
public partial class ListaPage : ContentPage
{
    // TODO E2 · PIEZA 1: declarar la colección con tres clientes de muestra.
    //   private readonly ObservableCollection<Cliente> clientes = new()
    //   {
    //       new() { Nombre = "...", Apellidos = "..." },
    //       ...
    //   };

    public ListaPage()
    {
        InitializeComponent();
        // TODO E2 · PIEZA 2: conectar UNA vez la colección con la lista (Lista.ItemsSource = ...).
    }

    private void Anadir(object sender, EventArgs e)
    {
        // TODO E2 · Plantilla LEER → VALIDAR → CONSTRUIR → APLICAR → INFORMAR:
        // 1 · LEER Nombre.Text y Apellidos.Text (Trim, ?? "").
        // 2 · VALIDAR: los dos obligatorios → Estado.Text + return.
        // 3-4 · clientes.Add(new Cliente { ... }). No crees Label a mano: la plantilla dibuja la fila.
        // 5 · Vaciar los Entry y mostrar clientes.Count en Estado.
        Estado.Text = "Completa Anadir y comprueba la notificación de la colección.";
    }
}
