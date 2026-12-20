/* Volumen elegido (0 a 1). Vale para la música de fondo y el reproductor del disco,
   y se recuerda entre páginas y visitas. */
import { musica } from "../config.js";

const control = document.getElementById("stVol");
const alCambiar = [];
let valor = musica.volumen;
try { valor = parseFloat(localStorage.getItem("volumen") ?? valor); } catch (e) {}
if (!(valor >= 0 && valor <= 1)) valor = musica.volumen;

function aplicar() {
  control.value = valor * 100;
  control.style.setProperty("--v", valor * 100 + "%");
  alCambiar.forEach(fn => fn(valor));
}
control.addEventListener("input", () => {
  valor = control.value / 100;
  try { localStorage.setItem("volumen", valor); } catch (e) {}
  aplicar();
});
aplicar();

// Avisa el volumen actual y cada cambio
export function conVolumen(fn) { alCambiar.push(fn); fn(valor); }
