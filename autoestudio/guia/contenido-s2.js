// Contenido de la guía · Sesión 2 (E7–E9, T10), plan de las 8 h y chuleta.
// Requiere contenido-s1.js (define GUIA). c2 = String.raw, local a este archivo.
const c2 = String.raw;

GUIA.bloques.e7 = {
  cod: "E7", titulo: "JSON, async y Preferences", min: 35,
  objetivo: "Representar una lista de objetos como JSON, guardarla en archivo de forma segura (o en Preferences para algo pequeño) y recuperarla validada.",
  reparto: [["Entender", 8], ["Construir", 17], ["Comprobar", 7], ["Repetir", 3]],
  enunciado: "ejercicios/07-json/README.md",
  archivos: ["laboratorio/inicio/Logica.cs (ArchivoJson)", "laboratorio/inicio/JsonPage.xaml.cs", "muestras/registros-validos.json"],
  solucion: "laboratorio/solucion/JsonPage.xaml.cs",
  teoria: {
    frase: "JSON es un formato (texto), no un lugar. El serializador convierte objetos ↔ texto; después tú eliges dónde guardar ese texto: un archivo o Preferences.",
    problema: "El texto delimitado de E6 no conserva tipos, identidad (Guid), fechas ni listas dentro de objetos. JSON sí, y System.Text.Json hace la traducción por ti. A cambio, hay que validar lo que vuelve y escribir sin dejar archivos a medias.",
    recorrido: [
      ["List&lt;RegistroDiario&gt;", "Los objetos en memoria (DatosLab.Registros.ToList(): una foto fija)."],
      ["JsonSerializer.Serialize", "Recorre las propiedades públicas y produce un string JSON."],
      ["await File.WriteAllTextAsync(temporal)", "Escribe en <code>ruta.tmp</code> sin bloquear la interfaz."],
      ["File.Move(temporal, ruta, true)", "Sustituye el destino de una vez: si algo falló antes, el JSON anterior sigue entero."],
      ["Cargar: ReadAllTextAsync → Deserialize&lt;List&lt;T&gt;&gt;", "Crea objetos <b>nuevos</b>. «null» o una sintaxis rota → error, no lista vacía."],
      ["Validar → Clear + Add", "Rangos e Id correctos; solo entonces se sustituye la memoria."]
    ],
    piezas: [
      ["JsonSerializer.Serialize(obj, opciones)", "Objeto → string", "Opciones: <code>new() { WriteIndented = true }</code>"],
      ["JsonSerializer.Deserialize&lt;T&gt;(json)", "string → T?", "Puede devolver null (JSON «null») o lanzar JsonException"],
      ["Propiedades públicas get/set", "Lo único que se serializa por defecto", "Los campos y lo privado se ignoran"],
      ["[JsonIgnore] / [JsonPropertyName(\"x\")] / [JsonRequired]", "Excluir / renombrar / exigir", "Documento usa JsonRequired: «{}» no pasa por vacío válido"],
      ["Task / async / await", "Operaciones que esperan sin congelar la UI", "Los métodos propios devuelven Task; solo los eventos son async void"],
      ["Preferences.Set / Get / Remove / ContainsKey", "Clave → valor simple persistente", "Get(clave, valorPorDefecto)"],
      ["SecureStorage", "Clave → valor cifrado", "Para tokens o contraseñas, no para listas"]
    ],
    ventajasTitulo: "Dónde guardar el JSON",
    ventajas: [
      ["Historial o lista que crece", "Archivo en AppData", "Sin límites prácticos, se puede copiar e inspeccionar"],
      ["Un ajuste o una muestra pequeña", "Preferences", "Una línea para guardar y leer; no apto para datos que crecen"],
      ["Datos sensibles", "SecureStorage", "Cifrado por el sistema"],
      ["Muchos registros con consultas", "SQLite", "Base de datos local (fuera de estas 8 h)"],
      ["Evitar archivos corruptos", "Temporal + Move", "El destino nunca queda escrito a medias"],
      ["Distinguir «vacío» de «dañado»", "<code>?? throw new InvalidDataException(...)</code>", "<code>?? new()</code> escondería un archivo roto"]
    ],
    extra: [
      "Por defecto, Deserialize distingue mayúsculas en los nombres de propiedad: «nota» no rellena <code>Nota</code> salvo con <code>PropertyNameCaseInsensitive = true</code>.",
      "Las propiedades que faltan en el JSON se quedan con su valor por defecto; las que sobran se ignoran.",
      "<code>async void</code>: si lanza una excepción, nadie puede capturarla desde fuera. Pon el try/catch dentro del manejador.",
      "No uses <code>.Result</code> ni <code>.Wait()</code>: bloquean el hilo de interfaz y pueden congelar la app.",
      "Tras un <code>await</code> en un manejador de evento sigues en el hilo de interfaz: puedes tocar controles directamente.",
      "Los objetos deserializados son instancias nuevas: compara por Id, no por referencia (E8)."
    ],
    errores: [
      ["JsonException al cargar", "Sintaxis rota (por ejemplo «[»)", "Captura y conserva la memoria; bloquea el guardado"],
      ["Carga «vacía» de un archivo con datos", "Nombres de propiedad distintos o campos en vez de propiedades", "Propiedades públicas con el mismo nombre"],
      ["La app se congela al guardar", ".Result / .Wait()", "await"],
      ["El JSON sobrescrito por una lista vacía tras un error", "Captura genérica que devuelve new List", "Distinguir error de vacío; bloquear guardado"],
      ["Preferences «no guarda» la lista", "Preferences guarda strings y tipos simples, no objetos", "Serializa a string primero"]
    ],
    experimento: "Guarda dos registros. Abre el archivo de la ruta mostrada: verás propiedades, Guid y fechas en texto. Cambia a mano un 4 por 40 en Actividad y carga: la validación lo rechaza y la memoria sigue igual."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "Clic en los cuatro botones (archivo y Preferences)"],
      ["¿Qué leo?", "<code>DatosLab.Registros</code> o el texto JSON guardado"],
      ["¿Qué produzco?", "Un string JSON o una <code>List&lt;RegistroDiario&gt;</code> validada"],
      ["¿Dónde lo dejo?", "Archivo (vía .tmp), Preferences o DatosLab.Registros"]
    ],
    primera: c2`string json = JsonSerializer.Serialize(registros);`
  },
  pasos: [
    "Logica.cs: <code>using System.Text.Json;</code> y Serializar con WriteIndented.",
    "Deserializar: <code>?? throw</code> + validación (Id no vacío ni repetido, Actividad 0–10, Energía 1–5).",
    "GuardarAsync (async Task): temporal + Move. CargarAsync: no existe → vacía; existe → Deserializar.",
    "JsonPage: ruta, clave y bandera archivoBloqueado; método Reemplazar (Clear + Add + VistaJson).",
    "GuardarArchivo / CargarArchivo (async void) con confirmación y try/catch; la carga fallida bloquea el guardado.",
    "Variante Preferences: Set con el JSON (máx. 4000 bytes) y Get(clave, \"[]\") → Deserializar → Reemplazar."
  ],
  pistas: [
    { t: "Formato frente a soporte", h: "List ↔ JSON (string) ↔ archivo o Preferences. Preferences guarda una cadena; no sabe reconstruir tus objetos." },
    { t: "Núcleo", code: c2`string json = JsonSerializer.Serialize(registros);
var lista = JsonSerializer.Deserialize<List<RegistroDiario>>(json)
    ?? throw new InvalidDataException("Se esperaba una lista JSON.");` },
    { t: "Escritura segura", code: c2`string temporal = ruta + ".tmp";
await File.WriteAllTextAsync(temporal, Serializar(registros));
File.Move(temporal, ruta, overwrite: true);` }
  ],
  ejemplo: {
    titulo: "Lecturas en JSON", archivo: "ejemplos/E7-lecturas-json.md",
    code: c2`public static List<Lectura> Deserializar(string json)
{
    var lecturas = JsonSerializer.Deserialize<List<Lectura>>(json)
        ?? throw new InvalidDataException("Se esperaba una lista de lecturas.");
    if (lecturas.Any(l => l is null || l.Avance < 0 || l.Avance > 100 || l.Valoracion < 1 || l.Valoracion > 5))
        throw new InvalidDataException("Hay lecturas fuera de rango.");
    return lecturas;
}

private async void Cargar(object sender, EventArgs e)
{
    try
    {
        List<Lectura> leidas = await ArchivoLecturas.CargarAsync(ruta);   // temporal…
        Almacen.Lecturas.Clear();                                          // …y después sustituir
        foreach (var l in leidas) Almacen.Lecturas.Add(l);
        Estado.Text = $"Recuperadas {leidas.Count} lecturas.";
    }
    catch (Exception ex) when (ex is JsonException or InvalidDataException or IOException)
    {
        Estado.Text = $"Archivo dañado; la memoria no se ha tocado: {ex.Message}";
    }
}`,
    mapa: [["Lectura", "RegistroDiario"], ["Avance 0–100 / Valoración 1–5", "Actividad 0–10 / Energía 1–5"], ["ArchivoLecturas", "ArchivoJson"], ["Almacen.Lecturas", "DatosLab.Registros"]]
  },
  pruebas: [
    ["Cargar archivo ausente", "Cero registros, sin error"],
    ["Copiar la muestra y cargar", "Dos registros; JSON legible en el editor"],
    ["Guardar y volver a cargar", "Mismos Id y valores (objetos nuevos)"],
    ["Guardar con cero registros", "Archivo con []"],
    ["Archivo con «[»", "Error, memoria intacta, guardado bloqueado"],
    ["Guardar Preferences, cambiar memoria, cargar Preferences", "Recuperas la copia de Preferences"]
  ],
  quiz: [
    { q: "¿Qué serializa System.Text.Json por defecto?", ops: ["Todos los campos", "Propiedades públicas con get", "Solo las que tienen [JsonInclude]"], ok: 1, exp: "Propiedades públicas; para deserializar necesitan set (o constructor)." },
    { q: "¿Cuándo es correcto <code>async void</code>?", ops: ["Siempre que haya await", "Solo en manejadores de eventos", "Nunca"], ok: 1, exp: "Los métodos propios devuelven Task para poder esperarlos y capturar sus errores." },
    { q: "¿Por qué escribir primero en un .tmp?", ops: ["Es más rápido", "Si la escritura falla a mitad, el archivo bueno anterior sigue intacto", "Preferences lo exige"], ok: 1, exp: "Move sustituye el destino solo con un archivo completo." },
    { q: "¿Preferences para el historial completo?", ops: ["Sí, es lo mismo", "No: Preferences es para valores pequeños; el historial va en archivo", "Solo en Windows"], ok: 1, exp: "Una lista que crece necesita un archivo (o SQLite)." }
  ],
  repetir: { texto: "Sin mirar, escribe serializar + guardar y leer + deserializar. Taller: «JSON ida y vuelta».", drills: ["json"] }
};

