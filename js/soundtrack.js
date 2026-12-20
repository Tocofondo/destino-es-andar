/* Banda sonora del recorrido
   Cada zona de la página arranca una parte de un tema; cuando la parte termina,
   sigue con la siguiente. Los cambios de zona hacen un fundido cruzado.
   Se configura en js/config.js → soundtrack. */
{
const B = window.BANDA || {};
const S = B.soundtrack || {};
const temas = S.temas || B.totoro || [], partes = S.partes || [], zonas = S.zonas || {};
if (temas.length && partes.length) {

const $ = id => document.getElementById(id);
const FADE = 1.6;                    // segundos de fundido
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const useGraph = location.protocol !== "file:";   // Web Audio no lee archivos locales en Chrome

const ui = $("st"), main = $("stMain"), skip = $("stSkip");
ui.hidden = false;

let ctx = null, analyser = null, data = null;
const decks = [0, 1].map(() => {
  const el = new Audio();
  el.preload = "none";
  return { el, gain: null, part: -1 };
});
let live = 0;            // deck que suena
let cur = -1;            // parte actual
let on = false, zone = null, advancing = false, silent = false, blocked = false;

function setupGraph() {
  if (ctx || !useGraph) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  analyser = ctx.createAnalyser();
  analyser.fftSize = 64;
  data = new Uint8Array(analyser.frequencyBinCount);
  analyser.connect(ctx.destination);
  decks.forEach(d => {
    const src = ctx.createMediaElementSource(d.el);
    d.gain = ctx.createGain();
    d.gain.gain.value = 0;
    src.connect(d.gain).connect(analyser);
  });
}

function fadeTo(d, v, secs) {
  if (d.gain) {
    const g = d.gain.gain, t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(v, t + secs);
  } else {
    const from = d.el.volume, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / (secs * 1000));
      d.el.volume = from + (v - from) * k;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  if (v === 0) setTimeout(() => { if (decks[live] !== d || silent || !on) d.el.pause(); }, secs * 1000 + 60);
}

function load(el, src, t) {
  return new Promise(res => {
    const go = () => { try { el.currentTime = t; } catch (e) {} res(); };
    if (el.dataset.src === src && el.readyState >= 1) return go();
    el.dataset.src = src;
    el.preload = "auto";
    el.src = src;
    el.addEventListener("loadedmetadata", go, { once: true });
    el.addEventListener("error", () => res(), { once: true });
  });
}

async function playPart(i) {
  if (!partes.length) return;
  i = ((i % partes.length) + partes.length) % partes.length;
  const p = partes[i], tema = temas[p.tema] || temas[0];
  const old = decks[live], next = decks[1 - live];
  live = 1 - live;
  cur = i; next.part = i; silent = false;
  label();
  if (next.gain) next.gain.gain.value = 0; else next.el.volume = 0;
  await load(next.el, tema.archivo, p.desde || 0);
  if (decks[live] !== next || !on) return;
  try { await next.el.play(); blocked = false; }
  catch (e) { blocked = true; advancing = false; label(); return; }
  fadeTo(next, 1, FADE);
  fadeTo(old, 0, FADE);
  advancing = false;
}

function hush() {
  silent = true;
  decks.forEach(d => fadeTo(d, 0, FADE));
  label();
}

function label() {
  if (!on) { $("stTitle").textContent = "Sonido apagado"; $("stPart").textContent = "Tocá para volver a escuchar"; return; }
  if (blocked) { $("stTitle").textContent = "Belgrano Oeste"; $("stPart").textContent = "Suena al primer toque en la página"; return; }
  if (silent) { $("stTitle").textContent = "En pausa"; $("stPart").textContent = "Tocá para seguir escuchando"; return; }
  const p = partes[cur] || {}, tema = temas[p.tema] || {};
  $("stTitle").textContent = tema.titulo || "Belgrano Oeste";
  $("stPart").textContent = p.nombre || (S.disco ? "De " + S.disco : "");
}

/* ── Zonas: dónde está la persona ── */
const shotZones = Object.keys(zonas).filter(k => /^fotos-\d+$/.test(k)).map(k => [+k.split("-")[1], k]).sort((a, b) => a[0] - b[0]);
function zoneNow() {
  const mid = innerHeight * 0.55;
  let z = null;
  for (const sec of document.querySelectorAll("main > section")) {
    if (sec.getBoundingClientRect().top < mid) z = sec.id;
  }
  if (z === "fotos" && shotZones.length) {
    let n = 0;
    document.querySelectorAll("#fotos .shot").forEach((s, i) => { if (s.getBoundingClientRect().top < mid) n = i + 1; });
    let k = null;
    for (const [from, key] of shotZones) if (n >= from) k = key;
    if (k) z = k;
  }
  return z;
}
let timer = 0;
function onScroll() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const z = zoneNow();
    if (z === zone) return;
    zone = z;
    if (!on) return;
    if (z === "escuchar") return hush();
    if (!(z in zonas)) return;
    // Si ese lugar pide el mismo tema que ya suena, no lo reinicia
    const same = cur >= 0 && partes[zonas[z]].tema === partes[cur].tema;
    if (silent || !same) playPart(zonas[z]);
  }, 350);
}
addEventListener("scroll", onScroll, { passive: true });

