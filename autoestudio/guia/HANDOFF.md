# HANDOFF · Guía interactiva del autoestudio DI

Documento de traspaso para continuar este trabajo desde un contexto nuevo. **Léelo entero antes de tocar nada.** Actualizado: 2026-12-01, tras el repaso final (lo va actualizando el agente que trabaja).

## Objetivo del usuario (literal, resumido)

- Mejorar `autoestudio/` (8 h: sesión 1 de 240 min mañana, sesión 2 de 240 min pasado) para que sea **perfecto**, sistemático y productivo: que enseñe **cómo funciona cada cosa, para qué sirve, utilidades y ventajas**, y que no se atasque al empezar a escribir.
- **Todo el arranque, la teoría y las indicaciones de cada actividad en un HTML interactivo** que enseñe dinámicamente y conecte las cosas, no en .md.
- **Mini-ejercicios repetitivos** (drills), sobre todo de menús: AppShell (Flyout, TabBar), ToolbarItems, MenuBar superior, rutas… con variantes, sistematizados y **dentro de las 8 h**.
- Idioma: español. El usuario es estudiante de DAM2 y viene de Java.

## Ya hecho (no rehacer)

1. `patrones/Como-arrancar.md`: método de 4 preguntas, plantilla LEER→VALIDAR→CONSTRUIR→APLICAR→INFORMAR, protocolo de atasco.
2. `ejemplos/README.md` + `ejemplos/E1…E9-*.md`: ejemplos hermanos con el modelo Libro/Lectura.
3. Andamiaje (pasos numerados en comentarios) en todos los archivos de `laboratorio/inicio/*.cs`, `ListaPage.xaml` y `EstilosPage.xaml`. Solo comentarios: el código sigue compilando.
4. Bloque «Arranque en 2 minutos» en cada `ejercicios/*/README.md`; README principal y ARRANQUE enlazan el método; ENUNCIADO del integrador con la tabla «Cómo arrancar cada etapa».
5. `guia/contenido-s1.js`: datos completos de T0, E1–E6 (teoría, arranque, pasos, pistas, ejemplo, pruebas, quiz y repetir con ids de drills).

6. **HECHO (01:55)**: `guia/contenido-s2.js` (E7, E8, E9, T10, pruebas, GUIA.sesiones, GUIA.chuleta), `guia/taller.js` (19 drills), `guia/app.js` y `guia/index.html`. Verificado: `node scratchpad/test-taller.js guia` (cada drill 200 variantes: la solución pasa todos sus criterios; las sesiones suman 240 min) y `node scratchpad/probar-guia.cjs guia scratchpad/capturas` (Chromium con Playwright: todas las vistas y pestañas, 1280 claro y 390 oscuro, sin errores de consola ni desbordes; los drills se resuelven en la UI).

## Estado: COMPLETADO (01:58). Todos los puntos del plan original están hechos

- contenido-s2.js, taller.js (19 drills), app.js, index.html: hechos y verificados (ver punto 6).
- Plan de 8 h en GUIA.sesiones, README.md (tablas nuevas, guía como entrada) y línea de tiempos de cada `ejercicios/*/README.md`.
- ENUNCIADO del integrador: 95 min (última etapa 80–95).
- Andamiaje de `proyecto-integrador/inicio/*.cs` con pasos y `record Fila` (compila).
- `ejemplos/E5-buscador.md`: Picker renombrado a Disponibilidad. Lógica de E5/E6/E7 extraída y compilada.
- VERIFICACION.md: sección «Revisión del 1 de diciembre de 2026».
- Publicada como Artifact privado: https://claude.ai/artifact/AbF8PRPMNuCWaPvgWVN4JF (fuente publicada: scratchpad/publicar/guia-maui.html = index.html sin doctype/html/head/body, más los 4 .js). Para republicar tras cambios: regenerar esa copia con el mismo grep -v y publicar la MISMA ruta (lo hace la sesión principal).

## Si un agente nuevo llega aquí: tarea de repaso final (no rehacer)

1. Ejecuta las tres verificaciones (compilar.sh, test-taller.js, probar-guia.cjs) y confirma que siguen en verde.
2. Revisa con ojo crítico la **exactitud técnica** de la teoría de `contenido-s1.js` y `contenido-s2.js` frente a .NET MAUI 9 (APIs, nombres de propiedades, afirmaciones sobre comportamiento). Corrige solo errores reales, con prudencia.
3. Lee los enunciados de los drills de `taller.js` buscando ambigüedades (que el enunciado pida exactamente lo que comprueban los criterios). Mejora el texto si hace falta; tras tocar taller.js, vuelve a pasar test-taller.js.
4. Si queda tiempo: propone, sin implementar, mejoras que crees que faltan, en una lista al final de este archivo.
5. Actualiza este HANDOFF con lo que hayas hecho.

