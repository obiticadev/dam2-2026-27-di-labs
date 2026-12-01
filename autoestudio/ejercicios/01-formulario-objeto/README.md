# E1 · Leer un control y construir un objeto

**25 min: 5 entender, 12 construir, 5 comprobar, 3 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E1). [Volver al planning](../../README.md).

## Resultado

Al pulsar Preparar cliente, un label muestra nombre, ciudad, correo y Sí/No para VIP. No hay lista ni archivo todavía. Los espacios exteriores del nombre desaparecen; un nombre vacío impide crear el objeto.

## Dónde trabajar

- Completa [`FormularioPage.xaml.cs`](../../laboratorio/inicio/FormularioPage.xaml.cs), método `Preparar`.
- Lee la [vista proporcionada](../../laboratorio/vistas/FormularioPage.xaml) para localizar `x:Name` y `Clicked`.
- Modelo proporcionado: [`Cliente`](../../soporte/Modelos.cs).

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | Clic en **Preparar cliente** (`Clicked="Preparar"`) |
| ¿Qué leo? | `Nombre.Text`, `Ciudad.Text`, `Correo.Text` (`string?`) y `Vip.IsChecked` (`bool`) |
| ¿Qué produzco? | Un `Cliente` |
| ¿Dónde lo dejo? | `Resultado.Text` |

**Tu primera línea:** `string nombre = Nombre.Text?.Trim() ?? "";`

**Ejemplo hermano:** [E1 ficha libro](../../ejemplos/E1-ficha-libro.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. Escribe cuatro comentarios: leer, validar, crear, presentar.
2. Lee el texto del nombre con una alternativa para `null` y aplica `Trim()`.
3. Si no queda contenido, escribe el error en `Resultado` y termina con `return`.
4. Construye un `Cliente` a partir de los controles; VIP procede de `IsChecked`, no de `Text`.
5. Presenta las propiedades del objeto en el label. No vuelvas a leer los controles para montar el resultado.

Antes de programar, rellena mentalmente: `Nombre.Text` es `string?`; `Vip.IsChecked` es `bool`; el resultado que quiero es un `Cliente`.

## Pistas graduadas

<details><summary>1 · Modelo mental</summary>

El evento no contiene todos los valores del formulario. Es el aviso para que leas los controles que tienen `x:Name`.
</details>
<details><summary>2 · API</summary>

`Nombre.Text?.Trim() ?? ""`, `string.IsNullOrWhiteSpace`, `new Cliente { ... }`, `Resultado.Text`.
</details>
<details><summary>3 · Patrón mínimo</summary>

```csharp
string nombre = Nombre.Text?.Trim() ?? "";
if (string.IsNullOrWhiteSpace(nombre))
{
    Resultado.Text = "Escribe un nombre.";
    return;
}
var cliente = new Cliente { Nombre = nombre, Vip = Vip.IsChecked };
Resultado.Text = cliente.Nombre;
```

Ahora añade los otros campos. [Solución completa](../../laboratorio/solucion/FormularioPage.xaml.cs).
</details>

## Comprobaciones

| Acción | Debe suceder |
|---|---|
| Nombre `  Ana  ` | El objeto contiene `Ana` |
| Nombre vacío o solo espacios | Error, sin resultado de éxito |
| VIP marcado | El resultado dice Sí |
| Cambiar el Entry sin pulsar | El resultado anterior no cambia por sí solo |

## Repetición sin copiar

Añade una propiedad `Telefono` al modelo compartido, un Entry y su recorrido completo. Si no quieres editar el modelo proporcionado, usa una clase local `Contacto` para la variante. No basta con dibujar el control: el dato debe llegar al objeto y volver al label.

**Comprueba que lo entiendes:** ¿`x:Name="Nombre"` y `{Binding Nombre}` significan lo mismo?
<details><summary>Respuesta</summary>`x:Name` identifica un control para el code-behind. Un binding busca una propiedad en su contexto de datos. Pueden compartir una palabra sin representar el mismo objeto.</details>
