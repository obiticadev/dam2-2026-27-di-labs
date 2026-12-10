Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque3_feedback_ui_ciclo_vida.html

☰ Apartados del Bloque



Bloque 3 · 2º DAM

◀ Ocultar

## Feedback visual y ciclo de vida

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Apartados de este bloque

* [3.1
  ActivityIndicator y ProgressBar](#sec-3-1)
* [3.2
  Evitar dobles clics con try / finally](#sec-3-2)
* [3.3
  Simulador de estados de la UI](#sec-3-3)
* [3.4
  Carga inicial en OnAppearing](#sec-3-4)
* [3.5
  Cancelar tareas con CancellationToken](#sec-3-5)
* [3.6
  Autoevaluación rápida](#sec-3-6)

Desarrollo de Interfaces · 2º DAM  
Bloque 3 · Usabilidad y Estado





[Inicio del curso](contenido.md)
›
Bloque 3 · Feedback visual, estados y ciclo de vida


Bloque 3 de 5 · Diseño de interfaces y ciclo de vida

# Feedback visual, bloqueo de controles y ciclo de vida

Una aplicación fluida también debe comunicar qué está ocurriendo: cómo mostrar indicadores de carga, evitar que el
usuario pulse dos veces el mismo botón, cargar datos al abrir la página y permitir cancelar tareas largas.



3.1

## Indicadores visuales: `ActivityIndicator` y `ProgressBar`

Cuando liberamos el hilo de interfaz con `await`, la ventana sigue respondiendo, pero
si no mostramos ninguna señal visual el usuario puede pensar que su clic no hizo nada. En **.NET MAUI**
disponemos de dos controles nativos para dar respuesta inmediata:

#### 🔄 `ActivityIndicator` (Progreso indeterminado)

Se utiliza cuando **no sabemos cuánto tiempo exacto** tardará la operación (por ejemplo, abrir una
base de datos SQLite o leer un archivo local).

* `IsRunning="True"`: activa la animación giratoria.
* `IsVisible="True"`: controla si ocupa espacio o se muestra en el diseño.

#### 📊 `ProgressBar` (Progreso determinado)

Se emplea cuando conocemos el porcentaje completado (por ejemplo, importar 500 líneas de un fichero CSV fila a fila).

* `Progress`: valor decimal entre `0.0` (0 %) y `1.0` (100 %).
* `await barra.ProgressTo(0.8, 250, Easing.Linear)`: anima el avance suavemente.

MainPage.xaml · Controles de feedback visual
Copiar

```
<VerticalStackLayout Padding="24" Spacing="14">
    <Button x:Name="btnImportar"
            Text="Importar catálogo"
            Clicked="OnImportarClicked" />

    <!-- Spinner oculto por defecto hasta que pulse el botón -->
    <ActivityIndicator x:Name="spinnerCarga"
                       IsRunning="False"
                       IsVisible="False"
                       Color="#2563EB" />

    <Label x:Name="estadoLabel"
           Text="Listo para importar"
           HorizontalOptions="Center" />
</VerticalStackLayout>
```

3.2

## Evitar dobles pulsaciones con `try / finally`

Como la interfaz permanece activa mientras dura un `await`, un usuario impaciente
puede volver a pulsar el botón *«Guardar»* o *«Importar»* tres veces seguidas, lanzando operaciones
duplicadas sobre el mismo fichero o tabla SQLite.

La solución estándar en desarrollo de interfaces es **desactivar el botón antes del `await`**
y **volver a activarlo dentro de un bloque `finally`**:

### ❌ Sin `finally` (Riesgo de bloqueo permanente)

MainPage.xaml.cs (Frágil)
Copiar

```
private async void OnImportarClicked(object s, EventArgs e)
{
    btnImportar.IsEnabled = false;
    spinnerCarga.IsRunning = true;

    // ⚠️ Si aquí salta una excepción, las dos líneas
    // siguientes NUNCA se ejecutan y el botón muere.
    await ProcesarFicheroAsync();

    btnImportar.IsEnabled = true;
    spinnerCarga.IsRunning = false;
}
```

### ✅ Con `try / catch / finally` (Patrón robusto)

MainPage.xaml.cs (Recomendado)
Copiar

```
private async void OnImportarClicked(object s, EventArgs e)
{
    btnImportar.IsEnabled = false;
    spinnerCarga.IsVisible = spinnerCarga.IsRunning = true;

    try
    {
        await ProcesarFicheroAsync();
        estadoLabel.Text = "✅ Importación completada";
    }
    catch (Exception ex)
    {
        await DisplayAlert("Error", ex.Message, "OK");
    }
    finally
    {
        // Se ejecuta SIEMPRE, haya éxito o error
        spinnerCarga.IsVisible = spinnerCarga.IsRunning = false;
        btnImportar.IsEnabled = true;
    }
}
```

Patrón universal de botón asíncrono
Recuerda siempre la secuencia en cuatro pasos: **1)** deshabilitar botón y encender spinner →
**2)** ejecutar `await` dentro de `try` →
**3)** informar errores en `catch` → **4)** apagar spinner y
rehabilitar botón en `finally`.

3.3

## Simulador interactivo de estados de interfaz

Experimenta cómo se comporta una pantalla de .NET MAUI al pulsar **«Importar registros»**. Prueba
a activar el fallo simulado para comprobar cómo `finally` recupera la interfaz, o
desmarca la protección de botón para observar qué ocurre si pulsas varias veces seguidas:

📱 Vista previa: ImportadorPage.xaml

Tareas activas: 0

Deshabilitar botón durante `await` (`IsEnabled = false`)


Simular error de lectura (`IOException` a mitad)

📥 Importar 100 registros

✖ Cancelar operación

Estado: Esperando acción del usuario...

[Consola Code-Behind] Listo. Pulsa «Importar 100 registros» para observar el ciclo try / catch / finally.

3.4

## Carga inicial de datos en el ciclo de vida (`OnAppearing`)

Es muy habitual querer que una página cargue automáticamente una lista de clientes desde un fichero o desde SQLite
nada más abrirse, sin obligar al usuario a pulsar un botón de *«Cargar»*.

En C#, **un constructor (`public MainPage()`) no puede llevar `async`**.
El lugar adecuado dentro del ciclo de vida de una `ContentPage` es el método
**`OnAppearing()`**:

ClientesPage.xaml.cs · Carga automática al mostrar la página
Copiar

```
public partial class ClientesPage : ContentPage
{
    private bool _datosCargados = false;

    public ClientesPage()
    {
        InitializeComponent();
        // ❌ Nunca leas ficheros o SQLite de forma síncrona aquí
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();

        // Evita recargar si el usuario solo vuelve de una ventana modal o alerta
        if (_datosCargados) return;

        try
        {
            spinnerCarga.IsVisible = spinnerCarga.IsRunning = true;
            clientesCollection.ItemsSource = await CargarClientesAsync();
            _datosCargados = true;
        }
        catch (Exception ex)
        {
            await DisplayAlert("Error al iniciar", ex.Message, "Aceptar");
        }
        finally
        {
            spinnerCarga.IsVisible = spinnerCarga.IsRunning = false;
        }
    }
}
```

¿Por qué usar la bandera `_datosCargados`?
`OnAppearing()` se dispara cada vez que la página pasa a primer plano (por ejemplo, al
regresar desde una página de detalle con `Navigation.PopAsync()`). Si solo quieres
cargar los datos la primera vez que se abre la pantalla, controla la ejecución con un booleano como
`_datosCargados`.

3.5

## Permitir cancelar operaciones largas (`CancellationTokenSource`)

Cuando una tarea tarda varios segundos (como procesar cientos de registros o exportar un informe), ofrecer un botón
**«Cancelar»** mejora enormemente la experiencia de usuario. En .NET esto se resuelve con la pareja
`CancellationTokenSource` (quien emite la orden de cancelar) y
`CancellationToken` (el testigo que recibe la operación):

ExportarPage.xaml.cs · Cancelación limpia desde la interfaz
Copiar

```
private CancellationTokenSource? _cts;

private async void OnIniciarExportacionClicked(object sender, EventArgs e)
{
    _cts = new CancellationTokenSource();
    btnIniciar.IsEnabled = false;
    btnCancelar.IsEnabled = true;

    try
    {
        for (int i = 1; i <= 100; i++)
        {
            // Lanza OperationCanceledException si el usuario pulsó Cancelar
            _cts.Token.ThrowIfCancellationRequested();

            await EscribirLineaInformeAsync(i, _cts.Token);
            barraProgreso.Progress = i / 100.0;
        }
        estadoLabel.Text = "✅ Exportación finalizada al 100 %";
    }
    catch (OperationCanceledException)
    {
        estadoLabel.Text = "⚠️ Operación cancelada por el usuario.";
    }
    finally
    {
        btnIniciar.IsEnabled = true;
        btnCancelar.IsEnabled = false;
        _cts.Dispose();
        _cts = null;
    }
}

private void OnCancelarClicked(object sender, EventArgs e)
{
    // Solicita la cancelación de forma segura desde el botón Cancelar
    _cts?.Cancel();
}
```

3.6

## Comprueba lo aprendido

Repasa los conceptos clave sobre feedback visual y ciclo de vida en .NET MAUI:

1. ¿Por qué debemos volver a activar el botón (`btnGuardar.IsEnabled = true`) y detener el `ActivityIndicator` dentro del bloque `finally`?

A) Porque el compilador prohíbe modificar controles fuera de `finally`.
B) Para garantizar que la interfaz recupere su estado operativo tanto si la operación termina bien como si lanza una excepción.
C) Porque `finally` se ejecuta antes que el bloque `try`.

2. Necesitas leer los datos de SQLite automáticamente cuando se abra `ProductosPage`. ¿Dónde debes realizar la llamada con `await`?

A) En el constructor `public async ProductosPage()`.
B) En el constructor usando `.Result` para esperar antes de dibujar.
C) Sobrescribiendo `protected override async void OnAppearing()` con manejo de errores `try / catch`.

3. Cuando el usuario pulsa un botón que llama a `_cts.Cancel()` mientras un bucle está ejecutándose con ese token, ¿qué excepción se lanza para detener el proceso limpiamente?

A) `OperationCanceledException`, que capturamos en un `catch` específico para informar de la cancelación.
B) `NullReferenceException`.
C) No se lanza nada; el programa se cierra por completo.


[← Bloque 2 · Fundamentos de async y await](bloque2_fundamentos_async.md)
[Bloque 4 · Ficheros y bases de datos SQLite →](bloque4_ficheros_sqlite.md)