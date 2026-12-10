# SDD ledger — plan: PLAN-INGESTA-CONCEPTOS.md

## Identidad y reanudación

Diseño: `DISENO-INGESTA-CONCEPTOS.md`. Entregable: `CHULETA.html`.
Fecha: 2026-12-10. Estado: Tasks 0–4 completas. Revisión global y re-revisión final PASS; M1–M4 ADDRESSED, sin hallazgos abiertos. Entregable local finalizado; búsqueda y enriquecimiento semántico reservados a la fase posterior solicitada.
Snapshots y revisiones: `C:/Users/oliwheel/AppData/Local/Temp/opencode/chuleta-ingesta-2026-12-10/`.

## Decisiones de ejecución

- Ruling: integración dentro de bloques 6/7/8, sin renumerar lo anterior — mantiene continuidad y enlaces — coste si no encaja: reorganización editorial local.
- Ruling: autonomía sin aprobación intermedia — solicitud explícita del usuario — no habilita publicación ni acciones destructivas.
- Ruling: cambios secuenciales sobre el archivo local, con snapshots en vez de worktree/commits — hay trabajo previo sin commit que debe conservarse en esa ubicación — coste: diffs por snapshot y validación explícita de preservación.
- Ruling: metadatos mínimos id/data-k solo para encabezados nuevos — contrato actual del índice e instrucciones AGENTS — quedan fuera el enriquecimiento, mapas, sinónimos y ranking.
- Registro histórico de otra sesión (2026-12-10, continuación en Claude Code; no es una instrucción atribuible al usuario de esta sesión): «sin subagentes por decisión del usuario; el coordinador implementa y revisa cada tarea y espera aprobación expresa antes de la siguiente».
- Ruling vigente: esta sesión se rige por la autorización explícita de autonomía y agentes secuenciales de la solicitud del usuario en esta conversación, sin aprobaciones intermedias. La restricción histórica anterior no gobierna esta continuación; se conserva como registro de otra sesión.
- Ruling: skills instaladas como archivos nativos, sin plugins/hook — suficiente para la metodología solicitada y menor superficie de ejecución.

## Baseline

- `node static.mjs`: 2 scripts con sintaxis válida, 147 id, sin duplicados/anclas rotas/URLs externas/snippets sin resaltar/APIs de red.
- SDK local: .NET 9.0.318. Esto todavía no verifica ejemplos C# ni ejecuta MAUI.

## Tareas

- Task 0: completo. Test de aceptación en rojo: faltan exactamente los nueve destinos nuevos; preservación de motor/estilos/mapas en verde.
- Task 1: completa. I1 y M1 corregidos y re-revisados: Spec/Quality aprobados (`ses_d9e4448eeffebuo3eIStMXqSw7`).
- Task 2: completa; Spec/Quality aprobados (`ses_d9e37351fffe5rfT0fTi65fgBt`), sin Important/Critical.
- Task 3: completa; Spec/Quality aprobados (`ses_d9e2efd5cffeVgGpo2XaGM5Gwi`), sin Important/Critical.
- Task 4: completa. Revisión global y re-revisión acotada (`ses_d9e2d3b28ffewfm1JYsqNVZTHq`, `full-review.md` y `final-rereview.md`): Spec PASS, Quality PASS, Ready SÍ. M1–M4 ADDRESSED, sin nuevas roturas ni hallazgos abiertos. Entrega local, sin commit/push.

## Preflight

