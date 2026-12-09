# Actividad 6 — Examen: Gestión de Incidencias

Proyecto .NET MAUI (`net9.0`) realizado para el examen de Desarrollo de Interfaces.

## Enunciado

Pendiente de añadir el enunciado del examen.

## Qué hace la aplicación

Una sola página, **MainPage** («Alta de incidencia»), dentro de `AppShell`:

- `Entry` para el título de la incidencia (obligatorio).
- `Editor` para la descripción, con altura fija de 120.
- `Picker` de prioridad con las opciones `Baja`, `Media` y `Alta`, definidas en XAML con `x:Array` (obligatoria).
- Botón «Guardar incidencia», con el estilo `BotonPrimero` definido en el `ResourceDictionary` de la página (`ContentPage.Resources`) y aplicado con `StaticResource`.

Al pulsar el botón, `OnGuardarClicked` valida los campos obligatorios y muestra con `DisplayAlert` el error correspondiente o la confirmación con el título y la prioridad. La incidencia no se guarda en ningún sitio.

## Contenido de esta carpeta

| Carpeta | Contenido |
|---|---|
| `mi-solucion/` | Solución propia (`GestionIncidencias`): formulario de alta de incidencias con validación |