GUIA.bloques.e8 = {
  cod: "E8", titulo: "Controles de rango, fechas y medias", min: 25,
  objetivo: "Leer valores numéricos y fechas de controles, mostrar progreso, consultar por rango inclusivo y calcular medias sin romper con listas vacías.",
  reparto: [["Entender", 6], ["Construir", 12], ["Comprobar", 5], ["Repetir", 2]],
  enunciado: "ejercicios/08-bienestar/README.md",
  archivos: ["laboratorio/inicio/BienestarPage.xaml.cs", "laboratorio/inicio/Logica.cs (Consultas.EnRango)", "laboratorio/vistas/BienestarPage.xaml"],
  solucion: "laboratorio/solucion/BienestarPage.xaml.cs",
  teoria: {
    frase: "Slider y Stepper ya dan números (double); ProgressBar solo entiende 0–1; las fechas se comparan por día (.Date) y las medias solo existen si hay datos.",
    problema: "Aquí aparecen errores silenciosos: una barra siempre llena (escala sin normalizar), un registro del último día que no sale (la hora cuenta) o una excepción al calcular la media de nada.",
    recorrido: [
      ["Mover el Slider", "<code>ValueChanged</code> con <code>e.NewValue</code> (double) y <code>e.OldValue</code>."],
      ["Normalizar", "<code>Progress = valor / maximo</code>: 5 de 10 → 0,5."],
      ["Añadir", "Leer <code>Fecha.Date</code>, <code>Nota.Text</code>, <code>Actividad.Value</code>, <code>Energia.Value</code> → RegistroDiario."],
      ["Consultar", "Validar Desde ≤ Hasta → Where con <code>.Date &gt;= desde.Date &amp;&amp; .Date &lt;= hasta.Date</code> → orden descendente."],
      ["¿Vacío?", "Mostrar «Sin datos» y progreso 0. No llamar a Average."],
      ["Medias", "<code>visibles.Average(r =&gt; r.Actividad)</code> → texto con formato y barra normalizada."]
    ],
    piezas: [
      ["Slider", "Valor continuo", "Minimum, Maximum, Value, ValueChanged (e.NewValue)"],
      ["Stepper", "Valor a saltos", "Minimum, Maximum, Increment, Value, ValueChanged"],
      ["ProgressBar", "Proporción visual", "Progress 0–1, ProgressColor; ProgressTo(valor, ms, easing) anima"],
      ["DatePicker", "Fecha", "Date (DateTime), MinimumDate, MaximumDate, Format, DateSelected"],
      ["TimePicker", "Hora", "Time (TimeSpan)"],
      ["DateTime", "Fecha y hora", "Today, Now, .Date, AddDays, comparación con &lt; &gt;"],
      ["Average / Sum / Min / Max", "Agregados LINQ", "Average sobre vacío lanza InvalidOperationException"],
      ["Formato", "Mostrar números y fechas", "<code>{x:F1}</code>, <code>{fecha:dd/MM/yyyy}</code>, <code>{precio:C2}</code>"]
    ],
    ventajasTitulo: "Qué control usar",
    ventajas: [
      ["Valor aproximado en una escala (0–10)", "Slider", "Rápido con ratón; redondea si necesitas enteros"],
      ["Valor entero pequeño y exacto (1–5)", "Stepper", "Sin errores de precisión; Increment controla el paso"],
      ["Número libre (precio, cantidad)", "Entry + TryParse", "Sin límites predefinidos; hay que validar"],
      ["Mostrar avance o una media sobre un máximo", "ProgressBar", "Visual inmediato; recuerda normalizar"],
      ["Fechas válidas solamente", "DatePicker con MaximumDate", "Impide fechas futuras sin validar a mano"]
    ],
    extra: [
      "En XAML, si Minimum supera el Maximum actual (en Slider vale 1 por defecto) se lanza una excepción: declara Maximum antes, o usa valores compatibles.",
      "Los eventos ValueChanged declarados en XAML pueden saltar durante InitializeComponent: comprueba que los controles que vas a tocar no son null.",
      "Una semana «hasta hoy» con extremos incluidos es <code>Today.AddDays(-6)</code> … <code>Today</code>: siete fechas.",
      "<code>ProgressTo(0.6, 250, Easing.CubicOut)</code> anima la barra (devuelve Task: se puede esperar)."
    ],
    errores: [
      ["Barra siempre llena", "Progress = valor sin dividir", "valor / maximo"],
      ["Falta el registro del último día", "Comparas DateTime con hora", "Compara .Date"],
      ["InvalidOperationException en Average", "Lista vacía", "Comprueba Count antes"],
      ["NullReference en ValueChanged al arrancar", "Evento durante InitializeComponent", "<code>if (Barra is null) return;</code>"],
      ["Borrar no encuentra el registro", "Instancia de otra lista o deserialización", "Busca el original por Id"]
    ],
    experimento: "Pulsa «Muestra» (4 y 8 / 2 y 4): medias 6 y 3, barra 0,6. Cambia Desde a mañana: «Rango inválido». Pon un rango sin registros: «Sin datos» y barra a 0."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "ValueChanged de Slider/Stepper, clic en Añadir/Calcular y SelectionChanged para borrar"],
      ["¿Qué leo?", "<code>Fecha.Date</code>, <code>Nota.Text</code>, <code>Actividad.Value</code>, <code>Energia.Value</code>, Desde, Hasta"],
      ["¿Qué produzco?", "Un RegistroDiario, o los visibles y sus medias"],
      ["¿Dónde lo dejo?", "DatosLab.Registros, Lista.ItemsSource, Promedio.Text y las barras"]
    ],
    primera: c2`BarraActividad.Progress = e.NewValue / 10.0;`
  },
  pasos: [
    "CambiarActividad: protección null → label con <code>{e.NewValue:F1}</code> → Progress /10.0. CambiarEnergia: solo el label.",
    "Anadir: nota obligatoria → new RegistroDiario { Fecha, Nota, Actividad, Energia } → Add → Refrescar.",
    "Consultas.EnRango: ArgumentException si desde &gt; hasta; Where inclusivo por .Date; OrderByDescending.",
    "Refrescar: try { EnRango → ItemsSource → vacío: «Sin datos» → medias y barra } catch (ArgumentException).",
    "Eliminar (async void): registro de la selección → desmarcar → confirmar → original por Id → Remove → Refrescar.",
    "Muestra: confirmar, Clear, dos registros de hoy (4/2 y 8/4), Desde = Hasta = hoy, Refrescar."
  ],
  pistas: [
    { t: "El slider", h: "El evento trae un double, no texto. Progress es una proporción 0–1." },
    { t: "Filtro temporal", code: c2`var visibles = registros
    .Where(r => r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date)
    .OrderByDescending(r => r.Fecha).ToList();` },
    { t: "Borrado por identidad", code: c2`var original = DatosLab.Registros.FirstOrDefault(r => r.Id == registro.Id);
if (original is not null) DatosLab.Registros.Remove(original);` }
  ],
  ejemplo: {
    titulo: "Diario de lectura", archivo: "ejemplos/E8-diario-lectura.md",
    code: c2`private void CambiarAvance(object sender, ValueChangedEventArgs e)
{
    if (BarraAvance is null || TextoAvance is null) return;   // puede saltar en InitializeComponent
    TextoAvance.Text = $"{e.NewValue:F0} %";
    BarraAvance.Progress = e.NewValue / 100.0;                 // ProgressBar va de 0 a 1
}

private void Consultar(object sender, EventArgs e)
{
    if (Desde.Date > Hasta.Date) { Medias.Text = "Rango inválido."; return; }
    var visibles = Almacen.Lecturas
        .Where(l => l.Fecha.Date >= Desde.Date && l.Fecha.Date <= Hasta.Date)
        .OrderByDescending(l => l.Fecha).ToList();
    Lista.ItemsSource = visibles;
    if (visibles.Count == 0) { Medias.Text = "Sin datos"; return; }
    Medias.Text = $"Avance medio: {visibles.Average(l => l.Avance):F1} % · Valoración: {visibles.Average(l => l.Valoracion):F1}";
}`,
    mapa: [["Avance 0–100 → /100.0", "Actividad 0–10 → /10.0"], ["Valoración", "Energía"], ["Filtro en la página", "Consultas.EnRango en Logica.cs"]]
  },
  pruebas: [
    ["Slider en 5", "Label 5; Progress 0,5"],
    ["Muestra 4/8 y 2/4", "Medias 6 y 3; barra 0,6"],
    ["Rango sin registros", "Sin datos; barra 0"],
    ["Desde &gt; Hasta", "Error claro; sin estadísticas engañosas"],
    ["Borrado cancelado", "No cambia nada"],
    ["Borrado confirmado + guardar en E7 + reiniciar", "No vuelve"]
  ],
  quiz: [
    { q: "Slider de 0 a 10 en 7. ¿Qué Progress?", ops: ["7", "0,7", "70"], ok: 1, exp: "Progress es una proporción: 7 / 10." },
    { q: "¿Por qué comparar <code>r.Fecha.Date</code>?", ops: ["Por rendimiento", "Para ignorar la hora e incluir todo el último día", "Porque DateTime no se puede comparar"], ok: 1, exp: "Un registro de hoy a las 18:00 es mayor que Hoy a las 00:00." },
    { q: "<code>new List&lt;double&gt;().Average()</code>…", ops: ["Devuelve 0", "Lanza InvalidOperationException", "Devuelve NaN"], ok: 1, exp: "Comprueba Count antes y muestra «Sin datos»." }
  ],
  repetir: { texto: "Sin mirar, escribe la estadística de energía y su barra (/5.0). Taller: «Rango y medias».", drills: ["rango"] }
};

