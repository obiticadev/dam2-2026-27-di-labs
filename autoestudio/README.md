# Autoestudio de Desarrollo de Interfaces · .NET MAUI

**Abre [`guia/index.html`](guia/index.html) en el navegador: es la entrada principal.** Contiene el mapa de las 8 horas, la teoría de cada bloque (cómo funciona, piezas, ventajas, errores), el arranque, los pasos, las pistas, las pruebas con autoevaluación y el taller de mini-ejercicios (Shell, menús, plantillas, estilos…). Funciona sin conexión. Para el entorno, [ARRANQUE.md](ARRANQUE.md); trabaja en `laboratorio/inicio` con `Autoestudio.Inicio.sln`.

Ocho horas para automatizar los patrones de las actividades 4 (TienDaApp) y 5 (Mi Diario de Bienestar). No es un temario oficial ni presupone el alcance del examen. No se modifican las prácticas originales ni la bóveda de Obsidian.

## Qué vas a construir

```text
control XAML → evento → leer/validar → objeto → colección → fila visible → archivo
```

Primero nueve ejercicios pequeños en un laboratorio. Después una app de atención de tienda que combina clientes y registros de bienestar. Listas con **CollectionView + DataTemplate + Label/Span**, no con TextCell. Code-behind y eventos, sin MVVM completo ni paquetes de terceros.

## Si no sabes por dónde empezar

Tienes cuatro apoyos, de menos a más ayuda. Úsalos en este orden:

| Apoyo | Qué te da | Cuándo |
|---|---|---|
| [Cómo arrancar](patrones/Como-arrancar.md) | Las cuatro preguntas, la plantilla LEER → VALIDAR → CONSTRUIR → APLICAR → INFORMAR y tu primera línea | **Siempre**, antes de cada ejercicio (2 min) |
| Andamiaje en `laboratorio/inicio/` | Cada método trae los pasos numerados y la API que necesitas, sin la solución | Mientras escribes |
| [Ejemplos resueltos](ejemplos/README.md) | El mismo patrón completo, con libros en vez de clientes, y por qué está escrito así | Cuando no ves la forma del código |
| Pistas graduadas + `solucion/` | Pistas del propio ejercicio y su solución | Después de 5 minutos atascado en un paso |

## Sesión 1 · 240 minutos

Cada bloque reparte su tiempo en **Entender · Construir · Comprobar · Repetir** (la guía tiene un temporizador por fase).

| Minutos | Bloque | Entender / Construir / Comprobar / Repetir |
|---|---|---|
| 0–15 | T0 · Anatomía de una app MAUI y [arranque](ARRANQUE.md) | 5 arrancar entorno / 10 entender |
| 15–40 | [E1 · Formulario → objeto](ejercicios/01-formulario-objeto/README.md) | 5 / 12 / 5 / 3 |
| 40–85 | [E2 · Lista con labels](ejercicios/02-lista-labels/README.md) | 10 / 22 / 8 / 5 |
| 85–95 | Pausa | — |
| 95–135 | [E3 · Selección y CRUD](ejercicios/03-seleccion-crud/README.md) | 8 / 22 / 7 / 3 |
| 135–160 | [E4 · Estilos](ejercicios/04-estilos/README.md) | 7 / 10 / 4 / 4 |
| 160–190 | [E5 · Filtros](ejercicios/05-filtros/README.md) | 7 / 15 / 5 / 3 |
| 190–230 | [E6 · Archivo de texto](ejercicios/06-archivo-texto/README.md) | 8 / 22 / 7 / 3 |
| 230–240 | Cierre en el taller | Manejador, selección, línea ↔ objeto |

## Sesión 2 · 240 minutos

