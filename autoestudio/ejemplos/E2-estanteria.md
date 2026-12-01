# Ejemplo E2 · Estantería de libros

[Índice de ejemplos](README.md) · Desbloquea [E2](../ejercicios/02-lista-labels/README.md).

## Qué hace

Muestra una lista de libros con el autor en negrita y el título en cursiva. Al pulsar **Añadir**, el libro nuevo aparece en la lista **sin crear labels a mano**.

## Vista

```xml
<ContentPage ...
             xmlns:m="clr-namespace:Biblioteca.Modelos">   <!-- 1 · prefijo hacia el namespace de Libro -->
    <Grid Padding="24" RowDefinitions="Auto,*,Auto" RowSpacing="16">
        <HorizontalStackLayout Spacing="12">
            <Entry x:Name="Titulo" Placeholder="Título" WidthRequest="240" />
            <Entry x:Name="Autor" Placeholder="Autor" WidthRequest="240" />
            <Button Text="Añadir" Clicked="Anadir" />
        </HorizontalStackLayout>

        <CollectionView x:Name="Estanteria" Grid.Row="1" EmptyView="La estantería está vacía.">
            <CollectionView.ItemTemplate>                 <!-- 2 · cómo se dibuja CADA libro -->
                <DataTemplate x:DataType="m:Libro">       <!-- 3 · aquí el contexto es un Libro -->
                    <Label Padding="12">
                        <Label.FormattedText>
                            <FormattedString>
                                <Span Text="{Binding Autor}" FontAttributes="Bold" />
                                <Span Text=" — " />
                                <Span Text="{Binding Titulo}" FontAttributes="Italic" />
                            </FormattedString>
                        </Label.FormattedText>
                    </Label>
                </DataTemplate>
            </CollectionView.ItemTemplate>
        </CollectionView>

        <Label x:Name="Estado" Grid.Row="2" />
    </Grid>
</ContentPage>
```

## Código

```csharp
using System.Collections.ObjectModel;

public partial class EstanteriaPage : ContentPage
{
    // 1 · La colección es la fuente de verdad. Observable = avisa a la lista de altas y bajas.
    private readonly ObservableCollection<Libro> libros = new()
    {
        new() { Titulo = "Niebla", Autor = "Unamuno" },
        new() { Titulo = "La Regenta", Autor = "Clarín" }
    };

    public EstanteriaPage()
    {
        InitializeComponent();
        // 2 · Conectar UNA vez: la lista dibuja lo que haya en la colección, ahora y después.
        Estanteria.ItemsSource = libros;
    }

    private void Anadir(object sender, EventArgs e)
    {
        string titulo = Titulo.Text?.Trim() ?? "";
        string autor = Autor.Text?.Trim() ?? "";
        if (titulo.Length == 0 || autor.Length == 0)
        {
            Estado.Text = "Título y autor son obligatorios.";
            return;
        }
        // 3 · Cambias la COLECCIÓN, no la interfaz. La fila aparece sola.
        libros.Add(new Libro { Titulo = titulo, Autor = autor });
        Titulo.Text = Autor.Text = "";
        Estado.Text = $"{libros.Count} libros en la estantería.";
    }
}
```

## Por qué está escrito así

- **Tres piezas, siempre las mismas:** colección observable, `ItemsSource = colección` y `ItemTemplate`. Si falta una, no ves filas.
- **`x:DataType="m:Libro"`** le dice al compilador qué tipo tiene cada fila. Así, un `{Binding Titlo}` mal escrito da error al compilar en vez de un label vacío en silencio.
- **`{Binding Autor}`** busca una **propiedad pública** de Libro con ese nombre exacto (PascalCase).
- **`List<Libro>`** también dibujaría la lista inicial, pero `Add` no la refrescaría. Por eso se usa `ObservableCollection`.
- **`Span`** permite mezclar estilos en un mismo label sin anidar layouts.

## Traducción a tu ejercicio

| En el ejemplo | En E2 |
|---|---|
| `xmlns:m="clr-namespace:Biblioteca.Modelos"` | Ya existe: `xmlns:d="clr-namespace:Autoestudio.Datos"` |
| `Estanteria` | `Lista` |
| `libros` | `clientes` (la declaras tú) |
| `x:DataType="m:Libro"` | `x:DataType="d:Cliente"` |
| Span Autor (negrita) + Título | Span Apellidos (negrita) + «, » + Nombre |