GUIA.bloques.e9 = {
  cod: "E9", titulo: "Shell, menús, ciclo de vida y estados", min: 40,
  objetivo: "Dominar la estructura de navegación (Flyout, TabBar, rutas), los menús superiores (ToolbarItem y MenuBar), qué se ejecuta al volver a una página y cómo se ve cada estado de un botón.",
  reparto: [["Entender", 8], ["Construir", 14], ["Comprobar", 8], ["Repetir (taller de menús)", 10]],
  enunciado: "ejercicios/09-shell-feedback/README.md",
  archivos: ["laboratorio/inicio/NavegacionPage.xaml.cs", "laboratorio/comun/AppShell.xaml", "laboratorio/comun/AppShell.xaml.cs", "laboratorio/comun/DetallePage.cs"],
  solucion: "laboratorio/solucion/NavegacionPage.xaml.cs",
  teoria: {
    frase: "Shell es un árbol: Shell → FlyoutItem o TabBar → Tab → ShellContent → página. Cada nodo con Route es una dirección; GoToAsync navega por esas direcciones.",
    problema: "Las apps de las actividades 4 y 5 tienen varias pantallas. Sin entender el árbol de Shell, las rutas fallan («route not found»), se crean pantallas duplicadas o se pierden los datos al volver.",
    recorrido: [
      ["Shell", "Raíz de navegación. <code>FlyoutBehavior</code>: Flyout (menú lateral), Locked (fijo), Disabled (sin menú)."],
      ["FlyoutItem / TabBar", "FlyoutItem = entrada del menú lateral. TabBar = pestañas, sin menú lateral."],
      ["Tab", "Agrupa ShellContent. Si un FlyoutItem tiene varios Tab, aparecen pestañas abajo; varios ShellContent dentro de un Tab dan pestañas arriba."],
      ["ShellContent ContentTemplate", "<code>{DataTemplate p:ClientesPage}</code> crea la página cuando se visita por primera vez."],
      ["Route + GoToAsync", "<code>//clientes</code> salta a una sección raíz; <code>detalle</code> apila una página registrada; <code>..</code> vuelve."],
      ["Página visible", "Constructor una vez; <code>OnAppearing</code> en cada aparición; <code>OnDisappearing</code> al salir."]
    ],
    piezas: [
      ["&lt;Shell FlyoutBehavior=\"Flyout\"&gt;", "Raíz con menú lateral", "Title, FlyoutHeader"],
      ["FlyoutItem Title Route", "Entrada del menú lateral", "FlyoutDisplayOptions=\"AsMultipleItems\" muestra sus Tab como entradas separadas"],
      ["TabBar", "Barra de pestañas (sin flyout)", "Hijos: Tab o ShellContent"],
      ["Tab Title", "Pestaña que agrupa contenidos", "Icon"],
      ["ShellContent", "Hoja: una página", "Title, Route, ContentTemplate"],
      ["Routing.RegisterRoute(\"detalle\", typeof(DetallePage))", "Página fuera de la jerarquía, apilable", "En el constructor de AppShell"],
      ["Shell.Current.GoToAsync(ruta)", "Navegar", "<code>//raiz</code>, <code>relativa</code>, <code>..</code>, <code>detalle?id=5</code>"],
      ["ContentPage.ToolbarItems → ToolbarItem", "Botones de la barra superior de la página", "Text, Clicked, Order (Primary/Secondary), Priority, IconImageSource"],
      ["ContentPage.MenuBarItems → MenuBarItem", "Barra de menús de escritorio (Archivo, Editar…)", "MenuFlyoutItem (Clicked), MenuFlyoutSubItem, MenuFlyoutSeparator"],
      ["FlyoutBase.ContextFlyout → MenuFlyout", "Menú contextual (clic derecho)", "Mismos MenuFlyoutItem"],
      ["VisualStateManager", "Aspecto por estado", "CommonStates: Normal, Disabled, Focused, PointerOver, Pressed (Button), Selected (filas)"]
    ],
    ventajasTitulo: "Qué estructura o menú elegir",
    ventajas: [
      ["Muchas secciones (5+) o app de escritorio", "FlyoutItem", "Menú lateral escalable (Diario de Bienestar)"],
      ["2–5 secciones de uso constante", "TabBar", "Siempre visibles, un clic (TienDaApp)"],
      ["Sección con subpantallas hermanas", "FlyoutItem con varios Tab", "Pestañas dentro de una entrada del menú"],
      ["Pantalla de detalle o de edición", "RegisterRoute + ruta relativa", "Se apila con botón Atrás; no ensucia el menú"],
      ["2–4 acciones de la página (Añadir, Borrar)", "ToolbarItem", "Barra superior; Order=\"Secondary\" las envía a un menú desplegable"],
      ["Muchas acciones agrupadas en escritorio", "MenuBarItems", "Menús clásicos Archivo / Editar / Ayuda; solo escritorio (Windows, Mac)"],
      ["Acciones sobre un elemento concreto", "ContextFlyout", "Clic derecho sobre la fila o el control"]
    ],
    extra: [
      "Pasar datos: <code>GoToAsync($\"detalle?id={cliente.Id}\")</code> y en la página destino <code>[QueryProperty(nameof(Id), \"id\")]</code> o IQueryAttributable. Para objetos: <code>GoToAsync(\"detalle\", new Dictionary&lt;string, object&gt; { [\"cliente\"] = c })</code>.",
      "<code>GoToAsync(\"..\")</code> vuelve; <code>\"../otra\"</code> vuelve y apila otra.",
      "Shell reutiliza las páginas raíz: lo que debe reflejar cambios hechos en otras pantallas va en OnAppearing, no en el constructor.",
      "No suscribas eventos (<code>+=</code>) ni arranques temporizadores en OnAppearing sin quitarlos en OnDisappearing: se duplicarían.",
      "Los MenuBarItems aparecen en escritorio cuando la página está dentro de Shell o NavigationPage.",
      "Los estados se pueden meter en un Style implícito de Button para que todos los botones compartan hover y pulsado.",
      "Una ruta registrada no es un archivo: <code>\"detalle\"</code>, nunca <code>\"DetallePage.xaml\"</code>."
    ],
    errores: [
      ["«Unable to figure out route»", "La ruta no existe en el árbol ni está registrada", "Revisa Route y RegisterRoute"],
      ["<code>//detalle</code> falla", "Una ruta registrada se usa en relativa", "<code>GoToAsync(\"detalle\")</code>"],
      ["Al volver, los datos no se actualizan", "Se refrescan en el constructor", "Muévelo a OnAppearing"],
      ["Los datos «se resetean» al volver", "Siembras datos en OnAppearing o creas otro AppShell", "Siembra una vez; estado compartido"],
      ["Una acción se ejecuta dos veces", "Suscripción duplicada (+= en OnAppearing)", "Suscribe una vez (constructor o XAML)"],
      ["Pressed no hace nada en un Label o un Border", "El estado Pressed solo lo gestionan Button e ImageButton (PointerOver sí vale para cualquier vista)", "Usa Button, o un TapGestureRecognizer / PointerGestureRecognizer (PointerPressed)"]
    ],
    experimento: "Entra en E9 y fíjate en el contador. Ve a E3, añade un cliente y vuelve por el menú: el contador sube y el número de clientes ha cambiado sin recargar nada. Abre detalle y vuelve con «Volver»: vuelve a subir."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "OnAppearing y los clics de navegación y Alternar"],
      ["¿Qué leo?", "Las colecciones compartidas (solo para contarlas)"],
      ["¿Qué produzco?", "Un resumen, una navegación y estados visuales"],
      ["¿Dónde lo dejo?", "Resumen.Text, Shell.Current.GoToAsync y el VisualStateManager de Operacion"]
    ],
    primera: c2`await Shell.Current.GoToAsync("//clientes");`
  },
  pasos: [
    "Lee AppShell.xaml: localiza Shell, FlyoutItem, ShellContent, ContentTemplate y cada Route. Lee el RegisterRoute de AppShell.xaml.cs.",
    "Campo <code>apariciones</code>; en OnAppearing súmalo y muestra apariciones + Count de clientes y registros.",
    "IrClientes: <code>async void</code> + <code>await Shell.Current.GoToAsync(\"//clientes\")</code>.",
    "IrDetalle: <code>GoToAsync(\"detalle\")</code> (relativa, registrada). Vuelve con el botón de la página.",
    "Alternar: <code>Operacion.IsEnabled = !Operacion.IsEnabled</code>.",
    "Constructor: grupo CommonStates con Normal, PointerOver, Pressed y Disabled sobre Operacion (en C#, porque la vista es compartida)."
  ],
  pistas: [
    { t: "Constructor frente a aparición", h: "El constructor prepara la instancia una vez. OnAppearing ocurre cada vez que se muestra: ahí se refresca, nunca se resiembra." },
    { t: "Las tres rutas", code: c2`await Shell.Current.GoToAsync("//clientes"); // sección raíz del árbol
await Shell.Current.GoToAsync("detalle");    // página registrada, se apila
await Shell.Current.GoToAsync("..");         // volver en la pila` },
    { t: "Un estado en C#", code: c2`var grupo = new VisualStateGroup { Name = "CommonStates" };
var estado = new VisualState { Name = "PointerOver" };
estado.Setters.Add(new Setter { Property = Button.BackgroundColorProperty, Value = Color.FromArgb("#174634") });
grupo.States.Add(estado);
// … Normal, Pressed, Disabled …
VisualStateManager.SetVisualStateGroups(Operacion, new VisualStateGroupList { grupo });` }
  ],
  ejemplo: {
    titulo: "Biblioteca: Shell, menús y estados", archivo: "ejemplos/E9-navegacion-estados.md", lang: "xml",
    code: c2`<!-- AppShell.xaml -->
<Shell xmlns:p="clr-namespace:Biblioteca.Pages" FlyoutBehavior="Flyout">
    <FlyoutItem Title="Inicio" Route="inicio">
        <ShellContent ContentTemplate="{DataTemplate p:InicioPage}" />
    </FlyoutItem>
    <FlyoutItem Title="Catálogo" Route="catalogo">
        <Tab Title="Libros"><ShellContent ContentTemplate="{DataTemplate p:LibrosPage}" /></Tab>
        <Tab Title="Autores"><ShellContent ContentTemplate="{DataTemplate p:AutoresPage}" /></Tab>
    </FlyoutItem>
</Shell>

<!-- CatalogoPage.xaml: barra superior y menús de escritorio -->
<ContentPage.ToolbarItems>
    <ToolbarItem Text="Nuevo" Clicked="Nuevo" />
    <ToolbarItem Text="Exportar" Order="Secondary" Clicked="Exportar" />
</ContentPage.ToolbarItems>
<ContentPage.MenuBarItems>
    <MenuBarItem Text="Archivo">
        <MenuFlyoutItem Text="Nuevo libro" Clicked="Nuevo" />
        <MenuFlyoutSeparator />
        <MenuFlyoutItem Text="Salir" Clicked="Salir" />
    </MenuBarItem>
</ContentPage.MenuBarItems>

<!-- Estados de un botón en XAML -->
<Button x:Name="Prestar" Text="Prestar" Clicked="PrestarLibro">
    <VisualStateManager.VisualStateGroups>
        <VisualStateGroupList>
            <VisualStateGroup x:Name="CommonStates">
                <VisualState x:Name="Normal"><VisualState.Setters><Setter Property="BackgroundColor" Value="#2B4C7E" /></VisualState.Setters></VisualState>
                <VisualState x:Name="PointerOver"><VisualState.Setters><Setter Property="BackgroundColor" Value="#1F3A63" /></VisualState.Setters></VisualState>
                <VisualState x:Name="Pressed"><VisualState.Setters><Setter Property="BackgroundColor" Value="#15294A" /></VisualState.Setters></VisualState>
                <VisualState x:Name="Disabled"><VisualState.Setters><Setter Property="BackgroundColor" Value="#8A8F98" /></VisualState.Setters></VisualState>
            </VisualStateGroup>
        </VisualStateGroupList>
    </VisualStateManager.VisualStateGroups>
</Button>`,
    mapa: [["//catalogo", "//clientes"], ["Ruta registrada «ficha»", "«detalle» (ya registrada)"], ["Estados en XAML", "Estados en C# (vista compartida)"], ["Prestar", "Operacion"]]
  },
  pruebas: [
    ["Ir a clientes", "Lleva a E3 por la ruta absoluta"],
    ["Abrir detalle y Volver", "Se apila y vuelve; el contador sube"],
    ["Añadir en E3 y volver", "Recuento actualizado; nada reseteado"],
    ["Ratón sobre Operación", "Cambia de color (PointerOver) y vuelve al salir"],
    ["Alternar", "Operación se ve deshabilitada y no responde"],
    ["Fila seleccionada en E3", "Sigue marcada: Selected no es hover"]
  ],
  quiz: [
    { q: "¿Qué ruta usas para una página registrada con RegisterRoute?", ops: ["//detalle", "detalle", "DetallePage.xaml"], ok: 1, exp: "Las rutas registradas son relativas: se apilan sobre la actual." },
    { q: "Quieres 3 secciones siempre visibles abajo, sin menú lateral. ¿Qué usas?", ops: ["FlyoutItem", "TabBar", "MenuBarItem"], ok: 1, exp: "TabBar crea pestañas y no añade flyout." },
    { q: "¿Dónde pones «Archivo › Guardar» en una app de escritorio?", ops: ["ToolbarItems", "MenuBarItems → MenuBarItem → MenuFlyoutItem", "FlyoutItem"], ok: 1, exp: "MenuBarItems es la barra de menús clásica de escritorio." },
    { q: "¿Qué hace <code>Order=\"Secondary\"</code> en un ToolbarItem?", ops: ["Lo oculta", "Lo manda al menú de desbordamiento (…) de la barra", "Lo pone primero"], ok: 1, exp: "Primary se ve en la barra; Secondary queda en el desplegable." },
    { q: "¿Dónde refrescas un resumen que depende de otras pantallas?", ops: ["Constructor", "OnAppearing", "InitializeComponent"], ok: 1, exp: "El constructor solo corre una vez en Shell." }
  ],
  repetir: { texto: "Bloque de repetición de menús: haz una variante de cada drill (Flyout, TabBar, Flyout con pestañas, ToolbarItems, MenuBar y rutas). Cada uno lleva 1–2 minutos; la clave es repetirlos hasta que salgan sin pensar.", drills: ["flyout", "tabbar", "flyouttabs", "toolbar", "menubar", "rutas", "estados", "ciclo"] }
};

