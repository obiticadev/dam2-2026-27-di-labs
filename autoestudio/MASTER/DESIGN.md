---
name: MASTER .NET MAUI · marco común
description: Hoja de microciclo del entrenador alrededor de una ventana que imita .NET MAUI en Windows.
colors:
  tiza: "#eef0ee"
  tiza-2: "#e3e6e3"
  grafito: "#1d2125"
  grafito-2: "#4a5056"
  linea: "#c8ccc9"
  campo: "#dcdfdc"
  sesion-1: "#2f6f8f"
  sesion-2: "#7d4f93"
  sesion-3: "#2c7556"
  sesion-4: "#9a5320"
  sesion-5: "#a03d4a"
  sesion-6: "#586a2a"
  sesion-7: "#3b3f46"
  sesion-8: "#1f6f78"
  sesion-9: "#8a4f6b"
typography:
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "tnum"
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  label-marca:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  xs: "2px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "14px"
  campo: "24px"
  franja: "64px"
  carril: "168px"
  carril-estrecho: "120px"
components:
  dia:
    backgroundColor: "{colors.tiza}"
    textColor: "{colors.grafito}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
  dia-hover:
    backgroundColor: "{colors.tiza-2}"
  dia-activo:
    backgroundColor: "{colors.sesion-1}"
    textColor: "#ffffff"
  dia-pendiente:
    textColor: "{colors.grafito-2}"
  ab-cara:
    backgroundColor: "{colors.tiza}"
    textColor: "{colors.grafito}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  ab-cara-activa:
    backgroundColor: "{colors.sesion-1}"
    textColor: "#ffffff"
  interruptor:
    backgroundColor: "{colors.tiza}"
    rounded: "{rounded.none}"
    width: "34px"
    height: "18px"
  interruptor-activo:
    backgroundColor: "{colors.sesion-1}"
  tecla-carril:
    backgroundColor: "{colors.tiza}"
    textColor: "{colors.grafito}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  tecla-carril-hover:
    backgroundColor: "{colors.tiza-2}"
  tecla-carril-activa:
    backgroundColor: "{colors.grafito}"
    textColor: "#ffffff"
  etiqueta-ampliacion:
    backgroundColor: "{colors.sesion-1}"
    textColor: "#ffffff"
    typography: "{typography.label-marca}"
    rounded: "{rounded.none}"
    padding: "1px 6px"
---

# Design System: MASTER .NET MAUI · marco común

## Overview

**Creative North Star: "La hoja de microciclo del entrenador"**

El marco de los HTML del MASTER es la hoja semanal de un entrenador: siete sesiones del club y dos prácticas completas de clase, cada una con su color y su carga exacta en minutos, impresas en grafito sobre tiza. Todo lo que no es la ventana de la app es esa hoja: una franja superior de 64px con los nueve días, un carril izquierdo de pantallas numeradas y un campo neutro donde se apoya la ventana. Es denso (13px), plano, sin radios y sin sombras; los estados se marcan como en una hoja de entrenamiento: lo activo se rellena, lo que aún no existe se tacha y se trama, y el foco es un trazo de tinta.

El sistema tiene dos capas y solo la primera es mundo visual. El **marco** (este documento, tokens incluidos) es la hoja de microciclo. La **capa de imitación** (la ventana `.app-ventana` y sus clases `.m-*`) reproduce .NET MAUI en Windows con la plantilla por defecto; no hereda ningún token del marco y sus colores no son colores de marca. El marco sirve a la ventana: nunca compite con ella en color ni en altura.

Rechaza el patrón de sitio de documentación (barra con logo, lateral gris, tarjetas).

**Key Characteristics:**
- Grafito sobre tiza, filetes de 1px, radio cero, sin sombras.
- Pila de sistema a 13px con cifras tabulares; jerarquía por peso, no por tamaño.
- Nueve colores de sesión, uno por día, usados solo como rellenos pequeños y sólidos.
- Barras de carga cuya longitud es la duración exacta (vídeo, construcción, comprobación).
- Estados como marcas: relleno = activo, trama + tachado = no disponible, contorno de tinta = foco.

