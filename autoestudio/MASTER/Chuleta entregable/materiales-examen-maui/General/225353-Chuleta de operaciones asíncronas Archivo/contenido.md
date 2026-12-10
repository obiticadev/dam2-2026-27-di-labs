Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301982/mod_resource/content/1/resumen_async_chuleta-v4.html

🖨️ Imprimir / Guardar PDF

Hoja de referencia rápida · C# y .NET MAUI

# Chuleta de operaciones asíncronas

Guía sintética de consulta rápida sobre `async`,
`await`, `Task`,
`Task.Run` y las clases esenciales para gestionar esperas,
cálculos pesados y cancelaciones sin congelar la interfaz.



1

## Palabras clave y tipos básicos

| Elemento | Qué hace | Ejemplo rápido | Regla clave |
| --- | --- | --- | --- |
| `async` | Habilita el uso de `await` dentro de un método. Por sí solo no crea hilos ni forma parte de interfaces. | `async Task CargarAsync()` | Solo es obligatorio si vas a escribir `await` dentro del método (sin él, Visual Studio avisa en amarillo). |
| `await` | Pausa la ejecución del método **sin congelar la pantalla** hasta que la tarea termina y devuelve su resultado. | `var txt = await LeerAsync();` | Solo puede escribirse dentro de un método marcado como `async`. |
| `Task` | Representa cualquier operación pendiente de terminar (espera de red/disco o trabajo) que **no devuelve dato**. | `Task GuardarAsync()` | No necesita `async` si solo reenvía otro `Task`. No implica «tarea pesada de CPU». |
| `Task<T>` | Representa una operación asíncrona que **devuelve un dato de tipo `T`** al completarse. | `async Task<int> ContarAsync()` | Al hacer `await`, obtienes directamente el `int`, no el `Task`. |
| `async void` | Ejecuta una tarea sin devolver control ni permitir capturar sus excepciones desde fuera. | `async void OnBotonClicked(...)` | Úsalo **solo** en manejadores de eventos de interfaz (`Clicked`, `OnAppearing`). |

### ¿Cuándo poner `async Task` y cuándo solo `Task`?

**`Task` no siempre tiene que ir precedido de `async`.**
Para quien llama al método con `await` da exactamente igual: lo único que importa es si dentro de las llaves `{ ... }` escribes `await` o no.

**Con `async Task` → Hay `await` dentro**
Cuando esperas una o varias tareas, haces acciones antes/después, o usas `try/catch` o `using`.

```
private async Task GuardarYNotificarAsync()
{
    await database.InsertAsync(usuario);
    await DisplayAlert("OK", "Guardado", "Cerrar");
}
```

**Solo `Task` (sin `async`) → Solo haces `return`**
Cuando el método es un intermediario que entrega la tarea tal cual, o devuelve `Task.CompletedTask` / `Task.FromResult(v)`.

```
private Task GuardarDirectoAsync()
{
    // Entrega el Task directamente sin await
    return database.InsertAsync(usuario);
}
```

**⚠️ Cuándo NO quitar `async`/`await`:**
Si el método tiene un bloque `try/catch` (no capturaría los errores de la tarea devuelta) o un `using` (cerraría el recurso antes de que la tarea termine), mantén siempre `async` y `await`.

2

## Control de ejecución, hilos y cancelación

| Elemento | Para qué sirve | Ejemplo rápido | Cuándo usarlo |
| --- | --- | --- | --- |
| `Task.Run(() => ...)` | Envía un **cálculo pesado de CPU** a un hilo secundario para evitar que se congele la pantalla. | `await Task.Run(() => Calcular());` | Solo en tareas intensivas de procesador (imágenes, cifrado, bucles largos). **No** en esperas de red o ficheros. |
| `Task.Delay(ms)` | Hace una pausa no bloqueante durante los milisegundos indicados. | `await Task.Delay(2000);` | Esperas o simulaciones de carga (sustituye siempre a `Thread.Sleep`). |
| `Task.WhenAll` | Espera a que **todas** las tareas de un grupo terminen a la vez. | `await Task.WhenAll(t1, t2);` | Ejecutar varias cargas independientes en paralelo para ahorrar tiempo. |
| `Task.WhenAny` | Espera únicamente a que termine la **primera** tarea en completarse. | `await Task.WhenAny(t1, t2);` | Quedarse con la respuesta más rápida o controlar un tiempo límite. |
| `CancellationTokenSource` | Objeto controlador que crea la señal de cancelación y la dispara. | `_cts.Cancel();` | En el evento de un botón *Cancelar* o al abandonar la pantalla. |
| `CancellationToken` | Testigo que recibe el método asíncrono para comprobar si debe detenerse. | `await CargarAsync(_cts.Token);` | Como parámetro en cualquier operación larga que pueda abortarse. |
| `OperationCanceledException` | Excepción lanzada cuando una tarea se detiene a través de un token. | `catch (OperationCanceledException)` | Para distinguir una cancelación del usuario de un fallo real. |
| `IProgress<T>` / `Progress<T>` | Comunica el porcentaje o mensaje de avance hacia los controles visuales. | `progreso.Report(0.5);` | Actualizar una `ProgressBar` o una etiqueta paso a paso. |
| `finally` | Bloque que se ejecuta **siempre**, haya éxito, error o cancelación. | `btn.IsEnabled = true;` | Apagar el `ActivityIndicator` y reactivar botones bloqueados. |

### ¿Cuándo basta con `await` y cuándo necesitas `Task.Run`?

**`Task` no es solo para tareas pesadas:** representa cualquier operación que tarda en completarse.
Lo que decide si usas `Task.Run` es si la operación espera una respuesta externa o consume procesador:

**Tareas de espera (I/O) → Solo `await`**
APIs REST, leer ficheros, consultar SQLite o `Task.Delay`. Liberan la pantalla mientras esperan sin gastar otro hilo.
`string json = await http.GetStringAsync(url);`

**Tareas pesadas de cálculo (CPU) → `await Task.Run(...)`**
Procesar imágenes, cifrar archivos, ordenar millones de datos o bucles muy largos. Se mueven a otro hilo para no congelar la UI.
`int r = await Task.Run(() => CalcularPrimos());`

### Patrón esencial para cualquier botón asíncrono en .NET MAUI

Si solo recuerdas una estructura al programar una pantalla, aplica siempre este ciclo de tres pasos:

**1. Antes del await**
Desactiva el botón para evitar dobles clics y enciende el `ActivityIndicator`.

**2. Dentro de try / catch**
Lanza la operación con `await` y captura cancelaciones o errores sin cerrar la app.

**3. Dentro de finally**
Apaga el indicador y vuelve a habilitar el botón pase lo que pase.

Plantilla mínima de evento Clicked (.xaml.cs)
Copiar

```
private async void OnCargarClicked(object sender, EventArgs e)
{
    btnCargar.IsEnabled = false;       // 1. Preparar interfaz
    indicador.IsRunning = true;

    try
    {
        var datos = await CargarDatosAsync(_cts.Token);  // 2. Esperar sin bloquear
        lblEstado.Text = $"Cargados {datos.Count} elementos.";
    }
    catch (OperationCanceledException) { lblEstado.Text = "Cancelado."; }
    catch (Exception ex) { lblEstado.Text = $"Error: {ex.Message}"; }
    finally
    {
        indicador.IsRunning = false;   // 3. Restaurar siempre la interfaz
        btnCargar.IsEnabled = true;
    }
}
```

Operaciones Asíncronas en C# y .NET MAUI · Hoja de consulta rápida