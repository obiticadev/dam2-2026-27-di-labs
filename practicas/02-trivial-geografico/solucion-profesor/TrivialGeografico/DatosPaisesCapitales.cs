using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TrivialGeografico
{
    public static class DatosPaisesCapitales

    {
        public static string[] Capitales { get; private set; }

        public static string[] Paises { get; private set; }

        static DatosPaisesCapitales()
        {
            Capitales = new string[] { "Berlín", "Viena", "Bruselas", "Sofía", "Nicosia", "Zagreb", "Copenhague", 
            "Bratislava", "Liubliana", "Madrid", "Tallin", "Helsinki", "París", "Atenas", "Budapest", "Dublín",
            "Roma", "Riga", "Vilna", "Luxemburgo", "La Valeta", "Ámsterdam", "Varsovia", "Lisboa", "Londres",
            "Praga", "Bucarest", "Estocolmo" };

            Paises = new string[] { "Alemania", "Austria", "Bélgica", "Bulgaria", "Chipre", "Croacia", "Dinamarca",
            "Eslovaquia", "Eslovenia", "España", "Estonia", "Finlandia", "Francia", "Grecia", "Hungría", "Irlanda",
            "Italia", "Letonia", "Lituania", "Luxemburgo", "Malta", "Países Bajos", "Polonia", "Portugal",
            "Reino Unido", "Chéquia", "Rumanía", "Suecia" };
        }
    }
}
