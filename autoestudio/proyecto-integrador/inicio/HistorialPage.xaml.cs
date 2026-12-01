using Autoestudio.Datos;

namespace Autoestudio.Integrador;

// Proyección para presentar datos unidos (registro + nombre del cliente). La vista enlaza
// {Binding Cliente}, {Binding Nota} y {Binding Resumen}. No se guarda: se construye en cada refresco.
public record Fila(Guid Id, string Cliente, string Nota, string Resumen);

// Etapa 75–90. Reutiliza E5 (filtros sin tocar el origen) + E8 (rango inclusivo, medias, borrado por Id).
public partial class HistorialPage : ContentPage
{
    // TODO · private Guid? seleccionado;   private bool listo;   (listo evita refrescar antes de cargar)

    public HistorialPage()
    {
        InitializeComponent();
        Desde.Date = DateTime.Today.AddDays(-6); Hasta.Date = DateTime.Today;
        Tipo.ItemsSource = new[] { "Todos", "VIP", "No VIP" }; Tipo.SelectedIndex = 0;
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // TODO · async void + await Sesion.EjecutarAsync(Estado, () => { listo = true; Refrescar(); return Task.CompletedTask; });
    }

    private void CambiarTexto(object sender, TextChangedEventArgs e) { /* TODO · if (listo) Refrescar(); */ }
    private void CambiarTipo(object sender, EventArgs e) { /* TODO · if (listo) Refrescar(); */ }
    private void Calcular(object sender, EventArgs e) { /* TODO · if (listo) Refrescar(); */ }

    // TODO · private void Refrescar():
    // 1 · Quitar selección (seleccionado = null; Lista.SelectedItem = null; BorrarBoton.IsEnabled = false).
    // 2 · Desde > Hasta → ItemsSource = null, «Rango inválido», barras a 0, return.
    // 3 · var clientes = Sesion.Almacen.Clientes.ToDictionary(c => c.Id);
    // 4 · visibles = Registros.Where(fecha en rango inclusivo (.Date)
    //         && (texto vacío || nota o clientes[r.ClienteId].NombreCompleto contiene el texto)
    //         && (Todos || VIP/No VIP del cliente)).OrderByDescending(r => r.Fecha).ToList();
    // 5 · Lista.ItemsSource = visibles.Select(r => new Fila(r.Id, clientes[r.ClienteId].NombreCompleto, r.Nota,
    //         $"{r.Fecha:dd/MM/yyyy} · Actividad {r.Actividad:F1} · Energía {r.Energia:F0}")).ToList();
    // 6 · Vacío → «Sin datos» y barras a 0; si no, medias en Medias.Text, MediaActividad (/10.0) y MediaEnergia (/5.0).

    private void Seleccionar(object sender, SelectionChangedEventArgs e)
    {
        // TODO · seleccionado = (e.CurrentSelection.FirstOrDefault() as Fila)?.Id;  BorrarBoton.IsEnabled = seleccionado is not null;
    }

    private void Borrar(object sender, EventArgs e)
    {
        // TODO · async void + EjecutarAsync: if (seleccionado is not Guid id) return; confirmar;
        //        propuesta.Registros.RemoveAll(r => r.Id == id); await GuardarAsync(propuesta); Refrescar().
        Estado.Text = "Completa Borrar sin eliminar datos al filtrar.";
    }
}
