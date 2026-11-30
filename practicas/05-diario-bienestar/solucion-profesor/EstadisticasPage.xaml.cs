using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.Maui.Storage;

namespace DiarioBienestar
{
    public partial class EstadisticasPage : ContentPage
    {
        private List<RegistroDiario> registros;

        public EstadisticasPage()
        {
            InitializeComponent();
        }

        protected override void OnAppearing()
        {
            base.OnAppearing();

            // 1. Al entrar, establecemos el rango por defecto: los últimos 7 días
            DatePickerHasta.Date = DateTime.Now;
            DatePickerDesde.Date = DateTime.Now.AddDays(-7);

            // 2. Cargamos los datos y calculamos
            CargarRegistros();
            CalcularEstadisticas();
        }

        private void CargarRegistros()
        {
            // Recupera la lista de registros desde preferencias (JSON)
            if (Preferences.ContainsKey("registrosDiarios"))
            {
                var json = Preferences.Get("registrosDiarios", string.Empty);
                registros = System.Text.Json.JsonSerializer.Deserialize<List<RegistroDiario>>(json) ?? new List<RegistroDiario>();
            }
            else
            {
                registros = new List<RegistroDiario>();
            }
        }

        // Evento del botón "Calcular Estadísticas"
        private void OnCalcularClicked(object sender, EventArgs e)
        {
            CalcularEstadisticas();
        }

        private void CalcularEstadisticas()
        {
            // Obtenemos las fechas elegidas por el usuario
            DateTime fechaDesde = DatePickerDesde.Date;
            DateTime fechaHasta = DatePickerHasta.Date;

            // Filtramos los registros que estén dentro del rango (inclusive)
            var registrosFiltrados = registros
                .Where(r => r.Fecha.Date >= fechaDesde.Date && r.Fecha.Date <= fechaHasta.Date)
                .ToList();

            // Si no hay datos en ese rango, mostramos aviso
            if (registrosFiltrados.Count == 0)
            {
                promedioActividadLabel.Text = "Promedio actividad física: Sin datos";
                promedioEnergiaLabel.Text = "Promedio energía: Sin datos";
                progresoActividad.Progress = 0;
                progresoEnergia.Progress = 0;
                return;
            }

            // Calculamos los promedios con LINQ (.Average)
            var promedioActividad = registrosFiltrados.Average(r => r.NivelActividad);
            var promedioEnergia = registrosFiltrados.Average(r => r.NivelEnergia);

            // Actualizamos los Labels (F1 es para mostrar 1 decimal)
            promedioActividadLabel.Text = $"Promedio actividad física: {promedioActividad:F1}";
            promedioEnergiaLabel.Text = $"Promedio energía: {promedioEnergia:F1}";

            // Actualizamos las Barras de Progreso
            // La actividad va de 0 a 10, así que dividimos entre 10.0
            progresoActividad.Progress = promedioActividad / 10.0;

            // La energía va de 1 a 5, así que dividimos entre 5.0
            progresoEnergia.Progress = promedioEnergia / 5.0;
        }
    }
}