# Recetas de construcción

[Planning](../README.md) · [Puente desde Java](Puente-Java-CSharp-XAML.md).

Los fragmentos son **patrones parciales**, para insertar en una página o clase con los modelos y controles indicados. Los programas completos están en `laboratorio/solucion/` y `proyecto-integrador/solucion/`.

## Colección → filas

```csharp
private readonly ObservableCollection<Cliente> clientes = new();
// En el constructor, después de InitializeComponent():
Lista.ItemsSource = clientes;
```

```xml
<!-- Dentro de CollectionView; requiere xmlns:d hacia Autoestudio.Datos. -->
<CollectionView.ItemTemplate>
    <DataTemplate x:DataType="d:Cliente">
        <Label Text="{Binding NombreCompleto}" Padding="12" />
    </DataTemplate>
</CollectionView.ItemTemplate>
```

`clientes.Add(objeto)` notifica una fila nueva. No llames a `Children.Add(new Label(...))` para construir una lista de datos. [E2](../ejercicios/02-lista-labels/README.md).

## BindingContext no es ItemsSource

- `ItemsSource` recibe una secuencia y crea las filas.
- Cada fila recibe como contexto su objeto.
- `BindingContext` de una página puede ser un objeto con propiedades a las que se enlazan sus controles.

Si usas `Lista.ItemsSource = clientes`, no necesitas poner toda la página como BindingContext. Si escribes `ItemsSource="{Binding Clientes}"`, entonces sí necesitas que el contexto tenga una propiedad pública `Clientes`.

## Selección → formulario

```csharp
seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
if (seleccionado is null) return;
Nombre.Text = seleccionado.Nombre;
```

Limpiar debe hacer las dos cosas: `seleccionado = null` y `Lista.SelectedItem = null`. [E3](../ejercicios/03-seleccion-crud/README.md).

## Modificar sin notificación de propiedades

```csharp
int indice = clientes.IndexOf(seleccionado);
if (indice < 0) return;
clientes[indice] = new Cliente
{
    Id = seleccionado.Id,
    Nombre = Nombre.Text.Trim(),
    Apellidos = Apellidos.Text.Trim()
    // En un caso real, conserva/asigna también los demás campos.
};
```

Valida antes; el fragmento solo muestra la sustitución. ObservableCollection notifica el reemplazo. No añadas un segundo cliente para «modificar».

## Notificación de propiedades: demostración opcional

No es necesaria para el camino principal. Úsala solo para entender por qué una propiedad cambia en memoria pero no en pantalla.

```csharp
using System.ComponentModel;
using System.Runtime.CompilerServices;

public class ClienteObservable : INotifyPropertyChanged
{
    private string nombre = "";
    public string Nombre
    {
        get => nombre;
        set
        {
            if (nombre == value) return;
            nombre = value;
            Avisar();
            Avisar(nameof(Saludo)); // Propiedad calculada que también depende del nombre.
        }
    }
    public string Saludo => $"Hola, {Nombre}";
    public event PropertyChangedEventHandler? PropertyChanged;
    private void Avisar([CallerMemberName] string? propiedad = null) =>
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propiedad));
}
```

Prueba parcial: usa una colección de ClienteObservable y una plantilla enlazada a Nombre; después cambia `clientes[0].Nombre`. La fila puede actualizarse sin sustituir el objeto. Si enlazas a Saludo, también necesita el aviso correspondiente.

`TwoWay` permite que una edición viaje hacia una propiedad del contexto, pero no inventa la validación ni vuelve observable una clase por arte de magia. En este recorrido leemos el formulario explícitamente.

## Filtrar → vista, no almacén

```csharp
var visibles = clientes.Where(c => c.Vip).OrderBy(c => c.Apellidos).ToList();
Lista.ItemsSource = visibles;
```

Vaciar la búsqueda debe reconstruir los visibles desde el origen completo. [E5](../ejercicios/05-filtros/README.md).

## Texto ↔ objetos

```text
Guardar: colección → foreach → interpolación de seis campos → WriteAllLines
Cargar: ReadAllLines → Split → Length/TryParse → objeto → colección
```

Preparar todas las líneas antes de escribir permite validar antes de tocar el archivo. Archivo vacío representa cero clientes. [E6](../ejercicios/06-archivo-texto/README.md).

## JSON ↔ objetos

```csharp
string json = JsonSerializer.Serialize(registros);
var recuperados = JsonSerializer.Deserialize<List<RegistroDiario>>(json)
    ?? throw new InvalidDataException("Se esperaba una lista.");
```

La deserialización crea instancias nuevas. Borrar por Id evita depender de igualdad por referencia. [E7](../ejercicios/07-json/README.md).

## Rango → media → progreso

```csharp
var visibles = registros.Where(r => r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date).ToList();
if (visibles.Count == 0) { /* mostrar Sin datos; progreso cero */ return; }
double media = visibles.Average(r => r.Actividad);
barra.Progress = media / 10.0;
```

El rango debe validarse antes. No dividas entre 100 si la escala es 0–10. [E8](../ejercicios/08-bienestar/README.md).

## Recursos → estilos

```xml
<!-- Dentro de ContentPage.Resources: -->
<Style TargetType="Label"><Setter Property="FontSize" Value="18" /></Style>
<Style x:Key="TituloLocal" TargetType="Label"><Setter Property="FontAttributes" Value="Bold" /></Style>
<!-- En el contenido: -->
<Label Text="Dato" />
<Label Text="Clientes" Style="{StaticResource TituloLocal}" />
```

El primero es implícito; el segundo se solicita por clave. Un diccionario externo se incorpora mediante MergedDictionaries en App.xaml, como en tu tienda. [E4](../ejercicios/04-estilos/README.md).

## Ampliación: conversor VIP → texto

Opcional, fuera del mínimo de ocho horas. Define en el proyecto una clase que implemente `IValueConverter`:

```csharp
public class VipTextoConverter : IValueConverter
{
    public object Convert(object value, Type targetType, object parameter, System.Globalization.CultureInfo culture)
        => value is true ? "Sí" : "No";
    public object ConvertBack(object value, Type targetType, object parameter, System.Globalization.CultureInfo culture)
        => throw new NotSupportedException();
}
```

Registra una instancia con clave `VipTexto` en Resources, usando un prefijo xmlns que corresponda al namespace de tu clase. En la plantilla: `<Label Text="{Binding Vip, Converter={StaticResource VipTexto}}" />`. Si registras solo un nombre en XAML sin crear la clase o el recurso, la fila no puede resolverlo.

## Ampliación: reloj sin duplicar temporizadores

Opcional: crea **un solo** `IDispatcherTimer` en el constructor después de InitializeComponent; configura un intervalo de un segundo y una sola suscripción Tick. En OnAppearing llama a Start y en OnDisappearing a Stop. No crees y suscribas un nuevo timer cada vez que vuelves.

```csharp
// Campos y fragmentos dentro de una ContentPage con Label Reloj:
private readonly IDispatcherTimer reloj;
// En el constructor:
reloj = Dispatcher.CreateTimer();
reloj.Interval = TimeSpan.FromSeconds(1);
reloj.Tick += (_, _) => Reloj.Text = DateTime.Now.ToString("HH:mm:ss");
// Dentro de OnAppearing, tras base.OnAppearing(): reloj.Start();
// Dentro de OnDisappearing, antes/después de base: reloj.Stop();
```

No añadas un bucle mientras otro ya está funcionando. El objetivo del examen es controlar el ciclo de vida, no que el reloj «parezca funcionar» con dos tareas ocultas.
