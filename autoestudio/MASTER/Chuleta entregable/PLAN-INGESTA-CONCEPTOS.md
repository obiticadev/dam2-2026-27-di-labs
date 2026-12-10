# Cobertura conceptual de la chuleta — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` task-by-task. Los pasos se registran con casillas. No lanzar implementadores en paralelo.

**Goal:** Integrar todos los huecos conceptuales detectados sin duplicar la chuleta ni alterar el motor de búsqueda.

**Architecture:** Ampliación editorial de los bloques 6, 7 y 8 del único HTML entregable. Ejemplos autocontenidos o fragmentos con dependencias explícitas, validados mediante las herramientas de pruebas ya instaladas.

**Tech Stack:** HTML autónomo, ejemplos C#/XAML de MAUI .NET 9, Node.js, jsdom, playwright-core y Chrome local.

**Spec:** `DISENO-INGESTA-CONCEPTOS.md`.

## Global Constraints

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

## Review Focus

1. Enlaces que parecen correctos pero leen del contexto equivocado: explicar página/fila y probar el índice y código mostrados.
2. Reemplazo de colección y cambio de propiedad confundidos: distinguir ambos avisos con setters completos.
3. Eventos de inicialización o selección vacía: guards antes de acceder a controles/objetos dependientes.
4. Agotamiento de preguntas o claves duplicadas: pruebas sobre los algoritmos extraídos y explicaciones sin bucles ilimitados.
5. JSON dañado o listas deserializadas diferentes: cargar con aviso, bloquear guardado y borrar sobre la misma instancia usada en pantalla.

## Archivos y responsabilidades

- Modificar `CHULETA.html`: solo contenido de los bloques afectados.
- Crear `../pruebas-buscador/ingesta.mjs`: comprobaciones estructurales/conceptuales y navegador opcional `--browser`, usando dependencias existentes.
- Actualizar `../pruebas-buscador/LEEME.md`: comandos y variables para repetir la nueva comprobación, sin modificar pruebas ni ranking existentes.
- Actualizar `../pendientes-chuleta/2026-12-10.md`: registrar integración con fecha y anclas sin borrar el hallazgo.
- Crear/actualizar este plan y `PROGRESO-INGESTA-CONCEPTOS.md`: ejecución, decisiones, evidencia y límites.
- Snapshots, briefs y paquetes diff fuera del repo en la carpeta temporal declarada en el diseño.

## Task 0: baseline y pruebas de aceptación — coordinador

- [x] Instalar/cargar skills, ingerir fuentes y guardar diseño/plan en la carpeta solicitada.
- [x] Conservar snapshot del HTML local anterior a esta ampliación, incluidos cambios previos.
- [x] Ejecutar `node static.mjs`: sin id duplicados, enlaces rotos, red ni snippets sin resaltar.
- [x] Crear `ingesta.mjs` y ejecutar en rojo: deben faltar los nueve destinos nuevos de las tareas siguientes.
- [x] Revisión de preparación: plan completo y comprobaciones acordes al alcance, sin preguntas al usuario.

## Task 1: bindings y listas dependientes

**Files:** modificar `CHULETA.html`, solo 6.1, 6.2 y nuevo 6.7.

**Interfaces:** consumir los ejemplos actuales de Socio/Cliente y Refrescar; producir anclas `binding-contextos`, `binding-tipado`, `binding-direcciones`, `binding-notificar`, `listas-dependientes`. No cambiar anclas existentes.

- [x] Leer el brief, las secciones existentes, las páginas docentes de Tienda con propiedades notificadas y Consulta de Biblioteca.
- [x] Explicar origen/destino/Path, contexto heredado, `BindingContext=this`, propiedad pública vs campo, asignación directa vs binding y contexto del elemento.
- [x] Añadir ejemplo coherente de x:DataType y aclarar que no crea ni asigna datos.
- [x] Explicar OneWay/TwoWay/OneTime/OneWayToSource de forma proporcionada y selección TwoWay con página que notifica, sin imponer MVVM.
- [x] Enseñar INotifyPropertyChanged en modelo, diferencia con ObservableCollection y notificación de propiedades calculadas; conservar estrategia Refrescar.
- [x] Añadir 6.7: ListView ItemSelected/ItemTapped frente a CollectionView, consulta criterio→opciones→libros→portada, limpieza y nulos, doble toque por intervalo y mismo elemento.
- [x] Ejecutar `node ingesta.mjs --task=1` y `node static.mjs`; revisar explicación y resaltado.
- [x] Guardar informe y pasar revisión independiente antes de Task 2.