| Tarea / par | Contrato compartido y resultado |
|---|---|
| 0 | Test acepta --task=1/2/3 y baseline local; sin necesidad de motor nuevo. |
| 1 | Modifica solo bloque 6; anclas y términos coinciden con aceptación. |
| 2 | Modifica solo bloque 7; pruebas de algoritmos usan SDK local y no alteran las prácticas. |
| 3 | Modifica solo bloque 8; usa API síncrona de 8.4 y no la asíncrona de 8.6. |
| 4 | Revisa todas las tareas; sin ajuste de ranking al medir regresiones. |
| 1 / 2 | Mismo HTML pero capítulos disjuntos; no lanzar en paralelo. Referencias a 7.9 se añaden solo cuando su destino exista. |
| 1 / 3 | Contexto de fila y selección sirven al historial; se reutilizan, no se duplica su explicación. |
| 2 / 3 | Modelo de Bienestar independiente del cuestionario/diccionario; sin interfaz de código compartida. |
| 0 / 4 | Snapshot incluye cambios anteriores; comparación de CSS/JS/mapas/README contra ese archivo, no HEAD. |

Ruling: los tests de términos son aceptación estructural, no prueba de ejecución C# — las revisiones y pruebas extraídas aportan la evidencia semántica — no declarar compilación MAUI completa.

## Evidencia Task 1

- Implementador: ingesta --task=1, 12/12; static sin errores ni snippets sin resaltar.
- La comprobación opcional detectó que el test esperaba enlaces de hijos antes de abrir su rama del índice. Se ha corregido el test para navegar primero, sin modificar JavaScript del entregable.
- Coordinador: `node ingesta.mjs --task=1 --browser` exit 0 tras esa corrección. Capturas revisadas a 1366 px, tema claro: tipografía y jerarquía coherentes.
- Paquete de revisión: `task-1.diff`, informe `task-1-report.md`, evidencia `task-1-browser.json` en la carpeta temporal.
- Baseline de interfaz anterior a la ingesta: `node browser.mjs baseline.html`, 38/38.
- Prueba C# del snippet real INotifyPropertyChanged extraído del HTML: compilación/ejecución .NET 9 verde, 3 casos (cambio, igualdad sin aviso redundante, segundo cambio y propiedad calculada).
- Revisión independiente detectó I1 Important: instrucciones de integración TwoWay incompatibles con la página docente existente. Fix round 1 encargado al implementador antes de avanzar; no se acepta solo el verde estructural.
- M1 menor: rotular las listas de Biblioteca. Se incluye en el mismo ajuste editorial.
- Task 1 fix round 1/5: I1 y M1 ADDRESSED, 0 abiertos; TwoWay ahora usa página nueva SeleccionClienteDemo, no altera contratos de Tienda. Navegador 108/108 tras fix.
- Compilación MAUI Windows adicional del coordinador: C#/XAML reales de SeleccionClienteDemo y Consulta extraídos del HTML, con modelos docentes originales y raíces indicadas, en biblioteca temporal net9.0-windows10.0.19041.0: 0 errores. Ocho advertencias: cuatro CS8618 del Libro docente original y cuatro XC0022 de bindings clásicos; no se han ocultado. No se lanzó una app MAUI interactiva.

## Evidencia Task 2

- Implementador: tres auxiliares C# extraídos literalmente del HTML, compilados net9.0 con warnings como errores, 94 asserts verdes. Estado, errores de calculadora, rondas finitas, preguntas/opciones únicas, claves duplicadas y renombrado seguro.
- Ingesta Task2 8/8, Task1 12/12 y static verdes. Coordinador: Task2 con navegador exit 0 en 390/768/1366 y claro/oscuro; captura móvil oscura revisada.
- Se ha conservado una reubicación no atribuida de binding-tipado y binding-direcciones: ambos pasan del inicio de 6.1 a después del ejemplo de socios, dentro del mismo 6.1. El informe del implementador la llama por error «bloque 5»; el diff muestra el lugar real. No se ha descartado ese trabajo.
- Paquete de revisión `task-2.diff`, informe `task-2-report.md`; pruebas extraídas y logs en `task-2-tests/`.

## Evidencia Task 3 y comprobaciones globales previas a revisión final

