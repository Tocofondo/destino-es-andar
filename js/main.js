{
const C = window.BANDA || { spotify: "", youtube: "", redes: {}, banda: [] };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Links → reproductores ─────────────────────────── */
function spotifyEmbed(url) {
  const u = String(url).trim();
  let m = u.match(/^spotify:(artist|album|track|playlist|episode|show):([A-Za-z0-9]+)/);
  if (!m) m = u.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(artist|album|track|playlist|episode|show)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}
function youtubeEmbed(url) {
  const u = String(url).trim();
  let list = u.match(/[?&]list=([A-Za-z0-9_-]+)/);
  let id = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/);
  if (id) return `https://www.youtube-nocookie.com/embed/${id[1]}?rel=0${list ? "&list=" + list[1] : ""}`;
  if (list) return `https://www.youtube-nocookie.com/embed/videoseries?list=${list[1]}`;
  return null;
}
const embedFor = { spotify: spotifyEmbed, youtube: youtubeEmbed };

let saved = {};
try { saved = JSON.parse(localStorage.getItem("dea-links") || "{}"); } catch (e) {}
const links = { spotify: saved.spotify || C.spotify, youtube: saved.youtube || C.youtube };
if ($("screen")) {
let current = "spotify";

function render() {
  const src = links[current] && embedFor[current](links[current]);
  const screen = $("screen");
  if (src) {
    screen.innerHTML = current === "spotify"
      ? `<iframe class="sp" src="${esc(src)}" title="Reproductor de Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`
      : `<iframe class="yt" src="${esc(src)}" title="Reproductor de YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
  } else {
    screen.innerHTML = `<div class="soon"><div class="eq"><i></i><i></i><i></i><i></i><i></i></div>
      <b>Próximamente</b><p>Belgrano Oeste llega pronto a ${current === "spotify" ? "Spotify" : "YouTube"}.</p></div>`;
  }
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.p === current));
  const out = [];
  if (links.spotify) out.push(`<a href="${esc(links.spotify)}" target="_blank" rel="noopener">Abrir en Spotify ↗</a>`);
  if (links.youtube) out.push(`<a href="${esc(links.youtube)}" target="_blank" rel="noopener">Abrir en YouTube ↗</a>`);
  $("outlinks").innerHTML = out.join("");
}
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => { current = b.dataset.p; render(); }));

render();

/* ── Reproductor que te sigue por la página ──────────
   Al darle play (o al tocar "Seguir escuchando"), cuando salís de la sección
   el reproductor se acomoda abajo a la derecha sin cortarse. */
const slot = $("slot"), screenEl = $("screen");
let follow = false, slotVisible = true;
function dock() {
  const on = follow && !slotVisible;
  if (on && !slot.classList.contains("docked")) slot.style.minHeight = screenEl.offsetHeight + "px";
  slot.classList.toggle("docked", on);
  if (!on) slot.style.minHeight = "";
  const yt = current === "youtube";
  slot.style.setProperty("--dh", on ? (yt ? screenEl.offsetHeight : 80) + "px" : "80px");
  $("follow").textContent = follow ? "Te sigue mientras navegás ✓" : "Seguir escuchando mientras navego";
}
new IntersectionObserver(([e]) => { slotVisible = e.isIntersecting; dock(); }, { threshold: 0.1 }).observe(slot);
// Si se hace clic dentro del reproductor (play), la ventana pierde el foco hacia el iframe
addEventListener("blur", () => {
  setTimeout(() => { if (document.activeElement && document.activeElement.tagName === "IFRAME" && screenEl.contains(document.activeElement)) { follow = true; dock(); dispatchEvent(new Event("embed-play")); } }, 0);
});
$("follow").addEventListener("click", () => { follow = !follow; dock(); });
$("dockClose").addEventListener("click", () => { follow = false; dock(); });
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", dock));
}

/* ── Books de fotos ───────────────────────────────── */
// c = columnas (de 12), mt = desplazamiento vertical, sq = foto angosta
const BOOKS = {
  book: [
    { f: "f04", t: "", full: true },
    { f: "f01", t: "", c: "1 / span 7" },
    { f: "n02", t: "", c: "9 / span 4", mt: "", sq: true },
    { f: "n07", t: "", c: "2 / span 4", sq: true },
    { f: "f03", t: "", c: "7 / span 6", mt: "" },
    { f: "f05", t: "", c: "2 / span 10" },
    { f: "n01", t: "", c: "1 / span 5", sq: true },
    { f: "n05", t: "", c: "7 / span 5", mt: "", sq: true },
    { f: "f02", t: "", c: "1 / span 8" },
    { f: "n09", t: "", c: "9 / span 4", mt: "", sq: true },
    { f: "f06", t: "", c: "3 / span 8" },
    { f: "n04", t: "", c: "1 / span 5", sq: true },
    { f: "f07", t: "", c: "6 / span 7", mt: "" },
    { f: "n03", t: "", c: "2 / span 4", sq: true },
    { f: "f09", t: "", c: "7 / span 6", mt: "" },
    { f: "f11", t: "", c: "1 / span 7" },
    { f: "n08", t: "", c: "9 / span 4", mt: "", sq: true },
    { f: "f08", t: "", c: "2 / span 10" },
    { f: "n06", t: "", c: "1 / span 4", sq: true },
    { f: "f10", t: "", c: "6 / span 7", mt: "" },
    { f: "n10", t: "", c: "2 / span 4", sq: true },
    { f: "n12", t: "", c: "8 / span 4", mt: "", sq: true },
    { f: "f12", t: "", c: "1 / span 6" },
    { f: "n13", t: "", c: "8 / span 5", mt: "", sq: true },
    { f: "n14", t: "", c: "3 / span 8", sq: true },
    { f: "hero", t: "", full: true }
  ],
  book2: [
    { f: "t10", t: "Destino en la terraza mirando el horizonte", full: true },
    { f: "t01", t: "", c: "1 / span 7" },
    { f: "t05", t: "Martu", c: "9 / span 4", mt: "14%", sq: true },
    { f: "t09", t: "Martin", c: "2 / span 4", sq: true },
    { f: "t02", t: "", c: "7 / span 6", mt: "16%" },
    { f: "t04", t: "Facu y Martin", c: "1 / span 5", sq: true },
    { f: "t07", t: "Martu", c: "7 / span 4", mt: "10%", sq: true },
    { f: "t03", t: "", c: "2 / span 10" },
    { f: "t08", t: "Facu", c: "1 / span 4", sq: true },
    { f: "t06", t: "Martin", c: "7 / span 5", mt: "18%", sq: true },
    { f: "totoro-cover", t: "El viaje de Totoro", c: "3 / span 6", sq: true }
  ]
};
const pad = n => String(n).padStart(2, "0");
const books = [];
for (const [id, list] of Object.entries(BOOKS)) {
  const el = $(id);
  if (!el) continue;
  el.innerHTML = list.map((p, i) => `
    <button class="shot${p.full ? " full" : ""}${p.sq ? " sq" : ""}" data-i="${i}"
      style="${p.c ? `--c:${p.c};` : ""}${p.mt ? `--mt:${p.mt};` : ""}" aria-label="Ver foto ${i + 1}${p.t ? ": " + esc(p.t) : ""}">
      <span class="pic"><img src="img/${p.f}.jpg" alt="${esc(p.t || "Foto de Destino es andar")}" loading="lazy" decoding="async"></span>
    </button>`).join("");
  const sec = el.closest("section");
  const counter = sec.querySelector(".counter");
  if (counter) counter.querySelector("[data-all]").textContent = pad(list.length);
  const shots = [...el.querySelectorAll(".shot")];
  books.push({ list, shots, now: counter && counter.querySelector("[data-now]") });
  shots.forEach(s => s.addEventListener("click", () => openLb(list, +s.dataset.i)));
}
const shots = books.flatMap(b => b.shots);

/* ── Lightbox ── */
const lb = $("lightbox");
let lbi = 0, lbList = [];
function openLb(list, i) {
  lbList = list;
  lbi = (i + list.length) % list.length;
  $("lbImg").src = `img/${list[lbi].f}.jpg`;
  $("lbImg").alt = list[lbi].t || "Foto de Destino es andar";
  if (!lb.open) lb.showModal();
}
$("lbClose").addEventListener("click", () => lb.close());
$("lbPrev").addEventListener("click", () => openLb(lbList, lbi - 1));
$("lbNext").addEventListener("click", () => openLb(lbList, lbi + 1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") openLb(lbList, lbi - 1);
  if (e.key === "ArrowRight") openLb(lbList, lbi + 1);
});

/* ── Redes ── */
const icons = {
  linktree: '<path d="M13.5 6.6 17 3l2 2-3.7 3.5h5.2v2.8h-5.2L19 15l-2 2-5-5-5 5-2-2 3.7-3.7H3.5V8.5h5.2L5 5l2-2 3.5 3.6V1h3zM10.5 15.5h3V23h-3z"/>',
  spotify: '<path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm5 15.9a.7.7 0 0 1-1 .2c-2.7-1.6-6-2-10-1.1a.7.7 0 1 1-.3-1.4c4.3-1 8-.6 11 1.3.3.2.4.6.3 1zm1.4-3a.9.9 0 0 1-1.2.3c-3-1.9-7.7-2.4-11.3-1.3a.9.9 0 1 1-.5-1.7c4.1-1.2 9.2-.6 12.7 1.5.4.3.5.8.3 1.2zm.1-3.2C14.9 8.6 8.9 8.4 5.4 9.4a1 1 0 1 1-.6-2c4-1.2 10.7-1 14.9 1.5a1 1 0 0 1-1.1 1.8z"/>',
  youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.8 3z"/>',
  instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.2 5.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/>',
  tiktok: '<path d="M16.6 1h-3.7v14.6a3.2 3.2 0 1 1-2.3-3.1V8.7a7 7 0 1 0 6 6.9V8.2a8.6 8.6 0 0 0 5 1.6V6.1a5 5 0 0 1-5-5.1z"/>'
};
const names = { linktree: "Linktree", spotify: "Spotify", youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok" };
const redes = { ...(C.redes || {}) };
if (!redes.spotify && links.spotify) redes.spotify = links.spotify;
if (!redes.youtube && links.youtube) redes.youtube = links.youtube;
if ($("links")) $("links").innerHTML = Object.entries(redes).filter(([, u]) => u).map(([k, u]) =>
  `<a href="${esc(u)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[k] || ""}</svg>${esc(names[k] || k)}</a>`).join("");

/* ── Aparición al hacer scroll ── */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal, .record").forEach(el => io.observe(el));

// Fotos de los books: aparecen difuminadas al entrar y se desvanecen al irse (bajando y subiendo)
const ioShots = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle("in", e.isIntersecting);
}), { threshold: 0.12, rootMargin: "-6% 0px -6% 0px" });
shots.forEach(el => ioShots.observe(el));

