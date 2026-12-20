/* Música de fondo. Se configura en src/config.js → musica.
   Usa un solo <audio>, así que dos temas nunca pueden sonar a la vez:
   baja el que suena, se detiene, y recién ahí se carga y arranca el siguiente. */
import gsap from "gsap";
import { musica } from "../config.js";
import { ruta } from "../ruta.js";
import { conVolumen } from "./volumen.js";

const { partes, temas, sube, baja, pausa } = musica;
const ui = document.getElementById("st");
const boton = document.getElementById("stMain");
const saltar = document.getElementById("stSkip");
const botonEntero = document.getElementById("stFull");
const titulo = document.getElementById("stTitle");
const detalle = document.getElementById("stPart");
const barras = ui.querySelectorAll(".st-eq i");
const espera = seg => new Promise(r => setTimeout(r, seg * 1000));

/* ── Audio: <audio> → fundido → analizador → volumen elegido → parlantes ── */
const audio = new Audio();
audio.preload = "auto";
const ctx = new AudioContext();
const fundido = ctx.createGain();
const volumen = ctx.createGain();
const analizador = ctx.createAnalyser();
analizador.fftSize = 64;
const datos = new Uint8Array(analizador.frequencyBinCount);
fundido.gain.value = 0;
ctx.createMediaElementSource(audio).connect(fundido).connect(analizador).connect(volumen).connect(ctx.destination);
conVolumen(v => volumen.gain.setTargetAtTime(v, ctx.currentTime, 0.03));

/* ── Estado ── */
let actual = 0;         // parte que suena
let prendida = true;    // el botón de sonido
let cedida = false;     // está sonando el disco, Spotify o YouTube
let bloqueada = true;   // el navegador todavía no dejó sonar
let cambiando = true;   // en medio de un cambio de tema
let turno = 0;          // cada orden nueva deja sin efecto a las anteriores
let fallas = 0;
let entero = false;     // temas enteros en vez de partes
try { entero = localStorage.getItem("entero") === "si"; } catch (e) {}

/* ── Fundidos ── */
let rampa = { de: 0, a: 0, t: 0, seg: 0 };
function fundir(a, seg) {
  const t = ctx.currentTime, g = fundido.gain;
  const k = rampa.seg ? Math.min(1, (t - rampa.t) / rampa.seg) : 1;
  const de = rampa.de + (rampa.a - rampa.de) * k;
  g.cancelScheduledValues(t);
  g.setValueAtTime(de, t);
  g.linearRampToValueAtTime(a, t + seg);
  rampa = { de, a, t, seg };
}

async function apagar(seg) {
  const mio = turno;
  if (audio.paused) return;
  fundir(0, seg);
  await espera(seg + 0.05);
  if (mio === turno) audio.pause();
}

function cargar(archivo, desde) {
  const src = new URL(ruta(archivo), location).href;
  if (audio.src === src && audio.readyState >= 1) { audio.currentTime = desde; return; }
  return new Promise(listo => {
    audio.onloadedmetadata = () => { audio.currentTime = desde; listo(); };
    audio.onerror = () => listo();
    audio.src = src;
  });
}

/* ── Pasar a una parte: apagar, silencio, arrancar ── */
async function pasarA(i, bajada = 0.6, subida = sube) {
  const mio = ++turno;
  const vigente = () => mio === turno;
  cambiando = true;

  const sonaba = !audio.paused;
  await apagar(bajada);
  if ((sonaba || audio.ended) && vigente()) await espera(pausa);
  if (!vigente()) return;
  fundir(0, 0);

  actual = (i + partes.length) % partes.length;
  const parte = partes[actual];
  mostrar();
  await cargar(temas[parte.tema].archivo, entero ? 0 : parte.desde);
  if (!vigente()) return;

  try {
    await audio.play();
    // Algunos navegadores dan play pero dejan el sonido suspendido hasta el primer toque
    if (ctx.state !== "running") await Promise.race([ctx.resume(), espera(0.3)]);
    if (!vigente()) return;
    if (ctx.state !== "running") { audio.pause(); bloqueada = true; return mostrar(); }
    empezo(entero ? 0.1 : Math.min(subida, parte.dura / 3));
  } catch (e) {
    if (!vigente()) return;
    if (e.name === "NotAllowedError") { bloqueada = true; mostrar(); }
    else if (++fallas < partes.length) pasarA(i + 1); // archivo que no carga: sigue con el próximo
  }
}

