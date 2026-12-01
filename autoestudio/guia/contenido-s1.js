// Contenido de la guía · Sesión 1 (T0, E1–E6).
// Cada bloque: teoría sistemática (entender), arranque, construcción, comprobación y repetición.
// String.raw conserva las barras invertidas de C# ('\n', '\r') sin interpretarlas.
const c = String.raw;
window.GUIA = window.GUIA || { bloques: {} };

GUIA.bloques.t0 = {
  cod: "T0", titulo: "Anatomía de una app MAUI", min: 15,
  objetivo: "Saber qué pieza hace qué antes de escribir código: de dónde sale una pantalla, cómo se une XAML con C# y dónde vas a trabajar.",
  reparto: [["Arrancar el entorno", 5], ["Entender", 10]],
  archivos: ["ARRANQUE.md", "soporte/App.xaml", "soporte/MauiProgram.cs", "laboratorio/comun/AppShell.xaml", "laboratorio/vistas/FormularioPage.xaml"],
  teoria: {
    frase: "Una app MAUI es un árbol de objetos C#. XAML solo es una forma cómoda de describir ese árbol; el comportamiento lo escribes en C#.",
    problema: "Cuando no sabes qué escribir, normalmente no sabes <em>dónde</em> estás: qué archivo crea la pantalla, qué método se ejecuta al pulsar y desde dónde puedes leer un control. Este bloque te da ese mapa.",
    recorrido: [
      ["MauiProgram.CreateMauiApp()", "Punto de entrada. Configura la app (fuentes, servicios) y le dice qué clase es la aplicación: <code>UseMauiApp&lt;App&gt;()</code>."],
      ["App (App.xaml + App.xaml.cs)", "Guarda los <b>recursos globales</b> (colores, estilos para toda la app) y crea la ventana en <code>CreateWindow</code>."],
      ["Window → AppShell", "La ventana muestra el Shell: el armazón de navegación (menú lateral, pestañas, rutas)."],
      ["ShellContent → ContentPage", "Cada entrada del menú apunta a una página. Se crea la primera vez que la visitas (<code>ContentTemplate</code>)."],
      ["Constructor → InitializeComponent()", "Lee el XAML, crea cada control, rellena los campos con <code>x:Name</code> y conecta los eventos (<code>Clicked=\"Preparar\"</code>)."],
      ["El usuario actúa → evento → tu método", "Pulsar un botón ejecuta tu manejador en el hilo de interfaz. Ahí lees controles, cambias datos y actualizas la pantalla."]
    ],
    piezas: [
      ["x:Class=\"Autoestudio.Lab.FormularioPage\"", "Une el XAML con su clase C#", "Debe coincidir exactamente con namespace + clase del .xaml.cs"],
      ["partial class", "La clase está repartida en dos archivos: el tuyo y el generado desde el XAML", "Por eso en tu .cs «existen» controles que no declaraste"],
      ["InitializeComponent()", "Construye el árbol de controles descrito en el XAML", "Antes de llamarlo, los controles valen null"],
      ["x:Name=\"Nombre\"", "Crea un campo privado <code>Nombre</code> para usar el control desde C#", "Solo si necesitas leerlo o cambiarlo por código"],
      ["Clicked=\"Preparar\"", "Suscribe el evento al método <code>Preparar(object sender, EventArgs e)</code> de la clase", "Si el método no existe, el XAML no compila"],
      ["Layouts", "Colocan a sus hijos: VerticalStackLayout, HorizontalStackLayout, Grid, ScrollView", "Un ContentPage tiene un único <code>Content</code>: casi siempre un layout"]
    ],
    ventajasTitulo: "Qué layout elegir",
    ventajas: [
      ["Apilar en vertical un formulario", "VerticalStackLayout + Spacing", "Lo más simple; cada hijo ocupa lo que necesita"],
      ["Poner controles en fila", "HorizontalStackLayout", "Botones o Entry + Button en la misma línea"],
      ["Pantalla con zonas (título, lista que crece, barra inferior)", "Grid RowDefinitions=\"Auto,*,Auto\"", "<code>Auto</code> mide el contenido; <code>*</code> reparte el espacio sobrante; <code>2*</code> recibe el doble"],
      ["Dos columnas (lista | formulario)", "Grid ColumnDefinitions=\"*,*\"", "Colocas cada hijo con Grid.Row / Grid.Column"],
      ["El contenido no cabe en la ventana", "ScrollView con un solo hijo", "No metas una CollectionView dentro de un ScrollView: ya se desplaza sola"]
    ],
    extra: [
      "<b>Padding</b> es espacio interior; <b>Margin</b> exterior; <b>Spacing</b> separa los hijos de un StackLayout; <b>RowSpacing/ColumnSpacing</b> en Grid.",
      "<b>HorizontalOptions / VerticalOptions</b>: Start, Center, End, Fill. Deciden cómo se coloca un hijo dentro del hueco que le da su layout.",
      "<b>Hilo de interfaz</b>: los controles solo se tocan desde él. Los eventos ya llegan en ese hilo, y tras un <code>await</code> dentro de un manejador sigues en él.",
      "<b>Recursos</b>: lo que defines en App.xaml vale para todas las páginas; lo de <code>ContentPage.Resources</code>, solo para esa página.",
      "En este autoestudio, las vistas comunes están en <code>laboratorio/vistas/</code>, compartidas por inicio y solución. Tú escribes en <code>laboratorio/inicio/</code>."
    ],
    errores: [
      ["NullReferenceException al usar un control en el constructor", "Lo usas antes de InitializeComponent()", "Usa los controles después de esa línea"],
      ["«No se encuentra el método Preparar» al compilar XAML", "El nombre del evento y el del método no coinciden, o falta la firma (object, EventArgs)", "Copia el nombre exacto del atributo"],
      ["El control no aparece en C#", "Falta x:Name, o x:Class apunta a otra clase", "Revisa x:Class y el namespace del .cs"],
      ["Error al restaurar o «No SDKs were found»", "Entorno: falta el SDK de .NET 9 o el workload MAUI", "Arréglalo antes de tocar código (ver ARRANQUE)"]
    ],
    experimento: "Pon un punto de interrupción en el constructor de <code>FormularioPage</code> (después de InitializeComponent) y otro en <code>Preparar</code>. Ejecuta, entra en E1 y pulsa el botón. Observa el orden: el constructor se ejecuta <b>una vez</b> y Preparar en <b>cada pulsación</b>. Inspecciona <code>Nombre.Text</code> en ambos puntos."
  },
  arranque: {
    preguntas: [
      ["¿Qué abro?", "<code>Autoestudio.Inicio.sln</code> → proyecto de inicio <b>Laboratorio</b> → Windows Machine → Ejecutar."],
      ["¿Qué debo ver?", "El menú lateral E1–E9. Al pulsar «Preparar cliente» aparece un mensaje de «pendiente»: es intencionado."],
      ["¿Dónde escribo?", "En <code>laboratorio/inicio/*.xaml.cs</code> y en <code>Logica.cs</code>. Las vistas comunes no se tocan, salvo E2 y E4."],
      ["¿Dónde está la ayuda?", "En esta guía. Cada actividad tiene teoría, arranque, pasos, ejemplo, pruebas y repetición."]
    ],
    primera: "// Abre FormularioPage.xaml (la vista) y FormularioPage.xaml.cs (tu código) uno al lado del otro."
  },
  pasos: [
    "Abre <code>Autoestudio.Inicio.sln</code>, establece <b>Laboratorio</b> como proyecto de inicio y ejecuta en Windows Machine.",
    "Navega por el menú lateral: cada entrada es un <code>FlyoutItem</code> de <code>laboratorio/comun/AppShell.xaml</code>.",
    "Abre <code>laboratorio/vistas/FormularioPage.xaml</code>: localiza x:Class, los x:Name y el Clicked del botón.",
    "Abre <code>laboratorio/inicio/FormularioPage.xaml.cs</code>: localiza la clase parcial, InitializeComponent y el método Preparar.",
    "Abre <code>soporte/Modelos.cs</code>: lee las propiedades de Cliente y RegistroDiario. Todas usan PascalCase.",
    "Haz el experimento de los puntos de interrupción."
  ],
  pruebas: [
    ["La app arranca", "Aparece el menú con E1–E9"],
    ["Pulsar «Preparar cliente»", "Mensaje de E1 pendiente, sin cierre de la app"],
    ["Breakpoints", "Constructor una vez; Preparar en cada clic"]
  ],
  quiz: [
    { q: "¿Qué crea el campo <code>Nombre</code> que usas en el code-behind?", ops: ["Tú lo declaras en el .cs", "El atributo x:Name del XAML, vía la clase parcial generada", "El Binding {Binding Nombre}"], ok: 1, exp: "x:Name genera un campo en la otra mitad de la clase parcial. Binding es otra cosa: busca propiedades del contexto de datos." },
    { q: "Quieres una cabecera, una lista que ocupe el resto y un mensaje abajo. ¿Qué Grid usas?", ops: ["RowDefinitions=\"*,*,*\"", "RowDefinitions=\"Auto,*,Auto\"", "ColumnDefinitions=\"Auto,*,Auto\""], ok: 1, exp: "Auto mide la cabecera y el mensaje; * entrega todo el espacio sobrante a la lista." },
    { q: "¿Cuántas veces se ejecuta el constructor de una página de Shell si entras y sales de ella varias veces?", ops: ["Una vez por instancia (normalmente una)", "Cada vez que aparece", "Nunca: lo hace InitializeComponent"], ok: 0, exp: "Shell crea la página la primera vez y la reutiliza. Lo que se repite en cada aparición va en OnAppearing (E9)." }
  ],
  repetir: { texto: "Sin mirar, dibuja en papel el recorrido MauiProgram → App → Window → AppShell → Page → InitializeComponent → evento. Señala en cuál vas a escribir casi todo tu código.", drills: ["grid"] }
};

