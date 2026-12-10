Fuente: https://aulavirtual3.educa.madrid.org/ies.alonsodeavellan.alcala/pluginfile.php/301981/mod_resource/content/1/indiceAsync.html

☰ Índice del Curso



2º DAM · Interfaces

◀ Ocultar

## Operaciones Asíncronas en .NET MAUI

Guía práctica con Code-Behind

Temario principal (6 Bloques)

* [🏠Índice general del curso
  Inicio](#inicio-curso)
* [B1El bloqueo de la interfaz](bloque1_bloqueo_interfaz.md)
* [B2Fundamentos de async / await](bloque2_fundamentos_async.md)
* [B3Feedback visual y ciclo de vida](bloque3_feedback_ui_ciclo_vida.md)
* [B4Ficheros y bases de datos SQLite](bloque4_ficheros_sqlite.md)
* [B5Buenas prácticas y reto final](bloque5_taller_ejemplos.md)
* [B6Taller de ejemplos prácticos
  Taller](bloque6_ejemplos_comentados.md)

Anexos avanzados (Opcionales)

* [A1Hilos, MainThread y Task.Run
  Anexo](anexo1_hilos_rendimiento.md)
* [A2Consumo avanzado de APIs REST
  Anexo](anexo2_apis_httpclient.md)
* [A3Asincronismo en patrón MVVM
  Anexo](anexo3_ampliacion_mvvm.md)

Desarrollo de Interfaces · 2º DAM  
Enfoque práctico en ContentPage (.xaml.cs)





Desarrollo de Interfaces · 2º DAM · .NET MAUI

# Operaciones Asíncronas en .NET MAUI sin bloquear la interfaz

Curso práctico centrado en la experiencia de usuario, la respuesta visual de los controles y el acceso
asíncrono a **ficheros locales** y **bases de datos SQLite** directamente desde el código
subyacente (`.xaml.cs`), dejando la programación concurrente de bajo nivel para otros módulos.

[Comenzar por el Bloque 1 →](bloque1_bloqueo_interfaz.md)
[Ir al Taller de Ejemplos Prácticos](bloque6_ejemplos_comentados.md)



🎨

### Orientado a Interfaces (DI)

El objetivo no es gestionar hilos a bajo nivel, sino evitar que la ventana se congele y ofrecer
*feedback* visual claro (`ActivityIndicator`, `ProgressBar`, alertas).

💾

### Ficheros y SQLite Local

Aplicamos `async / await` en las operaciones reales más habituales de una app multiplataforma:
lectura/escritura de archivos y consultas CRUD en SQLite.

🧩

### Directo en Code-Behind (.xaml.cs)

Todos los bloques principales trabajan directamente sobre `ContentPage` y eventos de controles,
dejando el patrón MVVM y los hilos avanzados en anexos opcionales.

## Bloques troncales del curso

6 unidades prácticas · Code-Behind en .NET MAUI

Bloque 1
bloque1\_bloqueo\_interfaz.html

### 1. El bloqueo de la interfaz y el hilo principal

Por qué una operación lenta detiene el dibujado de la pantalla y cómo mantener la fluidez visual en aplicaciones de escritorio y móvil.

* El hilo de interfaz (*UI Thread*) y el refresco de pantalla.
* Diferencia entre bloqueo síncrono y espera asíncrona.
* Simulador interactivo de congelación vs. fluidez.

[Abrir Bloque 1 →](bloque1_bloqueo_interfaz.md)

Bloque 2
bloque2\_fundamentos\_async.html

### 2. Fundamentos esenciales de `async` y `await`

Las piezas mínimas e imprescindibles de C# para esperar operaciones lentas sin detener la respuesta de los controles.

* Qué representan `Task` y `Task<T>`.
* Cómo `await` libera el hilo principal y reanuda después.
* Por qué `async void` se usa solo en eventos (`Clicked`, `TextChanged`).

[Abrir Bloque 2 →](bloque2_fundamentos_async.md)

Bloque 3
bloque3\_feedback\_ui\_ciclo\_vida.html

### 3. *Feedback* visual, controles y ciclo de vida

Diseño de interfaces que informan al usuario durante la espera y protegen los controles frente a pulsaciones repetidas.

* `ActivityIndicator`, `ProgressBar` y `RefreshView`.
* Deshabilitar botones y restaurar estado con `try - catch - finally`.
* Diálogos (`DisplayAlert`), navegación, animaciones (`FadeTo`) y `OnAppearing`.

[Abrir Bloque 3 →](bloque3_feedback_ui_ciclo_vida.md)

Bloque 4
bloque4\_ficheros\_sqlite.html

### 4. Acceso asíncrono a ficheros y bases de datos

Persistencia local sin congelar la interfaz: lectura/escritura en almacenamiento de la app y operaciones CRUD en SQLite.

* Ficheros con `FileSystem.AppDataDirectory`, `File.ReadAllTextAsync` y `FileStream`.
* Selección de archivos con `FilePicker` y `MediaPicker`.
* SQLite asíncrono (`SqliteConnection` y `SQLiteAsyncConnection`) volcado a listas.

[Abrir Bloque 4 →](bloque4_ficheros_sqlite.md)

Bloque 5
bloque5\_taller\_ejemplos.html

### 5. Buenas prácticas, paralelismo y reto final

Cómo evitar los anti-patrones habituales en `async/await`, acelerar cargas múltiples y resolver un proyecto integrador *Offline-First*.

* Los 5 anti-patrones que debes evitar (`.Result`, `async void`, UI en hilos).
* Cancelación de búsquedas con `CancellationTokenSource` y `Task.WhenAll`.
* Laboratorio secuencial vs. paralelo y reto final *Offline-First*.

[Abrir Bloque 5 →](bloque5_taller_ejemplos.md)

Bloque 6 · Taller práctico
bloque6\_ejemplos\_comentados.html

### 6. Taller de ejemplos prácticos comentados

Recopilación estructurada y explicada paso a paso de los ejemplos de referencia (XAML + Code-Behind) listos para probar y adaptar en tus prácticas.

* Ejemplo 1: Carga básica con botón, `ActivityIndicator` y gestión de errores.
* Ejemplo 2: Descarga con barra de progreso (`ProgressBar`) en tiempo real.
* Ejemplo 3: Tareas múltiples (`Task.WhenAll` y encadenadas) y cancelación (`CancellationToken`).
* Ejemplo 4: Agenda CRUD completa en SQLite local y decálogo de buenas prácticas.

[Abrir Taller de Ejemplos →](bloque6_ejemplos_comentados.md)

## Anexos avanzados y de ampliación

Material opcional · Profundización técnica y arquitecturas

Anexo I · Avanzado
anexo1\_hilos\_rendimiento.html

### Anexo I. Hilos secundarios, `MainThread` y `Task.Run`

Para cuando necesites ejecutar cálculos intensivos de CPU en segundo plano y volver con seguridad a actualizar controles visuales.

* Afinidad de hilo (*Thread Affinity*) y excepciones entre hilos.
* Uso de `MainThread.InvokeOnMainThreadAsync` y `Dispatcher`.
* Cuándo usar `Task.Run` y optimización con `ConfigureAwait(false)`.

[Abrir Anexo I →](anexo1_hilos_rendimiento.md)

Anexo II · Avanzado
anexo2\_apis\_httpclient.html

### Anexo II. Consumo avanzado de APIs REST y `HttpClient`

Integración con servicios web externos, configuración global en `MauiProgram.cs` y deserialización JSON.

* Configuración de `AddHttpClient` en `MauiProgram.cs`.
* Peticiones `GET` / `POST` con `JsonSerializer`.
* Cancelación por tiempo límite (*Timeout*) o acción del usuario.

[Abrir Anexo II →](anexo2_apis_httpclient.md)

Anexo III · Arquitectura
anexo3\_ampliacion\_mvvm.html

### Anexo III. Asincronismo con patrón MVVM

Cómo trasladar las operaciones asíncronas de ficheros y bases de datos a un `ViewModel` desacoplado de la vista.

* Comandos asíncronos con `[RelayCommand]` (CommunityToolkit.Mvvm).
* Enlace de propiedades `IsBusy` a `ActivityIndicator` en XAML.
* Comparativa directa entre Code-Behind y MVVM.

[Abrir Anexo III →](anexo3_ampliacion_mvvm.md)

## Mapa rápido: Operaciones asíncronas habituales en .NET MAUI

Referencia directa de las clases y métodos que encontrarás a lo largo del curso según el tipo de tarea que necesites resolver en tu interfaz:

| Ámbito | Clases / Métodos principales | Dónde se estudia |
| --- | --- | --- |
| **Interfaz y navegación** | `DisplayAlert(...)`, `Navigation.PushAsync(...)`, `FadeTo(...)` | Bloque 3 y Bloque 6 |
| **Ficheros locales** | `File.ReadAllTextAsync(...)`, `File.WriteAllTextAsync(...)`, `FileStream.ReadAsync(...)` | Bloque 4 y Bloque 6 |
| **Selector de archivos / fotos** | `FilePicker.Default.PickAsync()`, `MediaPicker.PickPhotoAsync()` | Bloque 4 |
| **Base de datos SQLite** | `SqliteConnection` (`ExecuteNonQueryAsync`, `ExecuteReaderAsync`) y `SQLiteAsyncConnection` (`ToListAsync`, `InsertAsync`) | Bloque 4 y Bloque 6 |
| **Red y servicios web** | `HttpClient.GetStringAsync(...)`, `GetAsync(...)`, `Task.WhenAll(...)` | Bloque 5, Bloque 6 y Anexo II |
| **Hilos y cancelación** | `MainThread.InvokeOnMainThreadAsync(...)`, `Task.Run(...)`, `CancellationTokenSource` | Bloque 5, Bloque 6 y Anexo I |