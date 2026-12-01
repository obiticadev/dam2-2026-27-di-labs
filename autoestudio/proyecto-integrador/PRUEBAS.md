# Pruebas del integrador · 15 minutos

[Enunciado](ENUNCIADO.md) · [Planning](../README.md).

Usa solo datos ficticios. Las operaciones de la solución guardan automáticamente; la inicial no lo hará hasta implementar los TODO. Si ya hay datos, conserva una copia del archivo mostrado en Inicio y usa una sesión de prueba controlada.

## Minutos 0–4 · Clientes

| Acción | Resultado esperado |
|---|---|
| Sin clientes, entrar en Registro | Guardar deshabilitado y explicación |
| Crear Ana Ruiz, Madrid, ana@ejemplo.test, VIP | Aparece en la lista y se guarda |
| Crear Luis Gil, Alcalá, luis@ejemplo.test, no VIP | Dos clientes |
| Intentar otro cliente con ANA@ejemplo.test | Rechazo, dos clientes, archivo válido |
| Seleccionar a Ana, cambiar ciudad y modificar | Misma identidad y cantidad |
| Limpiar | Campos y selección vacíos; modificar/borrar deshabilitados |

## Minutos 4–8 · Registros y estadísticas

1. Crea para Ana un registro de hoy con nota `Muestra A`, actividad **4**, energía **2**.
2. Crea otro para Ana, misma fecha, nota `Muestra B`, actividad **8**, energía **4**.
3. En Historial selecciona hoy–hoy: dos resultados; actividad media **6**, energía **3**; ambas barras **0,6**.
4. Busca `Muestra A`: un resultado; actividad media **4** y energía **2**.
5. Borra la búsqueda: recuperas dos. Selecciona No VIP: cero; Todos: dos.
6. Desde posterior a Hasta: mensaje de rango inválido, barras cero. Restablece hoy–hoy.

Las medias se calculan sobre los resultados visibles, incluidos texto y filtro VIP; no sobre todo el archivo a espaldas del usuario.

## Minutos 8–12 · Borrado y recuperación

1. Intentar borrar Ana: impedido porque tiene registros.
2. Seleccionar Muestra A, pulsar borrar y cancelar: siguen dos.
3. Confirmar borrado de Muestra A: queda una.
4. Cerrar y abrir: dos clientes y un registro; el borrado no vuelve.
5. Borrar el registro restante, borrar ambos clientes y reiniciar: vacío persistente, sin resiembra.

## Minutos 12–15 · Fallos y estados

1. Comprueba el hover y pulsación en Guardar atención y el fondo de fila Selected. No confundas esos estados.
2. Comprueba la navegación por teclado y que el foco se ve.
3. Cierra la app y conserva una copia de `atencion.json`. Sustituye el contenido de ese archivo de prueba por `{`.
4. Abre: error visible; no se sustituye el archivo por un documento vacío. Intentar operar no lo debe borrar.
5. Cierra, restaura la copia y vuelve a abrir: carga válida y operaciones habilitadas.

El fallo de escritura se prueba automáticamente en el proyecto de consola utilizando un directorio temporal inexistente. No cambies permisos de carpetas personales para simularlo.

## Qué valida el proyecto de consola

`dotnet run --project ../pruebas/PruebasLogica.csproj` desde esta carpeta. Prueba los archivos reales de lógica de la solución, no una traducción en otro lenguaje. No sustituye estas pruebas de botones, bindings, rutas y estados MAUI.
