# MASTER de .NET MAUI · Diseño

Diseño acordado el 2026-12-03 a partir de [IDEA.md](IDEA.md). Sustituye lo que en IDEA.md difiera (por ejemplo, `resultado.html` pasa a ser `modulo.html` + `fusion.html`).

## Intención

Repasar en **7 mañanas de 2 horas** todo lo visto en Desarrollo de Interfaces (.NET MAUI), con vídeos como modelo de **cómo se piensa y se construye**, y llegar al examen dominando la **fusión de la TienDaApp (actividad 4 y parte de la 3) con el Diario de Bienestar (actividad 5)**, que es lo que se espera que entre. No basta el nivel de clase: cuando el vídeo o internet muestren una forma más profesional y actual de hacer algo que sí está en el temario (por ejemplo, filas con `Label`/`Span` formateados en vez de `TextCell`, o una barra de navegación personalizada), se aprende también, entendiendo cada propiedad y atributo.

El alumno escribe todo el código él mismo, acompañado por una IA a la que consulta si se atasca o para revisar su trabajo.

## Objetivos

- Cubrir el temario de DI de la bóveda (Tema 1 y RA2) que aparezca en las prácticas 3, 4 y 5.
- Cada día: un módulo **independiente, desde cero**, con sus vídeos, su HTML de resultado y su lógica en C#.
- Al final de la semana, una app completa que integra todos los módulos.
- Practicar la lógica en C# (validar, construir objetos, colecciones, LINQ, persistencia), no solo el XAML.

## No objetivos

- Ver los 114 vídeos de la lista. Se seleccionan solo los que cubren el temario.
- Soluciones de referencia en código. El alumno trabaja con la IA al lado.
- Reutilizar el autoestudio anterior (`autoestudio/` E1–E9 e integrador) como base: no gustó cómo está construido.

## Antiobjetivos (fracaso aunque funcione)

- Un taller que sea copiar el vídeo: el resultado debe diferir en datos, textos, colores o contexto.
- Arrastrar código de un día a otro: cada día se empieza un proyecto nuevo.
- Vídeos o temas fuera del temario, salvo que un módulo los necesite para hacerse de forma profesional (entonces se marcan como **ampliación**).
- Enlaces o minutos sin verificar presentados como verificados.
- Más de 2 horas de trabajo obligatorio por día.

## Restricciones

