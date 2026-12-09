using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace D03_ListaDeSocios.Clases
{
    internal class Socio
    {
        public string Nombre { get; set; }
        public int Edad { get; set; }
        public bool EsVIP { get; set; }
        public string Tipo => EsVIP ? "VIP" : "Normal";
        public Socio(string Nombre, int Edad)
        {
            this.Nombre = Nombre;
            this.Edad = Edad;
            EsVIP = false;
        }
    }
}
