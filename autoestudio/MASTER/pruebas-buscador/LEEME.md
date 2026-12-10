# Pruebas del buscador de la chuleta

No forman parte del entregable. Sirven para comprobar que el buscador de `../Chuleta entregable/CHULETA.html` sigue encontrando bien los apartados después de añadir contenido o cambiar el ranking.

```sh
pnpm install            # una vez: jsdom y playwright-core (no descarga navegadores)
node eval.mjs --show    # ranking: top 1, top 3 y MRR sobre consultas.json
node static.mjs         # sintaxis JS, IDs duplicados, anclas rotas, URLs externas
node browser.mjs        # interfaz en Chrome headless con perfil temporal y red bloqueada
CHROME=/usr/bin/chromium node ampliacion.mjs # recetas nuevas, índice, mapas y capturas claro/oscuro
```

`eval.mjs` también admite `--split=dev|holdout|sonda|contexto`, `--set=SYN=0,W.anchor=0` (cambia un parámetro de `RANK` solo en memoria, útil para la ablación) y `--nostem`.

`ampliacion.mjs` guarda dieciséis capturas y `comprobacion.json` en `/tmp/opencode/chuleta-validacion` (puedes pasar otro directorio como argumento). Comprueba las dieciocho recetas añadidas (listas `previas` y `nuevas`; cada una con al menos dos consultas directas en `dev` o `sonda`), el XML de sus fragmentos, el índice generado, los mapas, que «toolbar» abre primero 2.7 a 390 y 1366 píxeles en claro y oscuro, los mapas y el desbordamiento de la página a 390, 768 y 1366 píxeles. Contrasta también con `HEAD` que CSS, JavaScript, `holdout` y `contexto` siguen intactos; esa comparación está pensada para revisar la ampliación antes de su commit.

## Conjuntos de consultas (`consultas.json`)

- **dev**: consultas usadas para diseñar el motor.
- **holdout**: reservadas; no deben usarse para ajustar pesos. Si se tocan, dejan de ser una medida independiente.
- **sonda**: formas flexionadas y sinónimos que no aparecen tal cual en la chuleta; comprueban la reducción de palabras y los sinónimos.
- **contexto**: subapartados que solo se entienden con el título de su padre.

`kind: "none"` significa que la chuleta no trata ese tema: se acierta si ningún resultado se presenta como «Apartado» (directo).

## Añadir apartados

Basta un `h2`/`h3`/`h4` con `id` y `data-k`. En `data-k`, escribir sin tildes las palabras y síntomas con los que se buscaría (por ejemplo, «no se guarda», «desaparece»). No hace falta repetir palabras: en el título y en `data-k` cuenta la presencia, no la repetición.

Una fila nueva en las tablas de 1.1 y 1.2 (`data-busqueda="mapa"`) con un enlace a la receta añade ese texto como descripción de la receta.

## Sinónimos

En el HTML, constante `SINONIMOS`: un grupo por línea, en minúsculas y sin tildes. Cada palabra solo se amplía con las de su propio grupo. Hay que añadir grupos solo cuando una consulta real falla, y evitar palabras con dos sentidos en la chuleta (por ejemplo, «actualizar» como modificar o como refrescar). Después hay que ejecutar `node eval.mjs` y comparar.