/* ── Avance automático + visuales que reaccionan ── */
const bars = [...ui.querySelectorAll(".st-eq i")];
const root = document.documentElement;
let lvlFake = 0;
function tick() {
  requestAnimationFrame(tick);
  const d = decks[live];
  if (on && !silent && !advancing && cur >= 0 && !d.el.paused) {
    const p = partes[cur];
    const end = p.hasta == null ? d.el.duration : p.hasta;
    const nx = partes[(cur + 1) % partes.length];
    const seguido = nx.tema === p.tema && nx.desde === p.hasta;
    // Parte siguiente del mismo tema: sigue de corrido, sin cortar
    if (seguido && d.el.currentTime >= p.hasta) { cur = (cur + 1) % partes.length; d.part = cur; label(); }
    else if (!seguido && end && d.el.currentTime >= end - FADE) { advancing = true; playPart(cur + 1); }
  }
  let lvl = 0, vals = [0, 0, 0, 0];
  if (on && !silent) {
    if (analyser) {
      analyser.getByteFrequencyData(data);
      vals = [1, 4, 9, 16].map(i => data[i] / 255);
      lvl = data.slice(0, 12).reduce((a, b) => a + b, 0) / (12 * 255);
    } else {
      lvlFake += 0.15;
      vals = [0, 1, 2, 3].map(i => 0.4 + 0.4 * Math.sin(lvlFake + i * 1.7));
      lvl = 0.3;
    }
  }
  bars.forEach((b, i) => b.style.height = (4 + vals[i] * 20).toFixed(1) + "px");
  if (!calm) root.style.setProperty("--lvl", lvl.toFixed(3));
}
requestAnimationFrame(tick);

/* ── Controles ── */
function toggle(force) {
  on = force ?? !on;
  ui.classList.toggle("on", on);
  main.setAttribute("aria-pressed", on);
  skip.hidden = !on;
  if (on) {
    setupGraph();
    if (ctx && ctx.state === "suspended") ctx.resume();
    zone = zoneNow();
    const start = zone === "escuchar" ? null : (zonas[zone] ?? zonas.inicio ?? 0);
    if (start == null) hush(); else playPart(start);
  } else {
    decks.forEach(d => fadeTo(d, 0, 0.8));
    root.style.setProperty("--lvl", 0);
  }
  label();
}
main.addEventListener("click", () => { if (blocked) unlock(); else toggle(); });

/* ── Arranque automático ──
   Intenta sonar apenas carga la página. Si el navegador lo bloquea
   (pasa en casi todos hasta que la persona interactúa), arranca solo
   con el primer toque, clic o tecla en cualquier parte de la web. */
function unlock() {
  if (!blocked) return;
  if (ctx && ctx.state === "suspended") ctx.resume();
  const d = decks[live];
  d.el.play().then(() => { blocked = false; fadeTo(d, 1, FADE); label(); }).catch(() => {});
}
for (const ev of ["pointerdown", "keydown", "touchend"]) {
  addEventListener(ev, e => { if (!ui.contains(e.target)) unlock(); }, { capture: true, passive: true });
}
toggle(true);
skip.addEventListener("click", () => playPart(cur + 1));
// Si arrancan Spotify/YouTube, la banda sonora se calla
addEventListener("embed-play", () => { if (on) hush(); });
}
}
