using System;

namespace TiendaApp
{
    public class Cliente
    {
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public string Ciudad { get; set; }
        public string Correo { get; set; }
        public string Comentarios { get; set; }
        public bool EsVIP { get; set; }

        // Propiedad para mostrar la inicial en un círculo
        public string Iniciales => $"{Nombre[0]}{Apellidos[0]}";

        // Propiedad para la imagen según el tipo de cliente
        public string IconoCliente => EsVIP ? "estrella.png" : "cabeza.png";

        public Cliente(string nombre, string apellidos, string ciudad, string correo, string comentarios, bool esVIP)
        {
            Nombre = nombre;
            Apellidos = apellidos;
            Correo = correo;
            EsVIP = esVIP;
            Ciudad = ciudad;
            Comentarios = comentarios;
        }
    }
}
