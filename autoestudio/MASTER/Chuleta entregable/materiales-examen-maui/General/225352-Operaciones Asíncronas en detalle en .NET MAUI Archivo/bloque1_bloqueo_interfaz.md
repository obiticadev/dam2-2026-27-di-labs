Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/bloque1_bloqueo_interfaz.html

☰ Apartados del Bloque



Bloque 1 · 2º DAM

◀ Ocultar

## El bloqueo de la interfaz

Operaciones Asíncronas en .NET MAUI

[🏠
Índice general del curso](contenido.md)

Apartados de este bloque

* [1.1
  El hilo de interfaz (UI Thread)](#sec-1-1)
* [1.2
  Síncrono vs. Asíncrono](#sec-1-2)
* [1.3
  Simulador interactivo de bloqueo](#sec-1-3)
* [1.4
  El problema en Code-Behind](#sec-1-4)
* [1.5
  Operaciones lentas habituales](#sec-1-5)
* [1.6
  Autoevaluación rápida](#sec-1-6)

Desarrollo de Interfaces · 2º DAM  
Bloque 1 · Fluidez en la UI





[Inicio del curso](contenido.md)
›
Bloque 1 · El bloqueo de la interfaz y el hilo principal


Bloque 1 de 5 · Concepto visual y usabilidad

# El bloqueo de la interfaz y el hilo principal

Por qué una aplicación multiplataforma se congela al leer un fichero o consultar una base de datos de forma
síncrona, y cómo la espera asíncrona mantiene la ventana viva y receptiva para el usuario.



1.1

## ¿Qué es el hilo de interfaz (*UI Thread*)?

Cuando arranca una aplicación creada con **.NET MAUI** (en Windows, Android, iOS o macOS), el sistema
operativo le asigna un hilo principal de ejecución conocido como **hilo de interfaz de usuario**
(*UI Thread* o *Main Thread*).

Desde el punto de vista del desarrollo de interfaces, este único hilo tiene tres responsabilidades críticas que
debe atender constantemente, decenas de veces por segundo:

🖼️
**1. Dibujar los controles**
Renderiza etiquetas, botones, listas (`CollectionView`) y actualiza la pantalla a 60–120 FPS.

🖱️
**2. Escuchar al usuario**
Detecta clics, pulsaciones táctiles, escritura en cajas `Entry` y desplazamientos de scroll.

⏳
**3. Animar estados**
Mueve el giro de un `ActivityIndicator`, avanza una `ProgressBar` o ejecuta transiciones.

Todos los eventos que programamos en el código subyacente (`MainPage.xaml.cs`), como
`Clicked` o `TextChanged`, se ejecutan directamente sobre ese
mismo hilo principal.

¿Qué ocurre si retenemos el hilo de interfaz?
Si dentro del evento de un botón ejecutamos una operación lenta de forma tradicional (síncrona), el *UI Thread*
se queda detenido esperando a que termine. Mientras tanto, **no puede redibujar ni un solo fotograma**:
los botones no responden, el `ActivityIndicator` no gira y el sistema operativo acaba
mostrando el temido aviso de *«La aplicación no responde»* (o *ANR* en Android).

1.2

## Espera síncrona bloqueante vs. espera asíncrona fluida

En programación orientada a interfaces es fundamental distinguir entre **esperar bloqueando** y
**esperar de forma asíncrona**:

* **Ejecución síncrona (bloqueante):** El hilo principal pide un dato al disco o a SQLite y se queda
  inmovilizado hasta recibir la respuesta. La interfaz queda completamente congelada durante todo ese tiempo.
* **Ejecución asíncrona (no bloqueante):** El hilo principal inicia la lectura del fichero o la consulta
  a la base de datos y, mediante `await`, **se libera inmediatamente** para
  seguir dibujando la ventana y atendiendo al usuario. Cuando el disco o la base de datos terminan su trabajo,
  el método continúa en la línea siguiente.

❌ Flujo síncrono: el hilo principal queda atrapado

Clic botón

⛔ UI CONGELADA (esperando disco / SQLite)

Mostrar datos

✅ Flujo asíncrono con await: el hilo principal queda libre

Clic + Spinner

✨ UI FLUIDA (el usuario puede mover/cancelar mientras el disco trabaja)

Mostrar datos

Idea clave para Desarrollo de Interfaces
Usar `async` y `await` al leer un fichero o consultar SQLite
**no significa gestionar múltiples hilos manualmente** (algo propio de programación concurrente de bajo nivel).
Significa simplemente **no paralizar la pantalla** mientras el sistema operativo realiza una operación de entrada/salida.

1.3

## Simulador interactivo: congelación vs. fluidez

Comprueba en primera persona la diferencia entre ambos comportamientos. Observa el indicador giratorio de fotogramas
y pulsa el botón **«Comprobar respuesta UI»** antes y durante cada simulación de 3 segundos:

**Monitor del Hilo de Interfaz (UI Thread)**
Estado: Fluido · Fotogramas dibujados: 0

👆 Comprobar respuesta UI
Clics atendidos: 0

⛔ Simular carga SÍNCRONA (3 s)

✅ Simular carga ASÍNCRONA con await (3 s)

Listo. Prueba primero la carga síncrona e intenta pulsar «Comprobar respuesta UI» mientras dura.

Como habrás observado, en la simulación síncrona la rueda azul deja de girar por completo y tus clics quedan
atrapados en cola hasta que pasan los 3 segundos. En cambio, con la carga asíncrona la interfaz sigue viva en
todo momento.

1.4

## El problema visto en Code-Behind (`.xaml.cs`)

Veamos cómo se traduce esta diferencia en una página real de .NET MAUI (`MainPage.xaml.cs`)
cuando pulsamos un botón para leer un archivo de texto con registros de clientes:

### ❌ Versión síncrona (Congela la app)

MainPage.xaml.cs (Incorrecto)
Copiar

```
private void OnCargarClientesClicked(object sender, EventArgs e)
{
    string ruta = Path.Combine(
        FileSystem.AppDataDirectory, "clientes.json");

    // ⛔ BLOQUEO: El hilo de interfaz se detiene aquí
    // hasta que el disco termine de leer todo el archivo.
    string contenido = File.ReadAllText(ruta);

    resultadoLabel.Text = $"Leídos {contenido.Length} caracteres";
}
```

### ✅ Versión asíncrona (Interfaz fluida)

MainPage.xaml.cs (Correcto)
Copiar

```
private async void OnCargarClientesClicked(object sender, EventArgs e)
{
    string ruta = Path.Combine(
        FileSystem.AppDataDirectory, "clientes.json");

    // ✅ FLUIDO: await libera el hilo UI mientras lee
    // y reanuda aquí abajo en cuanto los datos están listos.
    string contenido = await File.ReadAllTextAsync(ruta);

    resultadoLabel.Text = $"Leídos {contenido.Length} caracteres";
}
```

¡Cuidado con la trampa de `.Result` y `.Wait()`!
Si tienes un método asíncrono como `File.ReadAllTextAsync(ruta)` y escribes
`File.ReadAllTextAsync(ruta).Result` para «ahorrarte» el `await`,
estás volviendo a bloquear el hilo principal e incluso puedes provocar un **interbloqueo permanente (*deadlock*)**
en el que la ventana nunca vuelve a responder. Usa siempre `await`.

1.5

## Operaciones habituales en .NET MAUI que requieren asincronía

En las interfaces modernas con .NET MAUI casi cualquier interacción con el almacenamiento o con ventanas emergentes
ofrece métodos terminados en `Async`:

| Tipo de tarea en la interfaz | Método síncrono (Evitar) | Alternativa asíncrona en .NET MAUI |
| --- | --- | --- |
| **Lectura y escritura de ficheros** | `File.ReadAllText` / `WriteAllText` | `await File.ReadAllTextAsync(...)` / `WriteAllTextAsync(...)` |
| **Consultas a base de datos SQLite** | `ExecuteNonQuery()` / `ToList()` | `await command.ExecuteNonQueryAsync()` / `ToListAsync()` |
| **Selección de archivos o fotos** | *No existe versión síncrona* | `await FilePicker.Default.PickAsync()` |
| **Alertas y cuadros de confirmación** | *Bloquean el flujo visual* | `await DisplayAlert("Aviso", "Mensaje", "OK")` |
| **Navegación entre páginas** | *Sin esperar transición* | `await Navigation.PushAsync(new DetallePage())` |

1.6

## Comprueba lo aprendido

Pon a prueba los conceptos clave de este primer bloque antes de pasar a la sintaxis de C#:

1. ¿Por qué se congela una ventana de .NET MAUI cuando ejecutamos `File.ReadAllText()` sobre un archivo grande dentro del evento `Clicked` de un botón?

A) Porque .NET MAUI no permite leer archivos locales desde botones.
B) Porque el evento Clicked se ejecuta en el hilo de interfaz (UI Thread) y queda detenido sin poder redibujar la pantalla hasta que acaba la lectura.
C) Porque el compilador convierte automáticamente todos los eventos en bucles infinitos.

2. ¿Qué ocurre si llamas a `.Result` sobre un método asíncrono (por ejemplo, `File.ReadAllTextAsync(ruta).Result`) dentro del Code-Behind de una página?

A) Es equivalente a usar `await` y mantiene la pantalla fluida.
B) Acelera la lectura del disco al darle máxima prioridad.
C) Bloquea el hilo principal esperando el resultado y puede causar un interbloqueo (deadlock) que deje la app colgada.

3. Cuando utilizamos `await File.ReadAllTextAsync(ruta)` en el evento de un botón, ¿qué hace el hilo de interfaz mientras el disco lee el fichero?

A) Queda libre para seguir dibujando fotogramas, animando un ActivityIndicator y atendiendo otros controles.
B) Se cierra la aplicación en segundo plano hasta que termina el disco.
C) Ignora el resto de líneas que vengan después del await.


[← Volver al Índice](contenido.md)
[Bloque 2 · Fundamentos de async y await →](bloque2_fundamentos_async.md)