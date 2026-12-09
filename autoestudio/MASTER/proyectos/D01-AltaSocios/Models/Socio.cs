using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace D01_AltaSocios.Models
{
    internal class Socio
    {

        public string Nombre { get; set; } = string.Empty;
        public int Edad { get; set; }
        public Socio(string Nombre, int Edad)
        {
            this.Nombre = Nombre;
            this.Edad = Edad;
        }




    }
}
