# Actividad 2 — Trivial Geográfico de Europa

Tarea del aula de Desarrollo de Interfaces (id 217071). Apertura: 13 de octubre de 2026 · Cierre: 24 de octubre de 2026.
Adjunto: `recursos.zip` (imágenes y fuentes).

## Enunciado

Hay que hacer una aplicación con los siguientes requisitos:

- Tendrá 2 páginas, **países** y **capitales**, además de la **principal**. En la principal habrá dos botones para seleccionar una de las otras páginas.
- En la página países se mostrará aleatoriamente un país y 4 ciudades, una de ellas la capital del país mostrado; el usuario deberá seleccionar una. Si es la capital correcta se suma a un acumulador de aciertos; si no, a uno de fallos. Un botón pasa al siguiente país con sus 4 ciudades, con la misma lógica, hasta responder a la capital de 10 países; a continuación se indica el número de aciertos y fallos.
- La página capitales sigue la misma dinámica, pero muestra una capital y 4 países entre los que está la respuesta correcta, hasta responder a 10 preguntas.
- En cada página no se debe volver a preguntar la misma capital ni el mismo país una vez seleccionados entre las 10 preguntas.
- Países y capitales se almacenan en dos arrays (`capitales` y `paises`) en los que cada capital y su país ocupan la misma posición.
- Las ventanas emergentes se muestran con `DisplayAlert()`; con `await DisplayAlert()` el método debe declararse `async`.

## Contenido de esta carpeta

| Carpeta | Contenido |
|---|---|
| `mi-solucion/` | Mi proyecto `trivial` |
| `solucion-profesor/` | Solución del profesor (`TrivialGeografico`), copiada sin modificar desde el aula (2026-11-30) |

Enunciado literal, lectura de la solución y aclaraciones: nota «DI — Actividad 2 — Trivial Geográfico de Europa» de la bóveda.
