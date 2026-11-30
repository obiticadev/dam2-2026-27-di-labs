using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

namespace TiendaApp
{
    public class ServicioClientes
    {
        public Dictionary<string, Cliente> Clientes { get; private set; } = new Dictionary<string, Cliente>();

        public ServicioClientes()
        {
            CargarClientesDesdeArchivo();
        }

        private void CargarClientesDesdeArchivo()
        {
            string rutaArchivo = Path.Combine(AppContext.BaseDirectory, "Resources", "Datos", "datosClientes.txt");
            if (File.Exists(rutaArchivo))
            {
                var lineas = File.ReadAllLines(rutaArchivo);
                foreach (var linea in lineas)
                {
                    var datos = linea.Split('#'); // Los datos están separados por #
                    if (datos.Length == 6)
                    {
                        var cliente = new Cliente(
                            datos[0], // Nombre
                            datos[1], // Apellidos
                            datos[2], // Ciudad
                            datos[3], // Correo
                            datos[4], // Comentarios
                            bool.Parse(datos[5]) // EsVIP
                        );
                        Clientes[cliente.Correo] = cliente; // Usar el correo como clave
                    }
                }
            }
        }


        public List<Cliente> ObtenerClientes()
        {
            return Clientes.Values.ToList();
        }

        // Método para obtener la lista de clientes ordenada por apellidos y nombre
        public List<Cliente> ObtenerClientesOrdenados()
        {
            return Clientes.Values
                .OrderBy(c => c.Apellidos)
                .ThenBy(c => c.Nombre)
                .ToList();
        }

        // Método para agregar un nuevo cliente
        public void AgregarCliente(Cliente cliente)
        {
            if (!Clientes.ContainsKey(cliente.Correo))
            {
                Clientes[cliente.Correo] = cliente;
            }
        }

        // Método para eliminar un cliente por su correo electrónico
        public void EliminarCliente(string correoElectronico)
        {
            if (Clientes.ContainsKey(correoElectronico))
            {
                Clientes.Remove(correoElectronico);
            }
        }

        // Método para obtener un cliente por su correo electrónico
        public Cliente ObtenerCliente(string correoElectronico)
        {
            Clientes.TryGetValue(correoElectronico, out var cliente);
            return cliente;
        }

        // Método para verificar si un cliente ya existe
        public bool ExisteCliente(string correoElectronico)
        {
            return Clientes.ContainsKey(correoElectronico);
        }

        public void GuardarClientesEnArchivo()
        // Método para guardar la lista de clientes en el archivo
        {
            string rutaArchivo = Path.Combine(AppContext.BaseDirectory, "Resources", "Datos", "datosClientes.txt");
            using (var writer = new StreamWriter(rutaArchivo, false))
            {
                foreach (var cliente in Clientes.Values)
                {
                    var linea = $"{cliente.Nombre}#{cliente.Apellidos}#{cliente.Ciudad}#{cliente.Correo}#{cliente.Comentarios}#{cliente.EsVIP}";
                    writer.WriteLine(linea);
                }
            }
        }
    }
}