GUIA.bloques.t10 = {
  cod: "T10", titulo: "Proyecto integrador", min: 95,
  objetivo: "Unir todos los patrones en una app con clientes, registros relacionados, Flyout y JSON. No hay nada nuevo: es combinar lo que ya escribiste, con una arquitectura que no pierda datos.",
  reparto: [["Entender", 5], ["Conectar lista", 10], ["Clientes", 25], ["Registro", 20], ["Persistencia y navegación", 20], ["Historial y feedback", 15]],
  enunciado: "proyecto-integrador/ENUNCIADO.md",
  archivos: ["proyecto-integrador/inicio/Almacen.cs", "proyecto-integrador/inicio/ClientesPage.xaml.cs", "proyecto-integrador/inicio/RegistroPage.xaml.cs", "proyecto-integrador/inicio/HistorialPage.xaml.cs", "proyecto-integrador/inicio/InicioPage.xaml.cs", "proyecto-integrador/comun/Sesion.cs"],
  solucion: "proyecto-integrador/solucion/Almacen.cs",
  teoria: {
    frase: "Un único almacén compartido. Cada operación prepara una propuesta, la valida, la escribe en disco y solo entonces la aplica a la memoria.",
    problema: "Con varias pantallas y un archivo aparecen problemas que en el laboratorio no existían: instancias distintas que no se ven entre sí, cambios en memoria que no llegaron a disco, registros que apuntan a clientes borrados.",
    recorrido: [
      ["Sesion.Almacen (único)", "Todas las páginas usan la misma instancia: lo que añade Clientes lo ve Historial."],
      ["Sesion.EjecutarAsync(Estado, accion)", "Asegura la carga, impide dos operaciones a la vez y muestra los errores en tu label."],
      ["Propuesta()", "Copia de las listas (no de los objetos) sobre la que preparas el cambio."],
      ["Cambiar la propuesta", "Add, sustituir por Id o RemoveAll, sin tocar las colecciones visibles."],
      ["GuardarAsync(propuesta)", "Validar → temporal → Move → <b>después</b> aplicar a las ObservableCollection."],
      ["Presentar con proyección", "<code>record Fila(Id, Cliente, Nota, Resumen)</code> une registro y cliente para la lista del historial."]
    ],
    piezas: [
      ["Almacen", "Estado + persistencia", "Clientes, Registros, CargarAsync, GuardarAsync, Validar"],
      ["Documento", "Lo que se guarda: ambas listas juntas", "JsonRequired en las dos listas"],
      ["ClienteId", "Relación registro → cliente", "Por Id, nunca por posición en el Picker"],
      ["Picker con objetos", "ItemsSource = Clientes; ItemDisplayBinding = NombreCompleto", "SelectedItem es un Cliente"],
      ["record Fila", "Tipo inmutable de presentación", "No se persiste; se construye en cada refresco"],
      ["Integridad referencial", "No borrar un cliente con registros", "Comprobar Any(r =&gt; r.ClienteId == id)"]
    ],
    ventajasTitulo: "Por qué esta arquitectura",
    ventajas: [
      ["Varias páginas con los mismos datos", "Una instancia compartida", "Sin sincronizar copias"],
      ["No perder datos si falla el disco", "Propuesta → escribir → aplicar", "La memoria solo cambia si el archivo cambió"],
      ["Relaciones que sobreviven a ediciones", "Id estable (Guid)", "Cambiar nombre o correo no rompe el historial"],
      ["Mostrar datos unidos", "Proyección (record) en vez de añadir propiedades al modelo", "El modelo guardado sigue limpio"],
      ["Pasos siguientes en el mundo real", "MVVM + inyección de dependencias + SQLite", "Lo mismo, con más estructura; fuera de estas 8 h"]
    ],
    extra: [
      "Orden recomendado: lista de clientes → alta/modificación → registro → Almacen (carga/guardado) → historial.",
      "Para relacionar: <code>var clientes = Sesion.Almacen.Clientes.ToDictionary(c =&gt; c.Id);</code> y <code>clientes[r.ClienteId]</code>.",
      "No declares terminada una etapa «persistente» sin cerrar la app y volver a abrirla."
    ],
    errores: [
      ["Una página no ve lo que añadió otra", "Creaste otro Almacen", "Usa siempre Sesion.Almacen"],
      ["Tras un fallo de escritura la UI muestra el cambio", "Aplicaste antes de escribir", "GuardarAsync: escribir y después aplicar"],
      ["El registro se asocia al cliente equivocado", "Usas el índice del Picker", "SelectedItem as Cliente → .Id"],
      ["Historial vacío tras filtrar", "Filtras sobre el almacén", "Filtra en una lista nueva"]
    ],
    experimento: "Con la solución abierta, cierra la app con datos, edita atencion.json y pon «{». Ábrela: error visible, el archivo no se sustituye por un documento vacío y operar está bloqueado."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "OnAppearing de cada página y los clics de sus botones"],
      ["¿Qué leo?", "Controles de cada vista (mira vistas/*.xaml) y Sesion.Almacen"],
      ["¿Qué produzco?", "Una propuesta (Documento) modificada, o una lista de Fila"],
      ["¿Dónde lo dejo?", "Sesion.Almacen.GuardarAsync(propuesta); la lista se actualiza sola"]
    ],
    primera: c2`Lista.ItemsSource = Sesion.Almacen.Clientes;`
  },
  pasos: [
    "0–10 · ClientesPage: <code>Lista.ItemsSource = Sesion.Almacen.Clientes;</code> y Seleccionar (habilitar BotonModificar/BotonBorrar).",
    "10–35 · Clientes: Anadir/Modificar/Borrar con <code>Sesion.EjecutarAsync</code> + Propuesta + GuardarAsync; Limpiar.",
    "35–55 · RegistroPage: OnAppearing (Picker de clientes, GuardarBoton), sliders y Guardar con ClienteId.",
    "55–75 · Almacen: CargarAsync, GuardarAsync, Validar. InicioPage: OnAppearing con recuentos y navegación //clientes, //registro.",
    "75–90 · HistorialPage: Refrescar con filtros, proyección Fila, medias, Seleccionar y Borrar por Id.",
    "Comprueba con PRUEBAS.md (bloque siguiente)."
  ],
  pistas: [
    { t: "Qué patrón se repite", h: "Clientes = E2/E3; Registro = E1/E8; Almacen = E7; Historial = E5/E8; navegación = E9." },
    { t: "Plantilla de una operación", code: c2`private async void Anadir(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
{
    var propuesta = Sesion.Almacen.Propuesta();
    propuesta.Clientes.Add(Leer());                 // crea/valida
    await Sesion.Almacen.GuardarAsync(propuesta);   // escribe y después aplica
    LimpiarFormulario();
    Estado.Text = "Cliente añadido y guardado.";
});` },
    { t: "Unir registro y cliente", code: c2`var clientes = Sesion.Almacen.Clientes.ToDictionary(c => c.Id);
Lista.ItemsSource = visibles.Select(r => new Fila(r.Id, clientes[r.ClienteId].NombreCompleto,
    r.Nota, $"{r.Fecha:dd/MM/yyyy} · Actividad {r.Actividad:F1} · Energía {r.Energia:F0}")).ToList();` }
  ],
  pruebas: [
    ["Seguir PRUEBAS.md", "15 minutos: clientes, registros y estadísticas, borrado y recuperación, fallos y estados"]
  ],
  quiz: [
    { q: "¿Por qué escribir en disco ANTES de aplicar a las colecciones?", ops: ["Por velocidad", "Si la escritura falla, la pantalla no muestra un cambio que no se ha guardado", "Para que compile"], ok: 1, exp: "La memoria visible nunca adelanta al archivo." },
    { q: "¿Cómo asocias un registro a un cliente?", ops: ["Por el índice del Picker", "Por ClienteId = cliente.Id", "Por el nombre"], ok: 1, exp: "El Id es estable aunque cambien el orden o los datos." }
  ],
  repetir: { texto: "Si te sobran minutos: reconstruye sin mirar una operación completa (propuesta → guardar) para registros.", drills: ["sustituir", "json"] }
};