- Solo se añade 8.7. Modelo, montaje de páginas y Shell explícitos, servicio de 8.4 y Calcular de 7.5 reutilizados sin duplicar, carga/guardado/borrado y estados de error conectados.
- Coordinador: extracción fresca del código real y compilación MAUI9 Windows, 0 errores y 3 XC0022 por bindings clásicos. Ejecución con dobles de controles/Preferences: 15/15 casos, incluyendo JSON dañado, rollback, última eliminación y recarga.
- Coordinador: algoritmos Task2 extraídos de nuevo del HTML final y `dotnet run --project Task2.csproj`: 94 asserts verdes.
- `node ingesta.mjs --browser`: 194/194 checks verdes; `node browser.mjs`: 38/38; static: 156 IDs sin duplicados/anclas rotas/red/snippets sin resaltar, 2 scripts con sintaxis válida.
- Se intentó repetir `task-2-tests/verify.mjs`: las pruebas C# y estructurales pasan, pero su audit de alcance de Task2 falla al detectar la adición posterior de 8.7. Es un auditor de fase, no aplicable al documento tras Task3; no se ha relajado para ocultarlo. La preservación global se verifica con ingesta contra el baseline inicial.
- `git diff --check`: exit 0, solo avisos de conversión de LF a CRLF de Git, sin espacios erróneos.
- Task3 menores elevados a la revisión global como M1/M2: explicitar `DateTime fecha` al adaptar la regla opcional de un registro/día, y exigir copia previa/restaurable antes de probar JSON dañado. Aplicados en la ola final descrita a continuación, sin repetir algoritmos.
- Capturas globales inspeccionadas: 8.7 en 1366 claro y 390 oscuro, jerarquía, snippets y ajuste de página correctos.

## Ola final mínima — 2026-12-10

- Revisión global `full-review.md`: PASS con menores, sin Critical/Important. No se afirma todavía re-revisión de los fixes.
- M1: la adaptación opcional de 8.7 explicita `DateTime fecha = pickerFecha.Date.Date;` y reutiliza `fecha` al crear el registro; no duplica el algoritmo.
- M2: antes de dañar JSON se exige instalación sin datos útiles o copia del valor original con restauración comprobada; se conserva retirada de la línea temporal y restauración posterior.
- M3: cabecera y casillas actualizadas con evidencia de Tasks 0–3 y verificación global; decisión contradictoria rotulada como histórica de otra sesión. Inventario marcado integrado con fecha y nueve enlaces, conservando íntegros sus hallazgos.
- M4: la introducción de 8 limita las APIs asíncronas a archivos y explicita la excepción síncrona de Preferences.
- Los cuatro snapshots previos de `final-before-fix/` ya existían y se comprobaron idénticos antes de editar; se conservaron sin sobrescribirlos.
- Verificación de esta ola: `node ingesta.mjs` con `INGESTA_BASE=baseline.html`, 20/20 incluida preservación; `node static.mjs`, 156 IDs y sin errores; `git diff --check`, exit 0 con avisos LF→CRLF preexistentes.
- Comparación adicional con `final-before-fix/CHULETA.html`: idénticos los 182 bloques `pre`, 2 scripts, 1 estilo, 151 encabezados con metadatos, 2 mapas y plantilla README. Solo cambian las líneas de prosa 3812, 4389 y 4509. Nueve enlaces de integración válidos e inventario histórico idéntico.
- No se repiten algoritmos ni compilaciones: el código no cambió. Siguen vigentes los límites de `full-review.md`: aceptación estructural no prueba C#, XML bien formado no valida bindings; copia de un snippet y navegación no auditan todos los snippets ni toda la apariencia. Compilación Windows no prueba app MAUI interactiva ni Android/iOS; dobles no prueban controles/almacenamiento nativos, intercalaciones de diálogos ni ciclo Shell real. Sin validación de esquemas externos/nulos, concurrencia ni historiales grandes; el muestreo aleatorio no demuestra formalmente la distribución.
- Pendientes del coordinador: re-revisión acotada de la ola y entrega. Informe técnico: `final-fix-report.md` en la carpeta temporal. Sin commits, publicación ni ampliación de alcance.

## Búsqueda: resultados medidos, no afinados en esta fase

Corpus de evaluación y motor intactos. Sobre las mismas 194 consultas respondibles:

