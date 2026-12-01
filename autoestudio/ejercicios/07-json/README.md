# E7 · JSON no es un lugar donde guardar

**35 min: 8 entender, 17 construir, 7 comprobar, 3 repetir.** Teoría, pistas y taller en la [guía interactiva](../../guia/index.html) (bloque E7). [Planning](../../README.md).

## Resultado

La misma lista de registros se puede representar como JSON y guardar en archivo o, como variante pequeña, en Preferences. Ambos destinos son independientes: guardar uno no actualiza el otro.

Trabaja en [`JsonPage.xaml.cs`](../../laboratorio/inicio/JsonPage.xaml.cs) y `ArchivoJson` de [`Logica.cs`](../../laboratorio/inicio/Logica.cs). Usa `DatosLab.Registros`. La vista ya tiene botones, un editor de lectura y una etiqueta para la ruta.

## Datos de partida sin depender de E8

Muestra la ruta `Path.Combine(Rutas.Datos, "registros-lab.json")`, ejecuta y cierra. Copia [registros-validos.json](../../muestras/registros-validos.json) a esa ruta. Vuelve a abrir y pulsa Cargar archivo cuando hayas implementado la carga. **La muestra usa 25 y 26 de noviembre de 2026**: en E8 tendrás que seleccionar esas fechas para consultarla.

Alternativa más rápida durante la construcción: añade temporalmente dos objetos a `DatosLab.Registros` desde el constructor, solo si `Count == 0`; retira esa siembra al comprobar reinicios. No mezcles una siembra permanente con una carga persistente.

## Arranque en 2 minutos

Antes de escribir código, contesta las [cuatro preguntas](../../patrones/Como-arrancar.md):

| Pregunta | En este ejercicio |
|---|---|
| ¿Qué lo dispara? | Clic en los cuatro botones (archivo y Preferences) |
| ¿Qué leo? | `DatosLab.Registros` o el texto JSON guardado |
| ¿Qué produzco? | Un `string` JSON o una `List<RegistroDiario>` validada |
| ¿Dónde lo dejo? | El archivo (pasando por un `.tmp`), `Preferences` o `DatosLab.Registros` |

**Tu primera línea:** `string json = JsonSerializer.Serialize(registros);`

**Ejemplo hermano:** [E7 lecturas json](../../ejemplos/E7-lecturas-json.md): el mismo patrón resuelto con libros. Léelo, ciérralo y escribe tu versión. El archivo de inicio ya trae los pasos numerados en comentarios.

## Construcción

1. Implementa `Serializar`: lista → `JsonSerializer.Serialize` con `WriteIndented`.
2. Implementa `Deserializar`: string → `List<RegistroDiario>`; rechaza JSON `null` y valores fuera de rango.
3. Implementa archivo: escribir en `ruta + ".tmp"` y reemplazar el destino después de completar la escritura. Un temporal no es una copia de seguridad permanente.
4. Implementa carga: archivo ausente → lista vacía; archivo inválido → error, sin convertirlo silenciosamente en lista vacía.
5. Después de cargar correctamente, Clear/Add sobre la colección compartida y muestra el JSON en el editor.
6. Implementa la variante Preferences con una clave exclusiva de esta aplicación. Puedes usar `$"autoestudio.registros.{typeof(App).Assembly.GetName().Name}"`.
7. Usa `async void` solo en manejadores de eventos; los métodos de archivo devuelven Task y se esperan con await.
8. Tras una carga fallida, bloquea el guardado de ese destino hasta corregir y volver a cargar. Conserva una copia del archivo dañado antes de repararlo.

## Pistas graduadas

<details><summary>1 · Formato frente a soporte</summary>

```text
List<RegistroDiario> ↔ JSON (string)
                         ├─ File.WriteAllTextAsync / ReadAllTextAsync
                         └─ Preferences.Set / Get
```

Preferences guarda una cadena; no sabe reconstruir tus objetos por sí mismo.
</details>
<details><summary>2 · Núcleo de serialización</summary>

```csharp
string json = JsonSerializer.Serialize(registros);
var lista = JsonSerializer.Deserialize<List<RegistroDiario>>(json)
    ?? throw new InvalidDataException("Se esperaba una lista JSON.");
```

`?? new()` es cómodo en algunos contextos, pero aquí distinguir null de una lista vacía válida evita ocultar daños.
</details>
<details><summary>3 · Destino Preferences</summary>

```csharp
Preferences.Set(clave, ArchivoJson.Serializar(DatosLab.Registros.ToList()));
string json = Preferences.Get(clave, "[]");
var registros = ArchivoJson.Deserializar(json);
```

Solo muestras pequeñas: la solución impone un límite conservador de 4000 bytes UTF-8. No lo confundas con el límite universal de todas las plataformas. Soluciones: [página](../../laboratorio/solucion/JsonPage.xaml.cs) y [serialización/archivo](../../laboratorio/solucion/Logica.cs).
</details>

## Pruebas

- Cargar archivo ausente → cero registros, sin error no controlado.
- Cargar muestra → dos registros y JSON legible.
- Guardar y volver a cargar → mismos Id y valores, aunque sean objetos nuevos.
- Guardar cero registros → archivo con `[]`.
- Archivo con `[` → error, memoria intacta, guardado bloqueado. Corrígelo y carga para desbloquear.
- Guardar Preferences, alterar la lista en memoria y cargar Preferences → recuperas su copia, no la del archivo.
- La nota con `#` y salto de línea se conserva en JSON; no se aplica la restricción del texto delimitado.

## Repetición

Sin mirar, escribe serializar/guardar y leer/deserializar. Variante: eliminar solo la clave de esta práctica con `Preferences.Remove(clave)`; no uses Clear global.

**Pregunta:** ¿puedes comprobar el guardado mirando solo el label de éxito?
<details><summary>Respuesta</summary>No. Cierra, vuelve a abrir y carga desde el destino elegido. Solo así compruebas que no estabas viendo únicamente la colección que seguía en memoria.</details>
