# Proyecto integrador · Diario de atención de una tienda

**95 minutos de construcción + 15 de pruebas** (planificación de la [guía](../guia/index.html)). [Planning general](../README.md).

## Qué debes entregar a ti mismo

Una app con clientes y registros de atención, navegación Flyout y almacenamiento JSON. Usarás las habilidades de Tienda y Bienestar, pero no copiarás ninguna aplicación completa.

Abre `Autoestudio.Inicio.sln` y establece Integrador como inicio. La UI y los modelos están proporcionados. Completa los cinco archivos C# de `inicio/`. Puedes mirar tus ejercicios anteriores; evita abrir la solución del integrador antes de intentar cada etapa.

## Contrato de datos

- Cliente: Id estable, nombre, apellidos, ciudad, correo único y VIP.
- RegistroDiario: Id estable, ClienteId, fecha, nota, actividad 0–10 y energía 1–5.
- Documento JSON: listas Clientes y Registros juntas, para conservar sus relaciones.
- No se permite borrar un cliente con registros asociados. Se avisa y se pide borrar antes esos registros.
- El cambio de nombre/correo no cambia el Id. El historial presenta el nombre actual del cliente.

Los modelos están en [`soporte/Modelos.cs`](../soporte/Modelos.cs). JsonRequired en las dos listas impide confundir `{}` con un documento vacío válido.

## Pantallas y requisitos

### Inicio

Carga automática una vez por sesión válida, resumen de cantidades y ruta real. Botones para ir a Clientes y Registro mediante rutas Shell. Al volver, el resumen se actualiza sin duplicar ni resembrar datos.

### Clientes

CollectionView con Label/Span, formulario, alta, selección, modificación y borrado. Correo obligatorio y único sin distinguir mayúsculas; nombre y apellidos obligatorios. Botones de modificar/borrar deshabilitados sin selección. Modificar conserva el Id.

### Registro

Picker de clientes; fecha; nota obligatoria; Slider actividad, ProgressBar normalizado y Stepper energía. Guardar deshabilitado si no hay clientes. El registro se asocia al objeto seleccionado mediante su Id, no mediante su posición en el Picker.

### Historial y estadísticas

Búsqueda por nota o nombre del cliente; rango inclusivo; Todos/VIP/No VIP; orden descendente; medias de los registros visibles; dos barras normalizadas. Lista vacía y rango inválido explícitos. Borrado confirmado del registro seleccionado por Id.

## Etapas con límite

| Minutos | Etapa | Archivos / resultado mínimo |
|---|---|---|
| 0–15 | Ubicar modelos y servicio; conectar la lista | Almacen.cs, ClientesPage.xaml.cs: una sola colección compartida |
| 15–40 | Clientes | Leer, validar, alta/selección/modificación/borrado en memoria; preparar propuesta |
| 40–60 | Registro | RegistroPage.xaml.cs: recoger valores y construir objeto relacionado |
| 60–80 | Persistencia y navegación | Almacen.cs e InicioPage.xaml.cs: completar carga/guardado; conectar las operaciones anteriores al guardado real |
| 80–95 | Consulta y feedback | HistorialPage.xaml.cs: filtro, medias, borrado; probar los estados de botones ya preparados |

### Cómo arrancar cada etapa

Ninguna etapa es nueva: cada una repite un patrón que ya escribiste. Antes de empezar, abre **tu** ejercicio equivalente, no la solución del integrador.

| Etapa | Reutiliza | Ejemplo hermano | Primera línea |
|---|---|---|---|
| Conectar la lista | E2 | [Estantería](../ejemplos/E2-estanteria.md) | `Lista.ItemsSource = …;` con la colección compartida de `Almacen` |
| Clientes | E1 + E3 | [Catálogo editable](../ejemplos/E3-catalogo-crud.md) | `seleccionado = e.CurrentSelection.FirstOrDefault() as Cliente;` |
| Registro | E8 | [Diario de lectura](../ejemplos/E8-diario-lectura.md) | `if (ClienteElegido.SelectedItem is not Cliente cliente) return;` |
| Persistencia y navegación | E7 + E9 | [Lecturas en JSON](../ejemplos/E7-lecturas-json.md) · [Navegación](../ejemplos/E9-navegacion-estados.md) | `string temporal = ruta + ".tmp";` |
| Consulta y feedback | E5 + E8 | [Buscador](../ejemplos/E5-buscador.md) | `var visibles = new List<RegistroDiario>();` |

