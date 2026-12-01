using Autoestudio.Datos;

namespace Autoestudio.Lab;

// E3 · Ejemplo hermano: ejemplos/E3-catalogo-crud.md
// Orden recomendado: LeerFormulario → Anadir → Seleccionar → LimpiarFormulario → Modificar → Borrar.
public partial class ClientesPage : ContentPage
{
    private Cliente? seleccionado; // Cliente tocado en la lista. null = ninguno.

    public ClientesPage()
    {
        InitializeComponent();
        Lista.ItemsSource = DatosLab.Clientes; // Dato de partida: puedes hacer E3 sin terminar E2.
    }

    // Lee y valida el formulario. Devuelve null si no es válido (y ya ha informado en Estado).
    // id == null → alta (Id nuevo); id con valor → modificación (conserva ese Id).
    private Cliente? LeerFormulario(Guid? id = null)
    {
        // TODO E3
        // 1 · VALIDAR obligatorios: Nombre, Apellidos y Correo no vacíos → si falla: Estado.Text + return null.
        // 2 · VALIDAR correo único ignorando mayúsculas Y sin compararse consigo mismo:
        //     DatosLab.Clientes.Any(c => c.Id != id && string.Equals(c.Correo, correo, StringComparison.OrdinalIgnoreCase))
        // 3 · CONSTRUIR y devolver: new Cliente { Id = id ?? Guid.NewGuid(), ..., Comentarios = seleccionado?.Comentarios ?? "" }
        Estado.Text = "Completa LeerFormulario: devuelve null cuando la validación falla.";
        return null;
    }

    private void Anadir(object sender, EventArgs e)
    {
        // TODO E3 · Tres líneas: Cliente? nuevo = LeerFormulario();  si es null → return;  Add + LimpiarFormulario().
        Estado.Text = "Completa Anadir.";
    }

    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        // TODO E3
        // 1 · LEER: seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
        // 2 · Si es null (deselección) → return.
        // 3 · APLICAR: copiar sus propiedades a los Entry y al CheckBox.
        seleccionado = null;
        Estado.Text = "Completa Seleccionar.";
    }

    private void Modificar(object sender, EventArgs e)
    {
        // TODO E3
        // 1 · Sin selección → mensaje + return.
        // 2 · Cliente? actualizado = LeerFormulario(seleccionado.Id);  null → return.
        // 3 · int indice = DatosLab.Clientes.IndexOf(seleccionado);  si < 0 → limpiar + return.
        // 4 · DatosLab.Clientes[indice] = actualizado;   (sustituir, NO Add)
        // 5 · LimpiarFormulario + mensaje.
        Estado.Text = "Completa Modificar.";
    }

    private void Borrar(object sender, EventArgs e)
    {
        // TODO E3 · Cambia la firma a: private async void Borrar(...)
        // 1 · Sin selección → mensaje + return.
        // 2 · Cliente objetivo = seleccionado;   (guárdalo ANTES del await)
        // 3 · if (!await DisplayAlert("Borrar cliente", "¿...?", "Borrar", "Cancelar")) return;
        // 4 · DatosLab.Clientes.Remove(objetivo); LimpiarFormulario();
        Estado.Text = "Completa Borrar: cancelar no debe cambiar la colección.";
    }

    private void Limpiar(object sender, EventArgs e) => LimpiarFormulario();

    private void LimpiarFormulario()
    {
        // TODO E3 · Las tres cosas, no solo una:
        // 1 · seleccionado = null;   2 · Lista.SelectedItem = null;   3 · Entry a "" y Vip.IsChecked = false.
        Estado.Text = "Completa LimpiarFormulario. Desmarcar la fila no basta.";
    }
}
