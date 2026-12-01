# Cómo arrancar un ejercicio sin quedarte en blanco

[Planning](../README.md) · [Ejemplos resueltos](../ejemplos/README.md) · [Recetas](Datos-eventos-binding.md) · [Diagnóstico](Diagnostico-de-errores.md).

Quedarse en blanco casi nunca es falta de conocimiento: es no saber **cuál es la primera línea**. Este método te la da siempre.

## 1 · Las cuatro preguntas (2 minutos, en papel o en comentarios)

Antes de tocar el teclado, responde:

| Pregunta | Qué buscas | Dónde mirar |
|---|---|---|
| **¿Qué lo dispara?** | El evento: `Clicked`, `SelectionChanged`, `TextChanged`, `OnAppearing`… | El XAML de la vista: atributo con el nombre del método |
| **¿Qué leo?** | Los controles con `x:Name` y su tipo: `Entry.Text` es `string?`, `CheckBox.IsChecked` es `bool`, `Slider.Value` es `double` | El XAML de la vista |
| **¿Qué produzco?** | Un objeto (`Cliente`), una lista nueva (`List<Cliente>`), un archivo, un texto… | El apartado *Resultado* del enunciado |
| **¿Dónde lo dejo?** | Una colección (`Add`, `[i] =`, `Remove`), un `ItemsSource`, un `Label.Text`, un archivo | El apartado *Comprobaciones* del enunciado |

Si puedes contestar las cuatro, ya sabes escribir el método. Si no puedes contestar una, esa es tu duda real: búscala en la [receta](Datos-eventos-binding.md) correspondiente, no en la solución.

## 2 · La plantilla universal de un manejador

Casi todos los métodos de este autoestudio tienen la misma forma. **Cópiala como comentarios y rellena debajo de cada uno:**

```csharp
private void Accion(object sender, EventArgs e)
{
    // 1 · LEER       → sacar valores de los controles (y normalizar: Trim, ?? "")
    // 2 · VALIDAR    → si algo falla: mensaje en Estado + return
    // 3 · CONSTRUIR  → new Objeto { ... } o una lista nueva
    // 4 · APLICAR    → Add / sustituir / Remove / ItemsSource / guardar
    // 5 · INFORMAR   → Estado.Text = "qué ha pasado"; limpiar el formulario si toca
}
```

Variantes que vas a encontrar:

| Tipo de método | Pasos que cambian |
|---|---|
| Alta / modificación | Los cinco |
| Selección en lista | LEER = `e.CurrentSelection.FirstOrDefault() as T`; APLICAR = rellenar controles |
| Borrado | VALIDAR incluye `await DisplayAlert(...)`; el método pasa a `async void` |
| Filtro / consulta | CONSTRUIR = lista nueva con `Where`; APLICAR = `ItemsSource = lista` (nunca tocar el origen) |
| Guardar archivo | CONSTRUIR = líneas o JSON; APLICAR = escribir; envolver en `try/catch` |
| Cargar archivo | LEER = archivo a una lista **temporal**; APLICAR = `Clear` + `Add` solo si la lectura fue bien |
| `OnAppearing` | LEER = estado compartido; APLICAR = refrescar la pantalla. No sembrar datos de nuevo |

## 3 · Tu primera línea, según el ejercicio

| Si el ejercicio pide… | Primera línea que puedes escribir ya |
|---|---|
| Leer un Entry | `string nombre = Nombre.Text?.Trim() ?? "";` |
| Mostrar una colección | `private readonly ObservableCollection<Cliente> clientes = new();` |
| Reaccionar a una selección | `var elegido = e.CurrentSelection.FirstOrDefault() as Cliente;` |
| Modificar sin duplicar | `int indice = coleccion.IndexOf(seleccionado);` |
| Confirmar antes de borrar | `if (!await DisplayAlert("Borrar", "¿Seguro?", "Sí", "No")) return;` |
| Filtrar | `var visibles = new List<Cliente>();` (después, `foreach` + `if`) |
| Guardar texto | `var lineas = new List<string>();` |
| Cargar texto | `if (!File.Exists(ruta)) return (new(), 0);` |
| JSON | `string json = JsonSerializer.Serialize(lista);` |
| Navegar | `await Shell.Current.GoToAsync("//ruta");` |
| Definir un estilo | `<Style TargetType="Label">` dentro de `<ContentPage.Resources>` |

Escribir una línea, aunque sea provisional, rompe el bloqueo. Luego compila: el error del compilador ya es una pista.

## 4 · Construir por incrementos, no de golpe

1. Escribe los cinco comentarios.
2. Rellena **solo LEER** y muestra lo leído en `Estado.Text`. Ejecuta. ¿Ves el valor? Sigue.
3. Añade VALIDAR. Ejecuta con un campo vacío. ¿Sale el mensaje? Sigue.
4. Añade CONSTRUIR y APLICAR. Ejecuta. ¿Aparece la fila o el resultado?
5. Añade INFORMAR y limpieza. Pasa la tabla de comprobaciones del enunciado.

Cada ejecución debe durar segundos y comprobar **una** conexión. Si falla, sabes exactamente qué línea la ha roto.

## 5 · Protocolo de atasco (escalera de ayuda)

Sube un peldaño solo cuando hayas pasado **5 minutos** en el anterior sin avanzar:

1. **Releer las cuatro preguntas.** ¿Cuál no sabes contestar?
2. **Pista 1 del enunciado** (modelo mental).
3. **[Ejemplo resuelto](../ejemplos/README.md) del mismo ejercicio**: mismo patrón con libros en vez de clientes. Míralo, ciérralo y escribe tu versión.
4. **Pistas 2 y 3 del enunciado** (API y patrón mínimo).
5. **Solución del método concreto**, no de toda la página. Léela, ciérrala y reescríbela de memoria.
6. Al final del bloque, **repite la variante sin mirar nada**. Si no puedes, el patrón aún no es tuyo: vuelve a ella en la siguiente sesión.

Mirar la solución no es hacer trampa. Lo que no ayuda es copiarla sin cerrarla antes.

## 6 · Ejemplo: aplicar el método a E1

```csharp
private void Preparar(object sender, EventArgs e)
{
    // ¿Qué lo dispara?  Clicked="Preparar" del botón.
    // ¿Qué leo?         Nombre.Text, Ciudad.Text, Correo.Text (string?) y Vip.IsChecked (bool).
    // ¿Qué produzco?    Un Cliente.
    // ¿Dónde lo dejo?   En Resultado.Text, como texto.

    // 1 · LEER
    string nombre = Nombre.Text?.Trim() ?? "";
    // 2 · VALIDAR
    // 3 · CONSTRUIR
    // 4 · APLICAR + 5 · INFORMAR
}
```

Con las cuatro respuestas escritas, el resto del método es casi una traducción literal.
