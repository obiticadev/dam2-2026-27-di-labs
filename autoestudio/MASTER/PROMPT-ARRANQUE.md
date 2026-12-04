# Prompt para cada sesión del MASTER

Pega este prompt en una sesión nueva de Claude Code, abierta en `/home/oliwheel/Documents/DAM2`. Sirve para todas las sesiones: la primera crea el plan y las siguientes ejecutan un bloque cada una.

---

```text
/ponytail ultra

Vamos a construir el MASTER de .NET MAUI de Desarrollo de Interfaces, por bloques y en sesiones cortas para no saturar el contexto. Responde siempre en castellano.

Lee primero, en este orden:
1. dam2-2026-27-di-labs/autoestudio/MASTER/DISEÑO.md: diseño aprobado. Manda sobre IDEA.md si difieren.
2. dam2-2026-27-di-labs/autoestudio/MASTER/PLAN.md, si existe: plan por bloques y estado.
3. dam2-2026-27-di-labs/autoestudio/MASTER/ESTADO.md, si existe: traspaso de la sesión anterior (decisiones, pendientes, herramientas y lista del siguiente bloque). Al terminar el bloque, actualízalo.
4. Solo cuando el bloque lo necesite:
   - Temario: DAM2/Asignaturas/DI - Desarrollo de Interfaces/ (índices de Tema 1 y RA2, y las notas de Prácticas de las actividades 3, 4 y 5).
   - Código de clase: dam2-2026-27-di-labs/practicas/03-biblioteca, 04-tienda y 05-diario-bienestar.

Qué hacer:
- Si PLAN.md NO existe: usa la skill superpowers:writing-plans para crearlo a partir de DISEÑO.md, dividido en bloques que quepan cada uno en una sesión. Bloques orientativos:
  B1 Mapa de vídeos de la lista.
  B2 Vídeos externos para los huecos.
  B3 Marco HTML común y README general.
  B4–B9 Días 1 a 6: README, modulo.html y fusion.html de cada día.
  B10 Día 7, el simulacro.
  B11 Revisión final.
  Cada bloque lleva sus criterios de verificación. Cuando el plan esté escrito, para y enséñamelo.
- Si PLAN.md existe: ejecuta SOLO el siguiente bloque pendiente con superpowers:executing-plans. Antes de darlo por hecho, aplica superpowers:verification-before-completion. Después marca el bloque en PLAN.md con una línea de qué se hizo y qué quedó pendiente, y para con un resumen breve.

Skills:
- superpowers (writing-plans, executing-plans, verification-before-completion) para la metodología.
- ponytail en ultra: lo mínimo que cumple el diseño, sin extras.
- impeccable SOLO para el marco exterior de los HTML: el menú de días y pantallas, el interruptor «Ver con ampliaciones» y los enlaces. La ventana de la app que va dentro debe ser realista, como se vería la app MAUI en Windows con controles por defecto o estilos sencillos de XAML, nada que yo no sepa hacer en MAUI. Debe ser interactiva, con JS sin dependencias y datos ficticios en memoria: botones, listas, navegación, validaciones y filtros funcionan.

Reglas:
- El temario va primero. Por defecto, los HTML muestran solo lo del temario. Las ampliaciones se activan con el interruptor y cada elemento ampliado lleva una etiqueta «Ampliación: <concepto>».
- Nada de soluciones en código. Los README solo incluyen los fragmentos clave de las ampliaciones.
- Vídeos: verifica el contenido y los minutos con subtítulos (yt-dlp) descargados en el scratchpad y bórralos al terminar. Lo que no puedas verificar márcalo «pendiente». Prefiere vídeos en castellano; si no hay, en inglés.
- Si un bloque tiene que leer mucho (transcripciones, notas largas), delega la lectura en subagentes y quédate solo con sus conclusiones.
- No modifiques la bóveda, las prácticas ni el autoestudio anterior. No hagas commit ni publiques nada salvo que te lo pida.
```

---

## Prompt para la publicación y guía (B12–B20)

Mismo uso: sesión nueva de Claude Code abierta en `/home/oliwheel/Documents/DAM2`. Sirve para todos los bloques B12–B20; cada sesión hace solo el siguiente.