- **Tiempo:** 2 h por mañana. Orientativo: ~40 min de vídeos (tramos concretos, se pueden ver a 1,25×), ~65 min de construcción y ~15 min de comprobación. La fusión es opcional y queda fuera de esas 2 h.
- **Fuentes de vídeo:** primero la lista [Curso .NET MAUI — Programar Es Vivir](https://www.youtube.com/playlist?list=PLA6V-IrRGAMjpeCI8aKxD8zO4d_yubG_j) (114 vídeos, ~35 h). El canal no tiene más curso útil: su «Curso C#» son 3 vídeos de introducción y su «Curso XAML» repite la lista de MAUI. Los huecos se cubren con otros contenidos de internet, **preferiblemente en castellano**; si no hay, en inglés.
- **Huecos conocidos de la lista:** Shell (TabBar, Flyout de Shell, rutas, `Shell.TitleView`), archivos de texto, JSON, `Preferences`, async/await y LINQ. El Flyout sí está cubierto con `FlyoutPage` (vídeo 6); se complementa con la versión Shell que se usa en clase.
- **Temario:** la bóveda `DAM2/Asignaturas/DI - Desarrollo de Interfaces/` (Tema 1 y RA2). Las referencias se guardan con rutas relativas a la raíz de la bóveda.
- **Examen (el próximo, no el del Tema 4 que ya pasó):** se entregan **imágenes de pantallas** y hay que construir la app desde cero, como en las actividades 2–5. Lo más probable es una **mezcla de TienDaApp y Diario de Bienestar**, con elementos de la Biblioteca. Por eso cada `modulo.html` debe parecerse a esas imágenes de enunciado: pantallas y estados claros, sin código.
- **Código de la app:** code-behind y eventos, como en clase. MVVM con comandos queda fuera (no está en los apuntes).

## Enfoques considerados

| Enfoque | Qué es | Por qué sí o no |
|---|---|---|
| **A · Un módulo por día y una app final (elegido)** | Cada día un tema del temario aplicado a un módulo de la app fusionada; el día 7, la app completa. | Practica en el contexto del examen (una app con clientes y registros) y termina la semana con el proyecto entero. |
| B · Talleres sueltos y proyecto al final | Días 1–5, mini apps variantes del vídeo; días 6–7, integrador. | Solo 4 h de integración, que es lo que pide el examen, y repetición de estructura. |
| C · Mini ejercicio y aplicación al proyecto cada mañana | Dos construcciones por día. | No cabe en 2 h con los vídeos. |

**Ajuste del alumno sobre A:** cada día es un **proyecto independiente, empezado de cero**. No se arrastra nada. Además de `modulo.html`, cada día trae `fusion.html`, con los módulos del día 1 al día actual juntos, para rehacerlos desde cero si se quiere y reforzar la memoria. El alumno elige: el módulo, la fusión o los dos.

## Plan de la semana

| Día | Módulo | Temario | Vídeos candidatos (n.º en la lista) |
|---|---|---|---|
| 1 | Formulario de alta → objeto; eventos en XAML y con `+=` | Proyecto, anatomía XAML, Grid/StackLayout, Entry, Button, eventos | 4, 5, 10, 12, 24, 37 |
| 2 | Ficha visual con estilo propio | Recursos, estilos implícitos/explícitos, locales/globales, `StaticResource`/`DynamicResource`, Border, temas, estados visuales | 18, 83, 84, 86, 87, 89, 90 |
| 3 | Lista de socios con `Label`/`Span`, selección, CRUD y foto con FilePicker | CollectionView, DataTemplate, ObservableCollection, EmptyView, FilePicker, doble toque (Biblioteca) | 15, 49, 50, 51, 52 |
| 4 | Navegación profesional | Shell TabBar y Flyout, rutas, ToolbarItem, barra personalizada, modal, NavigationPage | 6, 7, 8, 59 + Shell externo |
| 5 | Registro de bienestar con filtros | DatePicker, Slider, Stepper, Editor, Picker, ProgressBar, SearchBar, filtrado con LINQ | 28, 31, 32, 33, 36, 39, 42 |
| 6 | Persistencia y lógica | Archivo de texto, JSON, Preferences, async, medias, validaciones, binding y converter (VIP) | 91–96 + C# externo |
| 7 | Simulacro de examen: app nueva desde imágenes | Todo lo anterior | Repaso |

Los números de vídeo salen de los títulos. Se verifican antes de cerrar cada taller; el que no aporte lo que el taller necesita se sustituye o se quita.

## Qué se entrega en `MASTER/`

- **`MAPA-VIDEOS.md`:** una fila por vídeo seleccionado o descartado relevante: título y enlace, concepto y nota de la bóveda, qué demuestra, minutos, decisión (encaje directo, ampliación, fuera de alcance, pendiente) y día asociado. Incluye los vídeos externos.
- **`README.md`:** cómo usar el máster, el plan de la semana y el enlace a cada día.
- **`talleres/DXX-nombre/README.md`**, con estas secciones:
  1. **Objetivo** y qué aprenderás.
  2. **Vídeos**: principal y complementarios, cada uno con tramos `mm:ss–mm:ss` y qué mirar en cada tramo (qué piensa el autor, dónde pone cada cosa).
  3. **Temario**: enlaces a las notas de la bóveda que cubre.
  4. **Tarea**: qué construir, en qué se diferencia del vídeo y la lógica en C# que hay que escribir.
  5. **Ampliación profesional**: cada concepto que no está en los apuntes, dónde se usa, por qué es mejor, cada propiedad o atributo explicado, el fragmento clave y el enlace al minuto del vídeo que lo explica.
  6. **Criterios de comprobación**: acción → resultado esperado.
  7. **Fusión (opcional)**: qué módulos de días anteriores incluye `fusion.html`.
- **`talleres/DXX-nombre/modulo.html`:** referencia visual del módulo del día. Muestra las pantallas, su contenido y los estados necesarios (vacío, con datos, error de validación, seleccionado), y el efecto de las interacciones esenciales (por ejemplo, la pantalla a la que lleva una opción del menú). Funciona sin conexión y con aspecto de app móvil. Diseñado con la skill Impeccable.
- **Dos capas en cada HTML:**
  - **Marco exterior** (menú para elegir día y pantalla, interruptor de ampliaciones, enlaces al README): diseñado con la skill **Impeccable**, cuidado y común a todos los días.
  - **Ventana de la app** (dentro del marco): **realista**, con el aspecto que tendría la app MAUI en Windows con los controles por defecto o los estilos sencillos que el alumno puede escribir en XAML. Sin efectos que en MAUI no sepa hacer. Es **interactiva**: los botones, las listas, la navegación, las validaciones y los filtros funcionan en el HTML (JS sin dependencias, con datos ficticios en memoria) para ver el comportamiento esperado.
- **Temario primero, ampliaciones aparte (en los dos HTML):** por defecto cada HTML muestra **solo lo que entra en el temario**, que es lo que se practica para el examen. Un interruptor «Ver con ampliaciones» activa la versión profesional. Cada elemento ampliado lleva una etiqueta `Ampliación: <concepto>` que remite a su sección del README. En el README, la sección 5 sigue la misma regla: lo fundamental, en la tarea; lo ampliado, separado y marcado. Así el alumno puede hacer solo el temario sin irse por las ramas.
- **`talleres/DXX-nombre/fusion.html`:** la app con los módulos 1..N juntos. En el día 1 coincide con el módulo y no se duplica; el día 7 es la app final.

## Día 7 · Simulacro

`modulo.html` del día 7 es un **enunciado de examen**: imágenes de pantallas de una app **con otra temática** (ni club ni tienda), que mezcla clientes y registros, para construirla desde cero en 2 h. Al terminar, el alumno la revisa con la IA. `fusion.html` del día 7 es la app del club completa, opcional y fuera de las 2 h.

## Días 8 y 9 · Prácticas completas de clase (ampliación del 2026-12-09)

A petición del alumno, el máster añade dos días que **no siguen el club**: el día 8 rehace entera la **actividad 4 (TienDaApp)** y el día 9 la **actividad 5 (Mi Diario de Bienestar)**, las dos que se espera que mezcle el examen. No son una continuación del club ni tienen fusión (el botón B sale tachado); la app de la semana sigue terminando en la fusión del día 7.

| Día | Práctica | Temario que practica | Duración |
|---|---|---|---|
| 8 | TienDaApp: Shell con TabBar, `ToolbarItems`, archivo de clientes `#`, Pickers con LINQ, búsqueda y Anterior/Siguiente, converter VIP | Días 1, 3, 4, 5 y 6 | ≈ 3 h 58 min en dos sesiones |
| 9 | Diario: Flyout, `Environment.UserName`, registro con Slider/ProgressBar/Stepper, JSON en `Preferences`, medias por fechas, borrar con confirmación | Días 2, 4, 5 y 6 | ≈ 3 h 16 min en dos sesiones |

- **Fuente de requisitos:** solo los PDF del aula y sus recursos (`practicas/04-tienda`, `practicas/05-diario-bienestar`). Las soluciones del profesor se leen para entender, no se copian. Cada README separa **requisitos de clase (R)**, **decisiones del taller (DT)** donde el PDF no fija el comportamiento, **ayudas del simulador** (solo HTML) y **ampliaciones** (sección 5, tras el interruptor).
- **Más de 2 h:** no se recortan requisitos; se reparten en dos sesiones de hasta 2 h, con fases y minutos. En la franja, la barra del día se mide sobre dos sesiones.
- **Vídeos:** solo se reutilizan tramos ya verificados en B1/B2; no se han buscado vídeos nuevos.
- **Persistencia en el HTML:** como en D06–D07, con el almacenamiento del navegador y claves propias (`master-d08-modulo/`, `master-d09-modulo/`); una pantalla «Simulador» que solo existe en el HTML permite restaurar o borrar los datos.

## Decisiones tomadas por mí (corregibles)

- **Biblioteca (actividad 3):** entra por ser una de las actividades del tipo de examen; se practica su FilePicker (foto del socio) y el doble toque (abrir ficha) en el día 3, con vídeos externos porque la lista no los tiene.
- **Temática de la app:** una fusión propia de tienda y bienestar con otro contexto, para que no sea copia de las prácticas: un **club deportivo**, con socios (los clientes, con VIP) y registros diarios de entrenamiento y bienestar (fecha, estado de ánimo con Slider, horas con Stepper, notas con Editor). Mantiene los mismos patrones que la tienda y el diario.
- **Modelo de datos de la fusión:** cada registro de bienestar pertenece a un socio (`SocioId`), que se elige con un Picker al registrar. Las medias y los filtros con LINQ se calculan en general y por socio. Así la fusión se parece a la del examen y la lógica tiene más que practicar.
- **Plataforma:** las prácticas apuntan a Android y Windows, y la guía del examen usa rutas de Windows. Los criterios de comprobación se escriben para **Windows**, y se indica cuándo Android se ve distinto (TabBar, Flyout, `TitleView`, modales). Los HTML usan un marco de app neutro, no el de un móvil concreto.
- **Dónde va:** en `dam2-2026-27-di-labs/autoestudio/MASTER/`, como pide IDEA.md. No se commitea ni se publica sin pedirlo.
- **Verificación de vídeos:** transcripción automática con `yt-dlp` (subtítulos) para localizar tramos y minutos; lo que no se pueda verificar queda marcado como pendiente.
- **Estilo visual de los HTML:** coherente en toda la semana (misma app), cada día con su paleta propia dentro del sistema.

## Estado

Diseño aprobado por el alumno el 2026-12-03. La construcción se hace por bloques, cada uno en una sesión nueva, siguiendo `PLAN.md`.

## Lo que queda para quien lo construya

- Elegir los tramos concretos de cada vídeo y los vídeos externos de cada hueco.
- Redactar cada README y diseñar cada HTML.
- Ajustar el reparto de temas entre días si la verificación de vídeos lo pide, sin superar las 2 h obligatorias.
