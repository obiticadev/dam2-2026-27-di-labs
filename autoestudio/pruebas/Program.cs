using System.Text.Json;
using Autoestudio.Datos;
using Autoestudio.Lab;
using Autoestudio.Integrador;

int comprobaciones = 0;
void Comprobar(bool condicion, string nombre)
{
    if (!condicion) throw new Exception($"FALLO: {nombre}");
    comprobaciones++;
    Console.WriteLine($"OK · {nombre}");
}
async Task Rechaza(Func<Task> accion, string nombre)
{
    bool rechazado = false;
    try { await accion(); }
    catch (Exception ex) when (ex is IOException or InvalidDataException or JsonException or InvalidOperationException or ArgumentException)
    { rechazado = true; }
    Comprobar(rechazado, nombre);
}

// Solo se crean archivos en un directorio temporal exclusivo de esta ejecución.
string carpeta = Path.Combine(Path.GetTempPath(), "dam2-autoestudio-" + Guid.NewGuid().ToString("N"));
Directory.CreateDirectory(carpeta);
try
{
    var ana = new Cliente { Nombre = "Ana", Apellidos = "Ruiz", Ciudad = "Madrid", Correo = "ana@ejemplo.test", Vip = true };
    var luis = new Cliente { Nombre = "Luis", Apellidos = "Gil", Ciudad = "Alcalá", Correo = "luis@ejemplo.test" };
    var eva = new Cliente { Nombre = "Eva", Apellidos = "Ruiz", Ciudad = "Madrid", Correo = "eva@ejemplo.test" };
    var clientes = new List<Cliente> { ana, luis, eva };

    Comprobar(Consultas.Filtrar(clientes, "", "Todas", "Todos").Count == 3, "filtros iniciales no ocultan clientes");
    Comprobar(Consultas.Filtrar(clientes, " RUIZ ", "Madrid", "VIP").Single().Id == ana.Id, "búsqueda, ciudad y VIP combinados");
    Comprobar(Consultas.Filtrar(clientes, "", "Todas", "Todos")[0].Id == luis.Id, "orden por apellidos");
    Comprobar(Consultas.Filtrar(clientes, "", "Todas", "No VIP").Count == 2, "filtro No VIP");
    Comprobar(clientes.Count == 3, "filtrar no modifica el origen");

    string texto = Path.Combine(carpeta, "clientes.txt");
    Comprobar(ArchivoTexto.Cargar(texto).Clientes.Count == 0, "texto inexistente da colección vacía");
    ArchivoTexto.Guardar(texto, clientes);
    Comprobar(ArchivoTexto.Cargar(texto).Clientes[1].Ciudad == "Alcalá", "texto conserva Unicode y campos");
    File.AppendAllLines(texto, new[] { "malformada", "X#Y#Z#x@ejemplo.test##no-bool", "A#B#C#ANA@ejemplo.test##True" });
    var cargaTexto = ArchivoTexto.Cargar(texto);
    Comprobar(cargaTexto.Clientes.Count == 3 && cargaTexto.Omitidas == 3, "líneas inválidas y duplicadas se cuentan");
    string anterior = File.ReadAllText(texto);
    await Rechaza(() => { ArchivoTexto.Guardar(texto, new[] { new Cliente { Nombre = "Con#separador" } }); return Task.CompletedTask; }, "rechaza separador dentro del campo");
    Comprobar(File.ReadAllText(texto) == anterior, "validación falla antes de escribir texto");
    ArchivoTexto.Guardar(texto, new List<Cliente>());
    Comprobar(ArchivoTexto.Cargar(texto).Clientes.Count == 0, "guardar vacío elimina clientes persistidos");

    var registros = new List<RegistroDiario>
    {
        new() { ClienteId = ana.Id, Fecha = new DateTime(2026, 11, 25, 23, 59, 0), Nota = "A # salto\ntexto", Actividad = 4, Energia = 2 },
        new() { ClienteId = ana.Id, Fecha = new DateTime(2026, 11, 26), Nota = "B", Actividad = 8, Energia = 4 }
    };
    var rango = Consultas.EnRango(registros, new DateTime(2026, 11, 25), new DateTime(2026, 11, 26));
    Comprobar(rango.Count == 2, "rango incluye fechas límite aunque haya hora");
    Comprobar(rango.Average(r => r.Actividad) == 6 && rango.Average(r => r.Energia) == 3, "medias conocidas 6 y 3");
    Comprobar(rango.Average(r => r.Actividad) / 10.0 == 0.6, "normalización de progreso");
    await Rechaza(() => { Consultas.EnRango(registros, DateTime.Today, DateTime.Today.AddDays(-1)); return Task.CompletedTask; }, "rechaza rango invertido");
    string json = Path.Combine(carpeta, "registros.json");
    await ArchivoJson.GuardarAsync(json, registros);
    var recuperados = await ArchivoJson.CargarAsync(json);
    Comprobar(recuperados[0].Id == registros[0].Id && recuperados[0].Nota == registros[0].Nota, "JSON conserva identidad, separadores y saltos");
    Comprobar(!ReferenceEquals(recuperados[0], registros[0]), "deserializar crea objetos nuevos");
    Comprobar(!recuperados.Remove(registros[0]), "Remove no encuentra una referencia de otra deserialización");
    Comprobar(recuperados.RemoveAll(r => r.Id == registros[0].Id) == 1, "borrar por Id sí localiza el registro");
    await Rechaza(() => { ArchivoJson.Deserializar("null"); return Task.CompletedTask; }, "rechaza null como lista JSON");
    await Rechaza(() => { ArchivoJson.Deserializar("["); return Task.CompletedTask; }, "rechaza JSON truncado");
    await Rechaza(() => { ArchivoJson.Deserializar("[{\"Actividad\":11}]"); return Task.CompletedTask; }, "rechaza registro fuera de rango");
    await ArchivoJson.GuardarAsync(json, new());
    Comprobar((await ArchivoJson.CargarAsync(json)).Count == 0, "JSON persiste lista vacía");

    string ruta = Path.Combine(carpeta, "atencion.json");
    var almacen = new Almacen(ruta);
    await Rechaza(() => almacen.GuardarAsync(new()), "integrador bloquea guardado antes de cargar");
    await almacen.CargarAsync();
    Comprobar(almacen.Preparado && almacen.Clientes.Count == 0, "primer inicio sin archivo");
    var propuesta = almacen.Propuesta(); propuesta.Clientes.Add(ana); propuesta.Registros.AddRange(registros);
    await almacen.GuardarAsync(propuesta);
    var reinicio = new Almacen(ruta); await reinicio.CargarAsync();
    Comprobar(reinicio.Clientes.Single().Id == ana.Id && reinicio.Registros.Count == 2, "integrador recupera ambas listas y relación");
    var invalida = reinicio.Propuesta(); invalida.Clientes.Clear();
    await Rechaza(() => reinicio.GuardarAsync(invalida), "impide cliente ausente con registros asociados");
    Comprobar(reinicio.Clientes.Count == 1, "validación fallida conserva memoria");
    var duplicada = reinicio.Propuesta(); duplicada.Clientes.Add(new Cliente { Nombre = "Otra", Apellidos = "Persona", Correo = "ANA@ejemplo.test" });
    await Rechaza(() => reinicio.GuardarAsync(duplicada), "correo único sin distinguir mayúsculas");
    File.WriteAllText(ruta, "{");
    await Rechaza(() => reinicio.CargarAsync(), "carga corrupta se rechaza");
    Comprobar(!reinicio.Preparado && reinicio.Clientes.Count == 1, "carga corrupta bloquea guardado y conserva memoria");
    await Rechaza(() => reinicio.GuardarAsync(new()), "no sustituye JSON corrupto por vacío");
    Comprobar(File.ReadAllText(ruta) == "{", "archivo corrupto intacto");
    File.WriteAllText(ruta, "{}");
    await Rechaza(() => reinicio.CargarAsync(), "documento sin listas no se acepta como vacío válido");
    File.WriteAllText(ruta, "{\"Clientes\":[],\"Registros\":[]}");
    await reinicio.CargarAsync(); await reinicio.GuardarAsync(new());
    Comprobar(reinicio.Preparado && reinicio.Registros.Count == 0, "archivo corregido desbloquea carga y guardado");

    // Fallo de escritura simulado sin tocar archivos del usuario: directorio padre inexistente.
    var sinCarpeta = new Almacen(Path.Combine(carpeta, "no-creada", "atencion.json"));
    await sinCarpeta.CargarAsync();
    await Rechaza(() => sinCarpeta.GuardarAsync(new Documento { Clientes = new() { ana } }), "fallo de escritura se propaga");
    Comprobar(sinCarpeta.Clientes.Count == 0, "escritura fallida no confirma cambio en memoria");

    Console.WriteLine($"\n{comprobaciones} comprobaciones correctas. No se han probado controles MAUI ni Preferences.");
}
finally
{
    // Solo la carpeta temporal creada arriba, nunca un directorio proporcionado por el usuario.
    foreach (string archivo in Directory.EnumerateFiles(carpeta)) File.Delete(archivo);
    Directory.Delete(carpeta);
}
