# Arranque sin fricción

## Entorno objetivo

Estos proyectos apuntan a **Windows 10 1809 o posterior, .NET MAUI 9 y Visual Studio 2022 compatible con .NET 9** (17.12 o posterior, preferiblemente una instalación actualizada con el workload de desarrollo .NET MAUI). Windows es intencionado: permite practicar ratón, hover y selección como en una app de escritorio. No se han preparado Android/iOS ni se promete que MAUI se ejecute en Linux.

No migres de versión durante estas ocho horas. Si el aula exige otra versión, adapta primero los cuatro proyectos de forma coherente. El paquete Controls está fijado en `soporte/Proyecto.props` a `9.0.120`; requiere restauración de NuGet. MAUI 9 se conserva por compatibilidad docente, no como recomendación de versión para un proyecto nuevo en producción.

## Primeros diez minutos

1. Lleva la carpeta `autoestudio` completa al Windows donde haces las prácticas.
2. Abre `Autoestudio.Inicio.sln` en Visual Studio: no es necesario crear proyectos ni copiar plantillas.
3. Establece **Laboratorio** como proyecto de inicio y selecciona Windows Machine.
4. Restaura los paquetes y ejecuta. Debe aparecer el menú con E1–E9.
5. Pulsa «Preparar cliente». La versión inicial muestra que E1 está pendiente: eso es intencionado, no un fallo.
6. Lee [Cómo arrancar](patrones/Como-arrancar.md) (5 min), localiza `FormularioPage.xaml.cs` y empieza por el [ejercicio 1](ejercicios/01-formulario-objeto/README.md).

La interfaz inicial está preparada para arrancar, pero sus operaciones son huecos didácticos. **No guarda nada hasta que implementes los TODO.** Los mensajes de los stubs no deben confundirse con funcionalidad terminada.

## Qué proyecto abrir en cada momento

| Quiero… | Abrir / establecer como inicio |
|---|---|
| Resolver E1–E9 | `Autoestudio.Inicio.sln` → Laboratorio |
| Hacer el proyecto final | Misma solución → Integrador |
| Ver la referencia funcionando | `Autoestudio.Soluciones.sln` → LaboratorioResuelto o IntegradorResuelto |
| Probar lógica sin interfaz | `dotnet run --project pruebas/PruebasLogica.csproj` |

Las soluciones inicial y resuelta se abren por separado para no ver código resuelto por accidente. No copies la solución entera al proyecto inicial; compara solo el método que estabas construyendo.

## Archivos enlazados en Visual Studio

- `App.xaml`, `App.xaml.cs`, `MauiProgram.cs`, `Rutas.cs` y la entrada Windows están en `soporte/`.
- Los modelos de `soporte/Modelos.cs` están proporcionados. Sus propiedades usan PascalCase: el binding distingue `Nombre` de `nombre`.
- El menú del laboratorio está en `laboratorio/comun/AppShell.xaml`.
- Las vistas proporcionadas aparecen bajo `Pages/`; su archivo real está en `laboratorio/vistas/` o `proyecto-integrador/vistas/`.
- E2 (`ListaPage.xaml`) y E4 (`EstilosPage.xaml`) sí están en `laboratorio/inicio/`, porque debes construir esa parte de XAML.
- El código que completas está físicamente en `inicio/`, no en `solucion/`.

## Persistencia y reinicio

Cada aplicación usa una subcarpeta con su nombre de ensamblado dentro de AppData; los proyectos tienen identidades diferentes. La pantalla de persistencia muestra la ruta real. Nunca escribe en `practicas/`.

El laboratorio **no carga automáticamente E6 o E7 al iniciar**: al reiniciar, ve a E6/E7 y pulsa Cargar. Así practicas explícitamente el recorrido inverso. E3 se inicia con tres clientes ficticios; cargar E6 los sustituye, no los añade. El integrador sí carga automáticamente al entrar y guarda después de cada operación confirmada.

Para empezar un caso de prueba desde cero, cierra la app, conserva una copia del archivo de ese ejercicio y renombra únicamente ese archivo. No borres AppData completo ni la carpeta de otra aplicación. Para `Preferences`, usa la variante `Preferences.Remove(clave)` del ejercicio; no `Clear()` global.

## Si no arranca

- «No SDKs were found»: hay runtime, pero falta SDK. Instala/usa el entorno MAUI de clase; el runtime por sí solo no compila.
- Workload MAUI ausente: revisa el instalador de Visual Studio, no añadas paquetes aleatorios.
- Error de restauración: comprueba NuGet y acceso de red antes de editar el código.
- Recurso XAML no encontrado: comprueba mayúsculas y `x:Key`; no es un error de LINQ.
- [Más diagnóstico](patrones/Diagnostico-de-errores.md).

Si una instalación consume los diez minutos, resuélvela antes de consumir el planning. Ningún ejercicio requiere instalar componentes adicionales a mitad de sesión.
