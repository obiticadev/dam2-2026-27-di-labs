# Pruebas del buscador de la chuleta

No forman parte del entregable. Sirven para comprobar que el buscador de `../Chuleta entregable/CHULETA.html` sigue encontrando bien los apartados después de añadir contenido o cambiar el ranking.

```sh
pnpm install            # una vez: jsdom y playwright-core (no descarga navegadores)
node eval.mjs --show    # ranking: top 1, top 3 y MRR sobre consultas.json
node static.mjs         # sintaxis JS, IDs duplicados, anclas rotas, URLs externas, código XAML/C# sin resaltar
node ingesta.mjs        # destinos y conceptos de la ampliación; preservación respecto al snapshot local
node ingesta.mjs --browser # índice, navegación, copia y anchura en 3 tamaños y 2 temas
node algoritmos/extract.mjs && dotnet run --project algoritmos/Algoritmos.csproj   # C# de 7.7–7.9 extraído del HTML
CHROME=/usr/bin/chromium node browser.mjs # interfaz en Chrome headless con perfil temporal y red bloqueada
CHROME=/usr/bin/chromium BASE=e598a8a node ampliacion.mjs # recetas nuevas, índice, mapas y capturas claro/oscuro
CHROME=/usr/bin/chromium node ilustraciones.mjs   # figuras SVG: estructura, colores del tema, altura, anchura y capturas
```

`ingesta.mjs` admite `--task=1|2|3` para revisar una fase. Usa las dependencias ya instaladas.
Para repetir la comprobación de preservación, define `INGESTA_BASE` con la ruta al HTML
anterior a la ingesta. En este equipo se conserva en
`C:/Users/oliwheel/AppData/Local/Temp/opencode/chuleta-ingesta-2026-12-10/baseline.html`.
`INGESTA_OUT` permite elegir otra carpeta de capturas/resultados y `CHROME` otro ejecutable.
No se compara contra HEAD porque el archivo ya tenía cambios locales antes de esta ampliación.

`algoritmos/` copia literalmente a `algoritmos/gen/` el código de la calculadora (7.7), el Trivial (7.8) y el servicio
de diccionario (7.9), lo compila en .NET 9 con avisos como errores junto a dobles mínimos de `Label` y `Button`
(`Dobles.cs`) y comprueba las salidas de las tablas de la chuleta. Si se reescribe uno de esos ejemplos, actualiza
`Program.cs`. `static.mjs` marca como sin resaltar los bloques C#/XAML sin spans `hljs-*` o con un único span envolvente.

`eval.mjs` también admite `--split=dev|holdout|sonda|contexto`, `--set=SYN=0,W.anchor=0` (cambia un parámetro de `RANK` solo en memoria, útil para la ablación) y `--nostem`.

En este equipo `browser.mjs` necesita `CHROME=/usr/bin/chromium`; sin la variable intenta abrir la ruta de Chrome de Windows. Incluye un caso de espacios equivalentes: `InitializeComponent(); UserAppTheme = AppTheme.Light;`, con espacio simple, doble y tabulador, debe encontrar el código partido por salto de línea y sangría, resaltarlo entero y conservar el rango al navegar con Ctrl+↓ y en el extracto.

`RANK.PHRASE = 2` multiplica la puntuación cuando la consulta sin palabras vacías (conservando «no» y «sin») contiene al menos dos palabras y aparece como secuencia contigua de palabras completas en el título o `data-k`. Las formas normalizadas se preparan en el índice; no se aplica reducción con `stem` a las frases. Se probaron `1.2`, `1.5`, `2` y `3` solo con `dev` y `sonda`: `2` es el menor que mejora top1 de `dev` (91 → 92) sin bajar ningún primer puesto ni las métricas de `sonda`.

`ampliacion.mjs` guarda dieciséis capturas y `comprobacion.json` en `/tmp/opencode/chuleta-validacion` (puedes pasar otro directorio como argumento). Comprueba las dieciocho recetas añadidas (listas `previas` y `nuevas`; cada una con al menos dos consultas directas en `dev` o `sonda`), el XML de sus fragmentos, el índice generado, los mapas, que «toolbar» abre primero 2.7 a 390 y 1366 píxeles en claro y oscuro, los mapas y el desbordamiento de la página a 390, 768 y 1366 píxeles. Contrasta también con `BASE` (por defecto `HEAD`) que CSS, JavaScript, `holdout` y `contexto` siguen intactos; esa comparación está pensada para revisar la ampliación antes de su commit.

