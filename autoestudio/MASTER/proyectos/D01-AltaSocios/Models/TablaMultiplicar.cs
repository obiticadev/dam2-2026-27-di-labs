using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace D01_AltaSocios.Models
{
    public class TablaMultiplicar
    {
        public string Titulo { get; }
        public string Operaciones { get; }

        public TablaMultiplicar(int numero)
        {
            Titulo = $"Tabla del {numero}";
            List<string> lineas = new List<string>();

            for(int multiplicador = 1; multiplicador <= 10; multiplicador++)
            {
                lineas.Add($"{numero} x {multiplicador} = {numero * multiplicador}");
            }
            Operaciones = string.Join("\n", lineas);
        }
    }
}
