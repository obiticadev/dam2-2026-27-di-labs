# MASTER de .NET MAUI · Desarrollo de Interfaces

## Entrar a los talleres

**[Abrir la app completa](talleres/D07-simulacro/fusion.html)** · [Empezar por el día 1](talleres/D01-alta-socios/modulo.html)

La app completa reúne lo construido durante la semana. Dentro puedes cambiar de día, alternar entre **A · Módulo** y **B · Fusión** y abrir la **Guía del día** sin salir de la app. Para abrir un taller concreto, pulsa su nombre en la tabla; el enlace «Guía» abre sus instrucciones.

Siete mañanas de dos horas para repasar todo el temario de DI con .NET MAUI y llegar al examen sabiendo construir desde cero, a partir de imágenes de pantallas, una app que mezcle la TienDaApp y el Diario de Bienestar. La app de la semana es un **club deportivo**: socios (con VIP) y registros diarios de entrenamiento y bienestar.

Los días 8 y 9 son una ampliación: las prácticas 4 (TienDaApp) y 5 (Mi Diario de Bienestar) de clase, completas e independientes del club, para rehacerlas de principio a fin. Cada una dura unas 3–4 h y se reparte en dos sesiones de hasta 2 h; no tienen fusión.

Diseño completo en [DISEÑO.md](DISEÑO.md); vídeos, tramos y documentación oficial en [MAPA-VIDEOS.md](MAPA-VIDEOS.md).

## La semana

| Día | Taller | Qué se construye | Vídeo · construcción · comprobación |
|---|---|---|---|
| 1 | [Alta de socios](talleres/D01-alta-socios/modulo.html) · [Guía](talleres/D01-alta-socios/README.md) | Formulario de alta → objeto; eventos en XAML y con `+=` | 39,5 · 65 · 15 min |
| 2 | [Ficha con estilo](talleres/D02-ficha-estilo/modulo.html) · [Guía](talleres/D02-ficha-estilo/README.md) | Ficha del socio con recursos, estilos, temas y estados visuales | 35,5 · 65 · 15 min |
| 3 | [Lista de socios](talleres/D03-lista-socios/modulo.html) · [Guía](talleres/D03-lista-socios/README.md) | CollectionView con selección, alta/edición/borrado, foto con FilePicker y doble toque | 37,5 · 65 · 15 min |
| 4 | [Navegación](talleres/D04-navegacion/modulo.html) · [Guía](talleres/D04-navegacion/README.md) | Shell (TabBar y Flyout), rutas con parámetros, ToolbarItem, TitleView y modales | 39 · 65 · 15 min |
| 5 | [Registro y filtros](talleres/D05-registro-bienestar/modulo.html) · [Guía](talleres/D05-registro-bienestar/README.md) | Registro de bienestar con Picker, DatePicker, Slider, Stepper y Editor; filtros con LINQ | 36 · 65 · 15 min |
| 6 | [Persistencia](talleres/D06-persistencia/modulo.html) · [Guía](talleres/D06-persistencia/README.md) | Archivo de texto, JSON, Preferences, async, medias y binding con converter | 40 · 65 · 15 min |
| 7 | [Simulacro](talleres/D07-simulacro/modulo.html) · [Guía](talleres/D07-simulacro/README.md) | App nueva desde imágenes de pantallas, en 2 h | — · 105 · 15 min |
| 8 | [TienDaApp](talleres/D08-tienda/modulo.html) · [Guía](talleres/D08-tienda/README.md) | Práctica 4 completa: pestañas, ToolbarItems, archivo de clientes, filtros con Picker y búsqueda | 43 · 170 · 25 min · 2 sesiones |
| 9 | [Mi Diario de Bienestar](talleres/D09-diario-bienestar/modulo.html) · [Guía](talleres/D09-diario-bienestar/README.md) | Práctica 5 completa: Flyout, registro con Slider y Stepper, JSON en Preferences, estadísticas por fechas | 41 · 135 · 20 min · 2 sesiones |

## Cómo se trabaja cada día

1. **Vídeos (~40 min).** Solo los tramos indicados en el README del día; se pueden ver a 1,25×. Fíjate en *cómo piensa* el autor y *dónde pone cada cosa*, no en copiar su ejemplo.
2. **Construcción (~65 min).** Proyecto MAUI **nuevo**, desde cero. Abre `modulo.html` en la segunda pantalla: es la referencia de lo que tiene que hacer la app. Tu versión debe diferir del vídeo en datos, textos o contexto.
3. **Comprobación (~15 min).** Recorre los criterios del README («acción → resultado esperado») en Windows.
4. **Fusión (opcional, fuera de las 2 h).** `fusion.html` reúne los módulos del día 1 al actual en una sola app, para rehacerlos juntos desde cero.

## Las páginas HTML

