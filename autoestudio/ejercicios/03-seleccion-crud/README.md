# E3 · La selección conecta lista y formulario

**40 min: 8 entender, 22 construir, 7 comprobar, 3 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E3). [Planning](../../README.md).

## Resultado

Seleccionar un cliente carga el formulario. Puedes añadir, modificar, confirmar un borrado o limpiar. La fila seleccionada tiene un fondo distinto. Todavía no se escribe un archivo.

Completa [`ClientesPage.xaml.cs`](../../laboratorio/inicio/ClientesPage.xaml.cs). La [vista](../../laboratorio/vistas/ClientesPage.xaml) y tres clientes están proporcionados, independientemente de E2.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | `SelectionChanged` de la lista y los clics de Añadir/Modificar/Borrar/Limpiar |
| ¿Qué leo? | El cliente tocado (`e.CurrentSelection`) y los Entry/CheckBox |
| ¿Qué produzco? | Un `Cliente` validado (nuevo o con el mismo `Id`) |
| ¿Dónde lo dejo? | `DatosLab.Clientes`: `Add`, `[indice] =` o `Remove` |

**Tu primera línea:** `seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;`

**Ejemplo hermano:** [E3 catalogo crud](../../ejemplos/E3-catalogo-crud.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. En `Seleccionar`, obtén el primer elemento de `e.CurrentSelection` como `Cliente` y guárdalo en el campo `seleccionado`.
2. Si es null, termina; en caso contrario, rellena cada control.
3. Implementa `LeerFormulario`: obligatorios nombre/apellidos/correo y correo único sin distinguir mayúsculas. Devuelve null si falla.
4. Para añadir, genera un Id nuevo. Para modificar, conserva el Id y excluye ese mismo Id de la búsqueda de duplicados.
5. Modifica sustituyendo la posición del objeto en `DatosLab.Clientes`, no usando `Add`.
6. Borra solo después de `await DisplayAlert(..., "Borrar", "Cancelar")` y confirmación positiva.
7. Limpia controles, referencia seleccionada y `SelectedItem`. No dejes un cliente invisible como destino de la siguiente operación.

## Pistas graduadas

<details><summary>1 · Del objeto al control</summary>

`seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;` y después `Nombre.Text = seleccionado.Nombre;`. `sender` es la lista, no el cliente.
</details>
<details><summary>2 · Modificar sin duplicar</summary>

```csharp
int indice = DatosLab.Clientes.IndexOf(seleccionado);
// Antes: validar seleccionado, validar formulario y comprobar indice >= 0.
DatosLab.Clientes[indice] = actualizado;
```

`actualizado.Id` debe conservar el Id anterior. No modifiques el original antes de validar.
</details>
<details><summary>3 · Validación de duplicados</summary>

```csharp
bool repetido = DatosLab.Clientes.Any(c => c.Id != id &&
    string.Equals(c.Correo, correo, StringComparison.OrdinalIgnoreCase));
```

En un alta `id` es null, por lo que ningún cliente queda excluido. [Solución completa](../../laboratorio/solucion/ClientesPage.xaml.cs).
</details>

## Pruebas

| Caso | Esperado |
|---|---|
| Modificar sin selección | Aviso, sin cambio |
| Seleccionar a Ana | Sus campos aparecen a la derecha |
| Cambiar ciudad y modificar | Misma cantidad de clientes, fila/datos actualizados |
| Correo de Luis para Ana | Rechazo de duplicado |
| Limpiar y modificar | No se modifica la selección anterior |
| Borrar y cancelar | Colección intacta |
| Borrar y confirmar | Desaparece solo ese cliente |

## Repetición

Escribe sin mirar `Seleccionar` y `LimpiarFormulario`. Después explica en voz alta qué objeto se borra y por qué `sender` no es ese objeto.

**Pregunta:** ¿por qué conserva el Id la modificación aunque cambie el correo?
<details><summary>Respuesta</summary>El Id es la identidad estable; el correo es un dato editable con una restricción de unicidad. En el diccionario del profesor el correo actúa como clave; cambiarlo exige gestionar esa clave. Aquí evitamos mezclar ambas responsabilidades.</details>