## Colors

Una tinta fría de grafito sobre fondo de tiza, con un solo color de sesión vivo por página.

### Primary
- **Color de sesión** (`--sesion`, uno de los nueve): el único acento de cada página, fijado por `body[data-dia="N"]`. Rellena el día activo, la cara activa del conmutador A|B, el interruptor encendido, la etiqueta de ampliación, la marca «amp.» del carril, el contorno discontinuo de los elementos ampliados y el tono de la selección de texto (30% sobre transparente).
  - **Azul de pizarra** (sesion-1): día 1.
  - **Ciruela** (sesion-2): día 2.
  - **Verde de pista** (sesion-3): día 3.
  - **Óxido** (sesion-4): día 4.
  - **Granate** (sesion-5): día 5.
  - **Oliva** (sesion-6): día 6.
  - **Grafito de simulacro** (sesion-7): día 7, el simulacro, casi tinta.
  - **Petróleo** (sesion-8): día 8, práctica completa TienDaApp.
  - **Malva** (sesion-9): día 9, práctica completa Mi Diario de Bienestar.

Todos los colores de sesión sostienen texto blanco (5,1:1 o más) en sus rellenos.

### Neutral
- **Tiza** (tiza): fondo de franja, carril y controles en reposo.
- **Tiza honda** (tiza-2): hover de días, caras A|B y teclas del carril; color de la trama de días pendientes.
- **Grafito** (grafito): tinta principal, bordes del conmutador A|B y del interruptor, foco, tecla activa del carril.
- **Grafito suave** (grafito-2): texto secundario (nombre del día, minutos, numeración del carril, opciones inexistentes); 7,1:1 sobre tiza.
- **Filete** (linea): divisiones de 1px entre días, bajo la franja y a la derecha del carril; pulgar de las barras de desplazamiento.
- **Campo** (campo): fondo donde se apoya la ventana de la app, un punto más oscuro que la tiza para recortarla sin color.

### Named Rules
**La regla de un día, un color.** Cada página tiene un solo color de sesión vivo (`--sesion`). Los otros seis aparecen únicamente dentro de las barras de carga de su propio día en la franja. Ningún color de sesión toca el campo ni la ventana.

**La regla de la carga en tres fuerzas.** La barra de carga de cada día usa su color a tres fuerzas: vídeo al 100%, construcción al 55% y comprobación al 25% mezclados con tiza. En el día activo las tres pasan a blanco al 100%, 60% y 32%.

## Typography

**Body Font:** pila de sistema (system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif)

**Character:** Una sola familia de sistema, densa y tabular, como la letra de una planilla. No hay tipografía de display en el marco: la jerarquía sale del peso y del color, no del tamaño.

### Hierarchy
- **Title** (700, 13px, 1,4): «Día N» en cada celda y el encabezado «Pantallas» del carril. Las caras A|B usan 600.
- **Body** (400, 13px, 1,4): nombres de día, teclas del carril, interruptor, enlace al README.
- **Label** (400, 11px): minutos de carga («39,5 + 65 + 15 min»), en grafito suave.
- **Label de marca** (600, 11px, 1,5): texto de la etiqueta «Ampliación: …».

### Named Rules
**La regla de las cifras de planilla.** Todo el marco usa cifras tabulares (`font-variant-numeric: tabular-nums`) y coma decimal española en los minutos.

## Layout

Rejilla de página fija a toda la ventana del navegador, sin desplazamiento del documento: dos filas (franja de 64px y resto) por dos columnas (carril de 168px y campo). La franja ocupa todo el ancho; el carril se desplaza por su cuenta; el campo centra la ventana con 24px de margen y se desplaza si hace falta.

En la franja, los nueve días se reparten a partes iguales (padding 8px 10px, separación interna de 2px); el día activo crece a 1,8 veces. A la derecha, los mandos (A|B, interruptor, README) van en fila con 14px de separación. La barra de carga de cada día mide 6px de alto y su anchura es proporcional a los minutos sobre una escala fija de 120 minutos por sesión (240 en los días 8 y 9, que tienen dos), de modo que días distintos se comparan a simple vista.

