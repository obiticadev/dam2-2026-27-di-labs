# E2 · Lista dinámica con Label, no TextCell

**45 min: 10 entender, 22 construir, 8 comprobar, 5 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E2). [Planning](../../README.md).

## Resultado

Tres clientes aparecen como `Apellidos, Nombre`; los apellidos van en negrita. Añadir desde el formulario genera una fila nueva sin crear controles en C#.

## Dónde trabajar

- [`ListaPage.xaml`](../../laboratorio/inicio/ListaPage.xaml): construir la plantilla.
- [`ListaPage.xaml.cs`](../../laboratorio/inicio/ListaPage.xaml.cs): colección, asignación y alta.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | Constructor de la página (conectar) y clic en **Añadir** |
| ¿Qué leo? | `Nombre.Text`, `Apellidos.Text` |
| ¿Qué produzco? | Un `Cliente` nuevo en una `ObservableCollection<Cliente>` |
| ¿Dónde lo dejo? | La colección; la lista se entera sola mediante `ItemsSource` + `ItemTemplate` |

**Tu primera línea:** `private readonly ObservableCollection<Cliente> clientes = new();`

**Ejemplo hermano:** [E2 estanteria](../../ejemplos/E2-estanteria.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. Declara un campo `readonly ObservableCollection<Cliente>` y añade tres objetos ficticios.
2. Después de `InitializeComponent()`, conecta la colección a `Lista.ItemsSource`.
3. Dentro de `CollectionView.ItemTemplate`, crea un `DataTemplate`.
4. Empieza por `<Label Text="{Binding Nombre}" />`. Ejecuta antes de complicarlo.
5. Sustitúyelo por un Label con `FormattedText`, `FormattedString` y tres Span: apellidos, separador y nombre.
6. Declara `x:DataType="d:Cliente"` en el DataTemplate: el prefijo `d` ya está definido.
7. El botón valida nombre y apellidos, crea un objeto y llama a `Add`.

```text
ItemsSource = clientes
  fila 1 → Cliente Ana → Binding Nombre = "Ana"
  fila 2 → Cliente Luis → Binding Nombre = "Luis"
```

**El contexto de la fila es el cliente de esa fila.** No pongas `BindingContext = this` en la plantilla intentando arreglarlo.

## Pistas graduadas

<details><summary>1 · Qué se repite</summary>Se repite la plantilla una vez por objeto. No escribas un Label para Ana y otro para Luis.</details>
<details><summary>2 · La conexión C#</summary>

```csharp
private readonly ObservableCollection<Cliente> clientes = new();
// Tras InitializeComponent:
Lista.ItemsSource = clientes;
// Dentro del evento, tras validar:
clientes.Add(new Cliente { Nombre = Nombre.Text.Trim(), Apellidos = Apellidos.Text.Trim() });
```
</details>
<details><summary>3 · La conexión XAML</summary>

```xml
<CollectionView.ItemTemplate>
    <DataTemplate x:DataType="d:Cliente">
        <Label Padding="12">
            <Label.FormattedText>
                <FormattedString>
                    <Span Text="{Binding Apellidos}" FontAttributes="Bold" />
                    <Span Text=", " />
                    <Span Text="{Binding Nombre}" />
                </FormattedString>
            </Label.FormattedText>
        </Label>
    </DataTemplate>
</CollectionView.ItemTemplate>
```

Solución: [XAML](../../laboratorio/solucion/ListaPage.xaml) y [C#](../../laboratorio/solucion/ListaPage.xaml.cs).
</details>

## Pruebas y fallos deliberados

- Alta válida: aparece inmediatamente; vacíos: no añade.
- Comenta `ItemsSource`: la colección tiene datos, pero la lista no los recibe. Descoméntalo.
- Sin `x:DataType`, cambia `Nombre` por `Nombr`: binding inválido, texto vacío/aviso en depuración. Con binding compilado, el error puede detectarse al compilar. Restáuralo.
- Cambia directamente `clientes[0].Nombre`: con este modelo simple no hay notificación de propiedad. Sustituye `clientes[0]` por otro objeto y observa la diferencia.

## Repetición

Reconstruye la plantilla sin verla y añade ciudad en un segundo Label usando un Grid como raíz. La fila puede contener varios labels; no necesitas TextCell.

**Pregunta:** ¿ObservableCollection hace que cambiar `cliente.Nombre` actualice la fila?
<details><summary>Respuesta</summary>No. Notifica Add, Remove, Clear y sustitución. Para modificaciones de propiedades necesitas notificación de propiedad, o el patrón de sustitución que practicarás en E3. [Ejemplo de notificación](../../patrones/Datos-eventos-binding.md#notificación-de-propiedades-demostración-opcional).</details>