```text
/ponytail ultra

Continúa la publicación y guía del máster de .NET MAUI en dam2-2026-27-di-labs/autoestudio/MASTER. Responde siempre en castellano.

Lee primero: DISEÑO-PUBLICACION.md (diseño aprobado), PLAN-PUBLICACION.md («Cómo continuar», «Backlog», «Global Constraints», «Review Focus», «Comandos» y el bloque que toque) y ESTADO.md («Última actualización» y el registro del último bloque). Lecturas largas → subagente.

Ejecuta solo el primer bloque `pendiente` del Backlog cuyas dependencias estén hechas. Skills: superpowers (executing-plans, test-driven-development, verification-before-completion), ponytail ultra, e impeccable si el bloque toca el marco (context --target talleres/_marco/marco.js y craft-floor antes de cambiar nada).

Reglas: línea base antes de tocar nada; cada cambio de comportamiento con prueba en rojo, luego verde y regresión completa; logs y capturas en /tmp/opencode/master-b1N/. MASTER no está en Git: sin worktree, commits ni push. No modifiques la bóveda, las prácticas ni el autoestudio anterior (solo se leen). No despliegues en Cloudflare sin mi confirmación expresa. No afirmes que se ha construido una app MAUI nativa.

Al cerrar: marca el bloque en el Backlog y en la tabla Estado de PLAN.md, añade su registro en ESTADO.md con «Siguiente bloque», y dame un resumen breve: pruebas, qué se hizo, decisiones que tomaste por mí y qué no se comprobó.
```

---

## Prompt para la maqueta de estilos finales (B11b)

```text
/ponytail ultra

Continúa el máster de .NET MAUI en dam2-2026-27-di-labs/autoestudio/MASTER con el bloque B11b: una maqueta con diferentes estilos finales para que yo elija antes de construir. Responde siempre en castellano. Solo maqueta: no toques los talleres, el marco real ni las pruebas.

Lee primero: DISEÑO-PUBLICACION.md (sobre todo §2 Panel, §3 Interruptor, §4 Modo día/noche, §6 Franja compacta y §7 Maqueta de referencia), PLAN-PUBLICACION.md (Backlog y Global Constraints), DESIGN.md y PRODUCT.md (sistema del marco «hoja de microciclo»), y ESTADO.md (cabecera). La maqueta aprobada está en /tmp/opencode/master-maqueta/ (talleres/_marco/maqueta.js, maqueta.css, documento.css y gen.mjs; ábrela en talleres/D04-navegacion/modulo.html). Si no existe, recréala desde DISEÑO-PUBLICACION.md copiando talleres/ a esa carpeta.

Skills: impeccable (ejecuta una vez `impeccable context --target talleres/_marco/marco.js` y lee craft-floor ANTES de diseñar) y ponytail ultra.

Qué hacer:
1. En /tmp/opencode/master-estilos/, a partir de la maqueta aprobada, prepara 2 o 3 variantes de estilo final de lo NUEVO:
   - botones del marco (Modo noche y Guía del día);
   - panel «Guía del día»: cabecera, pestañas, tipografía y tablas del contenido;
   - «Ampliaciones de hoy» y la marca «amp.» del carril;
   - README con formato (documento.css);
   - franja compacta a 900 px.
   - Variante A: fiel al sistema actual del marco (DESIGN.md: tiza y grafito, filetes de 1 px, radio cero, sin sombras, color de sesión del día).
   - Variantes B y C: alternativas con carácter propio, justificadas por el uso (segundo monitor junto a Visual Studio, lectura larga en el panel).
   - Todas mantienen la estructura y los textos aprobados. La ventana de la app (imitación de MAUI en Windows) no se toca.
2. Un selector visible en la maqueta (por ejemplo, `?estilo=a|b|c` o un conmutador en la franja) para comparar las variantes en la misma página, en D04 (con ampliación) y D01.
3. Capturas de cada variante a 1920, 1280 y 900, en claro y oscuro: panel abierto en Vídeos y en Ampliaciones, y un README. Guárdalas en /tmp/opencode/master-estilos/capturas/, léelas tú antes de enseñármelas y corrige lo que se vea mal (recortes, contraste, franja aplastada).
4. Preséntame las variantes en pocas líneas cada una: qué cambia, para qué sirve mejor y tu recomendación. Pregúntame cuál elijo, o qué mezcla.
5. Cuando elija:
   - anota el estilo elegido en DISEÑO-PUBLICACION.md §7, con las rutas de la maqueta y los valores clave (colores, tipografías, medidas);
   - marca B11b como hecho en el Backlog de PLAN-PUBLICACION.md;
   - pon «Siguiente bloque: B12» en ESTADO.md, con una línea de registro.
   No empieces B12.

Restricciones: no modifiques la bóveda, las prácticas, los talleres ni el marco real del MASTER. Sin commits, push ni publicaciones. Sin dependencias en las páginas (marked solo para generar la maqueta). Termina con una línea sobre qué no se comprobó.
```