| Métrica | Antes de toda la ingesta | Tras Tasks 1/2/3 |
|---|---:|---:|
| Top1 | 184 | 181 |
| Top3 | 193 | 188 |
| MRR | 0,970 | 0,954 |
| Abstención en 7 consultas sin respuesta | 7 | 6 |

Cambios que requieren atención en la fase posterior de metadatos/consulta:

- ItemsSource: 1 → 2.
- seleccionar elemento de la lista: 1 → 5.
- editado y no refresca: 2 → fuera de resultados aceptados del corpus.
- actualizacion de la lista: 1 → fuera de resultados aceptados del corpus.
- modificaciones de un registro: 3 → 4.
- modificar un registro: 3 → 5.
- notificaciones push: nueva falsa respuesta directa por colisión con bindings/notificaciones y la llamada de navegación PushModalAsync.

Algunos resultados nuevos pueden ser conceptualmente útiles aunque el corpus acepte solo anclas antiguas; no se han cambiado consultas ni criterios de evaluación. No se afirma que el ranking esté optimizado ni que esta evaluación sea completamente verde. Archivos `baseline-eval.txt`, `final-eval.txt`, `search-changes.json` conservan la evidencia.

## Cierre verificado

- Después de la ola final: `node ingesta.mjs --browser`, 194/194; `node browser.mjs`, 38/38; static, 156 IDs sin errores de estructura ni JavaScript.
- `delivery-eval.txt` confirma las métricas finales 181/188/0,954 y 6/7; no se ha ocultado la regresión.
- Comparación exacta de todos los bloques `pre`, scripts y estilos contra `final-before-fix/CHULETA.html`: idénticos. Las compilaciones y los 94 + 15 + 3 casos de lógica anteriores siguen correspondiendo al mismo código.
- `final-rereview.md`: M1/M2/M3/M4 ADDRESSED, Spec y Quality PASS, Ready SÍ.
- Diseño, plan e inventario permanecen junto al entregable o en sus destinos previstos. Snapshots y evidencia temporal se conservan para trazabilidad, no se borran porque no hay commits que los sustituyan.
- No se ha ejecutado una app MAUI interactiva ni probado Android/iOS; no se ha hecho commit, push, merge ni publicación. Cambios previos y archivos no seguidos del usuario conservados.

## Verificación independiente final (Claude Code, 2026-12-10)

Sobre el `CHULETA.html` definitivo, tras terminar opencode (sin editar el entregable):

- Revisión de lectura de 7.7–7.9 y 8.7 contra 7.5 (`Calcular()`) y 8.4 (`ServicioRegistros`): nombres y contratos coherentes. M1, M2 y M4 presentes en el texto final.
- `node static.mjs`: 156 id, sin duplicados, anclas rotas, red ni snippets sin resaltar.
- `node ingesta.mjs --browser`: 194/194. `node browser.mjs`: 38/38.
- `node eval.mjs`: top1 181/194, top3 188, MRR 0,954 (regresión ya documentada; ranking fuera de alcance).
- C# de 7.7–7.9 extraído de nuevo del HTML final: 94 asserts verdes (.NET 9).
- MAUI 9 Windows de 8.7 extraído del HTML final (modelo, servicio 8.4, Calcular 7.5, páginas, Shell): 0 errores; 6 avisos XC0022 informativos.
- Sin ejecución interactiva de una app MAUI.

## Ajuste del buscador (petición expresa del usuario, 2026-12-10)

Objetivo: recuperar al menos top1 184. Sin tocar motor, RANK, SINONIMOS, consultas.json, mapas ni CSS/JS.

