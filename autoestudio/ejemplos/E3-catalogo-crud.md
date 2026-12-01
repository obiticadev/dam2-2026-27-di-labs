# Ejemplo E3 · Catálogo editable de libros

[Índice de ejemplos](README.md) · Desbloquea [E3](../ejercicios/03-seleccion-crud/README.md).

## Qué hace

Lista de libros + formulario. Tocar una fila **rellena el formulario**. Desde ahí se puede **añadir** uno nuevo, **modificar** el seleccionado (sin duplicarlo) o **borrarlo** tras confirmar. El título no puede repetirse.

## Vista (lo que importa)

```xml
<CollectionView x:Name="Catalogo" SelectionMode="Single" SelectionChanged="Seleccionar"> ... </CollectionView>
<Entry x:Name="Titulo" /> <Entry x:Name="Autor" /> <CheckBox x:Name="Prestado" />
<Button Text="Añadir" Clicked="Anadir" />
<Button Text="Modificar" Clicked="Modificar" />
<Button Text="Borrar" Clicked="Borrar" />
<Button Text="Limpiar" Clicked="Limpiar" />
<Label x:Name="Estado" />
```

## Código

```csharp
public partial class CatalogoPage : ContentPage
{
    private readonly ObservableCollection<Libro> libros = new();
    private Libro? seleccionado; // El libro que el usuario ha tocado. null = ninguno.

    public CatalogoPage()
    {
        InitializeComponent();
        Catalogo.ItemsSource = libros;
    }

    // Lectura + validación en UN sitio. Alta y modificación la reutilizan.
    // id == null → libro nuevo. id con valor → estamos editando ese libro.
    private Libro? LeerFormulario(Guid? id = null)
    {
        string titulo = Titulo.Text?.Trim() ?? "";
        if (titulo.Length == 0) { Estado.Text = "El título es obligatorio."; return null; }

        // Único, ignorando mayúsculas, PERO sin compararse consigo mismo al editar.
        bool repetido = libros.Any(l => l.Id != id
            && string.Equals(l.Titulo, titulo, StringComparison.OrdinalIgnoreCase));
        if (repetido) { Estado.Text = "Ya hay un libro con ese título."; return null; }

        return new Libro
        {
            Id = id ?? Guid.NewGuid(),           // Editar conserva la identidad
            Titulo = titulo,
            Autor = Autor.Text?.Trim() ?? "",
            Prestado = Prestado.IsChecked
        };
    }

    private void Anadir(object sender, EventArgs e)
    {
        Libro? nuevo = LeerFormulario();
        if (nuevo is null) return;              // El mensaje ya lo puso LeerFormulario
        libros.Add(nuevo);
        LimpiarFormulario();
        Estado.Text = "Libro añadido.";
    }

    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        seleccionado = e.CurrentSelection.FirstOrDefault() as Libro;
        if (seleccionado is null) return;       // Se ha deseleccionado
        Titulo.Text = seleccionado.Titulo;
        Autor.Text = seleccionado.Autor;
        Prestado.IsChecked = seleccionado.Prestado;
    }

    private void Modificar(object sender, EventArgs e)
    {
        if (seleccionado is null) { Estado.Text = "Toca primero un libro."; return; }
        Libro? cambiado = LeerFormulario(seleccionado.Id);
        if (cambiado is null) return;

        int indice = libros.IndexOf(seleccionado);
        if (indice < 0) { LimpiarFormulario(); return; }
        libros[indice] = cambiado;              // Sustituir: la colección avisa y la fila se redibuja
        LimpiarFormulario();
        Estado.Text = "Libro modificado.";
    }

    private async void Borrar(object sender, EventArgs e) // async void: solo en manejadores de evento
    {
        if (seleccionado is null) { Estado.Text = "Toca primero un libro."; return; }
        Libro objetivo = seleccionado;          // Guardar la referencia ANTES de esperar
        bool ok = await DisplayAlert("Borrar", $"¿Borrar «{objetivo.Titulo}»?", "Borrar", "Cancelar");
        if (!ok) return;                        // Cancelar no cambia nada
        libros.Remove(objetivo);
        LimpiarFormulario();
    }

    private void Limpiar(object sender, EventArgs e) => LimpiarFormulario();

    private void LimpiarFormulario()
    {
        seleccionado = null;                    // Olvidar la referencia…
        Catalogo.SelectedItem = null;           // …y quitar el resaltado. Hacen falta las dos.
        Titulo.Text = Autor.Text = "";
        Prestado.IsChecked = false;
    }
}
```

## Por qué está escrito así

- **`LeerFormulario` devuelve `Libro?`**: `null` significa «no válido, ya he avisado». Así `Anadir` y `Modificar` quedan en cuatro líneas.
- **`l.Id != id`**: al editar «Niebla» sin cambiar el título, no debe chocar consigo mismo.
- **Modificar = sustituir en el mismo índice** con un objeto nuevo que conserva el `Id`. No se hace `Add` (duplicaría) ni se cambian propiedades del objeto viejo (la fila no se enteraría, porque `Libro` no notifica cambios).
- **`await DisplayAlert` antes de `Remove`**: el borrado solo ocurre si se confirma.
- **Limpiar hace dos cosas**: olvidar `seleccionado` y desmarcar la lista. Si solo desmarcas, «Modificar» seguiría editando el libro anterior.

## Traducción a tu ejercicio

| En el ejemplo | En E3 |
|---|---|
| `libros` (propia) | `DatosLab.Clientes` (compartida con E5 y E6) |
| `Catalogo` | `Lista` |
| Título único | Correo único |
| Obligatorio: título | Obligatorios: nombre, apellidos y correo |
| `Prestado` | `Vip` |

Detalle extra de E3: al construir el cliente modificado, conserva también `Comentarios` del seleccionado.