El carril lista las pantallas como teclas numeradas (columna de 22px para el número, 6px de hueco, padding 6px 12px).

A 900px o menos el carril se estrecha a 120px y la franja oculta nombres y minutos: quedan «Día N» y la barra de carga.

**La regla de la altura útil.** El marco no gasta más de 64px de alto; todo lo demás es de la ventana.

## Elevation & Depth

El marco es completamente plano: sin sombras, sin capas tonales más allá de tiza / tiza honda / campo. La profundidad se expresa con filetes de 1px y con el salto de tiza a campo. La única sombra de la página pertenece a la ventana de la app (capa de imitación), porque una ventana de Windows la tiene.

**La regla de la hoja plana.** Ningún elemento del marco proyecta sombra ni se eleva; el relieve es exclusivo de la ventana imitada.

## Shapes

Radio cero en todo el marco: celdas, conmutador A|B, interruptor (caja y pulgar cuadrados), teclas y etiquetas. Los bordes son filetes de 1px en `linea` para dividir y en `grafito` para delimitar controles. Los días pendientes llevan una trama diagonal a 135° (6px de hueco, 1px de trazo en tiza honda) y su nombre tachado. Los elementos ampliados dentro de la ventana se señalan con un contorno discontinuo de 1px en el color de sesión, separado 3px.

## Components

### Celda de día (franja del microciclo)
Una fila de la hoja semanal: «Día N», nombre corto, minutos y barra de carga.
- **Reposo:** tiza, tinta grafito, nombre y minutos en grafito suave; filete derecho de 1px.
- **Hover:** tiza honda (solo si es enlace a un día construido).
- **Activo** (`aria-current="page"`): relleno sólido del color de su sesión, texto blanco (secundario al 86%), barra en blancos; crece a 1,8.
- **Pendiente:** trama diagonal, texto en grafito suave, nombre tachado, cursor no permitido. Nunca solo gris.

### Conmutador A|B (módulo / fusión)
Dos caras duras de casete: «A · Módulo» y «B · Fusión», nunca mezcladas.
- **Forma:** caja de 1px en grafito, división interna de 1px en grafito, radio cero, padding 5px 10px, peso 600.
- **Activa:** relleno del color de sesión, texto blanco.
- **Hover:** tiza honda.
- **Inexistente** (el día no tiene fusión): grafito suave, tachada, peso 400.

### Interruptor «Ver con ampliaciones»
- **Forma:** caja de 34 × 18px con borde de 1px en grafito y pulgar cuadrado de 12px en grafito.
- **Encendido:** caja en color de sesión, pulgar blanco desplazado 16px (0,18s, cubic-bezier(.2,.8,.2,1)); sin transición si se pide movimiento reducido.
- El estado se recuerda entre páginas.

### Enlace al README
Texto en grafito con subrayado separado 3px; en hover toma el color de sesión.

### Carril de pantallas
Lista de teclas numeradas con contador automático.
- **Reposo:** sin fondo, número en grafito suave.
- **Hover:** tiza honda.
- **Activa** (`aria-current="true"`): relleno grafito, texto blanco (número al 75%). La tecla activa usa tinta, no color de sesión, para que el día y la pantalla no se confundan.
- **Marca «amp.»:** pantallas que solo existen con ampliaciones; color de sesión (blanco en la tecla activa).

### Etiqueta de ampliación
Marca sólida «Ampliación: Concepto» que el marco antepone a cada elemento con `data-ampliacion`; enlaza al ancla del README. Relleno del color de sesión, texto blanco 600 a 11px, padding 1px 6px, radio cero; subrayado en hover. Con el interruptor apagado desaparecen etiqueta, elemento y marca; con él encendido desaparecen los elementos `data-solo-temario`.

### Foco
Contorno de 2px en grafito separado 2px, en todo el marco.

### Capa de imitación: la ventana de la app
No forma parte del mundo visual. La ventana `.app-ventana` reproduce .NET MAUI en Windows con la plantilla por defecto (Resources/Styles/Styles.xaml y controles WinUI 3).