- Causas: `binding-notificar` (hijo de 6.2) sustituía a `refrescar-lista` por repetir ItemsSource/Refrescar/actualiza; «notificaciones push» casaba con «notificaciones» + `PushModalAsync` en `binding-direcciones`; el texto nuevo cambió el peso de «selección/elemento/lista».
- Cambios de redacción, sin alterar el contenido técnico: 4 frases de `binding-notificar`, 2 de `binding-direcciones` (la apertura modal ahora enlaza a 2.9) y 1 de 8.7.
- `data-k` ampliados solo al final: `seleccion-socio` (+ seleccionar elemento lista elegir fila), `crud-modificar` (+ registro cambiar datos). `ingesta.mjs` admite solo esa ampliación en esos dos id.
- Resultado `eval.mjs`: top1 186/194, top3 193, MRR 0,976, abstención 7/7 (baseline previo a la ingesta: 184 / 193 / 0,970 / 7). Por grupo, ninguno queda por debajo del baseline (sonda 53 → 55).
- `ingesta --browser` 194/194, `browser.mjs` 38/38, `static` sin errores. Copia previa al ajuste: scratchpad de la sesión de Claude Code.

## Reescritura en formato de consulta rápida (petición del usuario, 2026-12-10)

El usuario pidió que los 9 apartados nuevos sigan el formato de los bloques anteriores: código, tablas y salida visible, sin texto corrido. Se conservan encabezados (id, data-k, título), los fragmentos ya compilados de 6.1, 6.2, 6.7 y 8.7, y todas las advertencias de seguridad (selección nula, fin del cuestionario, opciones sin repetir, claves sin pisar, JSON dañado sin guardar).

- 7.7: calculadora como campos + manejadores de la página (double, M+/M−/MR/MC, ÷0, un punto, encadenado), como en la práctica. 7.8: CapitalesPage completa con bolsa de índices, opciones barajadas, bloqueo de doble clic, fin y reinicio. 7.9: tabla de operaciones y ServicioClientes con Agregar/Buscar/Eliminar/CambiarCorreo.
- Verificación: static sin errores; `ingesta.mjs` (sin navegador) verde; `eval.mjs` top1 186, top3 193, MRR 0,977, abstención 7/7. C# de 7.7–7.9 extraído del HTML con dobles de controles: 158 comprobaciones (net9.0, avisos como errores). MAUI 9 Windows con 7.7, 7.8, 7.9 y 8.7 extraídos: 0 errores, solo XC0022.
- No se ejecutaron pruebas de navegador en esta ronda: requieren permiso expreso del usuario.

## Correcciones de la revisión del usuario (2026-12-10)

- 7.7: `MR` dejaba `nuevaEntrada` activo y `=` no calculaba (7 M+ C 5 + MR = daba 7). Nuevo campo `faltaSegundo` separa «la próxima cifra sustituye la pantalla» de «falta el segundo número»; `MR` cuenta como número. Fila nueva en la tabla: 5 + MR = → 15.
- 7.8: `IniciarPartida` valida parejas completas y 4 países distintos; si no, avisa y bloquea el juego (antes, ArgumentOutOfRangeException con 3 países).
- Código sin color: 3 bloques XAML de 8.7 envueltos en un único span y 1 de 2.x con atributos sueltos, repintados sin cambiar su texto. `static.mjs` detecta ahora ambos casos; `ingesta.mjs` compara los bloques ajenos ignorando solo el marcado del código.
- Ventana de atajos: mismas teclas, texto reducido a frases de 2–6 palabras.
- Pruebas de algoritmos: las 94 antiguas (carpeta temporal de opencode) validaban la versión anterior y quedan obsoletas. Sustituidas por `pruebas-buscador/algoritmos/` (en el repositorio): 211 comprobaciones, incluidas las dos regresiones.
- Verificación: static sin errores ni código sin resaltar; ingesta 20/20 sin navegador; eval top1 186, top3 193, MRR 0,977, abstención 7/7; MAUI 9 Windows de 7.7, 7.8, 7.9 y 8.7: 0 errores (solo XC0022). Navegador (con permiso del usuario): `ingesta --browser` 194/194 y `browser.mjs` 38/38; sin procesos de Chrome de prueba abiertos al terminar. Corregida la frase «cuatro campos» → «cinco campos» de 7.7.
