Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque2_fundamentos_async.html

☰ Apartados del Bloque



Bloque 2 · 2º DAM

◀ Ocultar

## Fundamentos de async / await

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Apartados de este bloque

* [2.1
  Anatomía de async y await](#sec-2-1)
* [2.2
  Tipos de retorno: Task, Task<T> y async void](#sec-2-2)
* [2.3
  Trazador paso a paso del flujo](#sec-2-3)
* [2.4
  Control de errores con try / catch](#sec-2-4)
* [2.5
  Secuencial vs. Task.WhenAll](#sec-2-5)
* [2.6
  Autoevaluación rápida](#sec-2-6)

Desarrollo de Interfaces · 2º DAM  
Bloque 2 · Sintaxis en C#





[Inicio del curso](contenido.md)
›
Bloque 2 · Fundamentos de async y await en C#


Bloque 2 de 5 · Sintaxis y control de flujo

# Fundamentos de `async` y `await` en Code-Behind

Cómo escribir métodos asíncronos limpios en C#, qué tipo de retorno elegir en cada situación, cómo capturar
errores sin cerrar la ventana y cómo combinar varias tareas de carga.



2.1

## Anatomía de la pareja `async` y `await`

En C#, `async` y `await` forman un equipo inseparable que
permite escribir código asíncrono con la misma claridad con la que leemos instrucciones secuenciales de arriba abajo:

* **El modificador `async` en la firma del método:** No hace que el método se
  ejecute automáticamente en otro hilo. Su única función es **habilitar el uso de `await`**
  dentro de sus llaves y permitir que el compilador gestione la pausa y reanudación del método.
* **El operador `await` delante de una tarea (`Task`):**
  Indica al programa: *«inicia esta operación lenta, devuelve el control al hilo de interfaz para que la ventana
  siga viva y, cuando la operación termine, vuelve exactamente a esta línea con el resultado»*.
* **Convención de nombres en .NET:** Por estándar oficial, todo método propio que devuelva un
  `Task` debe terminar con el sufijo **`Async`**
  (por ejemplo, `GuardarNotasAsync()`), salvo los manejadores de eventos de controles
  (`OnGuardarClicked`).

MainPage.xaml.cs · Estructura básica
Copiar

```
// 1. Método auxiliar reutilizable: lleva 'async', devuelve 'Task<string>' y termina en 'Async'
private async Task<string> LeerConfiguracionAsync()
{
    string ruta = Path.Combine(FileSystem.AppDataDirectory, "config.txt");

    // 'await' extrae el string del Task<string> sin congelar la UI
    string texto = await File.ReadAllTextAsync(ruta);
    return texto;
}

// 2. Manejador del botón: espera nuestro método auxiliar con 'await'
private async void OnCargarConfigClicked(object sender, EventArgs e)
{
    string datos = await LeerConfiguracionAsync();
    configEditor.Text = datos;
}
```

2.2

## Tipos de retorno: `Task`, `Task<T>` y `async void`

Al declarar un método con `async` en C#, solo existen **tres tipos de retorno**
habituales. Elegir el correcto es vital para que otros métodos puedan esperarlo y capturar sus errores:

async Task

#### 1. Acción sin valor de vuelta

Equivale al `void` tradicional, pero devuelve un objeto `Task`
que permite al llamador hacer `await` para saber cuándo ha terminado (p. ej. guardar
un fichero o insertar en SQLite).

async Task<T>

#### 2. Operación que devuelve un dato

Representa una promesa que entregará un valor de tipo `T` al completarse.
Dentro del método haces `return dato;` y quien lo llama obtiene `T`
al aplicar `await`.

async void

#### 3. Solo para eventos de interfaz

No se puede esperar con `await`. Úsalo **exclusivamente en eventos**
como `Clicked`, `TextChanged` o `OnAppearing`,
donde la firma del evento exige `void`.

¿Por qué debes evitar `async void` en tus propios métodos?
Si creas un método propio como `private async void GuardarDatos()` en lugar de
`private async Task GuardarDatosAsync()`, quien lo llame **no podrá esperarlo con
`await`** (actualizará la etiqueta antes de que termine de guardar) y cualquier
excepción no controlada dentro de él cerrará la aplicación de golpe.

2.3

## Trazador interactivo: ¿qué ocurre línea a línea en un `await`?

Pulsa **«Siguiente paso»** para seguir el recorrido exacto de ejecución cuando el usuario pulsa el botón
de guardar un informe en disco desde `MainPage.xaml.cs`:

1private async void OnGuardarClicked(object s, EventArgs e)

2{

3 estadoLabel.Text = "Guardando informe...";

4 await File.WriteAllTextAsync(ruta, textoInforme);

5 estadoLabel.Text = "¡Informe guardado!";

6}

Paso 1 de 5 · Inicio del evento

#### El usuario pulsa el botón

El evento `Clicked` comienza a ejecutarse de forma síncrona sobre el hilo principal de la interfaz.

🔵 Hilo UI: Ejecutando código del evento (línea 1).

Siguiente paso ▶

↺ Reiniciar

Ventaja directa para modificar controles visuales
Fíjate en el **Paso 4 (línea 5)**: al terminar el `await`, el código
**reanuda automáticamente sobre el mismo hilo de interfaz**. Por eso puedes modificar
`estadoLabel.Text` directamente sin errores de acceso entre hilos.

2.4

## Control de errores con `try / catch` en métodos asíncronos

Al trabajar con ficheros en disco o consultas a SQLite siempre pueden ocurrir imprevistos: que el archivo aún no
exista, que falten permisos o que un registro esté corrupto. Gracias a `await`, las
excepciones se capturan con un bloque `try / catch` convencional:

MainPage.xaml.cs · Captura limpia de excepciones
Copiar

```
private async void OnLeerNotasClicked(object sender, EventArgs e)
{
    try
    {
        string ruta = Path.Combine(FileSystem.AppDataDirectory, "notas.txt");

        // Si el fichero no existe o falla el disco, 'await' lanza la excepción aquí
        string contenido = await File.ReadAllTextAsync(ruta);
        notasEditor.Text = contenido;
    }
    catch (FileNotFoundException)
    {
        // Podemos usar await DisplayAlert dentro del catch sin problema
        await DisplayAlert("Archivo no encontrado", "Todavía no has guardado ninguna nota.", "Entendido");
    }
    catch (Exception ex)
    {
        await DisplayAlert("Error al leer", $"Detalle: {ex.Message}", "Cerrar");
    }
}
```

Regla de oro para eventos `async void`
Como un evento `async void` no devuelve ningún `Task` que
pueda ser vigilado desde fuera, **envuelve siempre su interior en un bloque `try / catch`**
cuando accedas a ficheros o bases de datos. Así mostrarás un aviso amable al usuario en lugar de cerrar la app.

2.5

## Carga secuencial vs. carga simultánea (`Task.WhenAll`)

Imagina que al abrir una pantalla de resumen necesitas cargar dos ficheros independientes: `clientes.json`
(tarda 1,5 s) y `productos.json` (tarda 1,5 s). Observa las dos formas de hacerlo:

### 🐢 Secuencial (1,5 s + 1,5 s = 3,0 s)

Uno detrás de otro
Copiar

```
// Espera a que acabe clientes ANTES de empezar productos
string clientes = await File.ReadAllTextAsync(rutaClientes);
string productos = await File.ReadAllTextAsync(rutaProductos);

ActualizarPantalla(clientes, productos);
```

### ⚡ Simultánea con `Task.WhenAll` (1,5 s)

Lanzadas a la vez
Copiar

```
// 1. Inicia ambas lecturas sin esperar todavía
Task<string> tareaClientes = File.ReadAllTextAsync(rutaClientes);
Task<string> tareaProductos = File.ReadAllTextAsync(rutaProductos);

// 2. Espera de forma fluida a que terminen las dos
await Task.WhenAll(tareaClientes, tareaProductos);

ActualizarPantalla(tareaClientes.Result, tareaProductos.Result);
```

Cuando las operaciones son independientes entre sí, lanzarlas primero y esperarlas juntas con
`await Task.WhenAll(...)` reduce el tiempo de espera del usuario sin complicar el
código de interfaz. \*(Nota: leer `.Result` justo después de `await Task.WhenAll`
es seguro porque ambas tareas ya han finalizado).\*

2.6

## Comprueba lo aprendido

Verifica que dominas las reglas básicas de `async` y `await` en C#:

1. Estás creando un método auxiliar propio en `MainPage.xaml.cs` que guarda una lista de alumnos en un fichero y no devuelve ningún dato. ¿Cuál es la firma correcta?

A) `private async void GuardarAlumnos(List<Alumno> lista)`
B) `private async Task GuardarAlumnosAsync(List<Alumno> lista)`
C) `private Task<void> GuardarAlumnos(List<Alumno> lista)`

2. Si tienes el método `private async Task<int> ContarRegistrosAsync()`, ¿qué tipo de dato obtienes al escribir `var total = await ContarRegistrosAsync();`?

A) Un entero (`int`), porque `await` desenvuelve el resultado del `Task<int>`.
B) Un objeto `Task<int>` sin resolver.
C) Un valor booleano indicando si terminó bien.

3. ¿Cuándo está justificado utilizar `async void` en una aplicación .NET MAUI?

A) Siempre que un método tarde menos de un segundo.
B) En cualquier método auxiliar que no tenga instrucción `return`.
C) Únicamente en manejadores de eventos de interfaz (como `Clicked` o `OnAppearing`), protegiéndolos con `try / catch`.


[← Bloque 1 · El bloqueo de la interfaz](bloque1_bloqueo_interfaz.md)
[Bloque 3 · Feedback visual y ciclo de vida →](bloque3_feedback_ui_ciclo_vida.md)