**La regla de fidelidad a MAUI.** Dentro de la ventana solo puede aparecer lo que MAUI hace por defecto en Windows o con XAML sencillo. Nada del marco entra en ella (ni tokens, ni color de sesión, salvo el contorno y la etiqueta de ampliación que el marco pone encima), y sus colores (Primary #512BD4, grises de la plantilla, MidnightBlue, acento de WinUI #005FB8) son valores de la plantilla, no de marca: se cambian solo si cambia la plantilla de MAUI.

Contrato de clases para las páginas de los días (definidas en `talleres/_marco/marco.css`):
- **Estructura:** `.app-ventana[data-titulo]` (la barra de título de Windows la añade el marco), `section.pantalla[data-pantalla][data-nombre]` por pantalla, `.m-pagina` (ContentPage: padding 0 30px, Spacing 25).
- **Diseño:** `.m-pila` (VerticalStackLayout, `--spacing`), `.m-fila` (HorizontalStackLayout, `--spacing`), `.m-grid` (Grid, `--row-spacing`, `--col-spacing`).
- **Shell:** `.m-shell[data-modo="flyout|tabbar"]`, `.m-nav`, `.m-nav-item(.seleccionado)`, `.m-hamburguesa`, `.m-contenido`, `.plegado`.
- **Barra de navegación:** `.m-barra`, `.m-barra-titulo`, `.m-atras`, `.m-toolbar`, `.m-toolbar-item`.
- **Textos:** `.m-label`, `.m-headline`, `.m-subheadline`, `.m-error`.
- **Controles:** `.m-button`, `.m-entry`, `.m-editor`, `.m-picker`, `.m-datepicker`, `.m-searchbar`, `.m-check`, `.m-switch`, `.m-slider`, `.m-progress`, `.m-stepper` (botón `.mas`), `.m-border`, `.m-imagen`.
- **Colecciones:** `.m-lista` (`--item-spacing`), `.m-item(.seleccionado)`, `.m-vacio`.
- **Alertas:** `Marco.alerta(titulo, mensaje, aceptar, cancelar?)` genera el ContentDialog (`.m-alerta*`); no se maquetan a mano.
- **Atributos de temario:** `data-ampliacion="Concepto"` con `data-ancla` opcional; `data-solo-temario` para la versión de temario de algo ampliado.
- **API:** `Marco.ir(id)` y el evento `marco:pantalla` (`detail.id`).

## Do's and Don'ts

### Do:
- **Do** fijar el día con `body[data-dia="N"]` y dejar que `--sesion` haga el resto; el color de sesión solo rellena el día activo, la cara A|B activa, el interruptor encendido y las marcas de ampliación.
- **Do** marcar lo no disponible con trama diagonal y tachado, nunca solo con gris.
- **Do** dibujar la carga en tres segmentos (vídeo, construcción, comprobación) a 100%, 55% y 25% del color de sesión, con anchura proporcional a minutos sobre 120.
- **Do** mantener radio cero, filetes de 1px y la pila de sistema a 13px con cifras tabulares en todo el marco.
- **Do** dejar la franja en 64px y el campo en `campo` neutro para que la ventana sea la protagonista.
- **Do** construir el interior de cada pantalla solo con las clases `.m-*` del contrato y con lo que MAUI hace por defecto o con XAML sencillo.

### Don't:
- **Don't** usar los colores de la plantilla de MAUI (#512BD4, #005FB8, grises de la plantilla) en el marco, ni los colores de sesión dentro de la ventana.
- **Don't** añadir sombras, radios ni degradados decorativos al marco; su único patrón es la trama de día pendiente, y la sombra y los radios pertenecen a la ventana imitada.
- **Don't** convertir el marco en un sitio de documentación: sin barra con logo, sin lateral gris de enlaces, sin tarjetas.
- **Don't** mostrar dos colores de sesión vivos en la misma página fuera de las barras de carga de la franja.
- **Don't** mezclar módulo y fusión en una misma página: son dos caras separadas del conmutador A|B.
