# Ejemplo E8 · Diario de lectura

[Índice de ejemplos](README.md) · Desbloquea [E8](../ejercicios/08-bienestar/README.md).

## Qué hace

Registro diario: fecha, comentario, **avance** con un Slider (0–100 %, se ve en una ProgressBar) y **valoración** con un Stepper (1–5). Debajo, una consulta entre dos fechas **ambas incluidas**: lista ordenada de la más reciente a la más antigua y medias. Si no hay datos, dice «Sin datos» en vez de fallar.

## Vista (lo que importa)

```xml
<DatePicker x:Name="Fecha" />
<Editor x:Name="Comentario" AutoSize="TextChanges" />
<Slider x:Name="Avance" Minimum="0" Maximum="100" ValueChanged="CambiarAvance" />
<Label x:Name="TextoAvance" /> <ProgressBar x:Name="BarraAvance" />
<Stepper x:Name="Valoracion" Minimum="1" Maximum="5" Increment="1" ValueChanged="CambiarValoracion" />
<Label x:Name="TextoValoracion" />
<Button Text="Añadir" Clicked="Anadir" />

<DatePicker x:Name="Desde" /> <DatePicker x:Name="Hasta" />
<Button Text="Consultar" Clicked="Consultar" />
<CollectionView x:Name="Lista" SelectionMode="Single" SelectionChanged="Eliminar" />
<Label x:Name="Medias" />
```

## Código

```csharp
private void CambiarAvance(object sender, ValueChangedEventArgs e)
{
    // ValueChanged puede ejecutarse dentro de InitializeComponent, cuando la barra aún no existe.
    if (BarraAvance is null || TextoAvance is null) return;
    TextoAvance.Text = $"{e.NewValue:F0} %";
    BarraAvance.Progress = e.NewValue / 100.0;   // ProgressBar SIEMPRE va de 0 a 1: normalizar
}

private void CambiarValoracion(object sender, ValueChangedEventArgs e)
{
    if (TextoValoracion is not null) TextoValoracion.Text = $"{e.NewValue:F0} / 5";
}

private void Anadir(object sender, EventArgs e)
{
    string comentario = Comentario.Text?.Trim() ?? "";
    if (comentario.Length == 0) { Estado.Text = "Escribe un comentario."; return; }
    Almacen.Lecturas.Add(new Lectura
    {
        Fecha = Fecha.Date, Comentario = comentario,
        Avance = Avance.Value, Valoracion = Valoracion.Value   // Leer .Value en el momento de crear
    });
    Comentario.Text = "";
    Consultar(sender, e);
}

private void Consultar(object sender, EventArgs e)
{
    if (Desde.Date > Hasta.Date) { Medias.Text = "Rango inválido: Desde es posterior a Hasta."; return; }

    // .Date quita la hora: así «hasta hoy» incluye todo el día de hoy.
    var visibles = Almacen.Lecturas
        .Where(l => l.Fecha.Date >= Desde.Date && l.Fecha.Date <= Hasta.Date)
        .OrderByDescending(l => l.Fecha)
        .ToList();
    Lista.ItemsSource = visibles;

    if (visibles.Count == 0) { Medias.Text = "Sin datos"; return; }  // Average sobre vacío LANZA excepción
    Medias.Text = $"Avance medio: {visibles.Average(l => l.Avance):F1} % · Valoración: {visibles.Average(l => l.Valoracion):F1}";
}

private async void Eliminar(object sender, SelectionChangedEventArgs e)
{
    if (e.CurrentSelection.FirstOrDefault() is not Lectura elegida) return;
    Lista.SelectedItem = null;                   // Permite volver a tocar la misma fila
    if (!await DisplayAlert("Borrar", elegida.Comentario, "Borrar", "Cancelar")) return;
    var original = Almacen.Lecturas.FirstOrDefault(l => l.Id == elegida.Id); // Por Id, no por referencia
    if (original is not null) Almacen.Lecturas.Remove(original);
    Consultar(sender, e);
}
```

## Por qué está escrito así

- **Normalizar**: el Slider va de 0 a 100, pero `Progress` va de 0 a 1. Se divide por el máximo.
- **Protección `is null`**: los eventos declarados en XAML pueden saltar mientras se cargan los controles.
- **Rango inclusivo con `.Date`**: comparar solo días evita que la hora deje fuera registros del último día.
- **Comprobar vacío antes de `Average`**: `Average` sobre una secuencia vacía lanza `InvalidOperationException`.
- **Borrar por `Id`**: si las lecturas vienen de cargar un JSON, la fila y el objeto del almacén podrían ser instancias distintas.
- **Desmarcar antes del `await`**: si el usuario cancela, puede volver a tocar la misma fila.

## Traducción a tu ejercicio

| En el ejemplo | En E8 |
|---|---|
| `Avance` 0–100 → `/100.0` | `Actividad` 0–10 → `/10.0` |
| `Valoracion` 1–5 | `Energia` 1–5 |
| `Comentario` | `Nota` |
| Filtro dentro de la página | `Consultas.EnRango` en `Logica.cs` (lanza `ArgumentException` si el rango es inválido) |
| `Consultar` | `Refrescar` |
| `Almacen.Lecturas` | `DatosLab.Registros` |
