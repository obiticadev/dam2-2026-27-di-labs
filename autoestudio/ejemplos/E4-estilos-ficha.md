# Ejemplo E4 · Estilos de una ficha de libro

[Índice de ejemplos](README.md) · Desbloquea [E4](../ejercicios/04-estilos/README.md).

## Qué hace

Una página con varios labels. Sin repetir propiedades en cada uno, consigue:

- todos los labels de la página con el mismo color y tamaño (**implícito**);
- un label de cabecera más grande y en negrita (**explícito**);
- un label de alerta que es «cabecera, pero en rojo» (**BasedOn**);
- un label que conserva su propio color aunque haya estilo (**valor local**).

## Vista completa

```xml
<ContentPage ... Title="Ficha">
    <ContentPage.Resources>
        <!-- IMPLÍCITO: sin x:Key. Se aplica solo a TODOS los Label de esta página. -->
        <Style TargetType="Label">
            <Setter Property="TextColor" Value="#3A3A3A" />
            <Setter Property="FontSize" Value="16" />
        </Style>

        <!-- EXPLÍCITO: con x:Key. Solo lo reciben los Label que lo pidan. -->
        <Style x:Key="Cabecera" TargetType="Label">
            <Setter Property="FontSize" Value="26" />
            <Setter Property="FontAttributes" Value="Bold" />
        </Style>

        <!-- HEREDADO: parte de Cabecera y cambia solo el color. -->
        <Style x:Key="Alerta" TargetType="Label" BasedOn="{StaticResource Cabecera}">
            <Setter Property="TextColor" Value="#A3261B" />
        </Style>
    </ContentPage.Resources>

    <VerticalStackLayout Padding="24" Spacing="12">
        <Label Text="Niebla" Style="{StaticResource Cabecera}" />
        <Label Text="Miguel de Unamuno" />                       <!-- implícito -->
        <Label Text="1914 · 240 páginas" />                      <!-- implícito -->
        <Label Text="Prestado" Style="{StaticResource Alerta}" />
        <Label Text="Nota del bibliotecario" TextColor="#1F4E8C" /> <!-- el valor local gana -->
    </VerticalStackLayout>
</ContentPage>
```

## Por qué está escrito así

- **Con `x:Key` o sin él**: sin clave, el estilo es implícito y se aplica solo por tipo; con clave, hay que pedirlo con `Style="{StaticResource Clave}"`.
- **Ámbito**: en `ContentPage.Resources` afecta a esta página; en `App.xaml` afectaría a toda la app. Por eso tus botones ya tienen estilo sin que hagas nada.
- **`BasedOn` necesita el mismo `TargetType`** (o uno compatible) y que el estilo base esté **declarado antes**.
- **Prioridad**: valor escrito en el control > Setter del estilo. No hace falta ningún truco.
- **Ojo**: un label con `Style` explícito **deja de recibir** el implícito. Si quieres combinar los dos, usa `BasedOn` hacia un estilo con clave.
- Si escribes mal la clave, el error es «StaticResource not found». Revisa mayúsculas y que el estilo esté declarado antes de usarse.

## Traducción a tu ejercicio

| En el ejemplo | En E4 |
|---|---|
| `Cabecera` | `Destacado` |
| `Alerta` (BasedOn Cabecera) | `Aviso` (BasedOn Destacado) |
| Estilo implícito de Label | Igual, con los valores que elijas |
| Label con `TextColor` local | Ya está en tu vista; solo compruébalo |
