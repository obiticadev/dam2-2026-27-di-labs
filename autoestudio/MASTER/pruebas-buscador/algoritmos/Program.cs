int n = 0;
void Ok(bool cond, string caso) { if (!cond) throw new Exception("FALLO: " + caso); n++; }
string Calc(string teclas) => new MainPage().Pulsar(teclas);

// ---------- 7.7 Calculadora: tabla «Pulsas → Pantalla» y casos límite ----------
Ok(Calc("7") == "7", "7");
Ok(Calc("7 +") == "7", "7 +");
Ok(Calc("7 + 3") == "3", "7 + 3");
Ok(Calc("7 + 3 =") == "10", "7 + 3 =");
Ok(Calc("7 + 3 = M+ C MR") == "10", "M+ · C · MR conserva la memoria");
Ok(Calc("5 / 0 =") == "Error: ÷0", "división por cero");
Ok(Calc("5 / 0 = +") == "Error: ÷0", "operador tras error no rompe");
Ok(Calc("5 / 0 = M+ MR") == "Error: ÷0", "tras error la memoria no opera");
Ok(Calc("5 / 0 = C MR") == "0", "C limpia el error y MR vuelve a funcionar");
Ok(Calc("2 + 3 +") == "5", "encadenado");
Ok(Calc("2 + 3 + 4 =") == "9", "encadenado y =");
Ok(Calc(". 5 . 2") == "0.52", "un solo punto");
Ok(Calc(". 5 . 2 * 2 =") == "1.04", "decimales");
Ok(Calc("0 0 7") == "7", "ceros a la izquierda");
Ok(Calc("7 =") == "7", "= sin operador");
Ok(Calc("8 + =") == "8", "= sin segundo número");
Ok(Calc("8 + = =") == "8", "= repetido sin segundo número");
Ok(Calc("9 M- MR") == "-9", "M-");
Ok(Calc("9 M+ MC MR") == "0", "MC");
// Regresión: MR como segundo número (7 → M+ → C → 5 → + → MR → = da 12)
Ok(Calc("7 M+ C 5 + MR =") == "12", "MR como segundo operando");
Ok(Calc("7 M+ C 5 + MR") == "7", "MR muestra la memoria");
Ok(Calc("7 M+ C 5 + MR 3") == "3", "tras MR una cifra empieza número nuevo");
Ok(Calc("7 M+ C 5 + MR 3 =") == "8", "MR sustituido por la cifra");
Ok(Calc("7 M+ C 5 + MR +") == "12", "MR y encadenado");
Ok(Calc("7 M+ C 5 + MR + 1 =") == "13", "MR, encadenado y =");
Ok(Calc("4 M+ C 2 * MR = M+ MR") == "12", "M+ tras resultado acumula");
Ok(Calc("3 + M+") == "3" && Calc("3 + M+ =") == "3", "M+ no cuenta como segundo número");

