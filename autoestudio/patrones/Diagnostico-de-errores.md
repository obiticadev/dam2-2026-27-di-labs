# Diagnóstico: busca la conexión que falta

[Planning](../README.md) · [Patrones](Datos-eventos-binding.md).

| Síntoma | Mira primero | No lo arregles haciendo… |
|---|---|---|
| No aparecen filas | Count de origen e ItemsSource | Crear Labels manualmente |
| Hay filas, pero texto vacío | Nombre exacto del Binding, propiedad pública, contexto de la fila | BindingContext=this en cada control |
| Add no se refleja | ObservableCollection y misma instancia conectada | Reasignar colecciones sin entender cuál usa la UI |
| Cambia el objeto, no el texto | Notificación de propiedad o sustitución | Pensar que ObservableCollection observa todas las propiedades |
| Modificar duplica | Add en lugar de reemplazo | Borrar el duplicado a posteriori |
| Tras limpiar modificas otro cliente | Campo seleccionado no reseteado | Limpiar únicamente los Entry |
| Filtrar deja sin datos definitivos | Has alterado el origen, no una lista de consulta | Volver a leer el archivo en cada tecla |
| VIP sin ciudad da cero resultados | SelectedItem null y valores por defecto | Culpar a CollectionView |
| Cambias de página y no ves el alta | Instancias diferentes o consulta no refrescada | Crear otro servicio en cada constructor |
| Tras reiniciar vuelven borrados | No guardaste o impediste guardar el vacío | Ocultar las filas al iniciar |
| Cada carga duplica | Add sobre la colección anterior sin reemplazar | Borrar solo en la vista |
| JSON inválido acaba en datos vacíos guardados | Captura que convierte cualquier error en new List | Confirmar éxito tras un catch genérico |
| Borrar no encuentra el registro | Instancia de otra deserialización | Comparar solo el texto de la nota |
| Average lanza excepción | Lista filtrada vacía | Inventar una media cero sin indicar Sin datos |
| Barra parece siempre llena | Escala sin normalizar | Cambiar el tamaño de la barra |
| ValueChanged da null en el constructor | Evento durante InitializeComponent | Duplicar suscripción después |
| Error StaticResource | Clase/recurso definido y clave exacta | Cambiar rutas Shell |
| Ruta no existe | Jerarquía Shell frente a detalle registrado | Usar rutas de archivos .xaml |
| Reloj/evento se ejecuta dos veces | Suscripción duplicada o Start duplicado | Añadir más retrasos |
| No compila ni plantilla vacía | SDK/workload/restauración | Reescribir todos los namespaces |

## Secuencia de depuración de un evento

1. Pon un breakpoint en la primera línea: ¿se ejecuta al pulsar?
2. Inspecciona la entrada: ¿qué valor y qué tipo tiene?
3. Avanza hasta la validación: ¿sales por un return?
4. Inspecciona el objeto construido y el Count de la colección.
5. Inspecciona la colección asignada a ItemsSource: ¿es la misma?
6. Si guardas, comprueba ruta y contenido, no solo el mensaje.

## Qué excepciones distinguir

- `JsonException`: sintaxis/forma JSON incompatible.
- `InvalidDataException`: el formato pudo leerse, pero el dato incumple el contrato; **se captura explícitamente**, no se presupone que sea IOException.
- `IOException` / `UnauthorizedAccessException`: problemas de archivo/acceso.
- `ArgumentException`: por ejemplo, rango invertido.

Un mensaje útil nombra el problema y la recuperación. «Error» sin más no te ayuda a localizar la conexión que falta. No muestres «Guardado» en un finally: finally ocurre tanto en éxito como en fallo.

**Pregunta:** ¿por qué primero cargar en una variable temporal y después vaciar la colección?
<details><summary>Respuesta</summary>Si vacías antes y la lectura falla, pierdes lo que tenías visible aunque el archivo no se haya cargado. Primero obtén y valida un resultado completo; después aplícalo.</details>
