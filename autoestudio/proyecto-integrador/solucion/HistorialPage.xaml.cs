using Autoestudio.Datos;

namespace Autoestudio.Integrador;

// Proyección para presentar datos unidos. No se persiste esta fila: se persiste RegistroDiario.
public record Fila(Guid Id, string Cliente, string Nota, string Resumen);

public partial class HistorialPage : ContentPage
{
    private Guid? seleccionado;
    private bool listo;
    public HistorialPage()
    {
        InitializeComponent();
        Desde.Date = DateTime.Today.AddDays(-6); Hasta.Date = DateTime.Today;
        Tipo.ItemsSource = new[] { "Todos", "VIP", "No VIP" }; Tipo.SelectedIndex = 0;
    }
    protected override async void OnAppearing()
    {
        base.OnAppearing();
        await Sesion.EjecutarAsync(Estado, () => { listo = true; Refrescar(); return Task.CompletedTask; });
    }
    private void CambiarTexto(object sender, TextChangedEventArgs e) { if (listo) Refrescar(); }
    private void CambiarTipo(object sender, EventArgs e) { if (listo) Refrescar(); }
    private void Calcular(object sender, EventArgs e) { if (listo) Refrescar(); }
    private void Refrescar()
    {
        seleccionado = null; Lista.SelectedItem = null; BorrarBoton.IsEnabled = false;
        if (Desde.Date.Date > Hasta.Date.Date)
        {
            Lista.ItemsSource = null; Medias.Text = "Rango inválido";
            MediaActividad.Progress = MediaEnergia.Progress = 0;
            Estado.Text = "Desde debe ser anterior o igual a Hasta."; return;
        }
        string texto = Busqueda.Text?.Trim() ?? "";
        string tipo = Tipo.SelectedItem as string ?? "Todos";
        var clientes = Sesion.Almacen.Clientes.ToDictionary(c => c.Id);
        var visibles = Sesion.Almacen.Registros.Where(r =>
        {
            Cliente cliente = clientes[r.ClienteId];
            return r.Fecha.Date >= Desde.Date.Date && r.Fecha.Date <= Hasta.Date.Date
                && (texto.Length == 0 || r.Nota.Contains(texto, StringComparison.OrdinalIgnoreCase)
                    || cliente.NombreCompleto.Contains(texto, StringComparison.OrdinalIgnoreCase))
                && (tipo == "Todos" || (tipo == "VIP" ? cliente.Vip : !cliente.Vip));
        }).OrderByDescending(r => r.Fecha).ToList();
        Lista.ItemsSource = visibles.Select(r => new Fila(r.Id, clientes[r.ClienteId].NombreCompleto,
            r.Nota, $"{r.Fecha:dd/MM/yyyy} · Actividad {r.Actividad:F1} · Energía {r.Energia:F0}")).ToList();
        if (visibles.Count == 0) { Medias.Text = "Sin datos"; MediaActividad.Progress = MediaEnergia.Progress = 0; }
        else
        {
            double actividad = visibles.Average(r => r.Actividad), energia = visibles.Average(r => r.Energia);
            Medias.Text = $"Actividad media {actividad:F1} · Energía media {energia:F1}";
            MediaActividad.Progress = actividad / 10.0; MediaEnergia.Progress = energia / 5.0;
        }
        Estado.Text = $"{visibles.Count} visibles / {Sesion.Almacen.Registros.Count} guardados.";
    }
    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        seleccionado = (e.CurrentSelection.FirstOrDefault() as Fila)?.Id;
        BorrarBoton.IsEnabled = seleccionado is not null;
    }
    private async void Borrar(object sender, EventArgs e) => await Sesion.EjecutarAsync(Estado, async () =>
    {
        if (seleccionado is not Guid id) return;
        if (!await DisplayAlert("Borrar atención", "¿Borrar el registro seleccionado de forma permanente?", "Borrar", "Cancelar")) return;
        var propuesta = Sesion.Almacen.Propuesta();
        propuesta.Registros.RemoveAll(r => r.Id == id);
        await Sesion.Almacen.GuardarAsync(propuesta);
        Refrescar(); Estado.Text = "Registro borrado y archivo actualizado.";
    });
}