GUIA.bloques.e1 = {
  cod: "E1", titulo: "Formulario → objeto", min: 25,
  objetivo: "Leer controles de distintos tipos, validar y construir un objeto del modelo. Es el primer eslabón de todo lo demás.",
  reparto: [["Entender", 5], ["Construir", 12], ["Comprobar", 5], ["Repetir", 3]],
  enunciado: "ejercicios/01-formulario-objeto/README.md",
  archivos: ["laboratorio/inicio/FormularioPage.xaml.cs", "laboratorio/vistas/FormularioPage.xaml", "soporte/Modelos.cs"],
  solucion: "laboratorio/solucion/FormularioPage.xaml.cs",
  teoria: {
    frase: "Un evento no trae los datos del formulario: solo avisa. Tú vas a buscarlos a cada control, por su x:Name y con su tipo.",
    problema: "La interfaz guarda texto y estados sueltos; tu programa necesita <b>objetos</b> con datos válidos. Este paso convierte «lo que hay en pantalla» en un <code>Cliente</code> fiable.",
    recorrido: [
      ["El usuario escribe", "Cada Entry guarda su texto en <code>Text</code> (string?, puede ser null o tener espacios)."],
      ["Pulsa el botón", "<code>Clicked</code> ejecuta <code>Preparar(sender, e)</code>. <code>sender</code> es el botón, no el cliente."],
      ["LEER", "<code>Nombre.Text?.Trim() ?? \"\"</code>: texto seguro y sin espacios exteriores."],
      ["VALIDAR", "Si falta algo obligatorio: mensaje y <code>return</code>. Nunca existe un objeto a medias."],
      ["CONSTRUIR", "<code>new Cliente { Nombre = nombre, Vip = Vip.IsChecked }</code>: inicializador de objeto."],
      ["PRESENTAR", "Muestras las propiedades <b>del objeto</b>, lo que demuestra que el dato llegó al modelo."]
    ],
    piezas: [
      ["Entry", "Texto de una línea", "<code>Text</code> (string?), Placeholder, Keyboard, MaxLength, IsPassword, evento Completed (Enter)"],
      ["Editor", "Texto multilínea", "<code>Text</code>, AutoSize=\"TextChanges\""],
      ["CheckBox", "Sí/No", "<code>IsChecked</code> (bool), evento CheckedChanged"],
      ["Switch", "Activar/desactivar", "<code>IsToggled</code> (bool), evento Toggled"],
      ["Button", "Lanzar una acción", "Text, <code>Clicked</code>, IsEnabled"],
      ["Label", "Mostrar texto", "Text, FormattedText, LineBreakMode"]
    ],
    ventajasTitulo: "El kit de C# que usa este bloque",
    ventajas: [
      ["El texto puede ser null", "<code>Nombre.Text?.Trim() ?? \"\"</code>", "<code>?.</code> no llama a Trim si es null; <code>??</code> da un valor por defecto. Evita NullReferenceException"],
      ["Comprobar vacío", "<code>string.IsNullOrWhiteSpace(x)</code>", "Cubre null, \"\" y \"   \" de una vez"],
      ["Salir pronto si algo falla", "<code>if (...) { mensaje; return; }</code>", "Cláusula de guarda: sin if anidados; el camino feliz queda al final y limpio"],
      ["Crear un objeto con varias propiedades", "<code>new Cliente { A = ..., B = ... }</code>", "Inicializador: legible, no exige un constructor con muchos parámetros, puedes omitir campos"],
      ["Convertir texto a número", "<code>int.TryParse(texto, out int n)</code>", "Devuelve false en vez de lanzar excepción con «abc»"],
      ["Montar el texto de salida", "<code>$\"{c.Nombre} · VIP: {(c.Vip ? \"Sí\" : \"No\")}\"</code>", "Interpolación + operador ternario"]
    ],
    extra: [
      "Puedes reutilizar el mismo manejador en <code>Completed</code> de un Entry para que Enter haga lo mismo que el botón.",
      "<code>Keyboard=\"Numeric\"</code> o <code>Keyboard=\"Email\"</code> ayudan en móvil; en Windows apenas cambian nada y no validan por ti.",
      "<code>SemanticProperties.Description</code> da a los lectores de pantalla una descripción del control: accesibilidad sin coste.",
      "Un botón se puede desactivar con <code>IsEnabled = false</code> mientras el formulario no es válido. Es una alternativa a mostrar el error al pulsar."
    ],
    errores: [
      ["NullReferenceException en .Trim()", "Text era null", "<code>?.Trim() ?? \"\"</code>"],
      ["«VIP: False» o error de tipos", "Intentas leer Text de un CheckBox", "Usa <code>IsChecked</code>, que ya es bool"],
      ["Se acepta un nombre de espacios", "Validas antes del Trim, o con IsNullOrEmpty", "Trim primero, IsNullOrWhiteSpace después"],
      ["El resultado cambia al escribir sin pulsar", "No pasa en E1: si lo ves, estás enlazando (Binding) en vez de leer en el evento", "Lee en el manejador"]
    ],
    experimento: "Muestra <code>Resultado.Text = $\"[{Nombre.Text}]\"</code> con «  Ana  » escrito. Después con <code>Trim()</code>. Los corchetes te enseñan los espacios invisibles."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "Clic en <b>Preparar cliente</b> → <code>Clicked=\"Preparar\"</code>"],
      ["¿Qué leo?", "<code>Nombre.Text</code>, <code>Ciudad.Text</code>, <code>Correo.Text</code> (string?) y <code>Vip.IsChecked</code> (bool)"],
      ["¿Qué produzco?", "Un <code>Cliente</code>"],
      ["¿Dónde lo dejo?", "En <code>Resultado.Text</code>, como texto"]
    ],
    primera: c`string nombre = Nombre.Text?.Trim() ?? "";`
  },
  pasos: [
    "Escribe en Preparar cuatro comentarios: LEER, VALIDAR, CONSTRUIR, PRESENTAR.",
    "LEER: nombre con <code>?.Trim() ?? \"\"</code>. Muestra el valor en Resultado y ejecuta.",
    "VALIDAR: si <code>string.IsNullOrWhiteSpace(nombre)</code>, mensaje de error y <code>return</code>. Prueba con el campo vacío.",
    "CONSTRUIR: <code>new Cliente { ... }</code> con nombre, ciudad, correo y <code>Vip = Vip.IsChecked</code>.",
    "PRESENTAR: <code>Resultado.Text</code> a partir de <code>cliente.Propiedad</code>, con Sí/No para VIP."
  ],
  pistas: [
    { t: "Modelo mental", h: "El evento solo avisa. Los valores se leen de los controles que tienen x:Name." },
    { t: "API", h: "<code>Nombre.Text?.Trim() ?? \"\"</code>, <code>string.IsNullOrWhiteSpace</code>, <code>new Cliente { ... }</code>, <code>Resultado.Text</code>." },
    { t: "Patrón mínimo", code: c`string nombre = Nombre.Text?.Trim() ?? "";
if (string.IsNullOrWhiteSpace(nombre))
{
    Resultado.Text = "Escribe un nombre.";
    return;
}
var cliente = new Cliente { Nombre = nombre, Vip = Vip.IsChecked };
Resultado.Text = cliente.Nombre; // añade ciudad, correo y VIP` }
  ],
  ejemplo: {
    titulo: "Ficha de un libro", archivo: "ejemplos/E1-ficha-libro.md",
    code: c`private void CrearFicha(object sender, EventArgs e)
{
    // 1 · LEER
    string titulo = Titulo.Text?.Trim() ?? "";
    // 2 · VALIDAR (cada fallo informa y corta)
    if (string.IsNullOrWhiteSpace(titulo)) { Resultado.Text = "El título es obligatorio."; return; }
    if (!int.TryParse(Paginas.Text, out int paginas) || paginas <= 0)
    { Resultado.Text = "Las páginas deben ser un número mayor que cero."; return; }
    // 3 · CONSTRUIR
    var libro = new Libro { Titulo = titulo, Autor = Autor.Text?.Trim() ?? "",
                            Paginas = paginas, Prestado = Prestado.IsChecked };
    // 4 · PRESENTAR desde el objeto
    Resultado.Text = $"{libro.Ficha} · {libro.Paginas} págs. · Prestado: {(libro.Prestado ? "Sí" : "No")}";
}`,
    mapa: [["CrearFicha", "Preparar"], ["Titulo (obligatorio)", "Nombre (obligatorio)"], ["Autor, Paginas", "Ciudad, Correo (sin número)"], ["Prestado.IsChecked", "Vip.IsChecked"]]
  },
  pruebas: [
    ["Nombre «  Ana  »", "El objeto contiene «Ana»"],
    ["Nombre vacío o solo espacios", "Error; ningún resultado de éxito"],
    ["VIP marcado", "El resultado dice Sí"],
    ["Cambiar el Entry sin pulsar", "El resultado anterior no cambia"]
  ],
  quiz: [
    { q: "¿Qué tipo tiene <code>Vip.IsChecked</code>?", ops: ["string", "bool", "bool?"], ok: 1, exp: "CheckBox.IsChecked es bool: se asigna tal cual a Cliente.Vip, sin convertir." },
    { q: "¿Por qué presentar <code>cliente.Nombre</code> y no <code>Nombre.Text</code>?", ops: ["Es más rápido", "Demuestra que el dato llegó al objeto; es lo que se guardará o listará después", "Text no se puede leer dos veces"], ok: 1, exp: "El objetivo del ejercicio es el paso control → objeto. Presentar desde el objeto lo comprueba." },
    { q: "<code>x:Name=\"Nombre\"</code> y <code>{Binding Nombre}</code>…", ops: ["Son lo mismo", "x:Name identifica un control para C#; Binding busca una propiedad del contexto de datos", "Binding crea el campo"], ok: 1, exp: "Pueden compartir palabra sin representar el mismo objeto." }
  ],
  repetir: { texto: "Añade una propiedad Telefono (o una clase local Contacto) con su Entry y su recorrido completo, sin mirar. Después haz dos variantes del taller «Manejador de formulario».", drills: ["manejador"] }
};