Los nombres de controles exactos están en `vistas/`. Léelos antes de escribir: son tu respuesta a «¿qué leo?».

La propuesta de cambios está preparada como API para no tener que inventar un patrón transaccional. En la etapa de clientes puedes comenzar construyendo la propuesta y, al completar persistencia, conectarla a GuardarAsync; no declares la etapa terminada como persistente antes de probar disco.

## Infraestructura que no debes reconstruir

- `comun/Sesion.cs`: instancia única de Almacen, asegura carga y evita operaciones simultáneas desde la UI; presenta errores en el label que le pases.
- `comun/AppShell.xaml`: cuatro rutas principales.
- `vistas/`: layouts, bindings, estilos local/global, estado Selected y estados del botón de guardar.
- `soporte/Rutas.cs`: carpeta exclusiva de esta aplicación.

Ejemplo parcial del uso de la infraestructura:

```csharp
private async void Anadir(object sender, EventArgs e)
{
    await Sesion.EjecutarAsync(Estado, async () =>
    {
        var propuesta = Sesion.Almacen.Propuesta();
        // Aquí crea/valida y añade un Cliente a propuesta.Clientes.
        await Sesion.Almacen.GuardarAsync(propuesta);
        Estado.Text = "Cliente añadido y guardado.";
    });
}
```

**Propuesta copia las listas, no clona todos los objetos.** Para editar, crea un objeto nuevo con el mismo Id y sustituye la posición. No cambies una propiedad de un objeto compartido antes de guardar: si falla la escritura, ese cambio ya habría escapado a la memoria original.

## Reglas del almacén

1. Archivo ausente es un primer inicio válido y vacío.
2. JSON dañado no se convierte en un guardado vacío. Conserva el archivo, presenta el error y bloquea guardar hasta una carga válida.
3. Leer/deserializar/validar antes de reemplazar memoria.
4. Validar propuesta, escribir temporal y reemplazar archivo; solo después aplicar a las colecciones observables.
5. Guardar también un documento con ambas listas vacías.
6. Nunca confirmar éxito antes del await de escritura.

Es una app didáctica monousuario; no resuelve edición concurrente por varios procesos ni usa el temporal como backup permanente.

## Pistas y solución

<details><summary>Pista 1 · Identifica qué patrón se repite</summary>

Clientes reutiliza E2/E3; Registro reutiliza E1/E8; Almacen reutiliza E7; Historial reutiliza E5/E8; navegación reutiliza E9.
</details>
<details><summary>Pista 2 · Unir registro con cliente</summary>

```csharp
var clientesPorId = Sesion.Almacen.Clientes.ToDictionary(c => c.Id);
// Dentro del recorrido de registros:
Cliente cliente = clientesPorId[registro.ClienteId];
```

Almacén debe haber validado antes que todos los ClienteId existen. Presenta una fila con nombre, nota, fecha y valores; conserva Id para borrar.
</details>
<details><summary>Pista 3 · Recorrido de la solución</summary>

- [Almacen.cs](solucion/Almacen.cs): carga, validación y escritura antes de aplicar.
- [ClientesPage.xaml.cs](solucion/ClientesPage.xaml.cs): propuesta con sustitución.
- [RegistroPage.xaml.cs](solucion/RegistroPage.xaml.cs): selección y construcción de registro.
- [HistorialPage.xaml.cs](solucion/HistorialPage.xaml.cs): proyección Fila, filtros, medias e identidad.
- [InicioPage.xaml.cs](solucion/InicioPage.xaml.cs): carga y navegación.

No se declara «probado visualmente» por estar presente la solución: consulta [verificación](../VERIFICACION.md).
</details>

## Acabado

Haz [las pruebas](PRUEBAS.md) antes de decorar. Si quedan minutos, reconstruye una conexión sin mirar. No añadas autenticación, SQLite, red, MVVM completo ni animaciones dentro de este bloque.
