# Relación con Tienda y Bienestar

[Planning](README.md) · [Verificación](VERIFICACION.md).

Los ejercicios son material añadido de práctica, no enunciados oficiales ni una reproducción literal de las entregas. Se han contrastado con tu tienda y con la solución docente del diario conservadas en este repositorio.

## Qué se practica y dónde

| Patrón de las actividades | Ejercicio | En el integrador |
|---|---|---|
| Leer Entry/CheckBox y crear modelo | [E1](ejercicios/01-formulario-objeto/README.md) | Clientes |
| Lista dinámica con Label y Span | [E2](ejercicios/02-lista-labels/README.md) | Clientes |
| Selección, altas, modificaciones, bajas y validaciones | [E3](ejercicios/03-seleccion-crud/README.md) | Clientes |
| ToolbarItem | Vista y eventos de E3 | Se usan botones para transferir el mismo patrón |
| Estilos locales, globales, explícitos e implícitos | [E4](ejercicios/04-estilos/README.md) | Recursos globales y estilo Campo local |
| Búsqueda TextChanged, Picker, Where y orden | [E5](ejercicios/05-filtros/README.md) | Historial |
| Lectura/escritura de clientes en texto | [E6](ejercicios/06-archivo-texto/README.md) | Se sustituye por JSON relacionado |
| JSON en archivo | [E7](ejercicios/07-json/README.md) | Documento con ambas listas |
| JSON en Preferences | Variante de E7 | No se usa para un historial creciente |
| DatePicker, Editor, Slider, Stepper y progreso | [E8](ejercicios/08-bienestar/README.md) | Registro |
| Rango inclusivo, Average, Sin datos y orden descendente | E8 | Historial |
| Borrado confirmado del registro correcto | E8 | Historial, por Id |
| Flyout, TabBar, rutas y OnAppearing | [E9](ejercicios/09-shell-feedback/README.md) | Flyout y refresco entre pantallas |
| Hover, pulsado, seleccionado y deshabilitado | E9 y feedback | Botones y filas |
| IValueConverter VIP | [Ampliación](patrones/Datos-eventos-binding.md#ampliación-conversor-vip--texto) | No imprescindible |
| Reloj y ciclo de vida | [Ampliación](patrones/Datos-eventos-binding.md#ampliación-reloj-sin-duplicar-temporizadores) | No imprescindible |
| Anterior/Siguiente | Variante E5 | No imprescindible |

## Referencias locales consultadas

- [Tu página de altas de Tienda](../practicas/04-tienda/mi-solucion/Pages/Altas.xaml): CollectionView con Label.FormattedText/Span y estilos por ámbito.
- [Su code-behind](../practicas/04-tienda/mi-solucion/Pages/Altas.xaml.cs): lectura, selección y sustitución del elemento.
- [Tu servicio de clientes](../practicas/04-tienda/mi-solucion/Models/ServicioClientes.cs): ObservableCollection y archivo de seis campos en AppData.
- [Tu AppShell](../practicas/04-tienda/mi-solucion/AppShell.xaml): TabBar.
- [Estadísticas del diario docente](../practicas/05-diario-bienestar/solucion-profesor/EstadisticasPage.xaml.cs): filtro temporal y normalización de medias.

Se evita replicar problemas detectados en el material: no impedir guardar al borrar el último cliente; no mantener una selección antigua al limpiar; no usar bool.Parse con archivos potencialmente inválidos; no borrar mediante una referencia que pertenece a otra deserialización; no duplicar suscripciones o temporizadores.

## Diferencias intencionadas

- Propiedades PascalCase, frente a los nombres en minúscula de tu Cliente actual; los bindings coinciden con los modelos proporcionados.
- El correo es único pero no es la identidad: un Guid estable permite editarlo y mantener relaciones en JSON.
- Se conserva la estrategia sencilla de code-behind y sustitución, sin imponer MVVM en estas ocho horas.
- Layouts y recursos de plataforma preparados; no se practica reconstruir Grid o ScrollView.
- Datos ficticios y carpetas exclusivas; no se usan archivos de tus entregas como destino.
- Los archivos de texto de E6 conservan el esquema de seis campos, pero no la identidad Guid; el integrador usa JSON para conservarla.

## Consulta oficial si necesitas confirmar una API

- [Data binding](https://learn.microsoft.com/dotnet/maui/fundamentals/data-binding/?view=net-maui-9.0)
- [CollectionView](https://learn.microsoft.com/dotnet/maui/user-interface/controls/collectionview/?view=net-maui-9.0)
- [Estilos](https://learn.microsoft.com/dotnet/maui/user-interface/styles/xaml?view=net-maui-9.0)
- [Shell y navegación](https://learn.microsoft.com/dotnet/maui/fundamentals/shell/navigation?view=net-maui-9.0)
- [Sistema de archivos](https://learn.microsoft.com/dotnet/maui/platform-integration/storage/file-system-helpers?view=net-maui-9.0)
- [Preferences](https://learn.microsoft.com/dotnet/maui/platform-integration/storage/preferences?view=net-maui-9.0)

Son referencias de consulta, no lecturas adicionales obligatorias dentro de las ocho horas. Su disponibilidad web no se ha auditado en esta preparación.
