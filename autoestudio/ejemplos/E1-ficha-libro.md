# Ejemplo E1 · Ficha de un libro

[Índice de ejemplos](README.md) · Desbloquea [E1](../ejercicios/01-formulario-objeto/README.md).

## Qué hace

Al pulsar **Crear ficha**, lee título, autor, páginas y si está prestado, construye un `Libro` y muestra su ficha en un label. Si falta el título o las páginas no son un número válido, muestra un error y no crea nada.

## Vista (fragmento)

```xml
<VerticalStackLayout Padding="24" Spacing="12">
    <Entry x:Name="Titulo" Placeholder="Título" />
    <Entry x:Name="Autor" Placeholder="Autor" />
    <Entry x:Name="Paginas" Placeholder="Páginas" Keyboard="Numeric" />
    <HorizontalStackLayout Spacing="8">
        <CheckBox x:Name="Prestado" />
        <Label Text="Prestado" VerticalOptions="Center" />
    </HorizontalStackLayout>
    <Button Text="Crear ficha" Clicked="CrearFicha" />
    <Label x:Name="Resultado" />
</VerticalStackLayout>
```

Fíjate: cada control que el código necesita leer tiene `x:Name`. El botón dice **qué método** ejecutar con `Clicked`.

## Código

```csharp
private void CrearFicha(object sender, EventArgs e)
{
    // 1 · LEER: Text puede ser null → ?. y ?? "" lo convierten en cadena segura.
    string titulo = Titulo.Text?.Trim() ?? "";
    string autor = Autor.Text?.Trim() ?? "";

    // 2 · VALIDAR: cada fallo informa y corta con return.
    if (string.IsNullOrWhiteSpace(titulo))
    {
        Resultado.Text = "El título es obligatorio.";
        return;
    }
    if (!int.TryParse(Paginas.Text, out int paginas) || paginas <= 0)
    {
        Resultado.Text = "Las páginas deben ser un número mayor que cero.";
        return;
    }

    // 3 · CONSTRUIR: inicializador de objeto; bool sale de IsChecked, no de un texto.
    var libro = new Libro
    {
        Titulo = titulo,
        Autor = autor,
        Paginas = paginas,
        Prestado = Prestado.IsChecked
    };

    // 4 · PRESENTAR: desde el OBJETO, no volviendo a leer los controles.
    Resultado.Text = $"{libro.Ficha} · {libro.Paginas} págs. · Prestado: {(libro.Prestado ? "Sí" : "No")}";
}
```

## Por qué está escrito así

- **`?.Trim() ?? ""`** en una línea: evita el `NullReferenceException` y quita espacios. Es la primera línea de casi cualquier formulario.
- **Validar antes de `new`**: nunca existe un `Libro` a medias.
- **`int.TryParse`** en vez de `int.Parse`: un texto como `abc` no rompe la app; simplemente no pasa la validación.
- **Presentar desde el objeto**: demuestra que el dato ha llegado al modelo. Ese es el objetivo del ejercicio.
- El evento **no trae los datos**: solo avisa. Los valores se leen de los controles por su `x:Name`.

## Traducción a tu ejercicio

| En el ejemplo | En E1 |
|---|---|
| `CrearFicha` | `Preparar` |
| `Titulo` (obligatorio) | `Nombre` (obligatorio) |
| `Autor`, `Paginas` | `Ciudad`, `Correo` (sin conversión numérica) |
| `Prestado.IsChecked` | `Vip.IsChecked` |
| `libro.Ficha` | Nombre · ciudad · correo · VIP |

Tu ejercicio es **más corto**: no hay número que convertir.
