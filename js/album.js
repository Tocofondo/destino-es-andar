/* Reproductor de El viaje de Totoro (totoro.html)
   Lista de temas con play/pausa, barra de progreso y paso automático al siguiente.
   Arranca solo: intenta sonar al cargar y, si el navegador lo bloquea,
   con el primer toque, clic o tecla en la página. */
{
const temas = (window.BANDA || {}).totoro || [];
const $ = id => document.getElementById(id);
const list = $("tracks");
if (list && temas.length) {

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "–:––";
const audio = new Audio();
audio.preload = "metadata";
let cur = -1, wanted = false, blocked = false;

list.innerHTML = temas.map((t, i) => `
  <li class="trk" data-i="${i}">
    <button class="tp" type="button" aria-label="Reproducir ${esc(t.titulo)}"><span>${i + 1}</span></button>
    <span class="tn">${esc(t.titulo)}</span>
    <span class="tt" data-t>–:––</span>
    <span class="bar"><i></i></span>
  </li>`).join("");
const rows = [...list.children];

// Duraciones sin descargar los temas enteros
temas.forEach((t, i) => {
  const a = new Audio();
  a.preload = "metadata";
  a.src = t.archivo;
  a.addEventListener("loadedmetadata", () => { rows[i].querySelector("[data-t]").textContent = fmt(a.duration); a.src = ""; }, { once: true });
});

function paint() {
  const playing = !audio.paused;
  rows.forEach((r, i) => {
    r.classList.toggle("on", i === cur);
    r.classList.toggle("playing", i === cur && playing);
    r.querySelector(".tp").setAttribute("aria-label", `${i === cur && playing ? "Pausar" : "Reproducir"} ${temas[i].titulo}`);
  });
  $("album").classList.toggle("playing", playing);
  $("playAll").classList.toggle("playing", playing);
  $("playAllTxt").textContent = blocked ? "Suena al primer toque" : playing ? "Pausar" : cur < 0 ? "Escuchar el disco" : "Seguir escuchando";
}

async function play(i) {
  if (i !== cur) {
    cur = i;
    audio.src = temas[i].archivo;
  }
  wanted = true;
  try { await audio.play(); blocked = false; }
  catch (e) { blocked = true; }
  paint();
}
function toggle(i) {
  if (i === cur && !audio.paused) { wanted = false; audio.pause(); }
  else play(i);
}

rows.forEach((r, i) => {
  r.addEventListener("click", e => {
    if (e.target.closest(".bar")) return;
    toggle(i);
  });
  r.querySelector(".bar").addEventListener("click", e => {
    if (i !== cur || !audio.duration) return;
    const b = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - b.left) / b.width) * audio.duration;
  });
});
$("playAll").addEventListener("click", () => toggle(cur < 0 ? 0 : cur));

audio.addEventListener("timeupdate", () => {
  if (cur < 0) return;
  const r = rows[cur];
  r.querySelector(".bar i").style.width = (audio.currentTime / audio.duration * 100 || 0) + "%";
  r.querySelector("[data-t]").textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
});
audio.addEventListener("ended", () => {
  const r = rows[cur];
  r.querySelector(".bar i").style.width = "0%";
  r.querySelector("[data-t]").textContent = fmt(audio.duration);
  play((cur + 1) % temas.length);
});
audio.addEventListener("play", paint);
audio.addEventListener("pause", paint);

// Si arrancan Spotify o YouTube, el disco se pausa
addEventListener("embed-play", () => { wanted = false; audio.pause(); });

// Arranque automático
function unlock(e) {
  if (!blocked || !wanted) return;
  if (e && e.target.closest && e.target.closest(".album, .screen")) return;
  play(cur);
}
for (const ev of ["pointerdown", "keydown", "touchend"]) addEventListener(ev, unlock, { capture: true, passive: true });
play(0);
}
}