## Task 2: estado, aleatoriedad y diccionarios

**Files:** modificar `CHULETA.html`, nuevos 7.7, 7.8 y 7.9.

**Interfaces:** producir anclas `estado-entre-eventos`, `azar-sin-repeticion`, `diccionarios-claves`. Los ejemplos son independientes del ejemplo de Bienestar.

- [x] Leer brief, prácticas Calculadora/Trivial, Biblioteca.Biblioteca y Tienda.ServicioClientes docentes.
- [x] Explicar campos/locales/estado de instancia, pasos de calculadora (entrada, operador, resultado, nueva entrada) y memoria separada; incluir guardas decimal/división por cero.
- [x] Explicar estados de cuestionario y bloqueo tras responder; evitar contar dos veces y terminar/reiniciar explícitamente.
- [x] Desarrollar arrays paralelos y elección sin reemplazo, opciones únicas y desordenadas con límite y validación de datos.
- [x] Añadir Dictionary/SortedDictionary, acceso seguro, claves únicas, Values con LINQ y cambio de clave sin pérdida de entradas.
- [x] Ejecutar `node ingesta.mjs --task=2` y pruebas C# de los algoritmos extraídos cuando sea viable con SDK local.
- [x] Ejecutar `node static.mjs`, guardar informe y pasar revisión independiente antes de Task 3.

## Task 3: recorrido conectado de Bienestar

**Files:** modificar `CHULETA.html`, nuevo 8.7, y solo ajustes de enlace indispensables en secciones anteriores.

**Interfaces:** producir ancla `bienestar-flujo-datos`; consumir modelo `RegistroDiario` con Fecha/Nota/NivelActividad/NivelEnergia y `ServicioRegistros.Cargar(): List<RegistroDiario>` / `Guardar(List<RegistroDiario>): void` de 8.4. No mezclar API síncrona de Preferences con servicio asíncrono de archivos de 8.6.

- [x] Identificar cada archivo/control/método y enlazar 4.5–4.6, 6.1/6.3, 7.5–7.6, 8.4.
- [x] Modelo→formulario→objeto→Preferences→carga→ItemsSource→historial/estadísticas; incluir ejemplo mínimo de Registro y de carga/borrado en Historial.
- [x] No repetir todo Calcular ni ServicioRegistros: mostrar dónde se llaman y de qué lista salen sus datos.
- [x] Guardas de inicialización ValueChanged, rango de fechas inválido, carga JSON dañada sin sobrescribir, confirmación y borrado en la misma lista, actualización al volver y limpieza coherente.
- [x] Explicar política de un registro por día como decisión del ejemplo, no requisito universal.
- [x] Ejecutar `node ingesta.mjs --task=3` y `node static.mjs`, guardar informe y pasar revisión independiente.

## Task 4: revisión global y entrega — revisor fresco y coordinador

- [x] Revisar cobertura, coherencia, no duplicación, nombres/dependencias y estilo didáctico.
- [x] Ejecutar `node ingesta.mjs --browser`: nuevos destinos, índice, copia de snippets, tamaños 390/768/1366, temas claro/oscuro.
- [x] Comparar snapshot: CSS, JavaScript, anclas previas, mapas y README no alterados.
- [x] Ejecutar `node static.mjs`, `node browser.mjs`, `node eval.mjs`; registrar regresiones sin ajustar ranking ni conjuntos de consultas.
- [x] Corregir hallazgos reales con re-revisión acotada; no declarar entrega con defectos importantes abiertos.
- [x] Marcar integración en pendientes, actualizar progreso y casillas, documentar límites (C# puro frente a aplicación MAUI ejecutada).
- [x] Entregar HTML en su ubicación habitual, plan y resumen breve; sin commit/push.
