# Día 2 · Ficha con estilo

[MASTER](../../README.md) · [Módulo interactivo](modulo.html) · [Fusión D01 + D02](fusion.html) · [Mapa del día](../../MAPA-VIDEOS.md#día-2--ficha-visual-con-estilo-propio)

## 1. Objetivo y qué aprenderás

**Enunciado.** Hoy construyes el carné de un socio del club: una ficha que se ve como socio normal o como socio VIP, con otro fondo y otro borde pero el mismo contenido. El usuario puede cambiar el nombre que sale en el carné, bloquear y desbloquear ese campo, cambiar el color del club sin reconstruir la página y ver la app en claro o en oscuro según el tema de Windows. Cambia el aspecto; los datos del socio se conservan.

Crea un proyecto MAUI **nuevo, desde cero**, para mostrar el carné de un socio de un club deportivo. No arrastres el proyecto D01. Aprende a separar el contenido de su apariencia: recursos tipados, ámbitos, estilos implícitos y explícitos, herencia, cambios de recursos y tema del sistema.

Al terminar podrás explicar por qué la ficha VIP conserva el relleno y el radio de la normal, por qué un recurso dinámico cambia sin reconstruir la página y cómo vuelve un `Entry` del estado `Focused` o `Disabled` a `Normal`.

**Tiempo obligatorio:** 35 min 26 s de vídeos + 65 min de construcción + 15 min de comprobación = **1 h 55 min 26 s**. Quedan 4 min 34 s de margen dentro de dos horas. El marco redondea el vídeo a 35,5 min. Se presupone el entorno MAUI instalado; la instalación no forma parte del taller. La fusión es opcional, fuera de esas dos horas.

## 2. Vídeos

### Principales · solo estos nueve tramos

Curso **Programar Es Vivir**, en castellano. Abre cada enlace en su segundo inicial y detente en el final indicado. Minutos y contenido heredados de la verificación por subtítulos de B1, no de una nueva inspección audiovisual en B5.

| Vídeo | Tramos enlazados | Qué mirar y dónde lo hace |
|---|---|---|
| 018 · Border | [02:55–07:07](https://www.youtube.com/watch?v=K22rfMupMdw&t=175s) | En la página XAML: un hijo, trazo, grosor, forma redondeada y separación interior. La ficha agrupa varios `Label` dentro de una única pila. |
| 083 · Estilos XAML 1 | [02:27–07:16](https://www.youtube.com/watch?v=UYBBd9WCcmY&t=147s) | En los recursos de página: `x:Key`, `TargetType`, `Setter` y aplicación explícita con `StaticResource`. |
| 083 · Estilos XAML 1 | [07:16–10:02](https://www.youtube.com/watch?v=UYBBd9WCcmY&t=436s) | Quita la clave para aplicar el estilo por tipo; distingue aplicación automática de recursos disponibles pero no consumidos. |
| 083 · Estilos XAML 1 | [10:42–11:45](https://www.youtube.com/watch?v=UYBBd9WCcmY&t=642s) | Mueve lo compartido a `App.xaml`; el alcance no es lo mismo que la forma de aplicación. |
| 083 · Estilos XAML 1 | [11:45–14:33](https://www.youtube.com/watch?v=UYBBd9WCcmY&t=705s) | `BasedOn`: base explícita antes de su variante; sobrescribir solo diferencias, no repetir todos los setters. |
| 084 · Estilos XAML 2 | [04:35–07:41](https://www.youtube.com/watch?v=RYPUsaA50YQ&t=275s) | En XAML consume `DynamicResource`; en C# reemplaza la entrada de `Resources` y contrasta con `StaticResource`. No sigas hacia BaseResourceKey/StyleClass. |
| 086 · Temas personalizados | [02:05–05:53](https://www.youtube.com/watch?v=gQ7pk7UmMA0&t=125s) | Archivos `ResourceDictionary` y carga global: reconoce cómo se combinan. Hoy conservas `Colors.xaml` y `Styles.xaml` de la plantilla; no necesitas crear dos motores de tema. |
| 087 · Tema del sistema | [02:04–06:37](https://www.youtube.com/watch?v=isrGjDo8_QU&t=124s) | Recursos `Light`/`Dark` y `AppThemeBinding`; cambia Windows para observar la reacción sin reconstruir. No copies el arranque antiguo del vídeo. |
| 089 · Estados visuales 1 | [02:08–10:29](https://www.youtube.com/watch?v=tzO4JR-iXS0&t=128s) | Dentro de un estilo de `Entry`: grupo `CommonStates`, `Normal`, `Focused`, `Disabled`, `PointerOver`. Observa los setters y la reversión al salir del estado. |

### Complementarios · consulta, no construcción adicional

Los huecos se resuelven con las notas y Learn de la sección 3, dentro del tiempo de construcción. No hay otro vídeo obligatorio. Los tramos **A** del mapa (degradados, `BaseResourceKey`, `StyleClass`, cambio de diccionarios en ejecución, `UserAppTheme`, `TargetName` y estados propios del 090) **no se usan en este taller**. No los añadas para completar el interruptor.

**Versión:** conserva el arranque que genere tu SDK. No sustituyas la página inicial con el patrón antiguo `MainPage =`. No vacíes `MergedDictionaries` para cambiar colores: perderías también los recursos y estilos de la plantilla.

## 3. Temario y documentación oficial

### Bóveda · rutas desde `DAM2/`

Los enlaces relativos llegan a `Asignaturas/DI - Desarrollo de Interfaces/...`; consulta estos apartados, no toda la bóveda.

| Nota y apartado | Para qué la necesitas |
|---|---|
| [Gestión de estilos · Arquitectura](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Gestión de estilos.md#2-arquitectura-de-appxaml-y-diccionariorecursos>) · [Recursos tipados](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Gestión de estilos.md#el-componente-diccionariorecursos>) | `Application.Resources`, `ResourceDictionary`, `Color`, `x:Double` y `Thickness`. Los nombres traducidos de la explicación no son API XAML. |
| [Estilos locales/globales · Modelo](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Estilos locales globales e implícitos.md#modelo-y-decisiones>) · [Implícito con herencia](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Estilos locales globales e implícitos.md#e-bonus-estilo-implícito-con-herencia-basedon>) | Ámbito frente a aplicación; `BasedOn` desde una base con clave. Un estilo explícito no recibe además el implícito. |
| [Gestión · Estático/dinámico](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Gestión de estilos.md#7-recursoestatico-vs-recursodinamico>) · [Herencia y combinación](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Gestión de estilos.md#8-características-avanzadas-basadoen-y-diccionarioscombinados>) | Reemplazar el valor de una clave; reconocer el orden y alcance de los diccionarios de la plantilla. |
| [Aplicar recursos · AppThemeBinding](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Aplicar recursos en una página.md#5-forma-2-aplicar-con-appthemebinding-multi-tema>) · [Estilos reutilizables](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Recursos y estilos/DI - Aplicar recursos en una página.md#6-forma-3-definir-y-usar-estilos-recomendada>) | Fondo/texto adaptativos, también dentro de un `Setter`. `StaticResource` dentro de `AppThemeBinding` no impide que este reaccione al tema. |
| [Border · Propiedades](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Border.md#3-propiedades-principales>) · [TypeConverter](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Controles/DI - Border.md#62-estilo-con-typeconverter-sintaxis-simplificada>) | `Stroke`, `StrokeThickness`, `StrokeShape`, `Background`, `Padding`; forma sencilla `RoundRectangle 12`. No necesitas la variante compleja de recursos de formas del apartado 6.1. |
| [RA1 e · Diseño adaptable](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/RA1 - Guía interactiva/DI - RA1 CE e — Modificación del código generado.md#26-modificación-del-xaml-para-responsive-design>) | Solo menciona `VisualStateManager`; la explicación operativa de estados comunes procede del vídeo 089 y Learn, y está exigida por el diseño del día. No se piden estados personalizados. |
| [Actividad 4 · Entradas](<../../../../../DAM2/Asignaturas/DI - Desarrollo de Interfaces/Tema 1/Prácticas/DI - Actividad 4 - Controles y directivas.md#-controles-de-entrada-de-datos>) | Contexto VIP del cliente, trasladado aquí al socio. Sin conversores ni binding hoy. |

### Microsoft Learn · apartados y miembros concretos

| Elemento | Apartados | Miembros que debes localizar |
|---|---|---|
| Diccionarios | [Crear](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/resource-dictionaries#create-resources) · [Consumir](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/resource-dictionaries#consume-resources) · [Búsqueda](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/resource-dictionaries#resource-lookup-behavior) · [Combinar](https://learn.microsoft.com/es-es/dotnet/maui/fundamentals/resource-dictionaries#merge-resource-dictionaries) | `Resources`, `x:Key`, `StaticResource`, `DynamicResource`, `MergedDictionaries`, `Source`. Busca primero cerca del control, luego en sus antecesores y al final en la aplicación. |
| Estilos | [Explícitos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/styles/xaml#explicit-styles) · [Implícitos](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/styles/xaml#implicit-styles) · [Globales](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/styles/xaml#global-styles) · [Herencia](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/styles/xaml#style-inheritance) | `Style`, `TargetType`, `Setter.Property`, `Setter.Value`, `BasedOn`; base y variante de tipo `Border`. |
| Ficha | [Crear un Border](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/controls/border#create-a-border) | `Content` (un solo hijo), `Stroke`, `StrokeThickness`, `StrokeShape`, `RoundRectangle.CornerRadius`, `Padding`, `Background`. |
| Tema del sistema | [AppThemeBinding](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/system-theme-changes#appthemebinding-markup-extension) | `Light`, `Dark`, `Default` en los colores del fondo, texto y estados. No se fuerza `UserAppTheme`. |
| Temas personalizados · contraste | [Definir](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/theming#define-themes) · [Cargar en ejecución](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/theming#load-a-theme-at-runtime) | `ResourceDictionary` y `MergedDictionaries`. Solo lectura: entiende por qué `Clear()` eliminaría también `Colors.xaml`/`Styles.xaml`; no implementes este segundo mecanismo. |
| Estados | [Comunes](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/visual-states#common-visual-states) · [En un estilo](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/visual-states#define-visual-states-in-a-style) | `VisualStateManager.VisualStateGroups`, `VisualStateGroupList`, `CommonStates`, `Normal`, `Focused`, `Disabled`, `PointerOver`, `VisualState.Setters`, `IsEnabled`; `Pressed` para reconocer la respuesta del botón. |

**Contraste de clase, solo lectura:** [App.xaml](../../../../practicas/04-tienda/solucion-profesor/App.xaml) combina [Colors.xaml](../../../../practicas/04-tienda/solucion-profesor/Resources/Styles/Colors.xaml) y [Styles.xaml](../../../../practicas/04-tienda/solucion-profesor/Resources/Styles/Styles.xaml). En este último localiza `Style TargetType="Button"`, sus estados `Normal`/`Disabled` y los estilos de `Entry`/`Label`. [PaginaAltas.xaml](../../../../practicas/04-tienda/solucion-profesor/PaginaAltas.xaml) muestra el contexto VIP; no copies su lista, conversor ni colores fijos. Son referencias, no el punto de partida.

## 4. Tarea · qué construir

Abre [modulo.html](modulo.html) al lado de Visual Studio y crea **otro proyecto nuevo**. Una página, datos iniciales **Ana Ruiz, 28 años, no VIP**. Los requisitos son propios del taller, no un enunciado oficial.

### Apariencia y recursos

- Título «Carné del club». Un `Border` con un único `VerticalStackLayout` que contiene nombre, edad, tipo de socio y acceso permitido. Base: grosor 2, `RoundRectangle 12`, `Padding` 20 y separación 12. Normal: fondo blanco/`#212121`, trazo del color del club. VIP: fondo `#FFF4CF`/`#3B310F`, trazo `#8A6500`/`#E2C265`; añade «reserva preferente de pista». Texto negro/blanco según tema. Sin sombras decorativas ni degradados.
- En `Colors.xaml`, recursos de color para claro/oscuro. Conserva su combinación con `Styles.xaml` en `App.xaml`. Define un `x:Double` para tamaño de texto 14 y un `Thickness` para relleno 20: consúmelos, no basta declararlos.
- Un estilo implícito global de `Label` para tamaño y texto adaptativo. Estilos explícitos de `Border`: `FichaBase` y `FichaVIP`, este último con `BasedOn` al primero y solo los setters diferentes. Los estilos de ficha son locales a esta página. El título puede tener un estilo explícito propio: recuerda que no suma automáticamente el implícito.
- Usa `StaticResource` para valores fijos y referencias de estilos. Dos `Label` muestran «Color fijo al abrir» y «Color actual del club», texto blanco sobre el mismo color inicial `#512BD4`: el primero consume el color con `StaticResource`, el segundo con `DynamicResource`. **Cambiar color del club** alterna el recurso entre `#512BD4` y `#006B5E`. El trazo de la ficha normal también consume ese recurso dinámico; VIP conserva su trazo dorado. El fondo no es el trazo.
- `AppThemeBinding` adapta fondo y texto de página, ficha, entrada y estados, sin reconstruir ni perder los datos. **En MAUI cambia el tema desde Configuración de Windows.** El botón «Simular Windows oscuro/claro» del HTML es únicamente un sustituto de ese ajuste para probarlo sin salir de la referencia: no hay que programarlo ni forzar `UserAppTheme`.

### Interacción y lógica C# · sin binding ni conversores

1. `Socio` tiene `Nombre`, `Edad` y `EsVIP`. Al arrancar, crea solo el ejemplo indicado. Los `Label` se rellenan desde el objeto, no desde un formulario de alta.
2. **Activar VIP / Quitar VIP** alterna el booleano, el texto de acceso y el estilo explícito del borde. Conserva nombre, edad y cualquier borrador de edición.
3. `Entry` «Nombre del carné», máximo 40 caracteres, y **Aplicar nombre**: valida vacío/espacios, recorta solo extremos y actualiza el objeto y la ficha. Un error va en un `Label` rojo y no borra el nombre correcto. No acepta HTML: en MAUI el texto de un `Label` es texto, no marcado web.
4. **Bloquear edición / Habilitar edición** cambia `IsEnabled` del `Entry` y de Aplicar nombre. No borra el borrador ni el socio. VIP y los cambios de color/tema siguen operativos.
5. Define estados comunes de `Entry` en un estilo local implícito: `Normal` fondo blanco/`#212121`, `PointerOver` fondo `#F3F3F3`/`#2C2C2C`, `Focused` fondo `#EAF2FF`/`#26354D`, `Disabled` fondo `#E5E5E5`/`#393939` y texto `#595959`/`#C8C8C8`. Conserva `Normal` incluso si no lleva setters. No inventes `BorderColor` para el `Entry`: su línea de foco es nativa de Windows, la personalización es `BackgroundColor`/`TextColor`.
6. Conecta cada `Clicked` una sola vez en code-behind, como D01. Reemplaza el valor de la clave de color en el mismo diccionario donde la definiste; una clave local con el mismo nombre ocultaría la global. No necesitas `GoToState`, estados Válido/Inválido ni lógica de foco manual: los comunes se activan al interactuar.

**Diferencia con los vídeos:** construyes el carné de un club y cambias su condición VIP, no una colección de botones de colores. No copias la app EcoTask ni la tienda. No hay colección visual, foto, Shell, archivos, servicios ni MVVM.

### Reparto de los 65 minutos

| Minutos | Resultado |
|---|---|
| 0–10 | Proyecto nuevo ejecutándose en Windows; reconocer diccionarios combinados de la plantilla. |
| 10–30 | Recursos tipados, estilo global de texto y estilos locales base/VIP; ficha con datos. |
| 30–45 | Alternancia VIP, edición/validación del nombre y bloqueo. |
| 45–55 | Comparación estático/dinámico y cambio de recurso. |
| 55–65 | Estados comunes y colores adaptativos al tema del sistema. |

La comprobación tiene 15 minutos propios. Si te atascas, pide a la IA una pista sobre el ámbito, un setter o un evento concreto, no la solución completa.

## 5. Ampliación profesional

**Opcional, fuera de las dos horas.** `Border`, `BasedOn`, recursos/temas, estilos y los estados comunes son temario y no cambian. La única ampliación es la de abajo; se ve con **Ver con ampliaciones** (etiqueta «Ampliación: VisualStateManager.GoToState» sobre el Entry del nombre). Siguen fuera los demás tramos **A** del mapa: degradados VIP, `StyleClass` y selección de tema dentro de la app.

### Estados visuales propios Válido / Inválido con `VisualStateManager.GoToState`

- **Qué es:** un `VisualStateGroup` con estados que inventas tú (aquí `Valido` e `Invalido`), declarado en el contenedor del campo, que activas desde C# con `VisualStateManager.GoToState(elemento, "Nombre")`. No dependen del foco ni del puntero, como los estados comunes: los decide tu lógica.
- **Dónde se usa:** en el Entry **Nombre del carné**, desde `TextChanged`: vacío, solo espacios o más de 40 caracteres → `Invalido`; si no, `Valido`. Con `MaxLength="40"` no se pueden escribir más de 40; la regla queda por si el texto llega desde código.
- **Por qué es mejor:** el usuario ve si el nombre es aceptable mientras escribe, antes de pulsar Aplicar, y el aspecto de cada estado queda en XAML en vez de cambiar colores a mano en C#. Aplicar sigue validando y mostrando el error del temario.
- **Propiedades y miembros:**
  - `VisualStateManager.VisualStateGroups`: propiedad adjunta del contenedor con sus grupos.
  - `VisualStateGroup x:Name`: nombre del grupo (`EstadosValidacion`); sus estados son excluyentes entre sí.
  - `VisualState x:Name`: nombre exacto que recibirá `GoToState` (`Valido`, `Invalido`).
  - `Setter TargetName / Property / Value`: `TargetName` apunta a un control con `x:Name` dentro del contenedor; `Property` se escribe con el tipo (`Entry.BackgroundColor`).
  - `VisualStateManager.GoToState(VisualElement, string)`: aplica el estado; llámalo también al abrir la página para partir del estado correcto.
- **Fragmento clave** (como en el vídeo, el estado cambia el **fondo** del Entry: Entry no tiene propiedad de color de borde):

```xml
<VerticalStackLayout x:Name="PilaNombre">
    <VisualStateManager.VisualStateGroups>
        <VisualStateGroup x:Name="EstadosValidacion">
            <VisualState x:Name="Valido">
                <VisualState.Setters>
                    <Setter TargetName="EntryNombre" Property="Entry.BackgroundColor" Value="#DFF6DD" />
                </VisualState.Setters>
            </VisualState>
            <VisualState x:Name="Invalido">
                <VisualState.Setters>
                    <Setter TargetName="EntryNombre" Property="Entry.BackgroundColor" Value="#FDE7E9" />
                </VisualState.Setters>
            </VisualState>
        </VisualStateGroup>
    </VisualStateManager.VisualStateGroups>
    <Entry x:Name="EntryNombre" MaxLength="40" TextChanged="OnNombreTextChanged" />
</VerticalStackLayout>
```

```csharp
void OnNombreTextChanged(object sender, TextChangedEventArgs e)
{
    int largo = (e.NewTextValue ?? "").Trim().Length;
    VisualStateManager.GoToState(PilaNombre, largo > 0 && largo <= 40 ? "Valido" : "Invalido");
}
```

- **Tema oscuro:** el HTML usa `#393D1B` y `#442726`; en MAUI, `Value="{AppThemeBinding Light=#DFF6DD, Dark=#393D1B}"`, como en la tarea.
- **Vídeo verificado (2026-12-04, subtítulos y oEmbed):** [090 · Estados visuales 2, tramo A](https://www.youtube.com/watch?v=kZKjlj-Zk5I&t=89s) `01:29–05:14`, estados en la vista con `TargetName` («Esta es una forma de crear estados visuales directamente en la vista», a las 01:49), y [12:08–14:12](https://www.youtube.com/watch?v=kZKjlj-Zk5I&t=728s), `GoToState` («método go to State que es el que nos brinda la opción»). El vídeo usa `Lime`/`Pink`, valida un teléfono con Regex (sobra) y además oculta una etiqueta y desactiva el botón; aquí solo cambia el fondo, porque Aplicar ya valida.
- **No verificado:** si tu estilo de Entry también cambia `BackgroundColor` en `Focused` o `PointerOver`, no se ha comprobado cuál de los dos grupos prevalece en Windows; en el HTML manda el de validación. Compruébalo en tu app.

## 6. Criterios de comprobación · Windows

Prueba el módulo en este orden; en MAUI comprueba además la organización de recursos sobre tu código. El marco exterior no se programa como parte del ejercicio.

| Acción | Resultado esperado |
|---|---|
| Abrir el módulo | Ana Ruiz, 28 años, socio normal, acceso a sala; nombre editable, sin error. |
| Activar VIP y volver a quitarlo | Cambian texto de acceso, fondo y trazo; conserva nombre/edad y vuelve al estilo normal sin restos dorados. |
| Escribir un borrador sin aplicar y alternar VIP | Cambia el tipo de socio, no el nombre guardado ni el borrador. |
| Aplicar nombre vacío o espacios | Error rojo; conserva el nombre guardado y lo escrito, sin diálogo ni borrado. |
| Aplicar `  Eva Soto  `; después escribir otro nombre sin aplicar | Ficha Eva Soto; Entry sin espacios extremos; el nuevo borrador no cambia la ficha. Máximo 40 caracteres. |
| Entrar con Tab en Nombre del carné; salir del campo | Fondo de foco azul suave; al salir vuelve a Normal (o a PointerOver si el puntero sigue encima). |
| Pasar el ratón por Entry y presionar un botón | Cambio de fondo de PointerOver y respuesta de pulsación del botón. El foco de teclado sigue visible. |
| Bloquear edición | Entry y Aplicar nombre deshabilitados de verdad, no solo grises; Tab no entra en ellos. Conserva datos/borrador; VIP sigue funcionando. Habilitar permite editar otra vez. |
| Cambiar color del club dos veces | Solo la muestra dinámica y el trazo normal cambian y vuelven al color inicial. Muestra estática invariable; trazo VIP dorado. Sin pérdida de borrador, error ni tipo. |
| Cambiar tema de Windows / pulsar Simular Windows oscuro en HTML | Página y controles legibles en oscuro, incluidos foco/deshabilitado y VIP; marco exterior intacto. Volver a claro conserva datos y recursos. |
| Activar/desactivar Ver con ampliaciones y recargar | Solo aparecen la etiqueta «Ampliación: VisualStateManager.GoToState» y el estado del nombre; datos, VIP y recursos no cambian. El interruptor se recuerda. Al recargar se reinicia el socio y el recurso; en el HTML, el tema es el que elegiste con el botón Modo noche (claro la primera vez). |
| **Ampliación** · Con el interruptor encendido, vaciar el nombre del carné y escribir Eva Soto | Vacío o solo espacios: fondo rosado (Inválido); con texto: verde suave (Válido), en claro y en oscuro. La ficha no cambia hasta Aplicar. Al apagar el interruptor el Entry vuelve a su fondo normal. |
| Abrir por `file://`, sin conexión, a 1920×1080, 1280×800 y 900×700 | Operable, sin desbordamiento horizontal, consola limpia y ninguna petición externa. En ventanas bajas se desplaza el contenido interior. |

**Estructura, sobre tu proyecto:** identifica un recurso `Color`, uno `x:Double`, uno `Thickness`, un estilo implícito global, dos explícitos locales unidos por `BasedOn`, los dos consumidores de la misma clave y el `Setter` con `AppThemeBinding`. Revisa `Normal` y una sola conexión por evento. El HTML muestra el efecto, **no certifica** que tu XAML tenga esa estructura.

**Android:** las reglas y recursos son los mismos; no hay PointerOver en uso táctil habitual. La línea de foco, controles, botones y diálogos dependen de la plataforma. Cambia el tema en los ajustes de Android para probar `AppThemeBinding`. La referencia HTML imita Windows, no una app nativa ejecutada.

## 7. Fusión · opcional

[fusion.html](fusion.html) integra **alta D01 y ficha D02 en una sola app navegable**, no dos HTML enlazados entre sí. Si decides construirla, empieza **otro proyecto nuevo**, sin arrastrar ninguno de los anteriores. Fuera de las dos horas; sin tiempo obligatorio añadido.

- Dos páginas, botones **Ver ficha / Volver al alta**. En MAUI puedes usar una `NavigationPage` con `PushAsync`/`PopAsync` (consulta el [007 del mapa](../../MAPA-VIDEOS.md#día-4--navegación)); no se exige Shell ni rutas del día 4. [Learn · Navegación jerárquica](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#perform-modeless-navigation) concreta `NavigationPage`, `PushAsync`, `PopAsync`. Pasa el mismo objeto por el [constructor de la página](https://learn.microsoft.com/es-es/dotnet/maui/user-interface/pages/navigationpage#pass-data-through-a-page-constructor), sin binding. `NavigationPage` no se combina con Shell: en este proyecto opcional crea su propia raíz en la ventana (`CreateWindow` en SDK recientes). El marco usa `Marco.ir` para reproducir el recorrido, no como API de MAUI.
- Lista ordinaria solo en memoria. Al principio está vacía: Ver ficha muestra «Da de alta a un socio para abrir su ficha», sin tarjeta ni edición fantasma. No es `CollectionView`/`EmptyView` (eso es D03).
- Conserva las reglas D01: nombre, edad entera 16–99, duplicados ignorando extremos/mayúsculas, confirmación y cancelación, contador de caracteres, Intro en edad y una sola confirmación. **Limpiar conserva las altas y el último resumen.**
- La ficha recibe el **último objeto confirmado**, no los Entry del alta. Cada nueva alta empieza no VIP. No hay selector de socios ni CRUD de lista (día 3).
- Aplicar nombre en ficha modifica ese objeto: al volver, el resumen refleja su nuevo nombre. Rechaza nombres de otros socios ya guardados; también el alta detecta ese nuevo nombre. Cambiar solo el borrador del alta no altera la ficha.
- Comparte recursos/tema en ambas páginas. Conserva colores y estado de ficha al navegar; al recargar reinicia altas, fichas y recursos, no la preferencia del interruptor exterior.

| Acción en la fusión | Resultado esperado |
|---|---|
| Ver ficha antes de registrar | Mensaje sin datos y regreso al alta operativo, también desde el carril del marco. |
| Intentar altas inválidas; cancelar una válida | Errores D01 sin perder campos; cancelar no crea socio ni ficha. |
| Confirmar Ana / 28, cambiar borrador, Limpiar y Ver ficha | Ficha Ana / 28 normal, una sola alta; no usa el borrador borrado. |
| Activar VIP, aplicar Eva Soto y volver | Resumen Eva Soto, misma edad, contador sin incremento; alta con ` eva soto ` rechazada como duplicada. |
| Registrar Otro socio / 99, abrir ficha e intentar renombrarlo a EVA SOTO | Nueva ficha normal; error de duplicado, conserva Otro socio. |
| Completar edad con +16, reintentar mientras se confirma y cancelar con Escape en HTML | Misma validación, no apila diálogos; no suma hasta aceptar; al terminar devuelve el foco. |
| Navegar por botones/carril, alternar tema, recargar estando en ficha | Navegación sin perder datos durante la sesión; ambas páginas adaptadas al tema. Tras recargar, ficha vacía sin socio fantasma; el hash conserva la pantalla. |