/* ── Scroll: nav, contador y parallax del book ── */
const nav = document.querySelector(".nav");
let ticking = false;
function onScroll() {
  ticking = false;
  nav.classList.toggle("solid", scrollY > 40);
  const vh = innerHeight;
  for (const bk of books) {
    let now = 0;
    bk.shots.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top < vh * 0.6) now = i + 1;
      if (!calm && innerWidth > 700 && r.bottom > -200 && r.top < vh + 200) {
        const k = s.classList.contains("sq") ? 0.08 : 0.04;
        s.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -k).toFixed(1) + "px");
      }
    });
    if (bk.now) bk.now.textContent = pad(Math.max(1, now));
  }
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ── Glow que sigue al cursor ── */
const glow = document.querySelector(".glow");
if (!glow) {} else if (matchMedia("(pointer: fine)").matches && !calm) {
  addEventListener("pointermove", e => {
    glow.style.setProperty("--x", e.clientX + "px");
    glow.style.setProperty("--y", e.clientY + "px");
  }, { passive: true });
} else glow.style.display = "none";

/* ── Título líquido: la turbulencia respira ── */
const turb = $("turb");
if (turb && !calm) {
  const t0 = performance.now();
  const loop = t => {
    const s = (t - t0) / 1000;
    turb.setAttribute("baseFrequency", `${(0.008 + Math.sin(s * 0.35) * 0.003).toFixed(4)} ${(0.014 + Math.cos(s * 0.27) * 0.005).toFixed(4)}`);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
}
