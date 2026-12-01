// Taller de repetición: cada generador crea una variante aleatoria con enunciado, solución y criterios.
// La corrección es estructural (busca piezas con expresiones tolerantes a espacios); no compila.
window.TALLER = (function () {
  const r = String.raw;
  const azar = (a) => a[Math.floor(Math.random() * a.length)];
  const barajar = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
  const varios = (a, n) => barajar(a).slice(0, n);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // "tok" convierte un fragmento literal en regex: cualquier espacio = espacios opcionales.
  const tok = (s, flags = "") => new RegExp(esc(s).replace(/\s+/g, "\\s*"), flags);
  const has = (txt, re) => ({ txt, f: (c) => re.test(c) });
  const count = (txt, re, n) => ({ txt, f: (c) => (c.match(new RegExp(re.source, "g")) || []).length === n });
  const not = (txt, re) => ({ txt, f: (c) => !re.test(c) });
  const attr = (tag, name, value) => new RegExp("<" + tag + "\\b[^>]*\\b" + esc(name) + "\\s*=\\s*\"" + esc(value) + "\"");
  const minus = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  const MODELOS = [
    { n: "Producto", col: "productos", t1: "Nombre", t2: "Categoria", num: "Precio", numT: "decimal", b: "Disponible", lista: "ListaProductos" },
    { n: "Empleado", col: "empleados", t1: "Nombre", t2: "Departamento", num: "Salario", numT: "decimal", b: "Activo", lista: "ListaEmpleados" },
    { n: "Pelicula", col: "peliculas", t1: "Titulo", t2: "Director", num: "Duracion", numT: "int", b: "Vista", lista: "ListaPeliculas" },
    { n: "Mascota", col: "mascotas", t1: "Nombre", t2: "Especie", num: "Edad", numT: "int", b: "Vacunada", lista: "ListaMascotas" },
    { n: "Pedido", col: "pedidos", t1: "Cliente", t2: "Ciudad", num: "Total", numT: "decimal", b: "Enviado", lista: "ListaPedidos" },
    { n: "Socio", col: "socios", t1: "Nombre", t2: "Ciudad", num: "Cuota", numT: "decimal", b: "Premium", lista: "ListaSocios" }
  ];
  const PAGINAS = ["Inicio", "Catalogo", "Carrito", "Perfil", "Ajustes", "Pedidos", "Informes", "Ayuda", "Clientes", "Ventas", "Agenda", "Inventario"];
  const COLORES = ["#25634E", "#2B4C7E", "#7A3E1D", "#5B3B8C", "#1F6F78", "#8C2C20"];

  const G = {};

  G.grid = () => {
    const v = azar([
      { filas: "Auto,*,Auto", desc: "una <b>cabecera</b> (alto según contenido), una <b>lista</b> que ocupa todo el resto y una <b>barra de estado</b> abajo", hijos: ["Cabecera", "Lista", "Estado"] },
      { filas: "Auto,Auto,*", desc: "un <b>título</b>, una fila de <b>filtros</b> (ambos alto automático) y una <b>lista</b> que ocupa el resto", hijos: ["Titulo", "Filtros", "Lista"] },
      { filas: "Auto,*,Auto,Auto", desc: "un <b>título</b>, una <b>lista</b> que ocupa el resto, una fila de <b>botones</b> y un <b>mensaje</b>", hijos: ["Titulo", "Lista", "Botones", "Mensaje"] }
    ]);
    const dos = Math.random() < 0.5;
    const tags = { Cabecera: "Label", Titulo: "Label", Lista: "CollectionView", Estado: "Label", Filtros: "HorizontalStackLayout", Botones: "HorizontalStackLayout", Mensaje: "Label" };
    const lineas = v.hijos.map((h, i) => `    <${tags[h]} x:Name="${h}"${i ? ` Grid.Row="${i}"` : ""}${dos && h === "Lista" ? "" : dos ? ' Grid.ColumnSpan="2"' : ""} />`);
    if (dos) lineas.splice(v.hijos.indexOf("Lista") + 1, 0, `    <VerticalStackLayout x:Name="Formulario" Grid.Row="${v.hijos.indexOf("Lista")}" Grid.Column="1" />`);
    const sol = `<Grid Padding="24" RowDefinitions="${v.filas}"${dos ? ' ColumnDefinitions="*,*"' : ""} RowSpacing="12"${dos ? ' ColumnSpacing="24"' : ""}>\n${lineas.join("\n")}\n</Grid>`;
    const crit = [has(`RowDefinitions="${v.filas}"`, tok(`RowDefinitions="${v.filas}"`))];
    v.hijos.forEach((h, i) => { if (i) crit.push(has(`${h} en Grid.Row="${i}"`, new RegExp(`x:Name="${h}"[^>]*Grid\\.Row="${i}"|Grid\\.Row="${i}"[^>]*x:Name="${h}"`))); });
    if (dos) {
      crit.push(has('ColumnDefinitions="*,*"', tok('ColumnDefinitions="*,*"')));
      crit.push(has('Formulario en Grid.Column="1"', /Grid\.Column="1"/));
    }
    return {
      titulo: "Layout con Grid", tema: "Estructura", lang: "xml",
      enunciado: `Escribe el <code>Grid</code> raíz de una pantalla con ${v.desc}.${dos ? " Además, divide en <b>dos columnas iguales</b>: la lista a la izquierda y un <code>VerticalStackLayout x:Name=\"Formulario\"</code> a la derecha, en la misma fila; el resto de filas ocupa las dos columnas." : ""} Usa <code>x:Name</code> con estos nombres: ${v.hijos.map((h) => `<code>${h}</code>`).join(", ")}.`,
      solucion: sol, criterios: crit
    };
  };

  G.manejador = () => {
    const m = azar(MODELOS);
    const ev = azar(["Guardar", "Preparar", "Crear", "Registrar"]);
    const parse = m.numT === "int" ? "int.TryParse" : "decimal.TryParse";
    const sol = r`private void ${ev}(object sender, EventArgs e)
{
    // 1 · LEER
    string ${minus(m.t1)} = ${m.t1}.Text?.Trim() ?? "";
    string ${minus(m.t2)} = ${m.t2}.Text?.Trim() ?? "";
    // 2 · VALIDAR
    if (string.IsNullOrWhiteSpace(${minus(m.t1)}))
    {
        Resultado.Text = "${m.t1} es obligatorio.";
        return;
    }
    if (!${parse}(${m.num}.Text, out ${m.numT} ${minus(m.num)}) || ${minus(m.num)} < 0)
    {
        Resultado.Text = "${m.num} debe ser un número positivo.";
        return;
    }
    // 3 · CONSTRUIR
    var ${minus(m.n)} = new ${m.n}
    {
        ${m.t1} = ${minus(m.t1)}, ${m.t2} = ${minus(m.t2)},
        ${m.num} = ${minus(m.num)}, ${m.b} = ${m.b}.IsChecked
    };
    // 4 · PRESENTAR desde el objeto
    Resultado.Text = $"${"{"}${minus(m.n)}.${m.t1}} · ${"{"}${minus(m.n)}.${m.num}} · ${m.b}: ${"{"}(${minus(m.n)}.${m.b} ? "Sí" : "No")}";
}`;
    return {
      titulo: "Manejador de formulario", tema: "Eventos y datos", lang: "cs",
      enunciado: `La vista tiene <code>Entry x:Name="${m.t1}"</code>, <code>Entry x:Name="${m.t2}"</code>, <code>Entry x:Name="${m.num}"</code>, <code>CheckBox x:Name="${m.b}"</code>, <code>Label x:Name="Resultado"</code> y un botón con <code>Clicked="${ev}"</code>. Escribe el manejador: ${m.t1} obligatorio, ${m.num} numérico (${m.numT}) y no negativo, crea un <code>${m.n}</code> y muestra sus datos (Sí/No para ${m.b}).`,
      solucion: sol,
      criterios: [
        has(`Firma private void ${ev}(object sender, EventArgs e)`, tok(`void ${ev}(object sender, EventArgs e)`)),
        has(`Lee ${m.t1} con ?.Trim() ?? ""`, new RegExp(`${m.t1}\\.Text\\?\\.Trim\\(\\)\\s*\\?\\?\\s*""`)),
        has("Valida con string.IsNullOrWhiteSpace", /IsNullOrWhiteSpace\(/),
        has("Sale con return si no es válido", /return\s*;/),
        has(`Convierte ${m.num} con ${parse}`, tok(`${parse}(${m.num}.Text, out`)),
        has(`Crea new ${m.n} { … }`, tok(`new ${m.n}`)),
        has(`${m.b} sale de IsChecked`, tok(`${m.b}.IsChecked`)),
        has("Escribe en Resultado.Text", tok("Resultado.Text =")),
        not(`No lee .Text de un CheckBox (${m.b}.Text)`, tok(`${m.b}.Text`))
      ]
    };
  };

  G.observable = () => {
    const m = azar(MODELOS);
    const sol = r`private readonly ObservableCollection<${m.n}> ${m.col} = new();

public ${m.n}sPage()
{
    InitializeComponent();
    ${m.lista}.ItemsSource = ${m.col};          // conectar UNA vez
}

private void Anadir(object sender, EventArgs e)
{
    string ${minus(m.t1)} = ${m.t1}.Text?.Trim() ?? "";
    if (${minus(m.t1)}.Length == 0) { Estado.Text = "${m.t1} es obligatorio."; return; }
    ${m.col}.Add(new ${m.n} { ${m.t1} = ${minus(m.t1)} });   // la fila aparece sola
    ${m.t1}.Text = "";
    Estado.Text = $"{${m.col}.Count} elementos.";
}`;
    return {
      titulo: "Colección observable", tema: "Listas", lang: "cs",
      enunciado: `En <code>${m.n}sPage</code> hay una <code>CollectionView x:Name="${m.lista}"</code>, un <code>Entry x:Name="${m.t1}"</code>, un <code>Label x:Name="Estado"</code> y un botón <code>Clicked="Anadir"</code>. Declara la colección <code>${m.col}</code>, conéctala en el constructor y escribe Anadir (${m.t1} obligatorio, Add, vaciar y mostrar el Count).`,
      solucion: sol,
      criterios: [
        has(`ObservableCollection<${m.n}>`, tok(`ObservableCollection<${m.n}>`)),
        not("No usa List<> como origen de la lista", tok(`List<${m.n}> ${m.col}`)),
        has("InitializeComponent() en el constructor", tok("InitializeComponent();")),
        has(`${m.lista}.ItemsSource = ${m.col};`, tok(`${m.lista}.ItemsSource = ${m.col};`)),
        has(`${m.col}.Add(new ${m.n} …)`, tok(`${m.col}.Add(new ${m.n}`)),
        has("Valida antes de añadir (return)", /return\s*;/),
        not("No crea Label a mano", /new\s+Label\b/)
      ]
    };
  };

  G.plantilla = () => {
    const m = azar(MODELOS);
    const sep = azar([" — ", " · ", ", "]);
    const fmt = m.numT === "decimal" ? "{0:C2}" : "{0}";
    const sol = r`<CollectionView x:Name="${m.lista}" EmptyView="No hay ${m.col}.">
    <CollectionView.ItemTemplate>
        <DataTemplate x:DataType="m:${m.n}">
            <Grid Padding="12" RowDefinitions="Auto,Auto">
                <Label>
                    <Label.FormattedText>
                        <FormattedString>
                            <Span Text="{Binding ${m.t1}}" FontAttributes="Bold" />
                            <Span Text="${sep}" />
                            <Span Text="{Binding ${m.t2}}" />
                        </FormattedString>
                    </Label.FormattedText>
                </Label>
                <Label Grid.Row="1" Text="{Binding ${m.num}, StringFormat='${fmt}'}" />
            </Grid>
        </DataTemplate>
    </CollectionView.ItemTemplate>
</CollectionView>`;
    return {
      titulo: "Plantilla de fila", tema: "Listas", lang: "xml",
      enunciado: `Escribe la <code>CollectionView x:Name="${m.lista}"</code> con EmptyView. Cada fila: un Grid de dos filas; arriba <b>${m.t1}</b> en negrita + «${sep.trim() || ","}» + ${m.t2} (Span); abajo ${m.num} con <code>StringFormat='${fmt}'</code>. Usa <code>x:DataType="m:${m.n}"</code> (el prefijo m ya existe).`,
      solucion: sol,
      criterios: [
        has("<CollectionView.ItemTemplate>", tok("<CollectionView.ItemTemplate>")),
        has(`<DataTemplate x:DataType="m:${m.n}">`, tok(`<DataTemplate x:DataType="m:${m.n}"`)),
        has("EmptyView", /EmptyView\s*=/),
        has("<Label.FormattedText> + <FormattedString>", /<Label\.FormattedText>\s*<FormattedString>/),
        has(`Span de ${m.t1} en negrita`, new RegExp(`<Span[^>]*\\{Binding ${m.t1}\\}[^>]*Bold|<Span[^>]*Bold[^>]*\\{Binding ${m.t1}\\}`)),
        has(`Span con {Binding ${m.t2}}`, tok(`{Binding ${m.t2}}`)),
        has(`${m.num} con StringFormat`, new RegExp(`\\{Binding ${m.num},\\s*StringFormat=`)),
        has("Segunda fila con Grid.Row=\"1\"", tok('Grid.Row="1"')),
        not("Sin TextCell", /TextCell/)
      ]
    };
  };

  G.seleccion = () => {
    const m = azar(MODELOS);
    const sol = r`private ${m.n}? seleccionado;

private void Seleccionar(object sender, SelectionChangedEventArgs e)
{
    seleccionado = e.CurrentSelection.FirstOrDefault() as ${m.n};
    if (seleccionado is null) return;          // deselección
    ${m.t1}.Text = seleccionado.${m.t1};
    ${m.t2}.Text = seleccionado.${m.t2};
    ${m.num}.Text = seleccionado.${m.num}.ToString();
    ${m.b}.IsChecked = seleccionado.${m.b};
}

private void LimpiarFormulario()
{
    seleccionado = null;
    ${m.lista}.SelectedItem = null;
    ${m.t1}.Text = ${m.t2}.Text = ${m.num}.Text = "";
    ${m.b}.IsChecked = false;
}`;
    return {
      titulo: "Selección → formulario", tema: "Listas", lang: "cs",
      enunciado: `Lista <code>${m.lista}</code> (SelectionMode Single, <code>SelectionChanged="Seleccionar"</code>) de <code>${m.n}</code>. Formulario: Entry ${m.t1}, ${m.t2}, ${m.num} y CheckBox ${m.b}. Escribe el campo <code>${m.n}? seleccionado</code>, <b>Seleccionar</b> (rellena el formulario) y <b>LimpiarFormulario</b> (las tres cosas).`,
      solucion: sol,
      criterios: [
        has(`Campo ${m.n}? seleccionado`, tok(`${m.n}? seleccionado`)),
        has("Firma con SelectionChangedEventArgs", tok("Seleccionar(object sender, SelectionChangedEventArgs e)")),
        has(`e.CurrentSelection.FirstOrDefault() as ${m.n}`, tok(`e.CurrentSelection.FirstOrDefault() as ${m.n}`)),
        has("if (seleccionado is null) return;", /seleccionado\s+(is\s+null|==\s*null)\)\s*return\s*;/),
        has(`${m.t1}.Text = seleccionado.${m.t1}`, tok(`${m.t1}.Text = seleccionado.${m.t1}`)),
        has(`${m.num} convertido a texto`, new RegExp(`seleccionado\\.${m.num}\\.ToString\\(|\\$"\\{seleccionado\\.${m.num}`)),
        has(`${m.b}.IsChecked = seleccionado.${m.b}`, tok(`${m.b}.IsChecked = seleccionado.${m.b}`)),
        has("Limpiar: seleccionado = null", tok("seleccionado = null;")),
        has(`Limpiar: ${m.lista}.SelectedItem = null`, tok(`${m.lista}.SelectedItem = null`))
      ]
    };
  };

  G.sustituir = () => {
    const m = azar(MODELOS);
    const sol = r`private void Modificar(object sender, EventArgs e)
{
    if (seleccionado is null) { Estado.Text = "Selecciona primero."; return; }
    string ${minus(m.t1)} = ${m.t1}.Text?.Trim() ?? "";
    if (${minus(m.t1)}.Length == 0) { Estado.Text = "${m.t1} es obligatorio."; return; }

    var actualizado = new ${m.n}
    {
        Id = seleccionado.Id,                       // conservar identidad
        ${m.t1} = ${minus(m.t1)},
        ${m.t2} = ${m.t2}.Text?.Trim() ?? "",
        ${m.b} = ${m.b}.IsChecked
    };
    int indice = ${m.col}.IndexOf(seleccionado);
    if (indice < 0) { LimpiarFormulario(); return; }
    ${m.col}[indice] = actualizado;                 // sustituir: la fila se repinta
    LimpiarFormulario();
    Estado.Text = "Modificado sin duplicar.";
}`;
    return {
      titulo: "Modificar sustituyendo", tema: "Listas", lang: "cs",
      enunciado: `Colección <code>${m.col}</code> (ObservableCollection&lt;${m.n}&gt;; ${m.n} tiene <code>Guid Id</code>), campo <code>seleccionado</code>, Entry ${m.t1} y ${m.t2}, CheckBox ${m.b}. Escribe <b>Modificar</b>: sin selección avisa; ${m.t1} obligatorio; crea un objeto nuevo con el <b>mismo Id</b> y lo sustituye en su posición (<code>IndexOf</code>; si da &lt; 0, limpia y sal). Termina llamando a <code>LimpiarFormulario()</code>. Nada de Add.`,
      solucion: sol,
      criterios: [
        has("Comprueba que hay selección", /seleccionado\s+(is\s+null|==\s*null)/),
        has("Conserva el Id", tok("Id = seleccionado.Id")),
        has(`IndexOf(seleccionado)`, tok(`${m.col}.IndexOf(seleccionado)`)),
        has("Comprueba índice < 0", /<\s*0/),
        has(`Sustituye con ${m.col}[indice] = …`, new RegExp(`${m.col}\\[\\s*\\w+\\s*\\]\\s*=`)),
        not("No usa Add para modificar", /\.Add\(/),
        has("Limpia al terminar", /LimpiarFormulario\(\)/)
      ]
    };
  };

  G.estilos = () => {
    const tipo = azar(["Label", "Button", "Entry"]);
    const k1 = azar(["Destacado", "Principal", "Grande", "Remarcado"]);
    const k2 = azar(["Peligro", "Aviso", "Exito", "Secundario"]);
    const col1 = azar(COLORES), col2 = azar(COLORES.filter((c) => c !== col1));
    const tam = azar([14, 15, 16, 17]), tam2 = azar([20, 22, 24, 26]);
    const colorProp = tipo === "Button" ? "BackgroundColor" : "TextColor";
    const sol = r`<ContentPage.Resources>
    <!-- Implícito: todos los ${tipo} de la página -->
    <Style TargetType="${tipo}">
        <Setter Property="FontSize" Value="${tam}" />
    </Style>
    <!-- Explícito -->
    <Style x:Key="${k1}" TargetType="${tipo}">
        <Setter Property="FontSize" Value="${tam2}" />
        <Setter Property="FontAttributes" Value="Bold" />
    </Style>
    <!-- Heredado -->
    <Style x:Key="${k2}" TargetType="${tipo}" BasedOn="{StaticResource ${k1}}">
        <Setter Property="${colorProp}" Value="${col2}" />
    </Style>
</ContentPage.Resources>

<${tipo} ${tipo === "Entry" ? 'Placeholder="Normal"' : 'Text="Normal"'} />
<${tipo} ${tipo === "Entry" ? 'Placeholder="Preset"' : 'Text="Preset"'} Style="{StaticResource ${k1}}" />
<${tipo} ${tipo === "Entry" ? 'Placeholder="Heredado"' : 'Text="Heredado"'} Style="{StaticResource ${k2}}" />`;
    return {
      titulo: "Estilos", tema: "Estilos", lang: "xml",
      enunciado: `En <code>ContentPage.Resources</code>: un estilo <b>implícito</b> para <code>${tipo}</code> con FontSize ${tam}; uno <b>explícito</b> <code>${k1}</code> con FontSize ${tam2} y negrita; y <code>${k2}</code> que <b>hereda</b> de ${k1} y cambia ${colorProp} a ${col2}. Después, tres ${tipo}: uno normal, uno con ${k1} y uno con ${k2}.`,
      solucion: sol,
      criterios: [
        has("<ContentPage.Resources>", tok("<ContentPage.Resources>")),
        has(`Implícito: <Style TargetType="${tipo}"> sin x:Key`, new RegExp(`<Style\\s+TargetType="${tipo}"\\s*>`)),
        has(`Explícito x:Key="${k1}"`, attr("Style", "x:Key", k1)),
        has(`${k2} con BasedOn="{StaticResource ${k1}}"`, tok(`BasedOn="{StaticResource ${k1}}"`)),
        has(`Setter de ${colorProp}`, tok(`Property="${colorProp}"`)),
        has(`Uso de ${k1}`, tok(`Style="{StaticResource ${k1}}"`)),
        has(`Uso de ${k2}`, tok(`Style="{StaticResource ${k2}}"`)),
        has("Setters con Property y Value", /<Setter\s+Property="\w+"\s+Value=/)
      ]
    };
  };

  G.linq = () => {
    const m = azar(MODELOS);
    const todos = azar(["Todas", "Todos"]);
    const desc = Math.random() < 0.5;
    const sol = r`public static List<${m.n}> Filtrar(IEnumerable<${m.n}> origen, string texto, string ${minus(m.t2)}, bool solo${m.b})
{
    texto = texto.Trim();
    return origen.Where(x =>
            (texto.Length == 0 || x.${m.t1}.Contains(texto, StringComparison.OrdinalIgnoreCase))
            && (${minus(m.t2)} == "${todos}" || x.${m.t2} == ${minus(m.t2)})
            && (!solo${m.b} || x.${m.b}))
        .${desc ? "OrderByDescending" : "OrderBy"}(x => x.${m.num})
        .ThenBy(x => x.${m.t1})
        .ToList();
}`;
    return {
      titulo: "Consulta LINQ", tema: "Consultas", lang: "cs",
      enunciado: `Escribe <code>public static List&lt;${m.n}&gt; Filtrar(IEnumerable&lt;${m.n}&gt; origen, string texto, string ${minus(m.t2)}, bool solo${m.b})</code>: texto en ${m.t1} sin distinguir mayúsculas (vacío = no filtra); ${m.t2} igual al elegido salvo «${todos}»; si <code>solo${m.b}</code> es true, solo los que tienen ${m.b}. Orden por ${m.num} <b>${desc ? "descendente" : "ascendente"}</b> y después por ${m.t1}. Devuelve una lista nueva.`,
      solucion: sol,
      criterios: [
        has(".Where(", /\.Where\(/),
        has(`Contains con OrdinalIgnoreCase`, /Contains\([^)]*OrdinalIgnoreCase/),
        has("Texto vacío no filtra", /texto\.Length\s*==\s*0|string\.IsNullOrWhiteSpace\(texto\)|texto\s*==\s*""/),
        has(`Valor neutro "${todos}"`, tok(`== "${todos}"`)),
        has(`Filtro por ${m.b}`, new RegExp(`\\.${m.b}\\b`)),
        has(`${desc ? "OrderByDescending" : "OrderBy"}(… ${m.num})`, new RegExp(`\\.${desc ? "OrderByDescending" : "OrderBy"}\\(\\s*\\w+\\s*=>\\s*\\w+\\.${m.num}`)),
        has(`ThenBy(… ${m.t1})`, new RegExp(`\\.ThenBy\\(\\s*\\w+\\s*=>\\s*\\w+\\.${m.t1}`)),
        has(".ToList()", /\.ToList\(\)/),
        not("No borra del origen", /\.(Clear|Remove)\(/)
      ]
    };
  };

  G.linea = () => {
    const m = azar(MODELOS);
    const sep = azar(["#", ";", "|"]);
    const parse = m.numT === "int" ? "int.TryParse" : "decimal.TryParse";
    const sol = r`// Guardar: objeto → línea
string linea = $"{x.${m.t1}}${sep}{x.${m.t2}}${sep}{x.${m.num}}${sep}{x.${m.b}}";

// Cargar: línea → objeto (dentro de un foreach con omitidas)
string[] p = linea.Split('${sep}');
if (p.Length != 4 || string.IsNullOrWhiteSpace(p[0])
    || !${parse}(p[2], out ${m.numT} ${minus(m.num)})
    || !bool.TryParse(p[3], out bool ${minus(m.b)}))
{
    omitidas++;
    continue;
}
leidos.Add(new ${m.n} { ${m.t1} = p[0], ${m.t2} = p[1], ${m.num} = ${minus(m.num)}, ${m.b} = ${minus(m.b)} });`;
    return {
      titulo: "Línea ↔ objeto", tema: "Persistencia", lang: "cs",
      enunciado: `Formato: <code>${m.t1}${sep}${m.t2}${sep}${m.num}${sep}${m.b}</code>. Escribe (1) la línea a partir de un <code>${m.n} x</code> y (2) el bloque que, dentro de un foreach, parte una <code>linea</code>, valida (4 campos, ${m.t1} no vacío, ${m.num} y ${m.b} convertibles) y añade a <code>leidos</code>, o cuenta <code>omitidas</code> y salta.`,
      solucion: sol,
      criterios: [
        has("Interpolación con el separador", new RegExp(`\\$"\\{x\\.${m.t1}\\}${esc(sep)}\\{x\\.${m.t2}\\}`)),
        has(`Split('${sep}')`, tok(`.Split('${sep}')`)),
        has("Comprueba Length != 4", /Length\s*!=\s*4/),
        has(`${parse}`, tok(`${parse}(`)),
        has("bool.TryParse", tok("bool.TryParse(")),
        has("omitidas++ y continue", /omitidas\+\+[\s\S]*continue/),
        not("Sin Parse que pueda romper", /\b(int|decimal|bool)\.Parse\(/),
        has(`new ${m.n} { … }`, tok(`new ${m.n}`))
      ]
    };
  };

  G.json = () => {
    const m = azar(MODELOS);
    const arch = `${m.col}.json`;
    const sol = r`private readonly string ruta = Path.Combine(FileSystem.AppDataDirectory, "${arch}");

public async Task GuardarAsync(List<${m.n}> lista)
{
    string json = JsonSerializer.Serialize(lista, new JsonSerializerOptions { WriteIndented = true });
    string temporal = ruta + ".tmp";
    await File.WriteAllTextAsync(temporal, json);
    File.Move(temporal, ruta, overwrite: true);
}

public async Task<List<${m.n}>> CargarAsync()
{
    if (!File.Exists(ruta)) return new();
    string json = await File.ReadAllTextAsync(ruta);
    return JsonSerializer.Deserialize<List<${m.n}>>(json)
        ?? throw new InvalidDataException("Se esperaba una lista.");
}`;
    return {
      titulo: "JSON ida y vuelta", tema: "Persistencia", lang: "cs",
      enunciado: `Escribe la ruta <code>${arch}</code> en AppData, <code>GuardarAsync(List&lt;${m.n}&gt;)</code> (JSON indentado, temporal + Move) y <code>CargarAsync()</code> (sin archivo → lista vacía; JSON null → InvalidDataException).`,
      solucion: sol,
      criterios: [
        has("Path.Combine(FileSystem.AppDataDirectory, …)", tok("Path.Combine(FileSystem.AppDataDirectory")),
        has("JsonSerializer.Serialize", tok("JsonSerializer.Serialize(")),
        has("WriteIndented = true", tok("WriteIndented = true")),
        has("Métodos async Task", /async\s+Task/),
        has("await File.WriteAllTextAsync(temporal…)", tok("await File.WriteAllTextAsync(")),
        has("File.Move(…, overwrite: true)", /File\.Move\([^)]*true\)/),
        has(`Deserialize<List<${m.n}>>`, tok(`Deserialize<List<${m.n}>>(`)),
        has("?? throw ante null", /\?\?\s*throw/),
        not("Sin .Result ni .Wait()", /\.Result\b|\.Wait\(\)/)
      ]
    };
  };

  G.rango = () => {
    const max = azar([5, 10, 20, 100]);
    const nombre = azar(["Esfuerzo", "Animo", "Calidad", "Avance", "Satisfaccion"]);
    const sol = r`private void Cambiar${nombre}(object sender, ValueChangedEventArgs e)
{
    if (Barra${nombre} is null || Valor${nombre} is null) return;
    Valor${nombre}.Text = $"{e.NewValue:F1}";
    Barra${nombre}.Progress = e.NewValue / ${max}.0;
}

private void Calcular()
{
    var visibles = registros
        .Where(r => r.Fecha.Date >= Desde.Date.Date && r.Fecha.Date <= Hasta.Date.Date)
        .ToList();
    if (visibles.Count == 0) { Media.Text = "Sin datos"; BarraMedia.Progress = 0; return; }
    double media = visibles.Average(r => r.${nombre});
    Media.Text = $"{media:F1}";
    BarraMedia.Progress = media / ${max}.0;
}`;
    return {
      titulo: "Rango y medias", tema: "Consultas", lang: "cs",
      enunciado: `Slider <code>${nombre}</code> de 0 a ${max} con <code>ValueChanged="Cambiar${nombre}"</code>, label <code>Valor${nombre}</code> y ProgressBar <code>Barra${nombre}</code>. Escribe el manejador (protege los null y normaliza: Progress va de 0 a 1) y <code>Calcular()</code>: de la lista <code>registros</code>, los que tienen <code>Fecha</code> entre <code>Desde</code> y <code>Hasta</code> incluidos (DatePicker; compara por día con <code>.Date</code>), media de ${nombre} en <code>Media</code> y <code>BarraMedia</code>, con «Sin datos» si no hay ninguno.`,
      solucion: sol,
      criterios: [
        has("Firma con ValueChangedEventArgs", tok(`Cambiar${nombre}(object sender, ValueChangedEventArgs e)`)),
        has("Protección null", new RegExp(`Barra${nombre}\\s+is\\s+null|Barra${nombre}\\s*==\\s*null`)),
        has(`Normaliza /${max}`, new RegExp(`e\\.NewValue\\s*/\\s*${max}(\\.0)?\\b`)),
        has("Compara fechas con .Date", /Fecha\.Date\s*>=/),
        has("Comprueba Count == 0 antes de Average", /Count\s*==\s*0[\s\S]*Average\(/),
        has("Average(", /\.Average\(/),
        has("«Sin datos»", /Sin datos/)
      ]
    };
  };

  G.flyout = () => {
    const n = azar([3, 4]);
    const pags = varios(PAGINAS, n);
    const sol = `<Shell xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
       xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
       xmlns:p="clr-namespace:MiApp.Pages"
       x:Class="MiApp.AppShell" FlyoutBehavior="Flyout">
${pags.map((p) => `    <FlyoutItem Title="${p}" Route="${p.toLowerCase()}">\n        <ShellContent ContentTemplate="{DataTemplate p:${p}Page}" />\n    </FlyoutItem>`).join("\n")}
</Shell>`;
    const crit = [has('FlyoutBehavior="Flyout"', tok('FlyoutBehavior="Flyout"')), count(`${n} FlyoutItem`, /<FlyoutItem\b/, n)];
    pags.forEach((p) => {
      crit.push(has(`${p}: Title y Route="${p.toLowerCase()}"`, new RegExp(`<FlyoutItem[^>]*Title="${p}"[^>]*Route="${p.toLowerCase()}"|<FlyoutItem[^>]*Route="${p.toLowerCase()}"[^>]*Title="${p}"`)));
      crit.push(has(`${p}: {DataTemplate p:${p}Page}`, tok(`ContentTemplate="{DataTemplate p:${p}Page}"`)));
    });
    return {
      titulo: "Shell con menú lateral (Flyout)", tema: "Navegación y menús", lang: "xml",
      enunciado: `Escribe un <code>AppShell</code> con menú lateral y ${n} entradas, en este orden: ${pags.map((p) => `<b>${p}</b>`).join(", ")}. Cada entrada con Title, Route en minúsculas y su página <code>p:${pags[0]}Page</code>, etc. (prefijo <code>p</code> → MiApp.Pages).`,
      solucion: sol, criterios: crit
    };
  };

  G.tabbar = () => {
    const n = azar([2, 3, 4]);
    const pags = varios(PAGINAS, n);
    const sol = `<Shell xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
       xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
       xmlns:p="clr-namespace:MiApp.Pages"
       x:Class="MiApp.AppShell">
    <TabBar>
${pags.map((p) => `        <ShellContent Title="${p}" Route="${p.toLowerCase()}" ContentTemplate="{DataTemplate p:${p}Page}" />`).join("\n")}
    </TabBar>
</Shell>`;
    const crit = [has("<TabBar>", /<TabBar\s*>/), count(`${n} ShellContent`, /<ShellContent\b/, n), not("Sin FlyoutItem", /<FlyoutItem/)];
    pags.forEach((p) => {
      crit.push(has(`${p}: Title="${p}"`, attr("ShellContent", "Title", p)));
      crit.push(has(`${p}: Route="${p.toLowerCase()}"`, attr("ShellContent", "Route", p.toLowerCase())));
      crit.push(has(`${p}: p:${p}Page`, tok(`{DataTemplate p:${p}Page}`)));
    });
    return {
      titulo: "Shell con pestañas (TabBar)", tema: "Navegación y menús", lang: "xml",
      enunciado: `Escribe un <code>AppShell</code> <b>sin menú lateral</b>, con ${n} pestañas: ${pags.map((p) => `<b>${p}</b>`).join(", ")}. Cada pestaña es un ShellContent con Title, Route en minúsculas y ContentTemplate.`,
      solucion: sol, criterios: crit
    };
  };

  G.flyouttabs = () => {
    const seccion = azar(["Tienda", "Gestion", "Biblioteca", "Clinica", "Academia"]);
    const otra = azar(["Ajustes", "Ayuda", "Perfil"]);
    const n = azar([2, 3]);
    const tabs = varios(PAGINAS.filter((p) => p !== otra), n);
    const sol = `<Shell xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
       xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
       xmlns:p="clr-namespace:MiApp.Pages"
       x:Class="MiApp.AppShell" FlyoutBehavior="Flyout">
    <FlyoutItem Title="${seccion}" Route="${seccion.toLowerCase()}">
${tabs.map((t) => `        <Tab Title="${t}">\n            <ShellContent Route="${t.toLowerCase()}" ContentTemplate="{DataTemplate p:${t}Page}" />\n        </Tab>`).join("\n")}
    </FlyoutItem>
    <FlyoutItem Title="${otra}" Route="${otra.toLowerCase()}">
        <ShellContent ContentTemplate="{DataTemplate p:${otra}Page}" />
    </FlyoutItem>
</Shell>`;
    const crit = [count("2 FlyoutItem", /<FlyoutItem\b/, 2), count(`${n} Tab`, /<Tab\b/, n), has(`FlyoutItem «${seccion}»`, attr("FlyoutItem", "Title", seccion))];
    tabs.forEach((t) => {
      crit.push(has(`<Tab Title="${t}">`, attr("Tab", "Title", t)));
      crit.push(has(`${t}: p:${t}Page`, tok(`{DataTemplate p:${t}Page}`)));
    });
    crit.push(has(`FlyoutItem «${otra}» simple`, attr("FlyoutItem", "Title", otra)));
    return {
      titulo: "Flyout con pestañas dentro", tema: "Navegación y menús", lang: "xml",
      enunciado: `Menú lateral con dos entradas. La primera, <b>${seccion}</b>, muestra pestañas abajo: ${tabs.map((t) => `<b>${t}</b>`).join(", ")} (un <code>Tab</code> por pestaña, cada uno con su ShellContent). La segunda, <b>${otra}</b>, es una página sin pestañas.`,
      solucion: sol, criterios: crit
    };
  };

  G.toolbar = () => {
    const acciones = varios(["Nuevo", "Guardar", "Borrar", "Buscar", "Exportar", "Imprimir", "Actualizar", "Compartir"], azar([3, 4]));
    const sec = acciones[acciones.length - 1];
    const sol = `<ContentPage.ToolbarItems>
${acciones.map((a) => `    <ToolbarItem Text="${a}"${a === sec ? ' Order="Secondary"' : ""} Clicked="${a}Clicked" />`).join("\n")}
</ContentPage.ToolbarItems>

// Code-behind
${acciones.map((a) => `private void ${a}Clicked(object sender, EventArgs e) => Estado.Text = "${a}";`).join("\n")}`;
    const crit = [has("<ContentPage.ToolbarItems>", tok("<ContentPage.ToolbarItems>")), count(`${acciones.length} ToolbarItem`, /<ToolbarItem\b/, acciones.length),
      count('Un solo Order="Secondary"', /Order\s*=\s*"Secondary"/, 1),
      has(`«${sec}» es la secundaria`, new RegExp(`<ToolbarItem[^>]*Text="${sec}"[^>]*Order="Secondary"|<ToolbarItem[^>]*Order="Secondary"[^>]*Text="${sec}"`))];
    acciones.forEach((a) => {
      crit.push(has(`${a}: Clicked="${a}Clicked"`, new RegExp(`<ToolbarItem[^>]*Text="${a}"[^>]*Clicked="${a}Clicked"|<ToolbarItem[^>]*Clicked="${a}Clicked"[^>]*Text="${a}"`)));
      crit.push(has(`Método ${a}Clicked(object sender, EventArgs e)`, tok(`${a}Clicked(object sender, EventArgs e)`)));
    });
    return {
      titulo: "ToolbarItems (barra superior)", tema: "Navegación y menús", lang: "xml",
      enunciado: `Añade a una ContentPage la barra superior con estas acciones: ${acciones.map((a) => `<b>${a}</b>`).join(", ")}. <b>${sec}</b> va al menú secundario (desplegable). Cada una con <code>Clicked="&lt;Accion&gt;Clicked"</code>, y escribe los manejadores en C# (pueden poner el nombre de la acción en <code>Estado.Text</code>).`,
      solucion: sol, criterios: crit
    };
  };

  G.menubar = () => {
    const menu1 = azar(["Archivo", "Datos", "Clientes"]);
    const items1 = varios(["Nuevo", "Abrir", "Guardar", "Recargar", "Importar"], 2);
    const sub = azar(["Exportar", "Enviar a", "Copiar como"]);
    const subItems = varios(["JSON", "Texto", "PDF", "Correo", "CSV"], 2);
    const final = azar(["Salir", "Cerrar"]);
    const menu2 = azar(["Ayuda", "Ver", "Herramientas"]);
    const item2 = { Ayuda: "Acerca de", Ver: "Modo compacto", Herramientas: "Opciones" }[menu2];
    const id = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
    const sol = `<ContentPage.MenuBarItems>
    <MenuBarItem Text="${menu1}">
${items1.map((i) => `        <MenuFlyoutItem Text="${i}" Clicked="${id(i)}Clicked" />`).join("\n")}
        <MenuFlyoutSubItem Text="${sub}">
${subItems.map((s) => `            <MenuFlyoutItem Text="${s}" Clicked="${id(sub)}${id(s)}Clicked" />`).join("\n")}
        </MenuFlyoutSubItem>
        <MenuFlyoutSeparator />
        <MenuFlyoutItem Text="${final}" Clicked="${final}Clicked" />
    </MenuBarItem>
    <MenuBarItem Text="${menu2}">
        <MenuFlyoutItem Text="${item2}" Clicked="${id(item2)}Clicked" />
    </MenuBarItem>
</ContentPage.MenuBarItems>`;
    const crit = [has("<ContentPage.MenuBarItems>", tok("<ContentPage.MenuBarItems>")), count("2 MenuBarItem", /<MenuBarItem\b/, 2),
      has(`MenuBarItem «${menu1}»`, attr("MenuBarItem", "Text", menu1)), has(`MenuBarItem «${menu2}»`, attr("MenuBarItem", "Text", menu2)),
      has(`Submenú MenuFlyoutSubItem «${sub}»`, attr("MenuFlyoutSubItem", "Text", sub)), count("Un MenuFlyoutSeparator", /<MenuFlyoutSeparator\b/, 1),
      has(`«${final}» después del separador`, new RegExp(`<MenuFlyoutSeparator[^>]*/>\\s*<MenuFlyoutItem[^>]*Text="${final}"`))];
    items1.concat(subItems, [item2]).forEach((i) => crit.push(has(`MenuFlyoutItem «${i}» con Clicked`, new RegExp(`<MenuFlyoutItem[^>]*Text="${esc(i)}"[^>]*Clicked=|<MenuFlyoutItem[^>]*Clicked=[^>]*Text="${esc(i)}"`))));
    crit.push(has(`Subelementos dentro del submenú`, new RegExp(`<MenuFlyoutSubItem[^>]*>[\\s\\S]*Text="${esc(subItems[0])}"[\\s\\S]*</MenuFlyoutSubItem>`)));
    return {
      titulo: "Barra de menús de escritorio (MenuBar)", tema: "Navegación y menús", lang: "xml",
      enunciado: `Crea la barra de menús superior. Menú <b>${menu1}</b>: ${items1.map((i) => `<b>${i}</b>`).join(", ")}; un submenú <b>${sub}</b> con ${subItems.map((s) => `<b>${s}</b>`).join(" y ")}; un separador; y <b>${final}</b>. Menú <b>${menu2}</b>: <b>${item2}</b>. Todos los elementos finales con Clicked.`,
      solucion: sol, criterios: crit
    };
  };

  G.rutas = () => {
    const m = azar(MODELOS);
    const raiz = azar(PAGINAS).toLowerCase();
    const det = `detalle${m.n.toLowerCase()}`;
    const sol = r`// AppShell.xaml.cs, en el constructor tras InitializeComponent():
Routing.RegisterRoute("${det}", typeof(Detalle${m.n}Page));

// 1 · Ir a la sección raíz «${raiz}»
private async void Ir${raiz[0].toUpperCase() + raiz.slice(1)}(object sender, EventArgs e) =>
    await Shell.Current.GoToAsync("//${raiz}");

// 2 · Abrir el detalle del elemento elegido, pasando su Id
private async void VerDetalle(object sender, EventArgs e)
{
    if (seleccionado is null) return;
    await Shell.Current.GoToAsync($"${det}?id={seleccionado.Id}");
}

// 3 · En Detalle${m.n}Page: volver
private async void Volver(object sender, EventArgs e) => await Shell.Current.GoToAsync("..");`;
    return {
      titulo: "Rutas y navegación", tema: "Navegación y menús", lang: "cs",
      enunciado: `(0) Registra la ruta <code>${det}</code> para <code>Detalle${m.n}Page</code>. (1) Manejador que va a la sección raíz <code>${raiz}</code> del Shell. (2) <code>VerDetalle</code>: si hay <code>seleccionado</code> (${m.n}), abre el detalle pasando <code>id</code> en la ruta. (3) <code>Volver</code> desde el detalle.`,
      solucion: sol,
      criterios: [
        has(`Routing.RegisterRoute("${det}", typeof(Detalle${m.n}Page))`, tok(`Routing.RegisterRoute("${det}", typeof(Detalle${m.n}Page))`)),
        has(`GoToAsync("//${raiz}")`, tok(`GoToAsync("//${raiz}")`)),
        has(`Detalle relativo con ?id=`, new RegExp(`GoToAsync\\(\\$"${det}\\?id=\\{`)),
        not(`No usa //${det}`, tok(`"//${det}`)),
        has('GoToAsync("..")', tok('GoToAsync("..")')),
        has("Manejadores async con await", /async\s+void[\s\S]*await/),
        has("Comprueba la selección", /seleccionado\s+(is\s+null|==\s*null)/)
      ]
    };
  };

  G.estados = () => {
    const boton = azar(["Guardar", "Enviar", "Confirmar", "Pagar", "Reservar"]);
    const [c1, c2, c3] = varios(COLORES, 3);
    const sol = `<Button x:Name="Boton${boton}" Text="${boton}" Clicked="${boton}Clicked">
    <VisualStateManager.VisualStateGroups>
        <VisualStateGroupList>
            <VisualStateGroup x:Name="CommonStates">
                <VisualState x:Name="Normal">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="${c1}" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="PointerOver">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="${c2}" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="Pressed">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="${c3}" /></VisualState.Setters>
                </VisualState>
                <VisualState x:Name="Disabled">
                    <VisualState.Setters><Setter Property="BackgroundColor" Value="#8A8F98" /></VisualState.Setters>
                </VisualState>
            </VisualStateGroup>
        </VisualStateGroupList>
    </VisualStateManager.VisualStateGroups>
</Button>`;
    const crit = [has("<VisualStateManager.VisualStateGroups>", tok("<VisualStateManager.VisualStateGroups>")), has('Grupo "CommonStates"', /Name="CommonStates"/)];
    [["Normal", c1], ["PointerOver", c2], ["Pressed", c3], ["Disabled", null]].forEach(([e, col]) => {
      crit.push(has(`Estado ${e}`, new RegExp(`<VisualState\\s+(x:)?Name="${e}"`)));
      if (col) crit.push(has(`${e} → ${col}`, new RegExp(`Name="${e}"[\\s\\S]*?Value="${col}"`)));
    });
    crit.push(has('Setter de BackgroundColor', tok('Property="BackgroundColor"')));
    return {
      titulo: "Estados visuales de un botón", tema: "Estados", lang: "xml",
      enunciado: `Botón <b>${boton}</b> (<code>x:Name="Boton${boton}"</code>) con estados en XAML: Normal ${c1}, PointerOver (ratón encima) ${c2}, Pressed ${c3} y Disabled gris.`,
      solucion: sol, criterios: crit
    };
  };

  G.ciclo = () => {
    const m = azar(MODELOS);
    const reloj = Math.random() < 0.5;
    const sol = reloj ? r`private readonly IDispatcherTimer reloj;

public PanelPage()
{
    InitializeComponent();
    reloj = Dispatcher.CreateTimer();          // UN solo temporizador
    reloj.Interval = TimeSpan.FromSeconds(1);
    reloj.Tick += (_, _) => Hora.Text = DateTime.Now.ToString("HH:mm:ss");
}

protected override void OnAppearing()
{
    base.OnAppearing();
    Resumen.Text = $"{Datos.${m.n}s.Count} ${m.col}";
    reloj.Start();
}

protected override void OnDisappearing()
{
    base.OnDisappearing();
    reloj.Stop();
}` : r`private int visitas;

public PanelPage() => InitializeComponent();

protected override void OnAppearing()
{
    base.OnAppearing();
    visitas++;
    // Solo LEER el estado compartido; nada de sembrar datos aquí.
    Resumen.Text = $"Visitas: {visitas} · ${m.n}s: {Datos.${m.n}s.Count}";
}`;
    const crit = [
      has("protected override void OnAppearing()", tok("protected override void OnAppearing()")),
      has("base.OnAppearing();", tok("base.OnAppearing();")),
      has(`Muestra Datos.${m.n}s.Count`, tok(`Datos.${m.n}s.Count`)),
      not("No añade datos al aparecer", /\.Add\(/)
    ];
    if (reloj) {
      crit.push(has("Dispatcher.CreateTimer() en el constructor", tok("Dispatcher.CreateTimer()")));
      crit.push(count("Una sola suscripción a Tick", /\.Tick\s*\+=/, 1));
      crit.push(has("Start en OnAppearing", /OnAppearing\(\)[\s\S]*\.Start\(\)/));
      crit.push(has("Stop en OnDisappearing", /OnDisappearing\(\)[\s\S]*\.Stop\(\)/));
    } else {
      crit.push(has("Contador visitas++", /visitas\s*\+\+|\+\+\s*visitas/));
    }
    return {
      titulo: "Ciclo de vida de una página", tema: "Estados", lang: "cs",
      enunciado: reloj
        ? `<code>PanelPage</code> muestra en <code>Resumen</code> el número de ${m.col} (<code>Datos.${m.n}s</code>) cada vez que aparece, y un reloj en <code>Hora</code> que funciona <b>solo mientras la página está visible</b>. Crea un único temporizador con <code>Dispatcher.CreateTimer()</code> en el constructor; arráncalo y páralo en los métodos del ciclo de vida.`
        : `<code>PanelPage</code> muestra en <code>Resumen</code> cuántas veces ha aparecido y cuántos ${m.col} hay (<code>Datos.${m.n}s</code>), actualizado al volver desde otras páginas.`,
      solucion: sol, criterios: crit
    };
  };

  const META = {
    grid: "Estructura", manejador: "Eventos y datos", observable: "Listas", plantilla: "Listas", seleccion: "Listas", sustituir: "Listas",
    estilos: "Estilos", linq: "Consultas", linea: "Persistencia", json: "Persistencia", rango: "Consultas",
    flyout: "Navegación y menús", tabbar: "Navegación y menús", flyouttabs: "Navegación y menús", toolbar: "Navegación y menús", menubar: "Navegación y menús", rutas: "Navegación y menús",
    estados: "Estados", ciclo: "Estados"
  };
  const TITULOS = {
    grid: "Layout con Grid", manejador: "Manejador de formulario", observable: "Colección observable", plantilla: "Plantilla de fila", seleccion: "Selección → formulario",
    sustituir: "Modificar sustituyendo", estilos: "Estilos", linq: "Consulta LINQ", linea: "Línea ↔ objeto", json: "JSON ida y vuelta", rango: "Rango y medias",
    flyout: "Shell con Flyout", tabbar: "Shell con TabBar", flyouttabs: "Flyout con pestañas", toolbar: "ToolbarItems", menubar: "MenuBar de escritorio", rutas: "Rutas y navegación",
    estados: "Estados de un botón", ciclo: "Ciclo de vida"
  };
  const comprobar = (drill, codigo) => drill.criterios.map((k) => ({ txt: k.txt, ok: !!k.f(codigo) }));
  return { G, META, TITULOS, generar: (id) => G[id](), comprobar };
})();
