# Formato de esta práctica

## Comprobado en este PC

- XAML Styler para Visual Studio 2022, versión 3.2501.8, instalado y habilitado.
- Editor XAML configurado con sangría inteligente, 4 espacios y sin tabuladores.
- Opción global de XAML Styler `FormatOnSave` activada.
- Prueba real mediante el comando Guardar de Visual Studio: un XAML temporal
  sin sangría recuperó correctamente los niveles de 4 y 8 espacios.
  El archivo de prueba se eliminó después.

Visual Studio se cerró al terminar la prueba. En otro PC hay que instalar
la extensión y activar también su opción global de formato al guardar:
el archivo del proyecto no puede habilitar una extensión ausente o desactivada.

## Archivos que debes llevar al otro PC

- `.editorconfig`: fija 4 espacios en C#, XAML y el archivo de proyecto.
- `Settings.XamlStyler`: configura el formato de XAML al guardar.

Ambos están junto a `01-formulario-objeto.sln`. Copia la carpeta completa
del proyecto, incluidos estos archivos. No necesitas copiar `.vs`, `bin` ni `obj`.
El `.editorconfig` general del repositorio se sigue aplicando, salvo la
sangría que sobrescribe esta práctica.

## Preparación de Visual Studio (en cada PC)

1. Instala **XAML Styler** desde **Extensiones → Administrar extensiones**.
   Cierra y vuelve a abrir Visual Studio si lo pide el instalador.
2. Abre `01-formulario-objeto.sln`.
3. En **Herramientas → Opciones → Editor de texto → XAML → Tabulaciones**,
   selecciona sangría inteligente, insertar espacios y tamaño 4.
   La configuración del proyecto puede prevalecer sobre estas opciones.
4. En **Herramientas → Opciones → XAML Styler**, comprueba que
   **Format XAML on save** esté activado.
5. Deja vacía la ruta **External Configuration File** si no necesitas una
   configuración global: la extensión busca `Settings.XamlStyler` desde
   la carpeta del XAML hasta la carpeta de la solución.

No uses dos extensiones diferentes para formatear el mismo XAML al guardar.
La limpieza de código de C# no sustituye al formateador de XAML.

## Resultado esperado

- Cada nivel de elementos añade 4 espacios.
- Las etiquetas con un solo atributo permanecen en una línea.
- Con 2 o más atributos se usa un atributo por línea, manteniendo el primero
  junto al nombre de la etiqueta y alineando los siguientes con él.
- Los `Setter` sencillos se mantienen compactos.
- No se cambia el orden de los atributos ni de los controles.
- Al guardar, XAML Styler corrige el formato, pero no los errores de sintaxis.

## Prueba rápida

En un XAML válido, desajusta los espacios delante de un `Label` y guarda
con **Ctrl + S**. Debe recuperar la sangría correcta.
Si no ocurre, prueba **Format XAML** en el menú contextual del editor:
si esa acción no aparece, comprueba que la extensión esté instalada y habilitada.

Sin la extensión puedes usar **Ctrl + K, Ctrl + D** para dar formato al
documento con Visual Studio, aunque el ajuste de atributos puede ser diferente.
