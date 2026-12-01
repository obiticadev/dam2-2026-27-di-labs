namespace Autoestudio.Lab;

// Página secundaria mínima: no es otra entrada principal del Flyout.
public class DetallePage : ContentPage
{
    public DetallePage()
    {
        Title = "Detalle";
        var volver = new Button { Text = "Volver" };
        volver.Clicked += async (_, _) => await Shell.Current.GoToAsync("..");
        Content = new VerticalStackLayout
        {
            Padding = 24, Spacing = 16,
            Children = { new Label { Text = "Has apilado una ruta de detalle; vuelve sin crear otro Shell." }, volver }
        };
    }
}
