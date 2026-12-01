# E8 · Leer valores, filtrar fechas y calcular

**25 min: 6 entender, 12 construir, 5 comprobar, 2 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E8). [Planning](../../README.md).

## Resultado

Crear un registro con nota, fecha, actividad 0–10 y energía 1–5. Mostrar progreso al mover el slider, consultar por rango y borrar un registro con confirmación. Se guarda desde E7, no desde esta página.

Completa [`BienestarPage.xaml.cs`](../../laboratorio/inicio/BienestarPage.xaml.cs) y `Consultas.EnRango` en [`Logica.cs`](../../laboratorio/inicio/Logica.cs). La [vista](../../laboratorio/vistas/BienestarPage.xaml) está hecha.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | `ValueChanged` de Slider y Stepper, clic en Añadir/Calcular y `SelectionChanged` para borrar |
| ¿Qué leo? | `Fecha.Date`, `Nota.Text`, `Actividad.Value`, `Energia.Value`, `Desde.Date`, `Hasta.Date` |
| ¿Qué produzco? | Un `RegistroDiario`, o la lista de visibles y sus medias |
| ¿Dónde lo dejo? | `DatosLab.Registros`, `Lista.ItemsSource`, `Promedio.Text` y las barras |

**Tu primera línea:** `BarraActividad.Progress = e.NewValue / 10.0;`

**Ejemplo hermano:** [E8 diario lectura](../../ejemplos/E8-diario-lectura.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. `CambiarActividad`: toma `e.NewValue`, actualiza el label y divide entre `10.0` para Progress. Comprueba que los controles ya se han inicializado.
2. `CambiarEnergia`: presenta el valor actual. No añadas otra suscripción con `+=`: ya está declarada en XAML.
3. Añadir: nota obligatoria; crea `RegistroDiario` con Fecha/Nota/Actividad/Energia y añade a `DatosLab.Registros`.
4. Muestra: tras confirmar, sustituye por dos registros de hoy, actividades 4/8 y energías 2/4.
5. Consultar: Desde no posterior a Hasta; compara `.Date` para incluir el día final aunque el registro tenga hora.
6. Ordena por fecha descendente. Si no hay datos, muestra Sin datos y progreso cero; no llames a Average.
7. Con datos, calcula ambas medias. Actividad se normaliza con `/10.0`, energía con `/5.0`.
8. Al pulsar una fila, confirma el borrado y busca su Id en la colección original, no en otra lista deserializada.

## Pistas graduadas

<details><summary>1 · Qué ocurre con un slider</summary>El evento trae un número (`double`), no el texto de un Entry. No necesitas convertirlo desde string. Progress representa una proporción entre cero y uno.</details>
<details><summary>2 · Filtro temporal</summary>

```csharp
var visibles = registros
    .Where(r => r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date)
    .OrderByDescending(r => r.Fecha).ToList();
```

Comprobar el rango antes del filtro y el vacío antes de Average.
</details>
<details><summary>3 · Borrado seguro por identidad</summary>

```csharp
var original = DatosLab.Registros.FirstOrDefault(r => r.Id == registro.Id);
if (original is not null) DatosLab.Registros.Remove(original);
```

Soluciones: [página](../../laboratorio/solucion/BienestarPage.xaml.cs), [EnRango](../../laboratorio/solucion/Logica.cs).
</details>

## Pruebas

| Caso | Esperado |
|---|---|
| Slider en 5 | Label 5; Progress 0,5 |
| Muestra 4/8 y 2/4 | Medias 6 y 3; barra de actividad 0,6 |
| Rango que no incluye los registros | Sin datos; barra cero |
| Desde > Hasta | Error claro; sin estadísticas anteriores engañosas |
| Registro en el último día con hora | Incluido por comparar Date |
| Borrado cancelado | No cambia nada |
| Borrado confirmado y guardado E7 | No vuelve tras reiniciar y cargar |

La semana inicial incluye hoy y los seis días anteriores. `Today.AddDays(-7)` más hoy incluiría ocho fechas si ambos extremos son inclusivos.

## Repetición

Sin mirar, escribe una estadística de energía y su progreso `/5.0`. Explica qué lista se usa para consultar, cuál para borrar y qué llamada hace persistente ese borrado.

**Pregunta:** ¿por qué `nuevaLista.Remove(registroViejo)` puede no borrar aunque los valores coincidan?
<details><summary>Respuesta</summary>Estas clases comparan referencias si no redefinen igualdad. Una nueva deserialización crea instancias distintas. Identifica el registro por Id y elimina la instancia de la colección que realmente mantienes.</details>