function empezo(subida) {
  bloqueada = cambiando = false;
  fallas = 0;
  fundir(1, subida);
  mostrar();
}

// Al acercarse el final de la parte, empieza el cambio (la bajada termina justo en el final)
audio.addEventListener("timeupdate", () => {
  if (cambiando || entero) return; // entero: suena hasta que termina solo ("ended")
  const { desde, dura } = partes[actual];
  const resta = Math.min(desde + dura, audio.duration || Infinity) - audio.currentTime;
  const bajada = Math.min(baja, dura / 3);
  if (resta <= bajada) pasarA(actual + 1, Math.max(0.2, resta));
});
audio.addEventListener("ended", () => pasarA(actual + 1));

/* ── Arranque: intenta solo; si el navegador no deja, con el primer toque ── */
function desbloquear() {
  if (!bloqueada || !prendida || cedida) return;
  const mio = ++turno;
  ctx.resume();
  audio.play().then(() => { if (mio === turno) empezo(sube); }).catch(() => {});
}
for (const ev of ["pointerdown", "keydown", "touchend", "click"]) {
  addEventListener(ev, e => { if (!ui.contains(e.target)) desbloquear(); }, { capture: true, passive: true });
}

/* ── Controles ── */
boton.addEventListener("click", () => {
  if (bloqueada && prendida && !cedida) return desbloquear();
  if (cedida) { cedida = false; return pasarA(actual + 1); }
  prendida = !prendida;
  if (prendida) pasarA(actual);
  else { turno++; apagar(0.6); }
  mostrar();
});
botonEntero.addEventListener("click", () => {
  entero = !entero;
  try { localStorage.setItem("entero", entero ? "si" : "no"); } catch (e) {}
  if (prendida && !cedida) pasarA(actual); // el mismo tema, desde el principio o desde su parte
  mostrar();
});
document.getElementById("stVol").addEventListener("change", desbloquear);
saltar.addEventListener("click", () => { if (!cedida && !bloqueada) pasarA(actual + 1); });

// Otro reproductor toma la posta: la música de fondo se calla, y vuelve si el disco se pausa
function ceder() { cedida = true; turno++; apagar(0.3); mostrar(); }
addEventListener("disco:suena", ceder);
addEventListener("plataforma:suena", ceder);
addEventListener("disco:pausa", () => {
  if (!cedida) return;
  cedida = false;
  if (prendida) pasarA(actual + 1);
  mostrar();
});

/* ── Lo que se ve ── */
function mostrar() {
  const [a, b] =
    !prendida ? ["Sonido apagado", "Tocá para volver a escuchar"] :
    cedida    ? ["En pausa", "Tocá para volver a la música"] :
    bloqueada ? ["Destino es andar", "Suena al primer toque en la página"] :
                [temas[partes[actual].tema].titulo, entero ? "Tema entero" : "De " + musica.disco];
  titulo.textContent = a;
  detalle.textContent = b;
  ui.classList.toggle("on", prendida);
  boton.setAttribute("aria-pressed", prendida);
  saltar.hidden = !prendida;
  botonEntero.setAttribute("aria-pressed", entero);
}

// Barritas y --lvl: el nivel del sonido, que el CSS usa para que los fondos respiren
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
gsap.ticker.add(() => {
  if (audio.paused) datos.fill(0);
  else analizador.getByteFrequencyData(datos);
  [1, 4, 9, 16].forEach((f, i) => { barras[i].style.height = 4 + (datos[f] / 255) * 20 + "px"; });
  if (quieto) return;
  const graves = datos.slice(0, 12).reduce((a, b) => a + b, 0) / (12 * 255);
  document.documentElement.style.setProperty("--lvl", graves.toFixed(3));
});

mostrar();
pasarA(0);