GUIA.bloques.e2 = {
  cod: "E2", titulo: "Lista dinámica con labels", min: 45,
  objetivo: "Mostrar una colección de objetos con CollectionView y una plantilla, y que cada Add aparezca solo. Es el patrón central de las actividades 4 y 5.",
  reparto: [["Entender", 10], ["Construir", 22], ["Comprobar", 8], ["Repetir", 5]],
  enunciado: "ejercicios/02-lista-labels/README.md",
  archivos: ["laboratorio/inicio/ListaPage.xaml", "laboratorio/inicio/ListaPage.xaml.cs"],
  solucion: "laboratorio/solucion/ListaPage.xaml",
  teoria: {
    frase: "Tú cambias la colección; la lista se entera sola y dibuja cada objeto con la plantilla. Nunca creas filas a mano.",
    problema: "Crear un Label por cliente en C# funciona con tres datos, pero se rompe al añadir, borrar o recargar: tendrías que sincronizar a mano datos y controles. Con una colección observable y una plantilla, la pantalla es un <b>reflejo</b> de los datos.",
    recorrido: [
      ["ObservableCollection&lt;Cliente&gt;", "Lista que <b>avisa</b> (evento CollectionChanged) cuando añades, quitas, sustituyes o vacías."],
      ["Lista.ItemsSource = clientes", "La CollectionView se suscribe a esos avisos. Se conecta <b>una vez</b>."],
      ["clientes.Add(nuevo)", "La colección emite «añadido en la posición N»."],
      ["CollectionView crea una fila", "Instancia el contenido del <code>DataTemplate</code> para ese objeto."],
      ["BindingContext de la fila = el objeto", "Cada fila tiene como contexto «su» Cliente."],
      ["{Binding Apellidos}", "Lee la propiedad pública Apellidos de ese Cliente y la pone en el Span."]
    ],
    piezas: [
      ["ObservableCollection&lt;T&gt;", "Colección que notifica Add/Remove/Clear/[i]=", "Implementa INotifyCollectionChanged"],
      ["CollectionView", "Lista virtualizada (solo crea las filas visibles)", "ItemsSource, ItemTemplate, EmptyView, SelectionMode, ItemsLayout, Header/Footer"],
      ["DataTemplate", "Molde de UNA fila", "Su contenido se repite por objeto"],
      ["x:DataType=\"d:Cliente\"", "Binding compilado: el compilador conoce el tipo de la fila", "Errores de nombre al compilar; más rápido"],
      ["{Binding Propiedad}", "Une una propiedad del control con una del contexto", "Nombre exacto, público, PascalCase"],
      ["Label.FormattedText → Span", "Varios estilos dentro de un mismo texto", "Cada Span con su Text, FontAttributes, TextColor"]
    ],
    ventajasTitulo: "Qué usar y cuándo",
    ventajas: [
      ["Datos que cambian (altas/bajas)", "ObservableCollection", "List&lt;T&gt; dibuja lo inicial pero no avisa de un Add"],
      ["Lista larga o con selección", "CollectionView", "Virtualiza, selección integrada, EmptyView, layouts en rejilla"],
      ["Pocos elementos sin selección (chips, etiquetas)", "BindableLayout sobre un StackLayout", "Sin virtualización ni selección; muy ligero"],
      ["Código antiguo con TextCell/ViewCell", "ListView", "Sigue existiendo, pero en proyectos nuevos se prefiere CollectionView"],
      ["Varios estilos en una línea", "FormattedString + Span", "Evita anidar layouts solo para poner negrita"],
      ["Mostrar un número con formato", "<code>{Binding Precio, StringFormat='{0:C2}'}</code>", "Formatea sin tocar el modelo"]
    ],
    extra: [
      "<code>EmptyView=\"Texto\"</code> se muestra cuando la colección está vacía: feedback gratis.",
      "<code>ItemsLayout=\"HorizontalList\"</code> o <code>&lt;GridItemsLayout Orientation=\"Vertical\" Span=\"2\" /&gt;</code> cambian la disposición sin tocar la plantilla.",
      "<code>Header</code> y <code>Footer</code> añaden contenido antes y después de las filas.",
      "Dentro del DataTemplate puedes usar un Grid para varias líneas (nombre arriba, correo debajo), como en la vista de E3.",
      "ObservableCollection <b>no</b> observa las propiedades de cada objeto: cambiar <code>clientes[0].Nombre</code> no repinta la fila (lo resuelves en E3 sustituyendo el objeto)."
    ],
    errores: [
      ["No aparece ninguna fila", "Falta ItemsSource o la colección está vacía", "Comprueba Count y la asignación tras InitializeComponent"],
      ["Filas vacías", "Binding mal escrito o propiedad no pública", "Con x:DataType el compilador lo detecta"],
      ["Add no se ve", "Usas List&lt;T&gt; o asignaste otra instancia", "ObservableCollection y la MISMA instancia conectada"],
      ["Se ve «Autoestudio.Datos.Cliente»", "Pusiste un Label con Text=\"{Binding}\" o falta la plantilla", "Enlaza a una propiedad concreta"]
    ],
    experimento: "Cambia temporalmente <code>ObservableCollection</code> por <code>List</code> y añade un cliente: la lista no cambia aunque Count sí. Vuelve a ObservableCollection. Después quita x:DataType y escribe <code>{Binding Nombr}</code>: compila y la fila sale vacía. Con x:DataType el error aparece al compilar."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "El constructor (conectar una vez) y el clic en <b>Añadir</b>"],
      ["¿Qué leo?", "<code>Nombre.Text</code>, <code>Apellidos.Text</code>"],
      ["¿Qué produzco?", "Un Cliente nuevo dentro de una <code>ObservableCollection&lt;Cliente&gt;</code>"],
      ["¿Dónde lo dejo?", "En la colección: la lista se actualiza por ItemsSource + ItemTemplate"]
    ],
    primera: c`private readonly ObservableCollection<Cliente> clientes = new();`
  },
  pasos: [
    "PIEZA 1 · Declara el campo <code>ObservableCollection&lt;Cliente&gt;</code> con tres clientes ficticios.",
    "PIEZA 2 · Tras InitializeComponent: <code>Lista.ItemsSource = clientes;</code>",
    "PIEZA 3 · En ListaPage.xaml: ItemTemplate → <code>DataTemplate x:DataType=\"d:Cliente\"</code> → <code>&lt;Label Text=\"{Binding NombreCompleto}\" /&gt;</code>. Ejecuta: ves tres filas.",
    "Sustituye el Label por FormattedText con tres Span: Apellidos (Bold), «, », Nombre.",
    "Anadir: leer, validar los dos campos, <code>clientes.Add(new Cliente { ... })</code>, vaciar Entry y mostrar Count."
  ],
  pistas: [
    { t: "Qué se repite", h: "La plantilla se repite una vez por objeto. No escribas un Label para Ana y otro para Luis." },
    { t: "Conexión C#", code: c`private readonly ObservableCollection<Cliente> clientes = new();
// Tras InitializeComponent:
Lista.ItemsSource = clientes;
// En el evento, tras validar:
clientes.Add(new Cliente { Nombre = Nombre.Text.Trim(), Apellidos = Apellidos.Text.Trim() });` },
    { t: "Conexión XAML", lang: "xml", code: c`<CollectionView.ItemTemplate>
    <DataTemplate x:DataType="d:Cliente">
        <Label Padding="12">
            <Label.FormattedText>
                <FormattedString>
                    <Span Text="{Binding Apellidos}" FontAttributes="Bold" />
                    <Span Text=", " />
                    <Span Text="{Binding Nombre}" />
                </FormattedString>
            </Label.FormattedText>
        </Label>
    </DataTemplate>
</CollectionView.ItemTemplate>` }
  ],
  ejemplo: {
    titulo: "Estantería de libros", archivo: "ejemplos/E2-estanteria.md", lang: "xml",
    code: c`<CollectionView x:Name="Estanteria" EmptyView="La estantería está vacía.">
    <CollectionView.ItemTemplate>
        <DataTemplate x:DataType="m:Libro">
            <Label Padding="12">
                <Label.FormattedText>
                    <FormattedString>
                        <Span Text="{Binding Autor}" FontAttributes="Bold" />
                        <Span Text=" — " />
                        <Span Text="{Binding Titulo}" FontAttributes="Italic" />
                    </FormattedString>
                </Label.FormattedText>
            </Label>
        </DataTemplate>
    </CollectionView.ItemTemplate>
</CollectionView>`,
    code2: c`private readonly ObservableCollection<Libro> libros = new()
{
    new() { Titulo = "Niebla", Autor = "Unamuno" },
    new() { Titulo = "La Regenta", Autor = "Clarín" }
};
public EstanteriaPage()
{
    InitializeComponent();
    Estanteria.ItemsSource = libros;   // conectar UNA vez
}
private void Anadir(object sender, EventArgs e)
{
    string titulo = Titulo.Text?.Trim() ?? "", autor = Autor.Text?.Trim() ?? "";
    if (titulo.Length == 0 || autor.Length == 0) { Estado.Text = "Título y autor son obligatorios."; return; }
    libros.Add(new Libro { Titulo = titulo, Autor = autor });   // la fila aparece sola
    Titulo.Text = Autor.Text = "";
    Estado.Text = $"{libros.Count} libros.";
}`,
    mapa: [["xmlns:m → Libro", "xmlns:d → Cliente (ya existe)"], ["Estanteria", "Lista"], ["libros", "clientes"], ["Autor (negrita) — Título", "Apellidos (negrita), Nombre"]]
  },
  pruebas: [
    ["Arrancar E2", "Tres filas «Apellidos, Nombre» con apellidos en negrita"],
    ["Añadir válido", "Aparece al instante; Entry vacíos; Count correcto"],
    ["Añadir con un campo vacío", "No añade; mensaje"],
    ["Comentar ItemsSource", "La colección tiene datos, pero la lista no los recibe (restáuralo)"],
    ["Cambiar clientes[0].Nombre por código", "La fila NO cambia (no hay notificación de propiedad)"]
  ],
  quiz: [
    { q: "¿Qué avisa a la lista de que hay un elemento nuevo?", ops: ["El DataTemplate", "El evento CollectionChanged de ObservableCollection", "BindingContext = this"], ok: 1, exp: "La CollectionView escucha CollectionChanged de la colección que recibe en ItemsSource." },
    { q: "Dentro del DataTemplate, ¿qué es el contexto de <code>{Binding Nombre}</code>?", ops: ["La página", "La colección", "El Cliente de esa fila"], ok: 2, exp: "Cada fila recibe como BindingContext su propio objeto." },
    { q: "¿Qué aporta <code>x:DataType</code>?", ops: ["Nada, es decorativo", "Bindings compilados: detecta nombres erróneos al compilar y es más rápido", "Permite usar List en vez de ObservableCollection"], ok: 1, exp: "Indica el tipo de la fila al compilador de XAML." },
    { q: "Cambias <code>clientes[0].Nombre = \"X\"</code>. ¿Se actualiza la fila?", ops: ["Sí", "No: ObservableCollection avisa de cambios en la colección, no en las propiedades de sus objetos", "Solo si hay x:DataType"], ok: 1, exp: "Para eso hace falta INotifyPropertyChanged o sustituir el objeto (E3)." }
  ],
  repetir: { texto: "Reconstruye la plantilla sin verla, ahora con un Grid de dos filas (nombre completo arriba, ciudad debajo). Después, taller: «Colección observable» y «Plantilla de fila».", drills: ["observable", "plantilla"] }
};

