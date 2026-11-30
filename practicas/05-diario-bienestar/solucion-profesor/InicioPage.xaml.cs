using System;
using Microsoft.Maui.Controls;

namespace DiarioBienestar
{
    public partial class InicioPage : ContentPage
    {
        public InicioPage()
        {
            InitializeComponent();
            MostrarSaludo();
        }

        private void MostrarSaludo()
        {
            // Obtiene el nombre del usuario actual del sistema
            string nombreUsuario = Environment.UserName;

            // Muestra el saludo personalizado
            saludoLabel.Text = $"¡Bienvenido, {nombreUsuario}!";
        }
    }
}
