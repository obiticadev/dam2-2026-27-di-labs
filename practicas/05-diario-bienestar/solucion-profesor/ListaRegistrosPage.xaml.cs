using System.Collections.Generic;
using Microsoft.Maui.Controls;
using Microsoft.Maui.Storage;
using System.Linq; // Asegúrate de incluir esta línea para usar LINQ

namespace DiarioBienestar
{
    public partial class ListaRegistrosPage : ContentPage
    {
        private List<RegistroDiario> registros;

        public ListaRegistrosPage()
        {
            InitializeComponent();
            //BindingContext = this; // Establece el contexto de datos en el constructor
            //CargarRegistros();
        }

        protected override void OnAppearing()
        {
            base.OnAppearing();
            CargarRegistros();
        }

        private async void OnEliminarClicked(object sender, EventArgs e)
        {
            // Obtiene el botón que fue clicado
            Button button = (Button)sender;

            // Obtiene el registro asociado al botón
            RegistroDiario registro = (RegistroDiario)button.CommandParameter;

            // Pide confirmación al usuario
            bool confirmacion = await DisplayAlert("Confirmar Eliminación",
                "¿Estás seguro de que deseas eliminar este registro?", "Sí", "No");

            // Si el usuario confirma, procede a eliminar el registro
            if (confirmacion)
            {
                // Elimina el registro de la lista
                registros.Remove(registro);

                // Actualiza la fuente de datos
                listViewRegistros.ItemsSource = null; // Limpia la fuente de datos
                listViewRegistros.ItemsSource = registros; // Asigna la nueva lista

                // Guarda los registros actualizados
                GuardarRegistros();
            }
        }

        private void GuardarRegistros()
        {
            // Convierte la lista a JSON y guarda en preferencias
            var json = System.Text.Json.JsonSerializer.Serialize(registros);
            Preferences.Set("registrosDiarios", json);
        }

        private void CargarRegistros()
        {
            // Recupera la lista de registros desde preferencias
            if (Preferences.ContainsKey("registrosDiarios"))
            {
                var json = Preferences.Get("registrosDiarios", string.Empty);
                registros = System.Text.Json.JsonSerializer.Deserialize<List<RegistroDiario>>(json) ?? new List<RegistroDiario>();

                // Ordena los registros por fecha (más antiguo a más reciente)
                registros = registros.OrderByDescending(r => r.Fecha).ToList(); // Ordena por fecha

                // Asigna la lista ordenada al ListView
                listViewRegistros.ItemsSource = registros; // Asegúrate de asignar el ItemsSource aquí
            }
            else
            {
                registros = new List<RegistroDiario>();
            }
        }
    }
}
