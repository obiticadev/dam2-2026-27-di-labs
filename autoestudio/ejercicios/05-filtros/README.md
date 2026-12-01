# E5 · Transformar datos sin destruir el origen

**30 min: 7 entender, 15 construir, 5 comprobar, 3 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E5). [Planning](../../README.md).

## Resultado

Búsqueda por nombre o apellidos, ciudad y tipo VIP combinados. Resultado ordenado por apellidos y nombre. Al borrar la búsqueda vuelven los clientes originales.

Trabaja en [`FiltrosPage.xaml.cs`](../../laboratorio/inicio/FiltrosPage.xaml.cs) y `Consultas.Filtrar` en [`Logica.cs`](../../laboratorio/inicio/Logica.cs). Hay tres clientes proporcionados; si has cambiado E3, los resultados dependerán de esos cambios.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | `OnAppearing`, `TextChanged` y `SelectedIndexChanged`; los tres llaman a `Refrescar` |
| ¿Qué leo? | `Busqueda.Text`, `Ciudad.SelectedItem`, `Tipo.SelectedItem` |
| ¿Qué produzco? | Una `List<Cliente>` **nueva** con los que cumplen las tres condiciones |
| ¿Dónde lo dejo? | `Lista.ItemsSource` (nunca el origen) |

**Tu primera línea:** `var visibles = new List<Cliente>();`

**Ejemplo hermano:** [E5 buscador](../../ejemplos/E5-buscador.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. En `OnAppearing`, crea ciudades distintas, añade «Todas» e inicializa el tipo a «Todos».
2. Usa una bandera mientras configuras los Picker: cambiar su selección también dispara eventos.
3. Escribe la condición: coincide el texto **y** coincide la ciudad **y** coincide el tipo.
4. Resuélvelo primero con `foreach` y una lista de resultados.
5. Asigna esa lista a `Lista.ItemsSource`; nunca hagas Clear sobre `DatosLab.Clientes` al filtrar.
6. Sustituye el recorrido por `Where(...).OrderBy(...).ThenBy(...).ToList()`.
7. Reutiliza Refrescar desde TextChanged y SelectedIndexChanged.

## Pistas graduadas

<details><summary>1 · Condición en castellano</summary>Si el texto está vacío, el texto no restringe. Si la ciudad es Todas, la ciudad no restringe. Si el tipo es Todos, VIP no restringe.</details>
<details><summary>2 · Versión explícita, sin LINQ</summary>

```csharp
var visibles = new List<Cliente>();
foreach (Cliente c in clientes)
{
    bool coincideTexto = texto.Length == 0 || c.NombreCompleto.Contains(texto, StringComparison.OrdinalIgnoreCase);
    bool coincideCiudad = ciudad == "Todas" || c.Ciudad == ciudad;
    bool coincideTipo = tipo == "Todos" || (tipo == "VIP" ? c.Vip : !c.Vip);
    if (coincideTexto && coincideCiudad && coincideTipo) visibles.Add(c);
}
```
</details>
<details><summary>3 · Conexión con los controles</summary>

```csharp
var visibles = Consultas.Filtrar(DatosLab.Clientes, Busqueda.Text ?? "",
    Ciudad.SelectedItem as string ?? "Todas", Tipo.SelectedItem as string ?? "Todos");
Lista.ItemsSource = visibles;
```

Solución: [página](../../laboratorio/solucion/FiltrosPage.xaml.cs) y [consultas](../../laboratorio/solucion/Logica.cs).
</details>

## Pruebas con las muestras iniciales

| Consulta | Resultado |
|---|---|
| Vacío / Todas / Todos | Luis Gil, Ana Ruiz, Eva Ruiz |
| `RUIZ` / Todas / Todos | Ana y Eva |
| Vacío / Madrid / VIP | Ana |
| Vacío / Todas / No VIP | Luis y Eva |
| Texto inexistente | Lista vacía; origen sigue con tres clientes |
| Volver a vacío / Todas / Todos | Recuperas los tres |

## Repetición

Añade un filtro «Con correo de ejemplo» sin cambiar los datos. Variante si sobra tiempo: Anterior/Siguiente sobre los visibles; botones deshabilitados en los extremos y ningún índice `-1` al no haber resultados.

**Pregunta:** ¿ToList convierte los objetos en copias independientes?
<details><summary>Respuesta</summary>Crea otra lista, pero normalmente conserva referencias a los mismos objetos. Filtrar no clona cada Cliente. No edites objetos compartidos creyendo que solo has cambiado la vista.</details>
