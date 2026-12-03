# MASTER · Plan de talleres de .NET MAUI

## Objetivo

Preparar una serie de talleres prácticos para repasar los conceptos de Desarrollo de Interfaces (DI) vistos en clase y profundizar en el uso de .NET MAUI. Cada taller partirá de una práctica del curso de **Programar Es Vivir**, mostrará en un archivo HTML el resultado que hay que construir e indicará qué vídeos y tramos ayudan a implementarlo.

## Fuentes

- **Temario de clase:** bóveda de Obsidian que contiene las notas de DI. La ruta `/home/alumnot/Documentos/DAM2/obsidian` es una referencia de este equipo y puede variar.
- **Demostraciones prácticas:** lista [Curso .NET MAUI — Programar Es Vivir](https://www.youtube.com/playlist?list=PLA6V-IrRGAMjpeCI8aKxD8zO4d_yubG_j). La revisión empieza por esta lista principal.

## Cómo haremos la revisión

1. **Verificar la ubicación de la bóveda en el equipo actual.** Comprobar si la ruta de referencia existe y contiene las notas de DI. Si no, buscar la bóveda en el directorio de trabajo y en las carpetas habituales de documentos del equipo. Si no se encuentra o hay varias candidatas con notas de DI, confirmar con el usuario qué bóveda usar. Guardar las referencias a las notas con rutas relativas a la raíz de la bóveda para que funcionen al cambiar de equipo.
2. **Sacar el índice del temario.** Localizar las notas de DI en la bóveda y anotar los conceptos, la referencia a la nota o sección y los requisitos de clase que condicionen las prácticas.
3. **Revisar todos los vídeos de la lista.** Usar el título para orientar la revisión y comprobar la transcripción o la demostración para identificar qué se explica, qué construye el autor y en qué minuto. Si falta información para verificar la práctica, marcarla como pendiente.
4. **Cruzar cada vídeo con el temario.** Marcarlo como encaje directo, ampliación de un concepto visto en clase, fuera de alcance o pendiente de verificar. Si un vídeo solo explica teoría, puede servir de apoyo a un taller; no se le atribuirá una práctica que no muestra.
5. **Adaptar la práctica y preparar su resultado en HTML.** Conservar los controles, la técnica y las interacciones esenciales de la demostración. Cambiar datos, textos, colores o el contexto para proponer una variante que se pueda implementar siguiendo el vídeo. El HTML servirá de referencia visual: mostrará las pantallas, su contenido y los estados necesarios para entender qué debe funcionar. La práctica se implementará en .NET MAUI.
6. **Enlazar cada concepto nuevo.** Si el taller usa algo que no aparece en los apuntes, identificarlo como ampliación, explicar dónde se usa y enlazar el vídeo que lo enseña, preferiblemente en el minuto concreto. Si el vídeo principal solo lo aplica, buscar el que lo explica. Las listas complementarias del canal pueden servir de apoyo. Si no se verifica un vídeo que cubra el concepto, dejar pendiente ese recurso antes de dar el taller por listo.
7. **Ordenar los talleres y comprobar la cobertura.** Seguir el orden del temario y las dependencias entre prácticas. Si varios vídeos continúan la misma práctica, pueden ir en un taller con un enlace por cada parte. Verificar que cada taller tiene su HTML, su nota de clase, su demostración y un vídeo por cada concepto nuevo. Dejar visibles los temas de clase sin práctica equivalente.

## Qué quedará en `MASTER`

- **`MAPA-VIDEOS.md`:** una fila por vídeo, con título y enlace, concepto y nota de DI, tarea demostrada, minuto, decisión y taller asociado si corresponde. Así se podrá pasar del vídeo al taller y del taller al vídeo.
- **`talleres/TXX-nombre/README.md`:** objetivo, requisitos previos, tarea, criterios para comprobar el resultado, enlace al HTML y referencias a los apuntes y al vídeo principal. Incluir una sección de ampliación con cada concepto nuevo, dónde se aplica y el enlace directo al vídeo que lo explica.
- **`talleres/TXX-nombre/resultado.html`:** referencia visual del resultado final, que se podrá abrir en el navegador. Si una interacción es esencial, mostrar también su efecto, por ejemplo, la pantalla a la que lleva un elemento del menú.

## Ejemplo de encaje: menú lateral

Si en clase se ha visto navegación mediante un menú lateral, el HTML podría mostrar una app de biblioteca con las pantallas **Catálogo**, **Préstamos** y **Perfil**. Aunque cambien los datos y los colores, el taller conservaría la técnica de navegación del vídeo: abrir el menú, elegir una opción y llegar a la pantalla correspondiente. Si la demostración usa una técnica de navegación que no aparece en clase, el enunciado enlazará el vídeo que la explica.

## Estado

Plan preparado. La revisión sistemática de la bóveda y los vídeos, el mapa y la redacción de los talleres quedan para una fase posterior.
