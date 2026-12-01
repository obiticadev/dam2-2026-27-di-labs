using Autoestudio.Datos;

namespace Autoestudio.Lab;

public partial class FormularioPage : ContentPage
{
    public FormularioPage() => InitializeComponent();

    // E1 · Ejemplo hermano: ejemplos/E1-ficha-libro.md
    private void Preparar(object sender, EventArgs e)
    {
        // TODO E1. Escribe debajo de cada paso. Ejecuta después de cada uno.

        // 1 · LEER: Nombre.Text es string? → quita espacios y evita null.
        //     Primera línea:  string nombre = Nombre.Text?.Trim() ?? "";

        // 2 · VALIDAR: si nombre está vacío → mensaje en Resultado.Text y return.

        // 3 · CONSTRUIR: new Cliente { Nombre = ..., Ciudad = ..., Correo = ..., Vip = Vip.IsChecked }

        // 4 · PRESENTAR: Resultado.Text = $"..." usando las propiedades del OBJETO, no los controles.

        Resultado.Text = "E1 pendiente: completa Preparar. No necesitas tocar el layout.";
    }
}
