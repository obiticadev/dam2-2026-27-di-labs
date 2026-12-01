namespace Autoestudio.Lab;

public partial class NavegacionPage : ContentPage
{
    private int apariciones;
    public NavegacionPage()
    {
        InitializeComponent();
        // Estados sobre un Button (no sobre un Label que no tiene Pressed nativo).
        var grupo = new VisualStateGroup { Name = "CommonStates" };
        foreach (var (nombre, color) in new[]
        {
            ("Normal", "#25634E"), ("PointerOver", "#174634"),
            ("Pressed", "#103326"), ("Disabled", "#68766F")
        })
        {
            var estado = new VisualState { Name = nombre };
            estado.Setters.Add(new Setter { Property = Button.BackgroundColorProperty, Value = Color.FromArgb(color) });
            grupo.States.Add(estado);
        }
        VisualStateManager.SetVisualStateGroups(Operacion, new VisualStateGroupList { grupo });
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        apariciones++;
        Resumen.Text = $"OnAppearing: {apariciones} · Clientes: {DatosLab.Clientes.Count} · Registros: {DatosLab.Registros.Count}";
    }
    private async void IrClientes(object sender, EventArgs e) => await Shell.Current.GoToAsync("//clientes");
    private async void IrDetalle(object sender, EventArgs e) => await Shell.Current.GoToAsync("detalle");
    private void Alternar(object sender, EventArgs e) => Operacion.IsEnabled = !Operacion.IsEnabled;
    private void Operar(object sender, EventArgs e) => Estado.Text = "Operación realizada. Hover es transitorio; selección es persistente.";
}
