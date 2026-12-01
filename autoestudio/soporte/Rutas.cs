namespace Autoestudio;

public static class Rutas
{
    // Separación explícita: inicio y solución nunca leen el archivo de la otra versión.
    public static string Datos
    {
        get
        {
            string ruta = Path.Combine(FileSystem.AppDataDirectory, typeof(App).Assembly.GetName().Name!);
            Directory.CreateDirectory(ruta);
            return ruta;
        }
    }
}
