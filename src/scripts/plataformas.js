/* Spotify / YouTube: pestañas y reproductor que te sigue por la página.
   Al darle play (o tocar "Seguir escuchando"), cuando salís de la sección
   se acomoda abajo a la derecha sin cortarse. */
const $ = id => document.getElementById(id);
const pestanas = [...document.querySelectorAll(".tabs button")];
const slot = $("slot"), pantalla = $("screen"), seguir = $("follow");
let sigue = false, visible = true, actual = "spotify";

function elegir(nombre) {
  actual = nombre;
  pantalla.replaceChildren($(`embed-${nombre}`).content.cloneNode(true));
  pestanas.forEach(b => b.setAttribute("aria-selected", b.dataset.p === nombre));
  acomodar();
}
function acomodar() {
  const flota = sigue && !visible;
  if (flota && !slot.classList.contains("docked")) slot.style.minHeight = pantalla.offsetHeight + "px";
  slot.classList.toggle("docked", flota);
  if (!flota) slot.style.minHeight = "";
  slot.style.setProperty("--dh", (flota && actual === "youtube" ? pantalla.offsetHeight : 80) + "px");
  seguir.textContent = sigue ? "Te sigue mientras navegás ✓" : "Seguir escuchando mientras navego";
}

pestanas.forEach(b => b.addEventListener("click", () => elegir(b.dataset.p)));
seguir.addEventListener("click", () => { sigue = !sigue; acomodar(); });
$("dockClose").addEventListener("click", () => { sigue = false; acomodar(); });
new IntersectionObserver(([e]) => { visible = e.isIntersecting; acomodar(); }, { threshold: 0.1 }).observe(slot);

// Un clic dentro del reproductor (play) le saca el foco a la ventana y se lo da al iframe
addEventListener("blur", () => setTimeout(() => {
  if (!pantalla.contains(document.activeElement)) return;
  sigue = true;
  acomodar();
  dispatchEvent(new Event("plataforma:suena"));
}));

elegir("spotify");
