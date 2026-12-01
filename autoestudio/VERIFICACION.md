# Verificación y límites

## Comprobaciones reproducibles

Desde `autoestudio/`:

```bash
python3 pruebas/verificar_estructura.py
dotnet run --project pruebas/PruebasLogica.csproj
```

El primer comando solo requiere Python 3; revisa XML, imports/includes locales, eventos y métodos, claves de recursos, enlaces y separación entre inicio/solución. No es un motor MSBuild ni un compilador XAML.

El segundo requiere SDK/runtime .NET 9. Compila los modelos y los archivos reales `laboratorio/solucion/Logica.cs` y `proyecto-integrador/solucion/Almacen.cs`, sin depender de MAUI. Es un programa de pruebas que termina con error si una comprobación falla. Crea y limpia únicamente su carpeta temporal exclusiva.

## Evidencia de esta preparación

- Lógica C#: compilada con Roslyn 4.12 / C# 13 y referencias .NET 9; ejecutada en el runtime .NET **10.0.13** disponible en este Linux. **37 comprobaciones correctas**. No se ha ejecutado con runtime .NET 9 aquí.
- Se usaron compilador y referencias oficiales descargados únicamente bajo `/tmp/opencode`; no se instaló un SDK ni se alteró el entorno del sistema.
- Code-behind de las cuatro versiones: comprobación C# contra las bibliotecas oficiales **MAUI 9.0.120** y referencias .NET 9. Para esta comprobación se generaron únicamente campos y `InitializeComponent` vacíos a partir de los nombres XAML; no se ejecutaron esos stubs. Se excluyeron `MauiProgram` y la entrada nativa WinUI, porque la biblioteca neutra no representa su arranque de plataforma. Sin errores C# en el código comprobado. **Esto no es una compilación XAML ni una compilación completa de las apps.**
- Casos: filtros combinados, orden, texto y Unicode, líneas malformadas, duplicados, guardado vacío, JSON, referencias/identidad, fechas inclusivas, medias, documento relacionado, corrupción, bloqueo y fallo de escritura sin confirmar memoria.
- La compilación completa de los proyectos MAUI/WinUI y las pruebas de interfaz en Windows **siguen pendientes**: en este equipo no hay SDK/workload MAUI ni Windows.
- La presencia de estados, rutas y bindings se revisa estáticamente; no afirma que se hayan visto renderizados o pulsado controles.
- Auditoría estructural final: cuatro apps, **28 archivos XML/manifest y 115 enlaces locales**, sin incidencias.

La primera ejecución de las pruebas detectó una captura incompleta de `InvalidDataException`; se corrigió y la suite completa pasó después. No se oculta esa diferencia entre un programa escrito y uno realmente comprobado.

## Revisión del 1 de diciembre de 2026

- **Código C# de las cuatro apps** (inicio con el nuevo andamiaje y soluciones): compilado de nuevo con Roslyn 4.12 contra MAUI 9.0.120 y referencias .NET 9, sin errores ni avisos. Como antes, el XAML se sustituye por campos e `InitializeComponent` vacíos: no es una compilación XAML.
- **Pruebas de lógica**: 37 comprobaciones correctas tras los cambios.
- **Ejemplos hermanos**: los modelos `Libro`/`Lectura` y la lógica de E5, E6 y E7 se extrajeron de los `.md` y compilan sin errores.
- **Guía interactiva** (`guia/`): sintaxis JS comprobada con Node. Cada uno de los 19 mini-ejercicios del taller se generó 200 veces y su solución cumple todos sus criterios. Las dos sesiones suman 240 min y cada reparto interno cuadra con su bloque. En Chromium (Playwright), a 1280 px en claro y 390 px en oscuro, se recorrieron todas las vistas y pestañas y se resolvieron los drills en la interfaz: sin errores de consola ni desbordes horizontales.
- **No comprobado**: la compilación XAML real y la ejecución en Windows siguen pendientes (ver abajo). La corrección del taller es estructural (busca piezas del patrón) y no sustituye al compilador.

## Comprobar en el entorno MAUI de clase

1. Abrir `Autoestudio.Inicio.sln`, restaurar y compilar Laboratorio e Integrador. Los TODO son intencionados; no se espera que guarden todavía.
2. Abrir `Autoestudio.Soluciones.sln`, restaurar y compilar ambas referencias.
3. Ejecutar el laboratorio y pasar las tablas de pruebas de cada ejercicio.
4. Ejecutar el integrador y seguir [PRUEBAS.md](proyecto-integrador/PRUEBAS.md), incluido reinicio y archivo corrupto.
5. Revisar selección, hover, pulsación, deshabilitado, foco de teclado, listas vacías y textos largos con una ventana de al menos 900 × 650.

## Límites deliberados

- Windows de escritorio, no Android/iOS; no se simula hover en táctil.
- Code-behind y sustitución de objetos; notificación de propiedades como explicación opcional, no framework MVVM.
- Texto delimitado sin escapado, validado antes de escribir; no es un parser CSV general ni conserva relaciones por Id.
- Preferences solo para una muestra pequeña; historial principal en archivo.
- Aplicación didáctica monousuario; no sincroniza varios procesos ni promete una transacción de base de datos. El temporal reduce el riesgo de escritura incompleta, pero no es un backup permanente.
- Inicio, solución, laboratorio e integrador mantienen directorios separados; no se modifican las prácticas originales.

Las pruebas automáticas enlazan las soluciones. Para probar tus implementaciones iniciales con la misma suite, haz una copia del csproj de consola y ajusta sus dos enlaces; mientras queden stubs la suite debe fallar. No se presenta la prueba de la solución como prueba de tu código pendiente.
