# E4 · Presets y ámbito de estilos

**25 min: 7 entender, 10 construir, 4 comprobar, 4 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E4). [Planning](../../README.md).

## Resultado

Dos labels reciben un estilo sin declararlo. Otro usa un preset explícito; un cuarto hereda de ese preset. Una propiedad local demuestra la prioridad sobre un Setter.

Trabaja en [`EstilosPage.xaml`](../../laboratorio/inicio/EstilosPage.xaml). El code-behind no necesita lógica. Lee también los recursos globales de [`App.xaml`](../../soporte/App.xaml), pero **no los cambies** para este ejercicio: son compartidos por las cuatro aplicaciones.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | Nada: es XAML declarativo, sin eventos |
| ¿Qué leo? | Las propiedades que quieres repetir (`TextColor`, `FontSize`, `FontAttributes`) |
| ¿Qué produzco? | Tres `Style`: implícito, `Destacado` y `Aviso` |
| ¿Dónde lo dejo? | `ContentPage.Resources` y el atributo `Style` de cada Label |

**Tu primera línea:** `<Style TargetType="Label">`

**Ejemplo hermano:** [E4 estilos ficha](../../ejemplos/E4-estilos-ficha.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. Crea en `ContentPage.Resources` un `Style TargetType="Label"` sin clave: texto verde oscuro y tamaño 18.
2. Ejecuta: los labels de esa página reciben el estilo implícito.
3. Crea `Style x:Key="Destacado" TargetType="Label"`: tamaño 24 y negrita.
4. Asigna `{StaticResource Destacado}` solo al tercer label.
5. Crea `Aviso` con `BasedOn="{StaticResource Destacado}"` y cambia el color a rojo oscuro.
6. Mantén un label con `TextColor` local: ese valor prevalece sobre el Setter.
7. Ve a otra página: el estilo implícito local no debe haberse propagado allí.

## Pistas graduadas

<details><summary>1 · Dónde buscar recursos</summary>Los recursos próximos tienen prioridad de búsqueda sobre los de la aplicación. Define un estilo de página en ContentPage.Resources y uno global en Application.Resources. AppShell se ocupa principalmente de la navegación, no de actuar como almacén obligatorio de todos los presets.</details>
<details><summary>2 · Forma de un preset</summary>

```xml
<Style x:Key="Destacado" TargetType="Label">
    <Setter Property="FontSize" Value="24" />
    <Setter Property="FontAttributes" Value="Bold" />
</Style>
```
</details>
<details><summary>3 · Herencia y uso</summary>

```xml
<Style x:Key="Aviso" TargetType="Label" BasedOn="{StaticResource Destacado}">
    <Setter Property="TextColor" Value="#8C2C20" />
</Style>
<!-- En el contenido: -->
<Label Text="Revisa el formulario" Style="{StaticResource Aviso}" />
```

No asumas que un estilo explícito hereda automáticamente el implícito local: usa BasedOn para expresar la herencia que necesitas. [Solución](../../laboratorio/solucion/EstilosPage.xaml).
</details>

## Pruebas

Los dos primeros labels tienen 18; Destacado tiene 24; Aviso tiene 24 y color distinto; el label con color local mantiene su color; los botones conservan el estilo global.

## Repetición

Define `DatoSecundario`, aplícalo a dos labels y cambia el tamaño en un solo lugar. Explica dónde lo pondrías si lo usaran cinco páginas.

**Pregunta:** ¿StaticResource y Binding resuelven lo mismo?
<details><summary>Respuesta</summary>No. StaticResource busca una clave en los diccionarios de recursos. Binding busca propiedades en un contexto de datos. Un recurso inexistente no se arregla cambiando la colección.</details>
