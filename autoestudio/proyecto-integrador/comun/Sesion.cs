using System.Text.Json;

namespace Autoestudio.Integrador;

// Infraestructura proporcionada: una sola instancia y una operación de interfaz cada vez.
public static class Sesion
{
    public static Almacen Almacen { get; } = new(Path.Combine(Rutas.Datos, "atencion.json"));
    private static bool ocupado;

    public static async Task EjecutarAsync(Label estado, Func<Task> accion)
    {
        if (ocupado) { estado.Text = "Hay una operación en curso. Espera y vuelve a intentarlo."; return; }
        ocupado = true;
        try
        {
            if (!Almacen.Preparado) await Almacen.CargarAsync();
            await accion();
        }
        catch (Exception ex) when (ex is IOException or InvalidDataException or UnauthorizedAccessException or JsonException or ArgumentException or InvalidOperationException)
        {
            estado.Text = $"No se ha completado la operación: {ex.Message} Si el archivo está dañado, conserva una copia, corrígelo y vuelve a Inicio.";
        }
        finally { ocupado = false; }
    }
}
