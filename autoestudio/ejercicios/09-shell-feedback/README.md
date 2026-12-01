# E9 · Shell, ciclo de vida y feedback

**40 min: 8 entender, 14 construir, 8 comprobar, 10 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E9). [Planning](../../README.md).

## Resultado

Ir a una sección principal, abrir un detalle y volver; observar cuántas veces aparece la página y comprobar que los datos siguen compartidos. Diferenciar hover, pulsación y selección.

Trabaja en [`NavegacionPage.xaml.cs`](../../laboratorio/inicio/NavegacionPage.xaml.cs). Lee el [Shell](../../laboratorio/comun/AppShell.xaml), su [registro de ruta](../../laboratorio/comun/AppShell.xaml.cs) y la [página de detalle](../../laboratorio/comun/DetallePage.cs).

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | `OnAppearing` y los clics de navegación y Alternar |
| ¿Qué leo? | Las colecciones compartidas (solo para contarlas) |
| ¿Qué produzco? | Un resumen en texto, una navegación y estados visuales |
| ¿Dónde lo dejo? | `Resumen.Text`, `Shell.Current.GoToAsync` y el `VisualStateManager` de `Operacion` |

**Tu primera línea:** `await Shell.Current.GoToAsync("//clientes");`

**Ejemplo hermano:** [E9 navegacion estados](../../ejemplos/E9-navegacion-estados.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Shell · 25 minutos

1. Localiza FlyoutItem, ShellContent y ContentTemplate en el Shell proporcionado.
2. Implementa ir a clientes con ruta absoluta `//clientes`.
3. Implementa abrir `detalle` como ruta relativa registrada; el botón de vuelta de la página proporcionada usa `..`.
4. Añade un campo contador. Increméntalo en OnAppearing y presenta también Count de las colecciones.
5. Ve a clientes, añade uno y vuelve por el menú: el contador cambia y el número de clientes refleja el alta.
6. Abre detalle y vuelve: no crees otro AppShell ni otra aplicación.
7. Durante la repetición, dibuja el Shell de Tienda con TabBar y el de Bienestar con FlyoutItem. No necesitas cambiar el menú del laboratorio para completar los botones.

<details><summary>Pista 1 · Constructor frente a aparición</summary>El constructor prepara una instancia una vez. OnAppearing ocurre cada vez que se muestra. Ahí puedes refrescar una consulta; no debes resembrar los datos ni arrancar otro bucle permanente.</details>
<details><summary>Pista 2 · Llamadas</summary>

```csharp
await Shell.Current.GoToAsync("//clientes"); // Sección declarada en la jerarquía.
await Shell.Current.GoToAsync("detalle");    // Página secundaria registrada.
await Shell.Current.GoToAsync("..");         // Volver en la pila.
```

Un nombre de ruta no es una ruta de archivo. No uses `//detalle` para una página registrada exclusivamente como detalle.
</details>
<details><summary>Pista 3 · Árbol de tienda alternativo</summary>

```xml
<!-- Patrón parcial: dentro de Shell, con xmlns:p y páginas existentes. -->
<TabBar>
    <ShellContent Route="clientes" Title="Clientes" ContentTemplate="{DataTemplate p:ClientesPage}" />
    <ShellContent Route="consulta" Title="Consulta" ContentTemplate="{DataTemplate p:FiltrosPage}" />
</TabBar>
```

No lo añadas además de las mismas rutas ya existentes. Es una alternativa, no una segunda copia del menú. [Solución C#](../../laboratorio/solucion/NavegacionPage.xaml.cs).
</details>

## Feedback · 15 minutos

1. `Alternar` invierte `Operacion.IsEnabled`.
2. Aplica al Button Operacion estados Normal, PointerOver, Pressed y Disabled.
3. Comprueba con ratón, clic y teclado. No borres el indicador de foco nativo.
4. Ve a E3: el fondo Selected de la raíz de la fila permanece tras la pulsación; no es hover.
5. Observa el equivalente XAML en el [botón del integrador](../../proyecto-integrador/vistas/RegistroPage.xaml).

El laboratorio resuelto declara el grupo en C# para que no tengas que editar una vista compartida. En una aplicación normal puedes declararlo en XAML o en un estilo.

<details><summary>Pista · Un estado en C#</summary>

```csharp
var grupo = new VisualStateGroup { Name = "CommonStates" };
var estado = new VisualState { Name = "PointerOver" };
estado.Setters.Add(new Setter
{
    Property = Button.BackgroundColorProperty, Value = Color.FromArgb("#174634")
});
grupo.States.Add(estado);
// Añade también Normal, Pressed y Disabled antes de asignar el grupo:
VisualStateManager.SetVisualStateGroups(Operacion, new VisualStateGroupList { grupo });
```
</details>

## Pruebas

Ruta principal lleva a clientes; detalle abre una página secundaria y vuelve; las colecciones no se resetean; OnAppearing aumenta al regresar; hover cambia mientras el puntero está encima; deshabilitado impide operar; selección permanece identificada.

## Repetición

Escribe sin mirar las tres rutas y explica cuál afecta al historial de navegación. Después nombra los tres tipos de feedback sin mezclarlos.

**Pregunta:** ¿un Label tiene de forma nativa el mismo estado Pressed que un Button?
<details><summary>Respuesta</summary>No. Un Label no es un botón. Para acciones usa Button; si necesitas un gesto en un texto, TapGestureRecognizer conecta el gesto, pero no aporta automáticamente toda la interacción, accesibilidad y estados de un botón.</details>
