namespace Autoestudio.Lab;

public partial class FiltrosPage : ContentPage
{
    private bool preparando;
    public FiltrosPage() => InitializeComponent();

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // La página puede existir desde antes de que E3 añadiera una ciudad nueva.
        preparando = true;
        string elegida = Ciudad.SelectedItem as string ?? "Todas";
        var ciudades = DatosLab.Clientes.Select(c => c.Ciudad).Distinct().OrderBy(c => c).ToList();
        ciudades.Insert(0, "Todas");
        Ciudad.ItemsSource = ciudades;
        Ciudad.SelectedItem = ciudades.Contains(elegida) ? elegida : "Todas";
        Tipo.ItemsSource = new[] { "Todos", "VIP", "No VIP" };
        if (Tipo.SelectedIndex < 0) Tipo.SelectedIndex = 0;
        preparando = false;
        Refrescar();
    }

    private void CambiarTexto(object sender, TextChangedEventArgs e) => Refrescar();
    private void CambiarFiltro(object sender, EventArgs e) => Refrescar();
    private void Refrescar()
    {
        if (preparando || Lista is null) return;
        var visibles = Consultas.Filtrar(DatosLab.Clientes, Busqueda.Text ?? "",
            Ciudad.SelectedItem as string ?? "Todas", Tipo.SelectedItem as string ?? "Todos");
        Lista.ItemsSource = visibles;
        Estado.Text = $"{visibles.Count} visibles / {DatosLab.Clientes.Count} almacenados. Filtrar no borra.";
    }
}
