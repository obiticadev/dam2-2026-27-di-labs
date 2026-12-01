# E6 · Del objeto al archivo y de vuelta

**40 min: 8 entender, 22 construir, 7 comprobar, 3 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E6). [Planning](../../README.md).

## Resultado

Guardar los clientes de E3, cerrar, abrir y pulsar Cargar para recuperarlos. También funciona cuando no queda ninguno. Se informa cuántas líneas inválidas se omiten.

Completa [`TextoPage.xaml.cs`](../../laboratorio/inicio/TextoPage.xaml.cs) y `ArchivoTexto` en [`Logica.cs`](../../laboratorio/inicio/Logica.cs).

## Contrato del formato

Seis campos por línea, como en la actividad 4:

```text
Nombre#Apellidos#Ciudad#Correo#Comentarios#True/False
Ana#Ruiz#Madrid#ana@ejemplo.test##True
```

Comentarios vacío sigue siendo un campo. No se permite `#`, `\r` ni `\n` dentro de campos. Este formato docente **no es un CSV con escapado**. El Id del cliente se genera de nuevo al cargar texto; no uses este formato para las relaciones del integrador, que se guardan en JSON.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | Clic en Guardar o en Cargar |
| ¿Qué leo? | Guardar: `DatosLab.Clientes`. Cargar: las líneas del archivo |
| ¿Qué produzco? | Guardar: una línea `#` por cliente. Cargar: una lista temporal más el número de líneas omitidas |
| ¿Dónde lo dejo? | Guardar: el archivo. Cargar: `DatosLab.Clientes` (`Clear` + `Add`, solo si la lectura fue bien) |

**Tu primera línea:** `var lineas = new List<string>();`

**Ejemplo hermano:** [E6 catalogo texto](../../ejemplos/E6-catalogo-texto.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. Construye la ruta: `Path.Combine(Rutas.Datos, "clientes-lab.txt")`. Rutas.Datos ya crea una subcarpeta aislada dentro de AppData.
2. Guardar: recorre clientes → comprueba caracteres → crea todas las líneas → `File.WriteAllLines`.
3. No rechaces `Count == 0`: un archivo vacío es la representación correcta de cero clientes.
4. Cargar: si no existe, devuelve una lista vacía. Si existe, lee línea a línea con `ReadAllLines` y separa con `Split('#')`.
5. Comprueba `Length == 6` antes de indexar y `bool.TryParse` antes de crear el objeto.
6. Omite y cuenta filas inválidas: obligatorios vacíos, booleano inválido, correo duplicado.
7. Solo después de leer correctamente reemplaza el contenido de la colección compartida.
8. Confirma la sustitución en memoria al cargar y la sobrescritura al guardar. Muestra errores reales de I/O, no un éxito incondicional.

## Pistas graduadas

<details><summary>1 · Dos recorridos inversos</summary>Guardar: Cliente → string. Cargar: string → string[] → Cliente. La lista visible no sabe nada del archivo; actualiza su colección después de cargar.</details>
<details><summary>2 · Descomponer una línea</summary>

```csharp
string[] campos = linea.Split('#');
if (campos.Length != 6 || !bool.TryParse(campos[5], out bool vip))
{
    omitidas++;
    continue;
}
```

Después valida obligatorios y duplicados. No uses `bool.Parse` con datos de un archivo que puede estar mal.
</details>
<details><summary>3 · Aplicar sin duplicar</summary>

```csharp
var carga = ArchivoTexto.Cargar(ruta); // Puede fallar; aún no hemos borrado nada.
DatosLab.Clientes.Clear();
foreach (var cliente in carga.Clientes) DatosLab.Clientes.Add(cliente);
```

Soluciones: [eventos](../../laboratorio/solucion/TextoPage.xaml.cs) y [archivo](../../laboratorio/solucion/Logica.cs).
</details>

## Pruebas

1. Sin archivo: carga vacía, sin excepción no controlada.
2. Guarda dos clientes; cierra; abre; en E6 pulsa Cargar: recuperas dos, no cinco.
3. Modifica uno, guarda y repite el reinicio.
4. Borra todos en E3, guarda, reinicia y carga: no reaparecen.
5. Con la app cerrada, copia [clientes-mixtos.txt](../../muestras/clientes-mixtos.txt) al archivo indicado. Carga: dos válidos y tres omitidos. Conserva el original antes de probar datos malformados.
6. Introduce `#` en un nombre: el guardado se rechaza antes de escribir.
7. Si la carga omitió filas, revisa el archivo antes de aceptar sobrescribir: omitir no es reparar.

## Repetición

Sin mirar, escribe la transformación de una línea válida a un Cliente. Explica por qué `AppendAllText` en cada guardado duplicaría registros y por qué un recurso incluido en el paquete no es la ubicación para datos editables.

**Pregunta:** ¿File.Exists garantiza que la lectura posterior funcionará?
<details><summary>Respuesta</summary>No. El archivo puede cambiar o no ser accesible después de la comprobación. Sigue siendo necesario tratar IOException/UnauthorizedAccessException y conservar la memoria cuando falle.</details>
