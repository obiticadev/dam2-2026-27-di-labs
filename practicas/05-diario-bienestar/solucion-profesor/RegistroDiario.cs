using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DiarioBienestar
{
    public class RegistroDiario
    {
        public required DateTime Fecha { get; set; }
        public string? Nota { get; set; }  //Acepta valores null
        public required int NivelActividad { get; set; } //Entre 0 y 10
        public required int NivelEnergia { get; set; } //Entre 1 y 5
    }
}