GUIA.bloques.e3 = {
  cod: "E3", titulo: "Selección y CRUD", min: 40,
  objetivo: "Conectar lista y formulario: seleccionar, añadir, modificar sin duplicar, borrar con confirmación y limpiar sin dejar referencias viejas.",
  reparto: [["Entender", 8], ["Construir", 22], ["Comprobar", 7], ["Repetir", 3]],
  enunciado: "ejercicios/03-seleccion-crud/README.md",
  archivos: ["laboratorio/inicio/ClientesPage.xaml.cs", "laboratorio/vistas/ClientesPage.xaml", "laboratorio/comun/DatosLab.cs"],
  solucion: "laboratorio/solucion/ClientesPage.xaml.cs",
  teoria: {
    frase: "La selección te da una referencia al objeto; modificar es sustituirlo en su misma posición conservando su Id; borrar exige confirmar antes.",
    problema: "Sin un orden claro aparecen los clásicos fallos: modificar crea un duplicado, «limpiar» deja seleccionado el cliente anterior y la siguiente modificación lo pisa, o se borra sin preguntar.",
    recorrido: [
      ["Clic en una fila", "La CollectionView (SelectionMode=\"Single\") actualiza <code>SelectedItem</code> y lanza <code>SelectionChanged</code>."],
      ["e.CurrentSelection", "Lista con lo seleccionado ahora (y <code>e.PreviousSelection</code> lo anterior). Con Single, como mucho uno."],
      ["seleccionado = ... as Cliente", "Guardas la referencia en un campo: es «el cliente con el que trabaja el formulario»."],
      ["Modificar", "Validas → <code>IndexOf(seleccionado)</code> → <code>coleccion[i] = nuevoConMismoId</code> → la colección avisa «sustituido» → la fila se repinta."],
      ["Borrar", "<code>await DisplayAlert(...)</code> devuelve true/false; solo con true haces <code>Remove</code>."],
      ["Limpiar", "<code>seleccionado = null</code> + <code>Lista.SelectedItem = null</code> + controles vacíos."]
    ],
    piezas: [
      ["SelectionMode", "None / Single / Multiple", "Single para editar uno"],
      ["SelectionChanged", "Evento con CurrentSelection y PreviousSelection", "Se dispara también al deseleccionar (lista vacía)"],
      ["SelectedItem", "Lo seleccionado (object?)", "Asignar null desmarca la fila"],
      ["VisualState «Selected»", "Aspecto de la fila seleccionada", "Ya está en la vista: fondo verde claro"],
      ["Guid Id", "Identidad estable del objeto", "No cambia aunque cambien correo o nombre"],
      ["DisplayAlert", "Diálogo; con dos botones devuelve Task&lt;bool&gt;", "Requiere <code>await</code> → el manejador pasa a <code>async void</code>"],
      ["ToolbarItem", "Acción en la barra superior de la página", "Mismo Clicked que un botón; ya están en la vista"]
    ],
    ventajasTitulo: "Formas de modificar un elemento",
    ventajas: [
      ["Modelo simple (sin notificación)", "Sustituir: <code>col[i] = nuevo</code>", "Lo que se practica aquí: una línea, la colección avisa y validas antes de tocar nada"],
      ["Modelo con INotifyPropertyChanged", "Cambiar la propiedad: <code>c.Nombre = x</code>", "La fila se actualiza sola; es la base de MVVM (MVVM Toolkit: ObservableObject)"],
      ["Rehacer toda la lista", "Reasignar ItemsSource", "Funciona, pero pierde selección y scroll: es un parche"],
      ["Identificar el objeto", "Por <b>Id</b> (Guid)", "La posición cambia al borrar o filtrar; el correo es editable. El Id no"]
    ],
    extra: [
      "<code>SelectionMode=\"Multiple\"</code> + <code>SelectedItems</code> para borrar varios.",
      "<code>DisplayActionSheet</code> ofrece varias opciones; <code>DisplayPromptAsync</code> pide un texto.",
      "<code>SwipeView</code> permite deslizar una fila para mostrar «Borrar» (más típico en móvil).",
      "Los <b>ToolbarItem</b> son los botones de la barra superior de la página; en E9 verás también la barra de menús de escritorio (MenuBarItem).",
      "Guarda <code>Cliente objetivo = seleccionado;</code> antes del <code>await</code>: durante el diálogo pueden pasar cosas."
    ],
    errores: [
      ["Modificar duplica", "Haces Add en vez de sustituir", "IndexOf + [i] ="],
      ["Tras Limpiar, Modificar cambia al anterior", "Solo vaciaste los Entry", "seleccionado = null y SelectedItem = null"],
      ["El correo «choca consigo mismo» al editar", "La comprobación de duplicados no excluye su propio Id", "<code>c.Id != id &amp;&amp; ...</code>"],
      ["Error de await", "El método no es async", "<code>private async void Borrar(...)</code>"],
      ["NullReference al deseleccionar", "SelectionChanged con CurrentSelection vacía", "<code>if (seleccionado is null) return;</code>"]
    ],
    experimento: "Selecciona a Ana, pulsa Limpiar y después Modificar. Con un LimpiarFormulario incompleto (solo Entry) verás que se modifica Ana. Complétalo con las dos líneas que faltan y repite."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "<code>SelectionChanged</code> de la lista y los clics de Añadir/Modificar/Borrar/Limpiar"],
      ["¿Qué leo?", "El cliente tocado (<code>e.CurrentSelection</code>) y los Entry/CheckBox"],
      ["¿Qué produzco?", "Un Cliente validado (nuevo, o con el mismo Id)"],
      ["¿Dónde lo dejo?", "<code>DatosLab.Clientes</code>: Add, <code>[indice] =</code> o Remove"]
    ],
    primera: c`seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;`
  },
  pasos: [
    "<b>LeerFormulario(Guid? id)</b>: obligatorios → correo único excluyendo <code>id</code> → <code>return new Cliente { Id = id ?? Guid.NewGuid(), ... }</code>. Devuelve null si falla.",
    "<b>Anadir</b>: <code>var nuevo = LeerFormulario(); if (nuevo is null) return;</code> Add + limpiar.",
    "<b>Seleccionar</b>: guarda la referencia; si es null, return; si no, copia sus datos a los controles.",
    "<b>LimpiarFormulario</b>: las tres cosas (referencia, SelectedItem, controles).",
    "<b>Modificar</b>: selección → LeerFormulario(seleccionado.Id) → IndexOf → sustituir → limpiar.",
    "<b>Borrar</b>: <code>async void</code> → guardar objetivo → <code>if (!await DisplayAlert(...)) return;</code> → Remove → limpiar."
  ],
  pistas: [
    { t: "Del objeto al control", h: "<code>seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;</code> y después <code>Nombre.Text = seleccionado.Nombre;</code>. <code>sender</code> es la lista, no el cliente." },
    { t: "Modificar sin duplicar", code: c`int indice = DatosLab.Clientes.IndexOf(seleccionado);
// Antes: validar selección, formulario e indice >= 0
DatosLab.Clientes[indice] = actualizado; // actualizado.Id == seleccionado.Id` },
    { t: "Duplicados", code: c`bool repetido = DatosLab.Clientes.Any(c => c.Id != id &&
    string.Equals(c.Correo, correo, StringComparison.OrdinalIgnoreCase));` }
  ],
  ejemplo: {
    titulo: "Catálogo editable de libros", archivo: "ejemplos/E3-catalogo-crud.md",
    code: c`private Libro? LeerFormulario(Guid? id = null)
{
    string titulo = Titulo.Text?.Trim() ?? "";
    if (titulo.Length == 0) { Estado.Text = "El título es obligatorio."; return null; }
    bool repetido = libros.Any(l => l.Id != id &&
        string.Equals(l.Titulo, titulo, StringComparison.OrdinalIgnoreCase));
    if (repetido) { Estado.Text = "Ya hay un libro con ese título."; return null; }
    return new Libro { Id = id ?? Guid.NewGuid(), Titulo = titulo,
                       Autor = Autor.Text?.Trim() ?? "", Prestado = Prestado.IsChecked };
}

private void Modificar(object sender, EventArgs e)
{
    if (seleccionado is null) { Estado.Text = "Toca primero un libro."; return; }
    Libro? cambiado = LeerFormulario(seleccionado.Id);
    if (cambiado is null) return;
    int indice = libros.IndexOf(seleccionado);
    if (indice < 0) { LimpiarFormulario(); return; }
    libros[indice] = cambiado;                 // sustituir: la fila se repinta
    LimpiarFormulario();
}

private async void Borrar(object sender, EventArgs e)
{
    if (seleccionado is null) return;
    Libro objetivo = seleccionado;             // guardar ANTES del await
    if (!await DisplayAlert("Borrar", $"¿Borrar «{objetivo.Titulo}»?", "Borrar", "Cancelar")) return;
    libros.Remove(objetivo);
    LimpiarFormulario();
}

private void LimpiarFormulario()
{
    seleccionado = null;
    Catalogo.SelectedItem = null;
    Titulo.Text = Autor.Text = "";
    Prestado.IsChecked = false;
}`,
    mapa: [["libros (propia)", "DatosLab.Clientes (compartida)"], ["Título único", "Correo único"], ["Obligatorio: título", "Nombre, apellidos y correo"], ["Prestado", "Vip; conserva también Comentarios"]]
  },
  pruebas: [
    ["Modificar sin selección", "Aviso, sin cambio"],
    ["Seleccionar a Ana", "Sus datos aparecen en el formulario"],
    ["Cambiar ciudad y Modificar", "Misma cantidad de clientes; fila actualizada"],
    ["Correo de Luis para Ana", "Rechazo por duplicado"],
    ["Limpiar y Modificar", "No se modifica el cliente anterior"],
    ["Borrar y Cancelar", "Colección intacta"],
    ["Borrar y Confirmar", "Desaparece solo ese cliente"]
  ],
  quiz: [
    { q: "¿Qué es <code>sender</code> en SelectionChanged?", ops: ["El Cliente pulsado", "La CollectionView", "El formulario"], ok: 1, exp: "El objeto seleccionado está en e.CurrentSelection." },
    { q: "¿Por qué la modificación conserva el Id?", ops: ["Por estética", "Es la identidad estable: relaciones y búsquedas siguen funcionando aunque cambie el correo", "Porque Guid no se puede generar dos veces"], ok: 1, exp: "El correo es un dato editable con una restricción de unicidad; el Id es la identidad." },
    { q: "Borrar con <code>DisplayAlert</code> sin <code>await</code>…", ops: ["Funciona igual", "Borra sin esperar la respuesta: el Task&lt;bool&gt; no es la respuesta", "No compila nunca"], ok: 1, exp: "Hay que esperar el resultado: if (!await DisplayAlert(...)) return;" }
  ],
  repetir: { texto: "Escribe sin mirar Seleccionar y LimpiarFormulario. Explica en voz alta qué objeto se borra y por qué sender no lo es. Taller: «Selección → formulario».", drills: ["seleccion", "sustituir"] }
};

