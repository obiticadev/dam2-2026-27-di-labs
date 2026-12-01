# Ejemplo E5 · Buscador de libros

[Índice de ejemplos](README.md) · Desbloquea [E5](../ejercicios/05-filtros/README.md).

## Qué hace

Un buscador por título o autor, un Picker de género («Todos» + géneros existentes) y un Picker de estado (Todos / Disponibles / Prestados). Los tres filtros se combinan. El resultado sale ordenado por autor y título. **Los libros originales nunca se borran**: solo cambia lo que se ve.

## Vista (lo que importa)

```xml
<SearchBar x:Name="Busqueda" TextChanged="CambiarTexto" />
<Picker x:Name="Genero" SelectedIndexChanged="CambiarFiltro" />
<Picker x:Name="Disponibilidad" SelectedIndexChanged="CambiarFiltro" />
<CollectionView x:Name="Resultados" EmptyView="Ningún libro coincide." />
<Label x:Name="Contador" />
```

## Lógica pura (sin interfaz): primero con `foreach`

```csharp
public static List<Libro> Buscar(IEnumerable<Libro> libros, string texto, string genero, string estado)
{
    texto = texto.Trim();
    var visibles = new List<Libro>();          // Lista NUEVA: el origen no se toca
    foreach (Libro l in libros)
    {
        // Cada filtro: «si está en su valor neutro, no restringe».
        bool coincideTexto = texto.Length == 0
            || l.Titulo.Contains(texto, StringComparison.OrdinalIgnoreCase)
            || l.Autor.Contains(texto, StringComparison.OrdinalIgnoreCase);
        bool coincideGenero = genero == "Todos" || l.Genero == genero;
        bool coincideEstado = estado == "Todos" || (estado == "Prestados" ? l.Prestado : !l.Prestado);

        if (coincideTexto && coincideGenero && coincideEstado) visibles.Add(l);
    }
    visibles.Sort((a, b) => string.Compare(a.Autor + a.Titulo, b.Autor + b.Titulo, StringComparison.CurrentCulture));
    return visibles;
}
```

## La misma lógica con LINQ (cuando la versión anterior ya funciona)

```csharp
return libros.Where(l =>
        (texto.Length == 0 || l.Titulo.Contains(texto, StringComparison.OrdinalIgnoreCase)
                           || l.Autor.Contains(texto, StringComparison.OrdinalIgnoreCase))
        && (genero == "Todos" || l.Genero == genero)
        && (estado == "Todos" || (estado == "Prestados" ? l.Prestado : !l.Prestado)))
    .OrderBy(l => l.Autor).ThenBy(l => l.Titulo)
    .ToList();
```

## Página

```csharp
private bool preparando; // true mientras rellenamos los Picker por código

protected override void OnAppearing()
{
    base.OnAppearing();
    preparando = true;                          // Rellenar un Picker dispara SelectedIndexChanged
    var generos = Almacen.Libros.Select(l => l.Genero).Distinct().OrderBy(g => g).ToList();
    generos.Insert(0, "Todos");
    Genero.ItemsSource = generos;
    Genero.SelectedIndex = 0;
    Disponibilidad.ItemsSource = new[] { "Todos", "Disponibles", "Prestados" };
    Disponibilidad.SelectedIndex = 0;
    preparando = false;
    Refrescar();                                // Una sola vez, ya con todo preparado
}

private void CambiarTexto(object sender, TextChangedEventArgs e) => Refrescar();
private void CambiarFiltro(object sender, EventArgs e) => Refrescar();

private void Refrescar()                        // Un único método al que llaman todos los eventos
{
    if (preparando) return;
    var visibles = Buscar(Almacen.Libros, Busqueda.Text ?? "",
        Genero.SelectedItem as string ?? "Todos", Disponibilidad.SelectedItem as string ?? "Todos");
    Resultados.ItemsSource = visibles;          // Cambia la VISTA, no el almacén
    Contador.Text = $"{visibles.Count} de {Almacen.Libros.Count}";
}
```

## Por qué está escrito así

- **Valor neutro** («Todos», texto vacío): cada condición empieza por «si no hay filtro, vale». Así se combinan con `&&` sin casos especiales.
- **Lista nueva + `ItemsSource`**: borrar la búsqueda vuelve a mostrar todo porque el origen sigue intacto. Hacer `Clear()` sobre el almacén perdería datos.
- **Lógica separada de la página**: `Buscar` recibe datos y devuelve datos, así que se puede probar sin interfaz (como `Consultas.Filtrar` en `pruebas/`).
- **Bandera `preparando`**: sin ella, cada asignación a los Picker ejecutaría `Refrescar` con valores a medias.
- **`as string ?? "Todos"`**: `SelectedItem` es `object` y puede ser `null`.

## Traducción a tu ejercicio

| En el ejemplo | En E5 |
|---|---|
| `Buscar` | `Consultas.Filtrar` en `Logica.cs` |
| Título o autor | `NombreCompleto` |
| `Genero` / «Todos» | `Ciudad` / «Todas» |
| Disponibles / Prestados | VIP / No VIP |
| Autor, título | Apellidos, nombre |
| `Almacen.Libros` | `DatosLab.Clientes` |
