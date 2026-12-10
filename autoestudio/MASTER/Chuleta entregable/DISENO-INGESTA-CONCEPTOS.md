# Diseño: cobertura de conceptos de los laboratorios

## Intención

Completar la chuleta como material de consulta para resolver los laboratorios de MAUI: comprender de dónde salen los datos, cómo pasan del formulario al modelo, qué comunica sus cambios y cómo llegan a la lista y al almacenamiento. No se pretende copiar todas las soluciones ni completar los proyectos de prácticas.

La petición autoriza integración y ejecución autónoma mediante agentes secuenciales, sin más rondas de preguntas. Las decisiones editoriales siguientes las toma el coordinador, no se atribuyen a una aprobación individual del usuario.

## Fuentes ingeridas

- `../../../practicas/01-calculadora` a `06-examen-gestion-incidencias`: README, modelos, servicios, páginas propias y docentes relevantes.
- `../../../practicas/otros`: Login, Formulario_Contacto y HolaMundo.
- `../pendientes-chuleta/2026-12-10.md`: hallazgos contrastados y conceptos reutilizables.
- El HTML actual completo en sus secciones afectadas; no basta con buscar palabras en el índice.

Las rutas de prácticas desde esta carpeta son `../../../practicas/...`. El enunciado original de Incidencias no está incorporado; no se inventan requisitos. Bienestar propio tiene manejadores vacíos, por lo que su cobertura se contrasta también con README y solución docente. Las soluciones docentes son evidencia de conceptos, no autoridad para copiar errores.

## Enfoques

1. Añadir un bloque final de recetas completas: sencillo, pero separa los conceptos de sus capítulos y duplica material. Descartado.
2. Reescribir y renumerar toda la chuleta: innecesario, rompe referencias y aumenta el riesgo. Descartado.
3. Ampliar los bloques actuales y añadir subapartados al final de los bloques apropiados: elegido por el coordinador. Conserva los diez bloques, anclas, numeración existente, diseño y ejemplos válidos.

## Estructura elegida

- 6.1: fundamentos de BindingContext, Source/Path y contexto de fila; x:DataType.
- 6.2: OneWay/TwoWay, propiedades notificadas de página y modelo; conservar Refrescar como alternativa simple.
- 6.7: ListView y listas dependientes, selección nula, limpieza de resultados y doble toque por intervalo de ItemTapped frente a gesto.
- 7.7: estado entre eventos, campos/locales, operaciones y memoria de calculadora, rondas de cuestionario.
- 7.8: arrays paralelos, Random, preguntas sin repetición, alternativas únicas y terminación.
- 7.9: Dictionary/SortedDictionary, claves únicas, búsqueda segura, Values y cambio de clave.
- 8.7: recorrido conectado de Bienestar con el modelo y ServicioRegistros de 8.4: registro, historial, borrado y estadísticas; referencias a las recetas ya existentes en vez de copiar su código.

Cada explicación debe responder qué problema resuelve, en qué archivo va el código, qué dato conserva, qué evento lo usa y qué resultado debe verse. Prioridad a párrafos y ejemplos breves frente a tablas densas.

## Restricciones

- HTML autónomo y sin red; no añadir dependencias de ejecución.
- Ejemplos MAUI .NET 9 / C#; advertencias .NET 10 solo cuando corresponda.
- No modificar código de las prácticas, `CHULETA.md`, otras chuletas o materiales del examen.
- Conservar cambios previos del usuario: tabla de archivos y README con copia rica/Markdown.
- No cambiar CSS ni JavaScript del entregable en esta fase, salvo defecto demostrado imprescindible y documentado.
- No modificar ranking, SINONIMOS, consultas.json, pesos, conjuntos reservados, mapas rápidos ni metadatos de apartados existentes.
- Cada encabezado nuevo conserva el contrato estructural actual: id estable y data-k mínimo sin tildes. El enriquecimiento semántico, mapas y ajuste de búsqueda quedan para otro prompt.
- No imponer MVVM, paquetes ni comandos a ejercicios basados en eventos.
- Mantener resaltado hljs de código y etiquetas Archivo completo/Fragmento claras; ningún fragmento se presenta como proyecto completo.
- No commit, push, publicación, descarte de cambios ni cambio de rama.

## Criterios de aceptación

La revisión debe encontrar explicación aplicable de todos los huecos detectados. OneWay no se confunde con ausencia de notificaciones, x:DataType no establece datos y ObservableCollection no notifica propiedades internas. Las selecciones vacías se controlan, los cuestionarios terminan, las opciones no repiten, los diccionarios no sobrescriben claves sin decisión y una carga JSON fallida no debe conducir a guardar una lista vacía.

Se preservan todos los id y enlaces anteriores. El índice automático reconoce los nuevos apartados. Las pruebas estáticas, navegador, ejemplos de algoritmos extraídos y regresiones existentes deben ejecutarse; los límites de las comprobaciones se documentan sin atribuirles compilación o ejecución MAUI si no la hubo.

## Metodología y adaptación a esta sesión

Superpowers instalado como skills nativas desde obra/superpowers, revisión `22f0b463e7a5e579904dd6211a520321035526f7`. Ponytail desde DietrichGebert/ponytail, revisión `2f9ecb8af28c4a9382bf2004710a1b1078dc1ffb`, activo en Ultra. Solo se han instalado archivos de skills, no hooks ni plugins ejecutables.

Se usa plan, pruebas antes del contenido, implementador fresco por tarea, revisión independiente por tarea y revisión global. Por solicitud expresa no hay consultas de aprobación intermedias. Se omiten commits/worktrees para conservar el archivo local ya modificado en su ubicación solicitada; se sustituye el aislamiento por agentes estrictamente secuenciales y snapshots fuera del repositorio. Los diffs se comparan contra esos snapshots, no contra HEAD, que no contiene los cambios previos. Los modelos de subagentes se dejan al harness; no se eligen modelos que el usuario no ha pedido.

Baseline y paquetes de revisión: `C:/Users/oliwheel/AppData/Local/Temp/opencode/chuleta-ingesta-2026-12-10/`.