GUIA.bloques.e4 = {
  cod: "E4", titulo: "Recursos y estilos", min: 25,
  objetivo: "Definir el aspecto una vez y reutilizarlo: estilos implícitos, explícitos y heredados, sabiendo su ámbito y su prioridad.",
  reparto: [["Entender", 7], ["Construir", 10], ["Comprobar", 4], ["Repetir", 4]],
  enunciado: "ejercicios/04-estilos/README.md",
  archivos: ["laboratorio/inicio/EstilosPage.xaml", "soporte/App.xaml"],
  solucion: "laboratorio/solucion/EstilosPage.xaml",
  teoria: {
    frase: "Un estilo es un paquete de Setters con nombre (explícito) o sin nombre (implícito) que se busca subiendo por el árbol: control → página → aplicación.",
    problema: "Repetir <code>FontSize=\"24\" FontAttributes=\"Bold\" TextColor=...</code> en cada control es lento y genera incoherencias. Con estilos cambias el aspecto en un único lugar.",
    recorrido: [
      ["El control necesita su estilo", "Si tiene <code>Style=\"{StaticResource Destacado}\"</code>, busca esa clave."],
      ["Búsqueda hacia arriba", "Recursos del propio control → de sus contenedores → de la página (<code>ContentPage.Resources</code>) → de la app (<code>App.xaml</code>)."],
      ["¿No la encuentra?", "Error «StaticResource not found» al cargar la página."],
      ["Sin Style explícito", "Se aplica el estilo <b>implícito</b> más cercano para su tipo exacto (<code>TargetType=\"Label\"</code> sin x:Key)."],
      ["Se aplican los Setters", "Cada Setter asigna una propiedad…"],
      ["…salvo que el control tenga valor local", "Un atributo escrito en el control (<code>TextColor=\"...\"</code>) gana al Setter."]
    ],
    piezas: [
      ["ResourceDictionary", "Diccionario clave → recurso", "En <code>ContentPage.Resources</code>, <code>Application.Resources</code>, o un archivo aparte"],
      ["Style + TargetType", "Conjunto de Setters para un tipo de control", "TargetType obligatorio"],
      ["Setter Property / Value", "Asigna una propiedad", "Property es el nombre de la propiedad bindable"],
      ["x:Key", "Lo vuelve explícito", "Sin x:Key = implícito para ese tipo"],
      ["BasedOn=\"{StaticResource Base}\"", "Hereda Setters de otro estilo", "El base debe declararse antes"],
      ["StaticResource / DynamicResource", "Busca un recurso una vez / lo sigue si cambia", "Dynamic para temas que cambian en ejecución"],
      ["MergedDictionaries", "Une diccionarios de otros archivos", "Organizar colores y estilos en archivos propios (como en tu tienda)"]
    ],
    ventajasTitulo: "Dónde y cómo declararlo",
    ventajas: [
      ["Todos los Label de UNA página iguales", "Estilo implícito en ContentPage.Resources", "No ensucia otras páginas"],
      ["Todos los botones de la app iguales", "Implícito en App.xaml", "Ya lo tienes: por eso los botones salen verdes"],
      ["Un «preset» que eliges control a control", "Explícito con x:Key", "Títulos, avisos, datos secundarios"],
      ["Un preset que es «otro + un cambio»", "BasedOn", "Cambias la base y se propaga"],
      ["Colores reutilizables", "<code>&lt;Color x:Key=\"Accion\"&gt;#25634E&lt;/Color&gt;</code>", "Un color con nombre; los estilos lo usan con StaticResource"],
      ["Tema claro/oscuro en ejecución", "DynamicResource o AppThemeBinding", "StaticResource no reacciona a cambios"]
    ],
    extra: [
      "Un estilo implícito solo afecta al tipo exacto; <code>ApplyToDerivedTypes=\"True\"</code> lo extiende a subclases.",
      "Un control con Style explícito <b>deja de recibir</b> el implícito de su tipo. Si quieres los dos, haz que el explícito use BasedOn hacia un estilo con clave.",
      "<code>StyleClass</code> / <code>Class</code> permite aplicar varias clases de estilo a un control (similar a CSS).",
      "Los estados visuales (E9) también se pueden meter en un Style, para que todos los botones compartan hover y pulsado."
    ],
    errores: [
      ["StaticResource not found", "Clave mal escrita, o estilo declarado después de usarse", "Revisa mayúsculas y orden"],
      ["El implícito no se aplica a un Label", "Ese Label tiene Style explícito", "BasedOn o quita el explícito"],
      ["Cambiaste App.xaml y se rompen otras apps", "App.xaml es compartido aquí", "Para E4 trabaja solo en la página"],
      ["El color del Setter no se ve", "El control tiene valor local", "Es lo esperado: lo local gana"]
    ],
    experimento: "Cambia FontSize de Destacado a 32: cambian a la vez el label Destacado y el Aviso (que hereda). Cambia el orden y declara Aviso antes que Destacado: verás el error de recurso."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "Nada: XAML declarativo, sin eventos"],
      ["¿Qué leo?", "Las propiedades que quiero repetir: TextColor, FontSize, FontAttributes"],
      ["¿Qué produzco?", "Tres Style: implícito, Destacado y Aviso (BasedOn)"],
      ["¿Dónde lo dejo?", "En <code>ContentPage.Resources</code>, y el atributo Style en cada Label"]
    ],
    primera: c`<Style TargetType="Label">`
  },
  pasos: [
    "En ContentPage.Resources: <code>&lt;Style TargetType=\"Label\"&gt;</code> sin clave (verde oscuro, 18). Ejecuta.",
    "<code>&lt;Style x:Key=\"Destacado\" TargetType=\"Label\"&gt;</code>: 24 y negrita. Aplícalo al tercer label.",
    "<code>&lt;Style x:Key=\"Aviso\" ... BasedOn=\"{StaticResource Destacado}\"&gt;</code>: rojo oscuro. Aplícalo al cuarto.",
    "Comprueba que el label con TextColor local mantiene su color.",
    "Ve a otra página: el implícito local no se ha propagado."
  ],
  pistas: [
    { t: "Dónde buscar recursos", h: "Los recursos más cercanos tienen prioridad. Página: ContentPage.Resources. Global: Application.Resources (App.xaml)." },
    { t: "Forma de un preset", lang: "xml", code: c`<Style x:Key="Destacado" TargetType="Label">
    <Setter Property="FontSize" Value="24" />
    <Setter Property="FontAttributes" Value="Bold" />
</Style>` },
    { t: "Herencia y uso", lang: "xml", code: c`<Style x:Key="Aviso" TargetType="Label" BasedOn="{StaticResource Destacado}">
    <Setter Property="TextColor" Value="#8C2C20" />
</Style>
<!-- En el contenido: -->
<Label Text="Revisa el formulario" Style="{StaticResource Aviso}" />` }
  ],
  ejemplo: {
    titulo: "Estilos de una ficha", archivo: "ejemplos/E4-estilos-ficha.md", lang: "xml",
    code: c`<ContentPage.Resources>
    <!-- IMPLÍCITO: sin x:Key, se aplica a todos los Label de la página -->
    <Style TargetType="Label">
        <Setter Property="TextColor" Value="#3A3A3A" />
        <Setter Property="FontSize" Value="16" />
    </Style>
    <!-- EXPLÍCITO: solo para quien lo pida -->
    <Style x:Key="Cabecera" TargetType="Label">
        <Setter Property="FontSize" Value="26" />
        <Setter Property="FontAttributes" Value="Bold" />
    </Style>
    <!-- HEREDADO -->
    <Style x:Key="Alerta" TargetType="Label" BasedOn="{StaticResource Cabecera}">
        <Setter Property="TextColor" Value="#A3261B" />
    </Style>
</ContentPage.Resources>
<VerticalStackLayout Padding="24" Spacing="12">
    <Label Text="Niebla" Style="{StaticResource Cabecera}" />
    <Label Text="Miguel de Unamuno" />
    <Label Text="Prestado" Style="{StaticResource Alerta}" />
    <Label Text="Nota" TextColor="#1F4E8C" />  <!-- lo local gana -->
</VerticalStackLayout>`,
    mapa: [["Cabecera", "Destacado"], ["Alerta (BasedOn Cabecera)", "Aviso (BasedOn Destacado)"]]
  },
  pruebas: [
    ["Dos primeros labels", "Tamaño 18 y color del implícito"],
    ["Destacado", "24 y negrita"],
    ["Aviso", "24, negrita y color distinto"],
    ["Label con color local", "Conserva su color"],
    ["Botones", "Siguen con el estilo global de App.xaml"]
  ],
  quiz: [
    { q: "¿Qué convierte un Style en implícito?", ops: ["No tener TargetType", "No tener x:Key", "Estar en App.xaml"], ok: 1, exp: "Sin x:Key se aplica por tipo a todos los controles del ámbito." },
    { q: "Un Label tiene <code>TextColor=\"Red\"</code> y su estilo pone azul. ¿Qué color ves?", ops: ["Azul", "Rojo", "Depende del orden"], ok: 1, exp: "El valor local tiene prioridad sobre los Setters del estilo." },
    { q: "¿StaticResource y Binding resuelven lo mismo?", ops: ["Sí", "No: StaticResource busca una clave en diccionarios de recursos; Binding, una propiedad en el contexto de datos", "Solo en DataTemplate"], ok: 1, exp: "Un recurso inexistente no se arregla tocando la colección, ni al revés." }
  ],
  repetir: { texto: "Define DatoSecundario, aplícalo a dos labels y cambia su tamaño en un solo lugar. ¿Dónde lo pondrías si lo usaran cinco páginas? Taller: «Estilos».", drills: ["estilos"] }
};