GUIA.bloques.pruebas = {
  cod: "P", titulo: "Pruebas del integrador", min: 15,
  objetivo: "Comprobar el circuito completo como lo haría un profesor: datos, persistencia, errores y estados. Corregir, no decorar.",
  reparto: [["Clientes", 4], ["Registros y medias", 4], ["Borrado y reinicio", 4], ["Fallos y estados", 3]],
  enunciado: "proyecto-integrador/PRUEBAS.md",
  archivos: ["proyecto-integrador/PRUEBAS.md"],
  pruebas: [
    ["Sin clientes, entrar en Registro", "Guardar deshabilitado y explicación"],
    ["Crear Ana (VIP) y Luis", "Dos clientes guardados"],
    ["Otro cliente con ANA@ejemplo.test", "Rechazo; siguen dos"],
    ["Modificar ciudad de Ana", "Misma identidad y cantidad"],
    ["Dos registros de Ana hoy (4/2 y 8/4)", "Historial hoy–hoy: medias 6 y 3; barras 0,6"],
    ["Buscar «Muestra A»", "Un resultado; medias 4 y 2"],
    ["No VIP", "Cero; Todos: dos"],
    ["Desde posterior a Hasta", "Rango inválido; barras a cero"],
    ["Borrar a Ana", "Impedido: tiene registros"],
    ["Borrar Muestra A (cancelar y después confirmar)", "Cancelar no cambia; confirmar deja uno"],
    ["Cerrar y abrir", "Dos clientes y un registro"],
    ["atencion.json con «{»", "Error visible; el archivo no se vacía; al restaurarlo vuelve a funcionar"],
    ["Hover/pulsado en Guardar atención; fila Selected; foco con teclado", "Tres estados distintos, visibles"]
  ],
  quiz: [
    { q: "¿Cómo compruebas de verdad que algo se guardó?", ops: ["Mirando el mensaje «Guardado»", "Cerrando la app, abriéndola y viendo los datos", "Mirando la lista"], ok: 1, exp: "La lista muestra memoria; solo el reinicio prueba el disco." }
  ]
};

