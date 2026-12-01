namespace Autoestudio.Lab;

// E9 · Ejemplo hermano: ejemplos/E9-navegacion-estados.md
public partial class NavegacionPage : ContentPage
{
    // TODO E9: private int apariciones;

    public NavegacionPage()
    {
        InitializeComponent();
        // TODO feedback: estados del Button Operacion (no del Label), creados en C# porque la vista es compartida:
        // 1 · var grupo = new VisualStateGroup { Name = "CommonStates" };
        // 2 · Para cada nombre ("Normal", "PointerOver", "Pressed", "Disabled"):
        //       var estado = new VisualState { Name = nombre };
        //       estado.Setters.Add(new Setter { Property = Button.BackgroundColorProperty, Value = Color.FromArgb("#......") });
        //       grupo.States.Add(estado);
        // 3 · VisualStateManager.SetVisualStateGroups(Operacion, new VisualStateGroupList { grupo });
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();
        // TODO E9 · apariciones++ y mostrar apariciones, DatosLab.Clientes.Count y DatosLab.Registros.Count.
        //           Solo leer: nada de crear ni sembrar datos aquí.
        Resumen.Text = "Completa OnAppearing sin borrar ni volver a sembrar datos.";
    }

    private void IrClientes(object sender, EventArgs e)
    {
        // TODO E9 · async void → await Shell.Current.GoToAsync("//clientes");   (// = sección raíz del menú)
        Estado.Text = "Completa la ruta principal.";
    }

    private void IrDetalle(object sender, EventArgs e)
    {
        // TODO E9 · async void → await Shell.Current.GoToAsync("detalle");   (sin // = apilar; ya registrada en AppShell)
        Estado.Text = "Completa la ruta de detalle.";
    }

    private void Alternar(object sender, EventArgs e)
    {
        // TODO feedback · Operacion.IsEnabled = !Operacion.IsEnabled;   (así ves el estado Disabled)
    }

    private void Operar(object sender, EventArgs e) => Estado.Text = "Operación realizada.";
}
