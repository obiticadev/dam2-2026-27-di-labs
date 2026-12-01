# Ejemplos resueltos · el mismo patrón, otro modelo

[Planning](../README.md) · [Cómo arrancar](../patrones/Como-arrancar.md) · [Recetas](../patrones/Datos-eventos-binding.md).

Cada ejercicio tiene aquí un **ejemplo hermano**: resuelve el mismo problema con **libros** en lugar de clientes. Sirve para ver la forma completa del código, cómo se ordenan los pasos y qué decisiones se toman, sin darte la solución de tu ejercicio.

**Cómo usarlos (sin que se conviertan en copiar):**

1. Lee el ejemplo entero, incluido *Por qué está escrito así*.
2. **Ciérralo.**
3. Escribe tu ejercicio a partir de la tabla *Traducción a tu ejercicio* y las cuatro preguntas de [Cómo arrancar](../patrones/Como-arrancar.md).
4. Si te bloqueas, vuelve a mirar **solo el paso** en el que estás atascado.

Los fragmentos son de páginas MAUI con code-behind, como los del laboratorio. No forman un proyecto: el modelo `Libro` no existe en `soporte/`. Son material de lectura, no código para pegar.

## Modelos del ejemplo

```csharp
public class Libro
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Titulo { get; set; } = "";
    public string Autor { get; set; } = "";
    public string Genero { get; set; } = "";
    public int Paginas { get; set; }
    public bool Prestado { get; set; }
    public string Ficha => $"{Autor} · {Titulo}"; // Propiedad calculada, como NombreCompleto
}

public class Lectura
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid LibroId { get; set; }
    public DateTime Fecha { get; set; } = DateTime.Today;
    public string Comentario { get; set; } = "";
    public double Avance { get; set; }        // 0–100 %
    public double Valoracion { get; set; } = 1; // 1–5
}
```

| Ejemplo | Equivale a | Modelo del autoestudio |
|---|---|---|
| `Libro` | `Cliente` | Titulo→Nombre, Autor→Apellidos, Genero→Ciudad, Prestado→Vip |
| `Lectura` | `RegistroDiario` | Comentario→Nota, Avance→Actividad, Valoracion→Energia |
| `Ficha` | `NombreCompleto` | Propiedad calculada de solo lectura |

## Índice

| Ejemplo | Patrón | Ejercicio que desbloquea |
|---|---|---|
| [E1 · Ficha de un libro](E1-ficha-libro.md) | Controles → objeto → texto | [E1](../ejercicios/01-formulario-objeto/README.md) |
| [E2 · Estantería](E2-estanteria.md) | ObservableCollection + DataTemplate + Span | [E2](../ejercicios/02-lista-labels/README.md) |
| [E3 · Catálogo editable](E3-catalogo-crud.md) | Selección, alta, modificación y borrado | [E3](../ejercicios/03-seleccion-crud/README.md) |
| [E4 · Estilos de la ficha](E4-estilos-ficha.md) | Implícito, explícito, BasedOn, valor local | [E4](../ejercicios/04-estilos/README.md) |
| [E5 · Buscador de libros](E5-buscador.md) | Filtros combinados sin tocar el origen | [E5](../ejercicios/05-filtros/README.md) |
| [E6 · Catálogo en texto](E6-catalogo-texto.md) | Guardar y cargar líneas delimitadas | [E6](../ejercicios/06-archivo-texto/README.md) |
| [E7 · Lecturas en JSON](E7-lecturas-json.md) | Serializar, temporal, cargar sin perder memoria | [E7](../ejercicios/07-json/README.md) |
| [E8 · Diario de lectura](E8-diario-lectura.md) | Slider/Stepper, rango de fechas, medias | [E8](../ejercicios/08-bienestar/README.md) |
| [E9 · Navegación y estados](E9-navegacion-estados.md) | Shell, OnAppearing, VisualState en XAML | [E9](../ejercicios/09-shell-feedback/README.md) |

## Patrones que se repiten en todos

```text
LEER → VALIDAR → CONSTRUIR → APLICAR → INFORMAR
```

- La interfaz **muestra** datos; la colección los **guarda**. Se cambia la colección y la lista se actualiza sola.
- Validar siempre antes de tocar la colección o el archivo. Si algo falla: mensaje y `return`.
- Lo que viene de fuera (texto escrito por el usuario, un archivo, JSON) se lee con `TryParse` o `try/catch`, nunca dando por hecho que es válido.
- Cargar primero en una lista temporal y sustituir la memoria solo si todo fue bien.