// Plan de las 8 horas. tipo: bloque | pausa | taller | cierre
GUIA.sesiones = [
  { id: "s1", titulo: "Sesión 1", sub: "Del control a la persistencia en texto", items: [
    { tipo: "bloque", id: "t0", min: 15 },
    { tipo: "bloque", id: "e1", min: 25 },
    { tipo: "bloque", id: "e2", min: 45 },
    { tipo: "pausa", min: 10, titulo: "Pausa", texto: "Levántate. Nada de pantalla. Al volver, di en voz alta las tres piezas de una lista." },
    { tipo: "bloque", id: "e3", min: 40 },
    { tipo: "bloque", id: "e4", min: 25 },
    { tipo: "bloque", id: "e5", min: 30 },
    { tipo: "bloque", id: "e6", min: 40 },
    { tipo: "taller", min: 10, titulo: "Cierre: taller de repetición", drills: ["manejador", "seleccion", "linea"], texto: "Una variante de cada drill sin mirar nada. Lo que no salga, apúntalo para el calentamiento de mañana." }
  ]},
  { id: "s2", titulo: "Sesión 2", sub: "JSON, navegación, menús e integración", items: [
    { tipo: "taller", min: 15, titulo: "Calentamiento: recuperar la sesión 1", drills: ["observable", "plantilla", "estilos", "sustituir"], texto: "Antes de abrir el proyecto: monta de memoria las piezas de ayer con modelos nuevos (Producto, Pedido…)." },
    { tipo: "bloque", id: "e7", min: 35 },
    { tipo: "bloque", id: "e8", min: 25 },
    { tipo: "pausa", min: 10, titulo: "Pausa", texto: "Descansa la vista. Al volver: ¿qué diferencia hay entre //ruta y ruta?" },
    { tipo: "bloque", id: "e9", min: 40 },
    { tipo: "bloque", id: "t10", min: 95 },
    { tipo: "bloque", id: "pruebas", min: 15 },
    { tipo: "cierre", min: 5, titulo: "Cierre", texto: "Repasa la chuleta y responde de memoria: ¿qué pieza conecta datos y lista? ¿Qué orden sigue un guardado seguro? ¿Dónde refrescas al volver a una página?" }
  ]}
];

