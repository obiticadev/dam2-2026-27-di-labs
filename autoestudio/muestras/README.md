# Muestras ficticias

- `clientes-validos.txt`: dos líneas válidas, seis campos cada una.
- `clientes-mixtos.txt`: dos válidas y tres inválidas (estructura, booleano, correo duplicado).
- `registros-validos.json`: dos registros para E7/E8, media actividad 6 y energía 3. Rango: 25–26 de noviembre de 2026. ClienteId vacío porque el laboratorio de bienestar no relaciona registros con clientes.

No copies la muestra de registros al integrador: allí ClienteId debe corresponder a un cliente existente. Crea sus datos desde la interfaz, como indica [PRUEBAS](../proyecto-integrador/PRUEBAS.md).

Para probar JSON dañado, crea un archivo temporal de la aplicación con el contenido `[`; no se incluye deliberadamente un archivo `.json` sintácticamente inválido entre los recursos válidos del repositorio. Antes de reemplazar datos de una prueba, conserva una copia del archivo de ese ejercicio.