## Repaso final: HECHO (1 de diciembre de 2026)

- Verificaciones en verde antes y después de los cambios: compilar.sh (4 apps, 37 pruebas, estructura), `node --check guia/*.js`, test-taller.js (TODO OK, 240 + 240 min) y probar-guia.cjs (sin errores de consola ni desbordes; todos los drills OK en la UI).
- Teoría frente a MAUI 9: un único error real, corregido en `contenido-s2.js` (errores de E9). La fila decía que Label no tiene PointerOver, pero desde MAUI 7 cualquier View admite PointerOver; solo Pressed es exclusivo de Button/ImageButton. El resto se ha revisado y es correcto: CreateWindow, DisplayAlert (Task&lt;bool&gt;, aún sin el sufijo Async de .NET 10), DatePicker.Date como DateTime, Slider con Minimum &gt; Maximum, MenuBarItems con Shell/NavigationPage, rutas globales sin `//`, valores por defecto de System.Text.Json y File.Move con overwrite.
- `taller.js`: enunciados alineados con sus criterios. **seleccion** pide el tipo `T? seleccionado`. **sustituir** menciona IndexOf &lt; 0 y LimpiarFormulario(). **linq** da la firma completa, porque el criterio exige el parámetro `texto`. **rango** nombra `registros`/`Fecha`, pide normalizar a 0–1 y comparar con `.Date`, y su `tema` pasa de «Persistencia» a «Consultas», igual que META. **ciclo** (variante reloj) nombra `Dispatcher.CreateTimer()` y Start/Stop en el ciclo de vida.
- Archivos modificados en este repaso: `guia/contenido-s2.js`, `guia/taller.js`, `guia/HANDOFF.md`. Para republicar el Artifact, hay que regenerar `scratchpad/publicar/`.

## Mejoras propuestas (sin implementar)

1. Corrección de drills más tolerante: aceptar nombres de variable libres (por ejemplo, en linq y rango) con criterios basados en la estructura y no en el identificador.
2. En el drill **grid** con dos columnas, comprobar también `Grid.ColumnSpan="2"` en las filas no compartidas y la fila del Formulario, ya que el enunciado lo pide.
3. Mostrar, tras fallar un criterio, una pista específica enlazada al bloque de teoría (por ejemplo, del criterio «.Date» a la pieza correspondiente de E8).
4. Añadir un drill de **ContextFlyout** (menú contextual sobre una fila) y otro de **QueryProperty / IQueryAttributable** en el destino de una ruta con `?id=`. La teoría ya los cita, pero no se practican.
5. Añadir un drill de **Picker con objetos** (ItemsSource + ItemDisplayBinding + SelectedItem as T), que se necesita en el integrador.
6. Añadir un modo «examen» que encadene 5 drills aleatorios con cronómetro para el cierre de cada sesión.
7. Señalar en E7 y T10 que en .NET 10 `DisplayAlert` pasa a `DisplayAlertAsync`, por si el aula actualiza el SDK.

## Cómo verificar (obligatorio tras cambios en C#)

```bash
/tmp/claude-1000/-home-oliwheel-Documents-DAM2/ac4eb708-253e-4efb-993d-fbee3106edd3/scratchpad/compilar.sh
```

Compila el C# de las 4 apps contra MAUI 9.0.120 (Roslyn en /tmp/opencode; XAML sustituido por stubs) y ejecuta 37 pruebas de lógica y el verificador de estructura. Si /tmp se ha limpiado, al menos: `python3 pruebas/verificar_estructura.py` desde `autoestudio/`. Para el JS de la guía: `node --check guia/*.js` y cargar el HTML en Chromium headless (hay Chromium en el sistema) para ver errores de consola.

Copia de seguridad previa a todos los cambios: `/tmp/claude-1000/-home-oliwheel-Documents-DAM2/ac4eb708-253e-4efb-993d-fbee3106edd3/scratchpad/autoestudio-antes.tgz`.

## Reglas

- No tocar `practicas/`, ni la bóveda de Obsidian, ni las soluciones salvo bug real. Sin commits (autoestudio/ no está en git).
- Para la PSP del usuario: sin `while(true)` ni `break` (no aplica aquí, pero mantén bucles con salida natural).
- Datos ficticios. Sin emojis como marcadores de sección.
