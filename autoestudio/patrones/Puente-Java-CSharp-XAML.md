# Puente Java → C# → XAML

[Planning](../README.md) · [Patrones](Datos-eventos-binding.md) · [Diagnóstico](Diagnostico-de-errores.md).

## Qué ya sabes y qué cambia

| Idea conocida | En estos ejercicios | Diferencia importante |
|---|---|---|
| Clase Java con campos/getters | Clase C# con propiedades `public string Nombre { get; set; }` | Binding busca propiedades públicas y sus nombres exactos |
| `new Cliente(...)` | `new Cliente { Nombre = ..., Vip = ... }` | El inicializador asigna propiedades después de crear la instancia |
| Referencia que puede ser null | `Cliente? seleccionado` | `?` expresa nulabilidad; valida antes de acceder |
| Listener de un botón | `Clicked="Anadir"` y manejador C# | XAML conecta el evento al método de esa página |
| Lista de objetos | `List<Cliente>` | Almacena, pero no notifica cambios de colección a la UI |
| Lista observable de interfaz | `ObservableCollection<Cliente>` | Notifica altas, bajas, limpieza y sustituciones |
| Filtrar con Stream | `Where`, `OrderBy`, `Average` | La lambda es similar; comprueba el vacío antes de Average |
| Parsear entrada | `TryParse(..., out valor)` | Fallar puede expresarse sin excepción |
| Operación asíncrona | `Task`, `await` | No uses `.Wait()`/`.Result` para bloquear el hilo visual |

## Qué hace XAML y qué no

```xml
<!-- Fragmento de una página, no un archivo XAML completo. -->
<Entry x:Name="Nombre" />
<Button Text="Añadir" Clicked="Anadir" />
```

`x:Class` vincula la vista con su clase parcial. `InitializeComponent()` carga los controles y las conexiones declaradas. Después puedes leer `Nombre.Text`.

```csharp
// Fragmento de un manejador dentro de esa clase parcial.
string nombre = Nombre.Text?.Trim() ?? "";
if (string.IsNullOrWhiteSpace(nombre)) return;
var cliente = new Cliente { Nombre = nombre };
```

XAML no conoce tu regla de negocio: que un correo deba ser único, que el nombre sea obligatorio o que debas escribir un archivo. Eso lo decides en C#.

## Tres palabras parecidas, tres trabajos distintos

- `x:Name="Nombre"`: nombre de un control, útil para acceder desde C#.
- `{Binding Nombre}`: propiedad del objeto que es contexto de datos.
- `{StaticResource Titulo}`: clave de un recurso, por ejemplo un Style.

No intentes reparar una de estas conexiones tocando otra.

## De dónde sale el dato de un evento

| Evento | `sender` | Datos útiles | Patrón |
|---|---|---|---|
| Clicked | Botón que se pulsó | El formulario está en sus controles | Leer Entries/CheckBox |
| SelectionChanged | CollectionView | `e.CurrentSelection` | Extraer Cliente |
| TextChanged | Entry | `e.NewTextValue` o Text actual | Actualizar búsqueda |
| ValueChanged | Slider/Stepper | `e.NewValue` | Actualizar label/progreso |
| SelectedIndexChanged | Picker | SelectedItem del Picker | Aplicar filtro |

**No conviertas siempre sender al modelo.** Un botón de guardar no es un Cliente.

## Cómo plantear cualquier manejador

Antes de escribir API, completa estas cinco líneas:

```text
ENTRADA: qué dato tengo y de dónde lo saco
TIPO: string?, bool, double, Cliente?, List<RegistroDiario>...
VALIDACIÓN: qué haría inválida esta operación
TRANSFORMACIÓN: qué objeto/lista/número quiero producir
SALIDA: qué colección, control o archivo debe cambiar
```

Ejemplo de filtro VIP: entrada `SelectedItem`, tipo `string`, validación valor por defecto, transformación lista donde Vip cumple condición, salida `ItemsSource`. No hay razón para modificar ni guardar clientes al hacer ese filtro.

**Pregunta:** ¿puedes entender la pantalla pero no saber qué escribir?
<details><summary>Respuesta práctica</summary>Empieza por la salida: «quiero una lista de Cliente». Retrocede: «necesito filtrar la colección original». Identifica la condición y el dato del control que la determina. Escribe esos pasos con variables intermedias antes de condensarlos en LINQ.</details>