| Minutos | Bloque | Entender / Construir / Comprobar / Repetir |
|---|---|---|
| 0–15 | Calentamiento en el taller | Colección, plantilla, estilos y sustitución, con modelos nuevos |
| 15–50 | [E7 · JSON, async y Preferences](ejercicios/07-json/README.md) | 8 / 17 / 7 / 3 |
| 50–75 | [E8 · Rango, fechas y medias](ejercicios/08-bienestar/README.md) | 6 / 12 / 5 / 2 |
| 75–85 | Pausa | — |
| 85–125 | [E9 · Shell, menús, ciclo de vida y estados](ejercicios/09-shell-feedback/README.md) | 8 / 14 / 8 / 10 (serie de menús: Flyout, TabBar, pestañas, ToolbarItems, MenuBar, rutas) |
| 125–220 | [Proyecto integrador](proyecto-integrador/ENUNCIADO.md) | Cinco etapas, sin rehacer layouts |
| 220–235 | [Pruebas del integrador](proyecto-integrador/PRUEBAS.md) | Corregir el circuito, no decorar |
| 235–240 | Cierre | Repaso de la chuleta de memoria |

## Cómo usar los ejercicios

1. **Arranque (2 min):** lee *Resultado* y responde la tabla *Arranque en 2 minutos* del enunciado.
2. **Construcción:** abre el archivo de `inicio/`, sigue los pasos numerados y ejecuta después de **cada** paso, no al final.
3. **Atasco:** aplica la [escalera de ayuda](patrones/Como-arrancar.md#5--protocolo-de-atasco-escalera-de-ayuda): pista 1 → ejemplo hermano → pistas 2 y 3 → solución **del método**, nunca de la página entera.
4. **Comprobación:** pasa la tabla de pruebas del enunciado. Si una fila falla, el ejercicio no está terminado.
5. **Repetición:** haz la variante sin mirar nada. Es lo que convierte el patrón en algo tuyo.
6. Si un bloque se come su tiempo, conserva lo que funciona y sigue. No te quedes perfeccionando colores.

Los datos de E3, E5 y E6 son compartidos. E2 usa una colección independiente para poder repetir desde cero. E7 y E8 comparten registros. **E7 incluye una muestra JSON para practicar persistencia antes de resolver E8.**

### Prioridades si falta tiempo

No recortes E2, E3 ni la prueba de guardar/cerrar/recuperar. Reduce primero variantes, colores y feedback. Hover, conversor, reloj y carrusel no deben desplazar la lógica. El proyecto final usa layouts proporcionados para que cien minutos sean un ejercicio de integración, no de maquetación.

## Archivos y entradas

- [Guía interactiva](guia/index.html): teoría, actividades, taller de repetición y chuleta.
- [Cómo arrancar un ejercicio](patrones/Como-arrancar.md): método, plantilla y protocolo de atasco.
- [Ejemplos resueltos](ejemplos/README.md): un ejemplo hermano por ejercicio, con libros.
- [Puente Java → C# → XAML](patrones/Puente-Java-CSharp-XAML.md).
- [Mapa de patrones](patrones/Datos-eventos-binding.md): recetas mínimas y notificaciones.
- [Diagnóstico por síntomas](patrones/Diagnostico-de-errores.md).
- `laboratorio/inicio/`: tu código; `laboratorio/solucion/`: referencia completa.
- `proyecto-integrador/inicio/`: tu integración; `proyecto-integrador/solucion/`: referencia.
- `muestras/`: datos ficticios válidos y malformados; nunca datos personales reales.
- `pruebas/`: pruebas automáticas de la lógica, sin MAUI y sin paquetes de test.
- [Verificación y límites](VERIFICACION.md).
- [Cobertura de las actividades 4 y 5](COBERTURA.md): qué patrón se practica, dónde y qué se deja como ampliación.

Las vistas repetidas y la plataforma se enlazan, no se copian: aparecen en Visual Studio dentro del proyecto. **E2 y E4 tienen XAML propio en cada versión; las otras vistas son scaffolding compartido y no necesitas modificarlas.** Cambiar una vista compartida afecta a inicio y solución. No copies únicamente una subcarpeta: conserva `autoestudio/` completo.

## Qué significa terminar

Puedes añadir, seleccionar, modificar, filtrar, guardar, cerrar y recuperar datos; explicar quién es el contexto de una fila; y reconstruir las conexiones sin mirar una app completa. No se exige memorizar un listado de propiedades ni diseñar una interfaz desde cero.