## Conjuntos de consultas (`consultas.json`)

- **dev**: consultas usadas para diseñar el motor.
- **holdout**: reservadas; no deben usarse para ajustar pesos. Si se tocan, dejan de ser una medida independiente.
- **sonda**: formas flexionadas, sinónimos y casos de regresión; comprueban también frases y conservación del pie de las ilustraciones.
- **contexto**: subapartados que solo se entienden con el título de su padre.

`kind: "none"` significa que la chuleta no trata ese tema: se acierta si ningún resultado se presenta como «Apartado» (directo).

Sondas añadidas para la bonificación por frase: «sin resultados» y «no hay datos». Para comprobar que excluir los SVG no excluye sus pies: «cada fila misma ItemTemplate» y «fila elegida cambia de fondo». La primera de estas últimas queda 2.ª: se conserva como sonda sin ajustar el motor para ella. `holdout` y `contexto` no se modifican.

## Cambios medidos del buscador

Sobre las 162 consultas originales con respuesta, la bonificación por frase deja `all` en top1 152, top3 161, MRR 0,966 (antes: 151, 161, 0,963); `holdout` sigue en 16, 18, 0,944 y `sonda` en 41, 45, 0,956. Las seis consultas sin respuesta siguen sin resultados directos y ningún primer puesto baja. Contrapartida en `contexto`: «crud añadir» pasa de 3.º a fuera de resultados; su top3 pasa de 5 a 4 y su MRR de 0,767 a 0,700. Este conjunto se comprobó después de elegir el peso, sin reajustarlo.

Se descartaron y deshicieron el idf preferente de la variante exacta («se borraron los productos»: 1.º → 2.º) y la longitud del cuerpo por palabra («colecction view» y «modificar un registro»: 2.º → 3.º, con peor MRR global y de `sonda`). Excluir SVG y compactar espacios se mantienen sin cambios de puestos en el eval. En navegador, «Ana» pasa de 151 coincidencias (8 dentro de SVG) a 143 (ninguna dentro de SVG).

Con las cuatro sondas nuevas hay 166 consultas con respuesta: `all` 155/165/0,964 y `sonda` 44/49/0,949 (top1/top3/MRR). No son comparables directamente con los conjuntos de 162/45: sobre estas mismas consultas ampliadas, el HTML inicial da `all` 153/164/0,957 y `sonda` 43/48/0,933. Las sondas no se han usado para reajustar parámetros.

## Añadir apartados

Basta un `h2`/`h3`/`h4` con `id` y `data-k`. En `data-k`, escribir sin tildes las palabras y síntomas con los que se buscaría (por ejemplo, «no se guarda», «desaparece»). No hace falta repetir palabras: en el título y en `data-k` cuenta la presencia, no la repetición.

Una fila nueva en las tablas de 1.1 y 1.2 (`data-busqueda="mapa"`) con un enlace a la receta añade ese texto como descripción de la receta.

## Sinónimos

En el HTML, constante `SINONIMOS`: un grupo por línea, en minúsculas y sin tildes. Cada palabra solo se amplía con las de su propio grupo. Hay que añadir grupos solo cuando una consulta real falla, y evitar palabras con dos sentidos en la chuleta (por ejemplo, «actualizar» como modificar o como refrescar). Después hay que ejecutar `node eval.mjs` y comparar.

## Ilustraciones (`ilustraciones.mjs`, `ilustraciones.md`)

Cada `figure.ilustracion` va justo después de su `h3`/`h4`: un `<svg>` en línea con `viewBox`, `role="img"` y `aria-label`, colores solo con `currentColor` o `var(--…)` del tema, como mucho cuatro palabras dentro del dibujo (excluidas de ambas búsquedas mediante `.ilustracion svg` en `SKIP`) y un `figcaption` opcional de una línea que sí se busca. `ilustraciones.mjs` comprueba todo eso, la altura (≤ 140 px) y el desbordamiento a 390 y 1366 px en claro y oscuro, y guarda una captura de cada figura en esas cuatro combinaciones (por defecto en la carpeta temporal del sistema, `chuleta-ilustraciones`). `ilustraciones.md` es el inventario: qué apartado lleva figura, de qué imagen de la bóveda sale y cuáles se dejaron sin figura.