- **Franja superior:** los nueve días, cada uno con su color y su carga (vídeo, construcción y comprobación en proporción a los minutos previstos para el día; el vídeo real de cada README puede ser algo menor). En los días 8 y 9 la barra cuenta sus dos sesiones. Los nueve días están construidos; un día tachado indicaría que aún no lo está.
- **A · Módulo / B · Fusión:** cambia entre el módulo del día y la fusión con un clic. Los días 8 y 9 no tienen fusión: el botón B aparece tachado.
- **Carril de pantallas:** a la izquierda, cada pantalla de la app. La app también navega sola con sus propios botones.
- **Ver con ampliaciones:** apagado, la página muestra **solo el temario**, que es lo que entra en el examen. La cuenta junto al interruptor indica cuántas ampliaciones tiene esa ventana, incluso apagado (se oculta por debajo de 1400 px). Encendido, aparecen las ampliaciones profesionales, cada una con la etiqueta `Ampliación: <concepto>` que lleva a su sección del README. Al pie del carril, **Ampliaciones de hoy** lista sus nombres y pantallas: pulsar una entrada abre su pantalla y resalta brevemente el elemento. La marca **amp.** identifica las pantallas que contienen alguna ampliación. La lista y las marcas desaparecen al apagar; el interruptor se recuerda entre páginas. Los días sin ampliaciones muestran cuenta 0 y no tienen lista ni marcas.
- **Modo noche:** las páginas abren en modo día; el botón Modo noche cambia la ventana de la app y la elección se mantiene al cambiar de día.
- **La ventana de la app** imita .NET MAUI en Windows con la plantilla por defecto (botones morados `#512BD4`, controles de WinUI). Todo lo que ves se puede hacer en MAUI con lo del temario o con la ampliación marcada. Los datos son ficticios y viven en memoria: al recargar vuelven al estado inicial. Excepción: D06, D07, D08 y D09 simulan archivos o `Preferences` con el almacenamiento del navegador, así que lo que guardes sigue ahí al recargar (las fusiones de D06 y D07 comparten ese almacenamiento; D08 y D09 tienen el suyo y una pantalla «Simulador» que solo existe en el HTML).

Las páginas funcionan sin conexión, abiertas directamente desde el explorador de archivos. Por eso no incluyen Open Sans, la fuente de la plantilla MAUI: usan Segoe UI o la del sistema, y el texto de tu app puede verse algo distinto.

## Trabajar con la IA sin que te dé la solución

Aquí no hay código de solución: lo escribes tú. Usa la IA como compañero, no como generador:

- **Si te atascas:** describe qué intentas, qué has escrito y qué pasa. Pide una **pista** o la propiedad/evento que falta, no el código completo.
- **Para revisar:** pega tu XAML o tu C# y pide que lo compare con los criterios del README del día y con `modulo.html`.
- **Para entender:** pregunta por qué algo funciona así y pide el enlace a la documentación oficial (están en cada README).

## Publicar

El sitio es la carpeta `sitio/`, generada desde estos Markdown, las notas de la bóveda y las prácticas que enlazan. Cloudflare Pages recibe la carpeta ya generada: no hay build allí.

1. **Edita** el README o la nota que quieras cambiar.
2. **Regenera**, desde `MASTER/`: `node herramientas/publicar.js`. Rehace `sitio/` desde cero y falla con la lista si queda algún enlace o ancla rota.
3. **Despliega**: `npx wrangler pages deploy sitio --project-name <nombre> --branch main`. La primera vez, inicia sesión con `npx wrangler login` y, si te pregunta la rama de producción del proyecto nuevo, elige `main`: con otra rama, el despliegue saldría como vista previa y no en `<nombre>.pages.dev`.

Dependencias: Node ≥ 20 y, una vez, `npm ci --prefix herramientas --no-audit --no-fund` (instala `marked`, la única dependencia, solo para el script). Las pruebas usan además `playwright-core`, instalado aparte (fuera de `herramientas/`) y pasado con `NODE_PATH`; las páginas no necesitan nada.

### Configuración para Cloudflare Pages desde Git

La web publicada es <https://master-maui.pages.dev/>. El proyecto Pages `master-maui` está conectado directamente a GitHub desde el 2026-12-04; sustituye al proyecto de subida directa conservando la misma URL. No usa un Worker independiente ni GitHub Actions.

Configuración aplicada al proyecto Pages:

- **Repositorio:** `obiticadev/dam2-2026-27-di-labs`.
- **Rama de producción:** `main`.
- **Directorio raíz:** `autoestudio/MASTER`.
- **Framework:** ninguno.
- **Comando de compilación:** vacío; el sitio ya está generado y guardado en Git.
- **Directorio de salida:** `sitio` (relativo al directorio raíz).
- **Ramas de vista previa:** ninguna, si solo se quiere publicar `main`.
- **Rutas de vigilancia de compilación → incluir:** `autoestudio/MASTER/*` (relativa a la raíz del repositorio; incluye sus subcarpetas). Quita el patrón global `*` para que los cambios en otras carpetas no disparen despliegues.

Después de editar las fuentes, ejecuta `node herramientas/publicar.js` **en tu equipo** y sube también `sitio/` en el mismo commit. El generador consulta notas de la bóveda local, que no está disponible en Cloudflare; por eso Pages sirve el resultado ya generado, sin ejecutar el generador ni compilar el resto del repositorio.
