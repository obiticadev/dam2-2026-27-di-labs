using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace D02_FichaDeSocio.Modals
{
    public class Socio
    {
        public string Nombre { get; set; } = string.Empty;
        public int Edad { get; }
        public bool esVIP { get; set; }
        public Socio(string Nombre, int Edad)
        {
            this.Nombre = Nombre;
            this.Edad = Edad;
            this.esVIP = false;
        }
    }
}
