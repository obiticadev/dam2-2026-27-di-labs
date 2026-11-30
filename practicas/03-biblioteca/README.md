# Actividad 3 — Biblioteca

Tarea del aula de Desarrollo de Interfaces (id 217077). Apertura: 13 de octubre de 2026 · Cierre: 10 de noviembre de 2026.
Adjuntos: fuentes `Astronomy.otf` y `Best-Quality.otf`, `imagenbiblioteca.jpg` y `portadas.zip`.

## Enunciado

- Tres páginas, **Principal**, **Alta** y **Consulta**, accesibles entre sí con una `TabBar`.
- **Principal**: imagen de fondo y texto de presentación.
- **Alta**: controles para introducir título, autor y editorial. Tres botones: *Guardar* (almacena en memoria la colección de libros), *Limpiar* (borra los controles) y *Seleccionar imagen* (elige la portada buscando el fichero en disco). No se guarda un libro hasta que todos los controles tengan valor.
- **Consulta**: elegir entre autores y editoriales con `RadioButton`; según la elección se rellena la lista Autor/Editorial (`ListView`). Al seleccionar un autor o editorial se muestran sus títulos en otra `ListView`. Al hacer doble clic en un título se carga su portada (el doble clic no existe como evento: se simula midiendo el tiempo entre dos toques).
- El enunciado aporta el código del doble clic y un `OnAppearing` que limpia la página Consulta cada vez que se muestra.

## Contenido de esta carpeta

| Carpeta | Contenido |
|---|---|
| `mi-solucion/` | Mi proyecto `Biblioteca` |
| `solucion-profesor/` | Solución del profesor (`BibliotecaRF6`), copiada sin modificar desde el aula (2026-11-30) |

Enunciado literal con capturas, código del doble clic en bloque C# y aclaraciones: nota «DI — Actividad 3 — Biblioteca» de la bóveda.
