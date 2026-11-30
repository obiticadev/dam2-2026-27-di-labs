# Actividad 4 — Aplicación de Gestión de Tienda (TienDaApp)

Tarea del aula de Desarrollo de Interfaces (id 220353). Apertura: 4 de noviembre de 2026 · Cierre: 15 de noviembre de 2026.
Adjuntos: enunciado PDF (9 páginas), `datosClientes.txt` y `toolbaritems.png`. Material de apoyo del aula: «Manual Completo: Aplicación de Gestión de Tienda (TienDaApp)» y «Controles y directivas de TiendaApp».

## Enunciado (resumen fiel del PDF)

Aplicación de escritorio .NET MAUI para gestionar los clientes de una tienda: lee los datos iniciales de `datosClientes.txt` (campos separados por `#`), permite altas, bajas y modificaciones y guarda los cambios en el archivo. Logo, nombre y colores son personales. El campo VIP se guarda como `True`/`False`, pero se recomienda mostrar «Sí»/«No» con un `IValueConverter`.

1. **Bienvenida**: logo, nombre de la tienda y reloj en tiempo real abajo a la izquierda. Al arrancar se cargan los clientes en memoria.
2. **Altas**: `ToolbarItems` (Añadir, Modificar, Borrar, Limpiar), `CollectionView` de clientes a la izquierda, formulario con `Entry` y `CheckBox`/`Switch` VIP a la derecha, y un botón Guardar. Validaciones: campos vacíos, duplicados (el correo es la clave), borrar sin selección y confirmación de borrado, con `DisplayAlert`.
3. **Consulta en lista**: `CollectionView` con todos los campos, ordenada por apellidos y nombre; dos `Picker` con su `Label`: ciudad (solo ciudades con clientes) y tipo (Todos, VIP, No VIP).
4. **Consulta individual con búsqueda**: `CollectionView` con scroll, `Entry` que filtra en tiempo real con `TextChanged`, icono distinto para VIP y no VIP, y botones Anterior/Siguiente que recorren la lista resaltando el cliente seleccionado.

## Contenido de esta carpeta

| Carpeta | Contenido |
|---|---|
| `mi-solucion/` | Mi proyecto `Ej4_Tienda` |
| `solucion-profesor/` | Solución del profesor (`TiendaApp`), copiada sin modificar desde el aula (2026-11-30) |

Enunciado con facsímil, manual, lectura de la solución y aclaraciones: nota «DI — Actividad 4 — TienDaApp» de la bóveda.