// Chuleta: patrones esenciales, filtrables por texto.
GUIA.chuleta = [
  { t: "Leer un Entry", tags: "entry texto leer", code: c2`string nombre = Nombre.Text?.Trim() ?? "";` },
  { t: "Validar y salir", tags: "validar return guarda", code: c2`if (string.IsNullOrWhiteSpace(nombre)) { Estado.Text = "Nombre obligatorio."; return; }` },
  { t: "Número desde texto", tags: "tryparse int double", code: c2`if (!int.TryParse(Cantidad.Text, out int cantidad)) { Estado.Text = "Cantidad no válida."; return; }` },
  { t: "Crear objeto", tags: "new inicializador", code: c2`var cliente = new Cliente { Nombre = nombre, Vip = Vip.IsChecked };` },
  { t: "Colección + lista", tags: "observablecollection itemssource", code: c2`private readonly ObservableCollection<Cliente> clientes = new();
// constructor, tras InitializeComponent:
Lista.ItemsSource = clientes;` },
  { t: "Plantilla con Span", tags: "datatemplate binding span xaml", lang: "xml", code: c2`<CollectionView.ItemTemplate>
  <DataTemplate x:DataType="d:Cliente">
    <Label><Label.FormattedText><FormattedString>
      <Span Text="{Binding Apellidos}" FontAttributes="Bold" />
      <Span Text=", " /><Span Text="{Binding Nombre}" />
    </FormattedString></Label.FormattedText></Label>
  </DataTemplate>
</CollectionView.ItemTemplate>` },
  { t: "Selección", tags: "selectionchanged seleccionar", code: c2`seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;
if (seleccionado is null) return;` },
  { t: "Modificar sustituyendo", tags: "modificar indexof", code: c2`int i = clientes.IndexOf(seleccionado);
if (i >= 0) clientes[i] = actualizadoConMismoId;` },
  { t: "Borrar con confirmación", tags: "borrar displayalert async", code: c2`private async void Borrar(object sender, EventArgs e)
{
    if (seleccionado is null) return;
    var objetivo = seleccionado;
    if (!await DisplayAlert("Borrar", "¿Seguro?", "Borrar", "Cancelar")) return;
    clientes.Remove(objetivo);
}` },
  { t: "Limpiar formulario", tags: "limpiar selecteditem", code: c2`seleccionado = null;
Lista.SelectedItem = null;
Nombre.Text = "";` },
  { t: "Estilos", tags: "style basedon implicito explicito xaml", lang: "xml", code: c2`<Style TargetType="Label"> … </Style>                       <!-- implícito -->
<Style x:Key="Destacado" TargetType="Label"> … </Style>      <!-- explícito -->
<Style x:Key="Aviso" TargetType="Label" BasedOn="{StaticResource Destacado}"> … </Style>
<Label Style="{StaticResource Aviso}" />` },
  { t: "Filtrar sin tocar el origen", tags: "linq where orderby filtro", code: c2`var visibles = origen.Where(c => texto.Length == 0 || c.Nombre.Contains(texto, StringComparison.OrdinalIgnoreCase))
                     .OrderBy(c => c.Apellidos).ThenBy(c => c.Nombre).ToList();
Lista.ItemsSource = visibles;` },
  { t: "Guardar texto", tags: "archivo writealllines", code: c2`var lineas = clientes.Select(c => $"{c.Nombre}#{c.Apellidos}#{c.Vip}").ToList();
File.WriteAllLines(ruta, lineas);` },
  { t: "Cargar texto", tags: "archivo readalllines split tryparse", code: c2`foreach (string linea in File.ReadAllLines(ruta))
{
    string[] p = linea.Split('#');
    if (p.Length != 3 || !bool.TryParse(p[2], out bool vip)) { omitidas++; continue; }
    leidos.Add(new Cliente { Nombre = p[0], Apellidos = p[1], Vip = vip });
}` },
  { t: "Ruta de datos", tags: "appdata path ruta", code: c2`string ruta = Path.Combine(FileSystem.AppDataDirectory, "datos.json");` },
  { t: "JSON", tags: "json serialize deserialize", code: c2`string json = JsonSerializer.Serialize(lista, new JsonSerializerOptions { WriteIndented = true });
var lista2 = JsonSerializer.Deserialize<List<Registro>>(json) ?? throw new InvalidDataException("No es una lista.");` },
  { t: "Escritura segura", tags: "temporal move async", code: c2`await File.WriteAllTextAsync(ruta + ".tmp", json);
File.Move(ruta + ".tmp", ruta, overwrite: true);` },
  { t: "Preferences", tags: "preferences clave", code: c2`Preferences.Set("ultimo.filtro", "VIP");
string filtro = Preferences.Get("ultimo.filtro", "Todos");` },
  { t: "Slider → barra", tags: "slider progressbar valuechanged", code: c2`if (Barra is null) return;
Barra.Progress = e.NewValue / 10.0;` },
  { t: "Rango de fechas y media", tags: "fechas average rango", code: c2`var v = registros.Where(r => r.Fecha.Date >= desde.Date && r.Fecha.Date <= hasta.Date).ToList();
Media.Text = v.Count == 0 ? "Sin datos" : $"{v.Average(r => r.Actividad):F1}";` },
  { t: "Shell con Flyout", tags: "shell flyoutitem menu lateral xaml", lang: "xml", code: c2`<Shell xmlns:p="clr-namespace:MiApp.Pages" FlyoutBehavior="Flyout">
  <FlyoutItem Title="Clientes" Route="clientes">
    <ShellContent ContentTemplate="{DataTemplate p:ClientesPage}" />
  </FlyoutItem>
</Shell>` },
  { t: "Shell con TabBar", tags: "shell tabbar pestañas xaml", lang: "xml", code: c2`<TabBar>
  <ShellContent Title="Altas" Route="altas" ContentTemplate="{DataTemplate p:AltasPage}" />
  <ShellContent Title="Consulta" Route="consulta" ContentTemplate="{DataTemplate p:ConsultaPage}" />
</TabBar>` },
  { t: "ToolbarItems (barra superior)", tags: "toolbaritem menu superior xaml", lang: "xml", code: c2`<ContentPage.ToolbarItems>
  <ToolbarItem Text="Añadir" Clicked="Anadir" />
  <ToolbarItem Text="Exportar" Order="Secondary" Clicked="Exportar" />
</ContentPage.ToolbarItems>` },
  { t: "MenuBar de escritorio", tags: "menubaritem menuflyoutitem menu superior xaml", lang: "xml", code: c2`<ContentPage.MenuBarItems>
  <MenuBarItem Text="Archivo">
    <MenuFlyoutItem Text="Guardar" Clicked="Guardar" />
    <MenuFlyoutSeparator />
    <MenuFlyoutSubItem Text="Exportar">
      <MenuFlyoutItem Text="JSON" Clicked="ExportarJson" />
    </MenuFlyoutSubItem>
  </MenuBarItem>
</ContentPage.MenuBarItems>` },
  { t: "Rutas", tags: "gotoasync navegar registerroute", code: c2`Routing.RegisterRoute("detalle", typeof(DetallePage)); // AppShell
await Shell.Current.GoToAsync("//clientes");           // raíz
await Shell.Current.GoToAsync($"detalle?id={c.Id}");   // apilar con parámetro
await Shell.Current.GoToAsync("..");                   // volver` },
  { t: "Refrescar al volver", tags: "onappearing ciclo", code: c2`protected override void OnAppearing()
{
    base.OnAppearing();
    Resumen.Text = $"{Datos.Clientes.Count} clientes";
}` },
  { t: "Estados de botón", tags: "visualstatemanager hover pressed disabled xaml", lang: "xml", code: c2`<VisualStateManager.VisualStateGroups><VisualStateGroupList>
  <VisualStateGroup x:Name="CommonStates">
    <VisualState x:Name="Normal" />
    <VisualState x:Name="PointerOver"><VisualState.Setters>
      <Setter Property="BackgroundColor" Value="#174634" /></VisualState.Setters></VisualState>
    <VisualState x:Name="Pressed"> … </VisualState>
    <VisualState x:Name="Disabled"> … </VisualState>
  </VisualStateGroup>
</VisualStateGroupList></VisualStateManager.VisualStateGroups>` }
];
