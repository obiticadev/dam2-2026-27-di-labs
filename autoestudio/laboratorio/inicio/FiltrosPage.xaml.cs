namespace Autoestudio.Lab;

// E5 · Ejemplo hermano: ejemplos/E5-buscador.md
// Empieza por Consultas.Filtrar en Logica.cs (lógica pura); después conecta esta página.
public partial class FiltrosPage : ContentPage
{
    // TODO E5: private bool preparando;  (true mientras rellenas los Picker por código)

    public FiltrosPage() => InitializeComponent();

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // TODO E5
        // 1 · preparando = true;   (asignar ItemsSource/SelectedItem a un Picker dispara sus eventos)
        // 2 · Ciudades: DatosLab.Clientes.Select(c => c.Ciudad).Distinct().OrderBy(c => c).ToList();
        //     Insert(0, "Todas") → Ciudad.ItemsSource → selecciona la que había o "Todas".
        // 3 · Tipo.ItemsSource = new[] { "Todos", "VIP", "No VIP" };  si SelectedIndex < 0 → 0.
        // 4 · preparando = false;  Refrescar();
    }

    private void CambiarTexto(object sender, TextChangedEventArgs e) => Refrescar();
    private void CambiarFiltro(object sender, EventArgs e) => Refrescar();

    private void Refrescar()
    {
        // TODO E5
        // 1 · Si preparando o Lista es null → return.
        // 2 · var visibles = Consultas.Filtrar(DatosLab.Clientes, Busqueda.Text ?? "",
        //         Ciudad.SelectedItem as string ?? "Todas", Tipo.SelectedItem as string ?? "Todos");
        // 3 · Lista.ItemsSource = visibles;   (cambia la vista; NUNCA Clear sobre DatosLab.Clientes)
        // 4 · Estado: "X visibles / Y almacenados".
        if (Estado is not null) Estado.Text = "Completa Refrescar. Empieza por Todas/Todos y búsqueda vacía.";
    }
}