GUIA.bloques.e5 = {
  cod: "E5", titulo: "Buscar y filtrar", min: 30,
  objetivo: "Construir una vista filtrada y ordenada sin tocar los datos originales, combinando texto y Pickers. Base de cualquier pantalla de consulta.",
  reparto: [["Entender", 7], ["Construir", 15], ["Comprobar", 5], ["Repetir", 3]],
  enunciado: "ejercicios/05-filtros/README.md",
  archivos: ["laboratorio/inicio/Logica.cs (Consultas.Filtrar)", "laboratorio/inicio/FiltrosPage.xaml.cs", "laboratorio/vistas/FiltrosPage.xaml"],
  solucion: "laboratorio/solucion/Logica.cs",
  teoria: {
    frase: "Filtrar es crear una lista NUEVA a partir del origen y enseñarla. El origen no se toca nunca.",
    problema: "Si filtras borrando del almacén (Clear/Remove), al vaciar la búsqueda ya no hay datos que recuperar. Separar <b>almacén</b> (todo) y <b>vista</b> (lo que se ve) lo evita.",
    recorrido: [
      ["El usuario escribe o elige", "<code>TextChanged</code> o <code>SelectedIndexChanged</code> → todos llaman al mismo <code>Refrescar()</code>."],
      ["Leer los filtros", "Texto (vacío = no filtra), ciudad («Todas» = no filtra), tipo («Todos» = no filtra)."],
      ["Where(...)", "Prepara una consulta <b>perezosa</b>: todavía no recorre nada."],
      ["OrderBy(...).ThenBy(...)", "Añade el orden."],
      ["ToList()", "Ahora sí recorre y crea una lista nueva (con referencias a los mismos objetos)."],
      ["Lista.ItemsSource = visibles", "La pantalla muestra la vista. DatosLab.Clientes sigue intacto."]
    ],
    piezas: [
      ["Where(c => cond)", "Filtra", "Devuelve los que cumplen la condición"],
      ["OrderBy / ThenBy / OrderByDescending", "Ordena", "ThenBy desempata"],
      ["Select(c => c.Ciudad)", "Proyecta (transforma cada elemento)", "Útil para sacar la lista de ciudades"],
      ["Distinct()", "Quita repetidos", "Ciudades sin duplicar"],
      ["Any / All / Count", "Pregunta sobre la colección", "<code>Any(c => c.Vip)</code> ¿hay algún VIP?"],
      ["FirstOrDefault", "Primero que cumple, o null", "Buscar por Id"],
      ["ToList()", "Materializa una lista nueva", "Foto fija del resultado"],
      ["Picker", "Lista desplegable", "ItemsSource, SelectedItem (object?), SelectedIndex, Title, SelectedIndexChanged"]
    ],
    ventajasTitulo: "Decisiones de este bloque",
    ventajas: [
      ["Aprender la condición", "Primero foreach + if", "Ves cada paso; luego lo traduces a Where"],
      ["Código final", "LINQ Where/OrderBy/ToList", "Corto, declarativo y encadenable"],
      ["Comparar textos", "<code>Contains(t, StringComparison.OrdinalIgnoreCase)</code>", "«ruiz» encuentra «Ruiz»"],
      ["Varios filtros", "Un único Refrescar con «valor neutro»", "Cada filtro: si está en Todos/vacío, no restringe; se combinan con &amp;&amp;"],
      ["Lógica separada de la página", "Consultas.Filtrar(datos, filtros)", "Se prueba sin interfaz (pruebas/)"],
      ["Búsqueda con botón de lupa", "SearchBar", "Alternativa a Entry; evento SearchButtonPressed"]
    ],
    extra: [
      "<b>Ejecución diferida</b>: un Where sin ToList se recalcula cada vez que se recorre. ToList congela el resultado.",
      "Rellenar un Picker por código dispara sus eventos: una bandera <code>preparando</code> evita refrescos con datos a medias.",
      "<code>Picker.ItemDisplayBinding=\"{Binding NombreCompleto}\"</code> permite poner objetos en el Picker en lugar de strings (lo usa el integrador).",
      "<code>Average</code>, <code>Sum</code>, <code>Min</code> y <code>Max</code> también son LINQ (E8). Average sobre una lista vacía lanza excepción."
    ],
    errores: [
      ["Al borrar la búsqueda no vuelven los datos", "Hiciste Clear/Remove en el origen", "Filtra en una lista nueva"],
      ["«ruiz» no encuentra nada", "Contains distingue mayúsculas", "StringComparison.OrdinalIgnoreCase"],
      ["Cero resultados con VIP", "SelectedItem es null y lo comparas con «Todas»", "<code>as string ?? \"Todas\"</code>"],
      ["Refrescar se ejecuta 4 veces al entrar", "Asignar ItemsSource/SelectedIndex dispara eventos", "Bandera preparando"]
    ],
    experimento: "En Refrescar, muestra en Estado <code>$\"{visibles.Count} / {DatosLab.Clientes.Count}\"</code>. Escribe un texto que no existe: 0 / 3. Bórralo: 3 / 3. El segundo número no cambia nunca."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "OnAppearing, TextChanged y SelectedIndexChanged → los tres llaman a Refrescar"],
      ["¿Qué leo?", "<code>Busqueda.Text</code>, <code>Ciudad.SelectedItem</code>, <code>Tipo.SelectedItem</code>"],
      ["¿Qué produzco?", "Una <code>List&lt;Cliente&gt;</code> nueva con los que cumplen las tres condiciones"],
      ["¿Dónde lo dejo?", "<code>Lista.ItemsSource</code> (nunca el origen)"]
    ],
    primera: c`var visibles = new List<Cliente>();`
  },
  pasos: [
    "En Logica.cs, Consultas.Filtrar con <b>foreach</b>: tres bool (coincideTexto, coincideCiudad, coincideTipo) y Add si los tres son true.",
    "Ordena por Apellidos y Nombre. Después reescríbelo con Where/OrderBy/ThenBy/ToList.",
    "En FiltrosPage.OnAppearing: bandera preparando, ciudades distintas + «Todas», tipos, selección por defecto, preparando = false, Refrescar.",
    "Refrescar: si preparando, return; llama a Consultas.Filtrar con los tres valores; asigna ItemsSource; muestra «X visibles / Y almacenados»."
  ],
  pistas: [
    { t: "Condición en castellano", h: "Si el texto está vacío, no restringe. Si la ciudad es Todas, no restringe. Si el tipo es Todos, no restringe." },
    { t: "Versión sin LINQ", code: c`var visibles = new List<Cliente>();
foreach (Cliente c in clientes)
{
    bool coincideTexto = texto.Length == 0 || c.NombreCompleto.Contains(texto, StringComparison.OrdinalIgnoreCase);
    bool coincideCiudad = ciudad == "Todas" || c.Ciudad == ciudad;
    bool coincideTipo = tipo == "Todos" || (tipo == "VIP" ? c.Vip : !c.Vip);
    if (coincideTexto && coincideCiudad && coincideTipo) visibles.Add(c);
}` },
    { t: "Conexión con los controles", code: c`var visibles = Consultas.Filtrar(DatosLab.Clientes, Busqueda.Text ?? "",
    Ciudad.SelectedItem as string ?? "Todas", Tipo.SelectedItem as string ?? "Todos");
Lista.ItemsSource = visibles;` }
  ],
  ejemplo: {
    titulo: "Buscador de libros", archivo: "ejemplos/E5-buscador.md",
    code: c`public static List<Libro> Buscar(IEnumerable<Libro> libros, string texto, string genero, string estado)
{
    texto = texto.Trim();
    return libros.Where(l =>
            (texto.Length == 0 || l.Titulo.Contains(texto, StringComparison.OrdinalIgnoreCase)
                               || l.Autor.Contains(texto, StringComparison.OrdinalIgnoreCase))
            && (genero == "Todos" || l.Genero == genero)
            && (estado == "Todos" || (estado == "Prestados" ? l.Prestado : !l.Prestado)))
        .OrderBy(l => l.Autor).ThenBy(l => l.Titulo)
        .ToList();
}

private void Refrescar()
{
    if (preparando) return;
    var visibles = Buscar(Almacen.Libros, Busqueda.Text ?? "",
        Genero.SelectedItem as string ?? "Todos", Disponibilidad.SelectedItem as string ?? "Todos");
    Resultados.ItemsSource = visibles;              // cambia la VISTA, no el almacén
    Contador.Text = $"{visibles.Count} de {Almacen.Libros.Count}";
}`,
    mapa: [["Buscar", "Consultas.Filtrar"], ["Título o autor", "NombreCompleto"], ["Genero / Todos", "Ciudad / Todas"], ["Disponibles / Prestados", "VIP / No VIP"]]
  },
  pruebas: [
    ["Vacío / Todas / Todos", "Luis Gil, Ana Ruiz, Eva Ruiz (en ese orden)"],
    ["«RUIZ» / Todas / Todos", "Ana y Eva"],
    ["Vacío / Madrid / VIP", "Ana"],
    ["Vacío / Todas / No VIP", "Luis y Eva"],
    ["Texto inexistente", "Lista vacía; el origen sigue con tres"],
    ["Volver a vacío / Todas / Todos", "Recuperas los tres"]
  ],
  quiz: [
    { q: "¿Qué hace <code>ToList()</code> con los objetos?", ops: ["Los clona", "Crea una lista nueva que apunta a los MISMOS objetos", "Los borra del origen"], ok: 1, exp: "Filtrar no clona: si editas un objeto de la vista, editas el del almacén." },
    { q: "¿Cuándo se ejecuta realmente un <code>Where</code> sin ToList?", ops: ["Al escribirlo", "Cada vez que se recorre el resultado", "Nunca"], ok: 1, exp: "LINQ es diferido: la consulta se evalúa al recorrerla (foreach, ToList, Count...)." },
    { q: "¿Por qué una bandera <code>preparando</code>?", ops: ["Por rendimiento de LINQ", "Porque rellenar los Picker por código dispara sus eventos y Refrescar correría con valores a medias", "Para que compile"], ok: 1, exp: "Asignar ItemsSource/SelectedIndex lanza SelectedIndexChanged." }
  ],
  repetir: { texto: "Añade un filtro «solo con correo de ejemplo.test» sin cambiar los datos. Taller: «Consulta LINQ» con modelos distintos.", drills: ["linq"] }
};

