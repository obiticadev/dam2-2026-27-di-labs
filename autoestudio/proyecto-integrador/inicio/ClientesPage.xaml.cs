using Autoestudio.Datos;

namespace Autoestudio.Integrador;

// Etapas 0–35. Reutiliza E2 (lista) + E3 (selección y CRUD), pero cada cambio pasa por
// Sesion.EjecutarAsync → Propuesta → GuardarAsync. Plantilla de una operación:
//
//   private async void Anadir(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
//   {
//       var propuesta = Sesion.Almacen.Propuesta();
//       propuesta.Clientes.Add(Leer());
//       await Sesion.Almacen.GuardarAsync(propuesta);   // valida, escribe y DESPUÉS actualiza la lista
//       LimpiarFormulario();
//       Estado.Text = "Cliente añadido y guardado.";
//   });
public partial class ClientesPage : ContentPage
{
    private Cliente? seleccionado;

    public ClientesPage()
    {
        InitializeComponent();
        // TODO · Lista.ItemsSource = Sesion.Almacen.Clientes;   (la colección compartida, una sola vez)
    }

    // Sugerencia: private Cliente Leer(Guid? id = null) => new Cliente { Id = id ?? Guid.NewGuid(), Nombre = …, …,
    //             Comentarios = seleccionado?.Comentarios ?? "" };   (Almacen.Validar rechaza obligatorios y duplicados)

    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        // TODO
        // 1 · seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
        // 2 · BotonModificar.IsEnabled = BotonBorrar.IsEnabled = seleccionado is not null;
        // 3 · Si no es null, copiar sus datos a Nombre, Apellidos, Ciudad, Correo y Vip.
        seleccionado = null;
    }

    private void Anadir(object sender, EventArgs e)
    {
        // TODO · Usa la plantilla de arriba (async void + Sesion.EjecutarAsync + Propuesta + GuardarAsync).
        Estado.Text = "Completa Anadir.";
    }

    private void Modificar(object sender, EventArgs e)
    {
        // TODO · async void + EjecutarAsync:
        // 1 · Sin selección → mensaje + return.
        // 2 · var propuesta = Sesion.Almacen.Propuesta();
        // 3 · int indice = propuesta.Clientes.FindIndex(c => c.Id == seleccionado.Id);  si < 0 → limpiar + return.
        // 4 · propuesta.Clientes[indice] = Leer(seleccionado.Id);   (mismo Id; no mutes el objeto original)
        // 5 · await GuardarAsync(propuesta); limpiar; mensaje.
        Estado.Text = "Completa Modificar.";
    }

    private void Borrar(object sender, EventArgs e)
    {
        // TODO · async void + EjecutarAsync:
        // 1 · Sin selección → return.   2 · Cliente objetivo = seleccionado;
        // 3 · Si Sesion.Almacen.Registros.Any(r => r.ClienteId == objetivo.Id) → avisar y return (tiene registros).
        // 4 · if (!await DisplayAlert(...)) return;
        // 5 · propuesta.Clientes.RemoveAll(c => c.Id == objetivo.Id); await GuardarAsync; limpiar.
        Estado.Text = "Completa Borrar.";
    }

    private void Limpiar(object sender, EventArgs e)
    {
        // TODO · LimpiarFormulario(): seleccionado = null; Lista.SelectedItem = null; campos vacíos; Vip = false;
        //        BotonModificar.IsEnabled = BotonBorrar.IsEnabled = false.
    }
}
