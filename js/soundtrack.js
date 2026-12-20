/* Música de fondo (index.html y totoro.html)
   Pasa por los temas en orden, un fragmento de cada uno durante unos segundos,
   con fundidos largos entre tema y tema. Vuelve a empezar al terminar.
   Se configura en js/config.js → soundtrack. */
{
const B = window.BANDA || {};
const S = B.soundtrack || {};
const temas = S.temas || B.totoro || [];
const SEG = S.segundos || 25;          // cuánto suena cada fragmento
const FADE = S.fundido || 6;           // duración del fundido entre temas
const partes = (S.partes || []).map(p => ({ ...p, hasta: p.hasta ?? (p.desde || 0) + SEG }));
const ui = document.getElementById("st");

if (ui && temas.length && partes.length) {

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const useGraph = location.protocol !== "file:";   // Web Audio no lee archivos locales en Chrome
const main = $("stMain"), skip = $("stSkip");
ui.hidden = false;

let ctx = null, analyser = null, data = null;
const decks = [0, 1].map(() => { const el = new Audio(); el.preload = "none"; return { el, gain: null }; });
let live = 0, cur = -1;
let on = true, blocked = false, held = false, advancing = false;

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

// Fundido de potencia constante: suena parejo, sin bajón en el medio
function fadeTo(d, v, secs) {
  if (d.gain) {
    const g = d.gain.gain, t = ctx.currentTime, from = g.value, n = 64, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      curve[i] = v > from ? from + (v - from) * Math.sin(k * Math.PI / 2) : v + (from - v) * Math.cos(k * Math.PI / 2);
    }
    g.cancelScheduledValues(t);
    try { g.setValueCurveAtTime(curve, t, Math.max(0.05, secs)); } catch (e) { g.setValueAtTime(v, t); }
  } else {
    const from = d.el.volume, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / (secs * 1000));
      d.el.volume = v > from ? from + (v - from) * Math.sin(k * Math.PI / 2) : v + (from - v) * Math.cos(k * Math.PI / 2);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  if (v === 0) setTimeout(() => { if (decks[live] !== d || !on || held) d.el.pause(); }, secs * 1000 + 80);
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

async function playPart(i, fade = FADE) {
  i = ((i % partes.length) + partes.length) % partes.length;
  const p = partes[i], tema = temas[p.tema] || temas[0];
  const old = decks[live], next = decks[1 - live];
  live = 1 - live;
  cur = i;
  label();
  if (next.gain) { next.gain.gain.cancelScheduledValues(0); next.gain.gain.value = 0; } else next.el.volume = 0;
  await load(next.el, tema.archivo, p.desde || 0);
  if (decks[live] !== next || !on || held) { advancing = false; return; }
  try { await next.el.play(); blocked = false; }
  catch (e) { blocked = true; advancing = false; label(); return; }
  // Algunos navegadores dejan reproducir pero mantienen el audio en silencio hasta el primer toque
  if (ctx && ctx.state !== "running") {
    try { await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 300))]); } catch (e) {}
    if (ctx.state !== "running") blocked = true;
  }
  fadeTo(next, 1, fade);
  fadeTo(old, 0, fade);
  advancing = false;
  label();
}

function label() {
  const t = $("stTitle"), s = $("stPart");
  if (!on) { t.textContent = "Sonido apagado"; s.textContent = "Tocá para volver a escuchar"; return; }
  if (held) { t.textContent = "En pausa"; s.textContent = "Tocá para volver a la música"; return; }
  if (blocked) { t.textContent = "Destino es andar"; s.textContent = "Suena al primer toque en la página"; return; }
  const p = partes[cur] || {}, tema = temas[p.tema] || {};
  t.textContent = tema.titulo || "Destino es andar";
  s.textContent = S.disco ? "De " + S.disco : "";
}

/* ── Paso de un tema al otro por tiempo + visuales ── */
const bars = [...ui.querySelectorAll(".st-eq i")];
const root = document.documentElement;
let fake = 0;
function tick() {
  requestAnimationFrame(tick);
  const d = decks[live];
  const sounding = on && !held && !blocked && cur >= 0 && !d.el.paused;
  if (sounding && !advancing) {
    const p = partes[cur];
    const end = Math.min(p.hasta, d.el.duration || Infinity);
    if (d.el.currentTime >= end - FADE) { advancing = true; playPart(cur + 1); }
  }
  let lvl = 0, vals = [0, 0, 0, 0];
  if (sounding) {
    if (analyser) {
      analyser.getByteFrequencyData(data);
      vals = [1, 4, 9, 16].map(i => data[i] / 255);
      lvl = data.slice(0, 12).reduce((a, b) => a + b, 0) / (12 * 255);
    } else {
      fake += 0.12;
      vals = [0, 1, 2, 3].map(i => 0.4 + 0.4 * Math.sin(fake + i * 1.7));
      lvl = 0.3;
    }
  }
  bars.forEach((b, i) => b.style.height = (4 + vals[i] * 20).toFixed(1) + "px");
  if (!calm) root.style.setProperty("--lvl", lvl.toFixed(3));
}
requestAnimationFrame(tick);

/* ── Controles ── */
function setOn(v) {
  on = v;
  ui.classList.toggle("on", on);
  main.setAttribute("aria-pressed", on);
  skip.hidden = !on;
  if (on) { held = false; setupGraph(); if (ctx && ctx.state === "suspended") ctx.resume(); playPart(cur < 0 ? 0 : cur, 2); }
  else { decks.forEach(d => fadeTo(d, 0, 1)); root.style.setProperty("--lvl", 0); }
  label();
}
function unlock() {
  if (!blocked || !on || held) return;
  setupGraph();
  if (ctx && ctx.state === "suspended") ctx.resume();
  const d = decks[live], other = decks[1 - live];
  d.el.play().then(() => { blocked = false; advancing = false; fadeTo(d, 1, 2); label(); }).catch(() => {});
  // Habilita también el otro reproductor con este mismo toque (Safari lo pide), así el próximo tema no queda bloqueado
  const nx = partes[(cur + 1) % partes.length], src = (temas[nx.tema] || temas[0]).archivo;
  if (other.el.dataset.src !== src) { other.el.dataset.src = src; other.el.preload = "auto"; other.el.src = src; }
  other.el.muted = true;
  other.el.play().then(() => { other.el.pause(); other.el.muted = false; }).catch(() => { other.el.muted = false; });
}
main.addEventListener("click", () => {
  if (blocked) unlock();
  else if (held) { held = false; playPart(cur + 1, 2); label(); }
  else setOn(!on);
});
skip.addEventListener("click", () => { if (!held) playPart(cur + 1, 2); });

// Otro reproductor (disco completo, Spotify o YouTube) toma el control: la música de fondo se calla
const hold = () => { held = true; decks.forEach(d => fadeTo(d, 0, 1.5)); label(); };
addEventListener("ext-play", hold);
addEventListener("embed-play", hold);
// Si ese reproductor se pausa, vuelve la música de fondo
addEventListener("ext-stop", () => { if (held && on) { held = false; playPart(cur + 1, 3); label(); } });

/* ── Arranque automático ──
   Intenta sonar apenas carga la página; si el navegador lo bloquea,
   arranca con el primer toque, clic o tecla en cualquier parte. */
for (const ev of ["pointerdown", "keydown", "touchend"]) {
  addEventListener(ev, e => { if (!ui.contains(e.target)) unlock(); }, { capture: true, passive: true });
}
ui.classList.add("on");
main.setAttribute("aria-pressed", "true");
skip.hidden = false;
setupGraph();
playPart(0, 2);
}
}