GUIA.bloques.e6 = {
  cod: "E6", titulo: "Archivo de texto", min: 40,
  objetivo: "Guardar la colección en un archivo y recuperarla tras cerrar la app, tolerando líneas dañadas y sin perder la memoria si algo falla.",
  reparto: [["Entender", 8], ["Construir", 22], ["Comprobar", 7], ["Repetir", 3]],
  enunciado: "ejercicios/06-archivo-texto/README.md",
  archivos: ["laboratorio/inicio/Logica.cs (ArchivoTexto)", "laboratorio/inicio/TextoPage.xaml.cs", "muestras/clientes-mixtos.txt"],
  solucion: "laboratorio/solucion/Logica.cs",
  teoria: {
    frase: "Persistir es traducir: objetos → líneas de texto al guardar, líneas → objetos al cargar. Lo que viene del disco no es de fiar: se valida.",
    problema: "Todo lo que está en memoria desaparece al cerrar la app. Un archivo lo conserva, pero introduce riesgos nuevos: duplicar al guardar, romper la app con una línea mal escrita o perder lo que tenías si falla la lectura.",
    recorrido: [
      ["Ruta", "<code>Path.Combine(Rutas.Datos, \"clientes-lab.txt\")</code>: carpeta de datos de la app, nunca la carpeta del programa."],
      ["Guardar: objeto → línea", "<code>$\"{c.Nombre}#{c.Apellidos}#...#{c.Vip}\"</code>, validando que ningún campo contenga #."],
      ["WriteAllLines", "Crea o <b>sobrescribe</b> el archivo con todas las líneas. Cero clientes = archivo vacío (válido)."],
      ["Cargar: ReadAllLines", "Si no existe: lista vacía. Si existe: un string por línea."],
      ["Split('#') + comprobaciones", "Length == 6, <code>bool.TryParse</code>, obligatorios, duplicados. Si falla: omitidas++ y siguiente."],
      ["Temporal → Clear + Add", "Solo si la lectura terminó bien se sustituye la colección en memoria."]
    ],
    piezas: [
      ["FileSystem.AppDataDirectory", "Carpeta privada y persistente de la app", "Para datos del usuario (Rutas.Datos ya la usa)"],
      ["FileSystem.CacheDirectory", "Carpeta temporal", "El sistema puede vaciarla"],
      ["FileSystem.OpenAppPackageFileAsync", "Lee archivos incluidos en el paquete (Resources/Raw)", "Solo lectura: no sirve para guardar"],
      ["Path.Combine(a, b)", "Une rutas con el separador correcto", "Nunca concatenes con «\\»"],
      ["File.WriteAllLines / ReadAllLines", "Escribe/lee líneas de golpe", "WriteAllLines sobrescribe"],
      ["File.AppendAllText", "Añade al final", "Guardar así en cada alta DUPLICA"],
      ["string.Split / string.Join", "Partir / unir con separador", "Split('#') → string[]"],
      ["TryParse", "Convierte sin excepción", "bool.TryParse, int.TryParse, double.TryParse"],
      ["try / catch (... ) when (...)", "Captura errores concretos", "IOException, UnauthorizedAccessException, InvalidDataException"]
    ],
    ventajasTitulo: "Formatos y almacenes",
    ventajas: [
      ["Pocos datos planos, editables a mano", "Texto delimitado (#, ;)", "Simple y legible; no admite el separador dentro de un campo ni estructuras anidadas"],
      ["Objetos con listas, tipos e identidad", "JSON (E7)", "Estructura y tipos; el serializador hace el trabajo"],
      ["Muchos registros y consultas", "SQLite", "Base de datos local; fuera del alcance de estas 8 h"],
      ["Un ajuste suelto (tema, último filtro)", "Preferences (E7)", "Clave → valor; no para listas que crecen"],
      ["Devolver dos cosas de un método", "Tupla <code>(List&lt;Cliente&gt; Clientes, int Omitidas)</code>", "Sin crear una clase solo para eso"]
    ],
    extra: [
      "<b>Números decimales</b>: <code>double.TryParse(\"3.5\", NumberStyles.Float, CultureInfo.InvariantCulture, out var n)</code>. Con la cultura española, «3.5» y «3,5» se interpretan distinto.",
      "<code>File.Exists</code> no garantiza que la lectura posterior funcione: el archivo puede cambiar o estar bloqueado. Por eso se mantiene el try/catch.",
      "Preparar todas las líneas antes de escribir permite fallar <b>antes</b> de tocar el disco.",
      "La pantalla muestra la ruta real: ábrela en el Explorador para ver el archivo que generas."
    ],
    errores: [
      ["Cada guardado duplica", "AppendAllText o Add sobre la colección vieja al cargar", "WriteAllLines; Clear antes de añadir lo cargado"],
      ["La app se cierra al cargar", "bool.Parse o índice [5] sin comprobar Length", "TryParse y Length == 6"],
      ["Se pierde la lista si el archivo está bloqueado", "Clear antes de leer", "Leer a temporal y después Clear"],
      ["Tras borrar todos, reaparecen al reiniciar", "No se permitía guardar con Count == 0", "Guardar vacío es correcto"]
    ],
    experimento: "Con la app cerrada, copia <code>muestras/clientes-mixtos.txt</code> sobre el archivo de la ruta mostrada. Carga: 2 válidos y 3 omitidos. Abre el archivo y localiza qué tiene de malo cada línea omitida."
  },
  arranque: {
    preguntas: [
      ["¿Qué lo dispara?", "Clic en Guardar o en Cargar"],
      ["¿Qué leo?", "Guardar: <code>DatosLab.Clientes</code>. Cargar: las líneas del archivo"],
      ["¿Qué produzco?", "Guardar: una línea por cliente. Cargar: una lista temporal más el número de líneas omitidas"],
      ["¿Dónde lo dejo?", "Guardar: el archivo. Cargar: <code>DatosLab.Clientes</code> (Clear + Add solo si fue bien)"]
    ],
    primera: c`var lineas = new List<string>();`
  },
  pasos: [
    "<b>ArchivoTexto.Guardar</b>: foreach → validar separadores → línea de seis campos → <code>File.WriteAllLines(ruta, lineas)</code>.",
    "<b>ArchivoTexto.Cargar</b>: si no existe, (vacía, 0). ReadAllLines → Split → Length/TryParse/obligatorios/duplicado → Add u omitidas++.",
    "<b>TextoPage</b>: campo ruta con Path.Combine(Rutas.Datos, \"clientes-lab.txt\") y mostrarla en Ruta.Text.",
    "<b>Guardar</b> (async void): confirmar si existe → try { Guardar } catch (IO/InvalidData/UnauthorizedAccess).",
    "<b>Cargar</b> (async void): confirmar → try { temporal; Clear; Add; mensaje con omitidas } catch."
  ],
  pistas: [
    { t: "Dos recorridos inversos", h: "Guardar: Cliente → string. Cargar: string → string[] → Cliente. La lista visible no sabe nada del archivo: se actualiza a través de la colección." },
    { t: "Descomponer una línea", code: c`string[] campos = linea.Split('#');
if (campos.Length != 6 || !bool.TryParse(campos[5], out bool vip))
{
    omitidas++;
    continue;
}` },
    { t: "Aplicar sin duplicar", code: c`var carga = ArchivoTexto.Cargar(ruta);   // puede fallar: aún no hemos borrado nada
DatosLab.Clientes.Clear();
foreach (var cliente in carga.Clientes) DatosLab.Clientes.Add(cliente);` }
  ],
  ejemplo: {
    titulo: "Catálogo en texto", archivo: "ejemplos/E6-catalogo-texto.md",
    code: c`public static void Guardar(string ruta, IEnumerable<Libro> libros)
{
    var lineas = new List<string>();
    foreach (Libro l in libros)
    {
        if ($"{l.Titulo}{l.Autor}{l.Genero}".IndexOfAny(new[] { '|', '\r', '\n' }) >= 0)
            throw new InvalidDataException($"«{l.Titulo}» contiene | o saltos de línea.");
        lineas.Add($"{l.Titulo}|{l.Autor}|{l.Genero}|{l.Paginas}|{l.Prestado}");
    }
    File.WriteAllLines(ruta, lineas);   // sobrescribe; con 0 libros, archivo vacío
}

public static (List<Libro> Libros, int Omitidas) Cargar(string ruta)
{
    var libros = new List<Libro>();
    int omitidas = 0;
    if (!File.Exists(ruta)) return (libros, 0);
    foreach (string linea in File.ReadAllLines(ruta))
    {
        string[] c = linea.Split('|');
        if (c.Length != 5 || string.IsNullOrWhiteSpace(c[0])
            || !int.TryParse(c[3], out int paginas) || !bool.TryParse(c[4], out bool prestado))
        { omitidas++; continue; }
        libros.Add(new Libro { Titulo = c[0], Autor = c[1], Genero = c[2], Paginas = paginas, Prestado = prestado });
    }
    return (libros, omitidas);
}`,
    mapa: [["Separador |", "Separador #"], ["5 campos", "6 campos"], ["int + bool TryParse", "solo bool (VIP)"], ["Título obligatorio", "Nombre, apellidos, correo; correo no repetido"]]
  },
  pruebas: [
    ["Cargar sin archivo", "Carga vacía, sin excepción"],
    ["Guardar 2, cerrar, abrir, Cargar", "Recuperas 2, no 5"],
    ["Borrar todos en E3, guardar, reiniciar, cargar", "No reaparecen"],
    ["clientes-mixtos.txt", "2 válidos y 3 omitidos"],
    ["«#» en un nombre", "Guardado rechazado antes de escribir"]
  ],
  quiz: [
    { q: "¿Por qué no <code>AppendAllText</code> en cada guardado?", ops: ["Es más lento", "Añade al final: cada guardado repetiría los clientes ya escritos", "No existe en MAUI"], ok: 1, exp: "Guardar representa el estado completo: WriteAllLines sobrescribe." },
    { q: "¿En qué orden se carga?", ops: ["Clear, después leer", "Leer y validar a una lista temporal, después Clear + Add", "Da igual"], ok: 1, exp: "Si la lectura falla después del Clear, has perdido los datos visibles." },
    { q: "¿Dónde guardas los datos editables?", ops: ["Junto al .exe", "En Resources/Raw del paquete", "En FileSystem.AppDataDirectory"], ok: 2, exp: "El paquete es de solo lectura; AppData es la carpeta de datos de la app." }
  ],
  repetir: { texto: "Sin mirar, escribe la transformación de una línea válida a Cliente. Taller: «Línea ↔ objeto».", drills: ["linea"] }
};
