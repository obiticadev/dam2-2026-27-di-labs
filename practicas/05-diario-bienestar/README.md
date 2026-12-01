# Actividad 5 — Aplicación «Mi Diario de Bienestar»

Tarea del aula de Desarrollo de Interfaces (id 220915). Adjunto publicado el 5 de noviembre de 2026: enunciado PDF (8 páginas). Material de apoyo del aula: «Manual completo - Aplicación Mi Diario de Bienestar» y «Controles y directivas».

## Enunciado (resumen fiel del PDF)

Aplicación .NET MAUI para registrar a diario sentimientos, actividad física y nivel de energía. Navegación con menú lateral (`Flyout`) entre cuatro páginas:

1. **InicioPage**: saludo con el nombre del usuario del sistema (`Environment.UserName`, sin pedirlo), mensaje motivacional e instrucciones; controles sugeridos `Frame`, `Image` y `Label`.
2. **RegistroPage**: `DatePicker` (hoy por defecto), `Editor` («¿Cómo te sientes hoy?»), `Slider` de actividad 0–10 con `ProgressBar` que se actualiza en tiempo real, `Stepper` de energía 1–5 y botón «Guardar Registro». Persistencia recomendada: JSON + `Preferences`.
3. **EstadisticasPage**: dos `DatePicker` (Desde/Hasta, última semana por defecto), botón «Calcular Estadísticas», dos `Label` con los promedios (`Where` y `Average` de LINQ) y dos `ProgressBar` (roja: actividad/10; azul: energía/5), dentro de un `Frame`. Sin registros: «Sin datos» y barras a 0.
4. **RegistrosPage**: `CollectionView` (o `ListView`) con todos los registros, del más reciente al más antiguo, y un botón por registro que pide confirmación con `DisplayAlert` antes de borrar.

Notas técnicas: `FlyoutItem` en `AppShell.xaml`; clase `RegistroDiario` con `Fecha`, `Nota`, `NivelActividad` y `NivelEnergia`; `System.Text.Json` con `Preferences.Set`/`Get`.

## Contenido de esta carpeta

| Carpeta | Contenido |
|---|---|
| `mi-solucion/` | Solución propia (`Ej5_Diario_de_Bienestar`): menú Flyout, Inicio, Registro Diario, Estadísticas y Registros guardados con JSON + `Preferences` |
| `solucion-profesor/` | Solución del profesor (`DiarioBienestar`), copiada sin modificar desde el aula (2026-11-30) |

Enunciado con facsímil, manual, lectura de la solución y aclaraciones: nota «DI — Actividad 5 — Mi Diario de Bienestar» de la bóveda.