// ---------- 7.8 Trivial ----------
void Datos(int cuantos)
{
    string[] p = { "Alemania", "Austria", "Bélgica", "Bulgaria", "Chipre", "Croacia", "Dinamarca", "Eslovaquia", "Eslovenia", "España", "Estonia", "Finlandia" };
    string[] c = { "Berlín", "Viena", "Bruselas", "Sofía", "Nicosia", "Zagreb", "Copenhague", "Bratislava", "Liubliana", "Madrid", "Tallin", "Helsinki" };
    DatosPaisesCapitales.Paises = p.Take(cuantos).ToArray();
    DatosPaisesCapitales.Capitales = c.Take(cuantos).ToArray();
}
Datos(12);
var t = new CapitalesPage();
for (int ronda = 0; ronda < 2; ronda++)
{
    var vistas = new HashSet<int>();
    for (int q = 0; q < 10; q++)
    {
        Ok(vistas.Add(t.Actual), "pregunta repetida");
        Ok(t.Botones.Select(b => b.Text).Distinct().Count() == 4, "4 opciones distintas");
        Ok(t.Botones.Count(b => b.Text == t.Correcta) == 1, "una sola correcta");
        Ok(t.PreguntaLabel.Text.Contains(DatosPaisesCapitales.Capitales[t.Actual]), "pareja país/capital");
        Ok(!t.BotonSiguiente.IsEnabled, "Siguiente bloqueado antes de responder");
        Button elegido = q % 2 == 0 ? t.Botones.First(b => b.Text == t.Correcta) : t.Botones.First(b => b.Text != t.Correcta);
        t.Elegir(elegido);
        t.Elegir(elegido);
        Ok(t.Respondidas == q + 1, "un segundo clic no cuenta");
        Ok(t.Botones.All(b => !b.IsEnabled), "opciones bloqueadas tras responder");
        if (q < 9) { Ok(t.BotonSiguiente.IsEnabled, "Siguiente habilitado"); t.Siguiente(); }
    }
    Ok(t.Aciertos == 5 && t.Fallos == 5, "puntuación");
    Ok(t.Alertas.Last().StartsWith("Fin") && t.BotonReiniciar.IsVisible && !t.BotonSiguiente.IsEnabled, "fin de partida");
    int alertas = t.Alertas.Count;
    t.Siguiente();
    Ok(t.Alertas.Count == alertas + 1 && t.Alertas.Last().StartsWith("Fin"), "Siguiente tras el fin no continúa");
    t.Reiniciar();
    Ok(t.Respondidas == 0 && t.Aciertos == 0 && t.Fallos == 0 && !t.BotonReiniciar.IsVisible && t.Pendientes == 11, "reinicio");
}
var posiciones = new HashSet<int>();
for (int k = 0; k < 60; k++) { var p = new CapitalesPage(); posiciones.Add(Array.FindIndex(p.Botones, b => b.Text == p.Correcta)); }
Ok(posiciones.Count >= 3, "la correcta cambia de botón");
// Menos de 10 datos: termina al agotarlos
Datos(5);
var corta = new CapitalesPage();
for (int q = 0; q < 5; q++) { corta.Elegir(corta.Botones[0]); corta.Siguiente(); }
Ok(corta.Respondidas == 5 && corta.Alertas.Last().StartsWith("Fin") && corta.BotonReiniciar.IsVisible, "5 datos: 5 preguntas y fin");
// Regresión: datos insuficientes no lanzan excepción
foreach (int cuantos in new[] { 0, 3 })
{
    Datos(cuantos);
    var mala = new CapitalesPage();
    Ok(mala.PreguntaLabel.Text.StartsWith("Faltan datos") && mala.Botones.All(b => !b.IsEnabled) && !mala.BotonSiguiente.IsEnabled, $"{cuantos} países: aviso y juego bloqueado");
    mala.Reiniciar();
    Ok(mala.PreguntaLabel.Text.StartsWith("Faltan datos"), $"{cuantos} países: reiniciar no lanza");
}
Datos(12);
DatosPaisesCapitales.Capitales = DatosPaisesCapitales.Capitales.Take(11).ToArray();
Ok(new CapitalesPage().PreguntaLabel.Text.StartsWith("Faltan datos"), "arrays de distinta longitud");

// ---------- 7.9 Diccionario ----------
var s = new ServicioClientes();
Ok(s.Agregar(new Cliente { Correo = "Ana@x.es ", Nombre = "Ana" }), "alta");
Ok(!s.Agregar(new Cliente { Correo = "ana@x.es" }), "clave repetida no pisa");
Ok(s.Buscar("ana@x.es")!.Nombre == "Ana", "la original sigue");
Ok(!s.Agregar(new Cliente { Correo = "  " }), "clave vacía");
Ok(s.Agregar(new Cliente { Correo = "luis@x.es", Nombre = "Luis" }), "segunda alta");
Ok(s.Buscar("ANA@x.es")?.Nombre == "Ana" && s.Buscar("nadie@x.es") == null, "buscar");
Ok(!s.CambiarCorreo("ana@x.es", "luis@x.es") && s.Clientes.Count == 2 && s.Buscar("ana@x.es")!.Nombre == "Ana" && s.Buscar("luis@x.es")!.Nombre == "Luis", "colisión: nadie se pierde");
var ana = s.Buscar("ana@x.es");
Ok(s.CambiarCorreo("ana@x.es", "ana2@x.es") && s.Clientes.Count == 2 && ReferenceEquals(s.Buscar("ana2@x.es"), ana) && s.Buscar("ana@x.es") == null && ana!.Correo == "ana2@x.es", "cambio de clave");
Ok(s.CambiarCorreo("ana2@x.es", " ANA2@x.es"), "mismo correo");
Ok(!s.CambiarCorreo("nadie@x.es", "z@x.es") && !s.CambiarCorreo("ana2@x.es", " "), "origen inexistente o destino vacío");
Ok(s.Eliminar("luis@x.es") && !s.Eliminar("luis@x.es") && s.Clientes.Count == 1, "eliminar");

Console.WriteLine($"PASS: {n} comprobaciones sobre el C# de 7.7, 7.8 y 7.9 extraído del HTML");
