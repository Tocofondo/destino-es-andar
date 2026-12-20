/* Reproductor de El viaje de Totoro: play/pausa, barra de progreso y paso al tema siguiente.
   Avisa con "disco:suena" y "disco:pausa" para que la música de fondo se calle o vuelva. */
import { conVolumen } from "./volumen.js";

const album = document.getElementById("album");
const botonDisco = document.getElementById("playAll");
const textoBoton = document.getElementById("playAllTxt");
const filas = [...album.querySelectorAll(".trk")];
const audio = new Audio();
conVolumen(v => { audio.volume = v; });
let actual = -1;

const reloj = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "–:––";
const tiempo = i => filas[i].querySelector(".tt");
const progreso = i => filas[i].querySelector(".bar i");

// Duraciones, sin descargar los temas enteros
filas.forEach((fila, i) => {
  const a = new Audio();
  a.preload = "metadata";
  a.onloadedmetadata = () => { if (i !== actual) tiempo(i).textContent = reloj(a.duration); a.removeAttribute("src"); a.load(); };
  a.src = fila.dataset.src;
});

function pintar() {
  const suena = !audio.paused;
  filas.forEach((fila, i) => {
    const esta = i === actual;
    fila.classList.toggle("on", esta);
    fila.classList.toggle("playing", esta && suena);
    fila.querySelector(".tp").setAttribute("aria-label", `${esta && suena ? "Pausar" : "Reproducir"} ${fila.dataset.titulo}`);
  });
  botonDisco.classList.toggle("playing", suena);
  textoBoton.textContent = suena ? "Pausar" : actual < 0 ? "Escuchar el disco" : "Seguir escuchando";
}

function reproducir(i) {
  if (i !== actual) { actual = i; audio.src = filas[i].dataset.src; }
  dispatchEvent(new Event("disco:suena"));
  audio.play().catch(pintar);
}
function alternar(i) {
  if (i !== actual || audio.paused) return reproducir(i);
  audio.pause();
  dispatchEvent(new Event("disco:pausa"));
}

botonDisco.addEventListener("click", () => alternar(Math.max(0, actual)));
filas.forEach((fila, i) => fila.addEventListener("click", e => {
  const barra = e.target.closest(".bar");
  if (!barra) return alternar(i);
  const r = barra.getBoundingClientRect();
  if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
}));

audio.addEventListener("play", pintar);
audio.addEventListener("pause", pintar);
audio.addEventListener("timeupdate", () => {
  progreso(actual).style.width = (audio.currentTime / audio.duration * 100 || 0) + "%";
  tiempo(actual).textContent = `${reloj(audio.currentTime)} / ${reloj(audio.duration)}`;
});
audio.addEventListener("ended", () => {
  progreso(actual).style.width = "0%";
  tiempo(actual).textContent = reloj(audio.duration);
  reproducir((actual + 1) % filas.length);
});
addEventListener("plataforma:suena", () => audio.pause());
