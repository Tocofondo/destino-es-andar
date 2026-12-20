/* Foto en grande, con flechas y teclado */
const lb = document.getElementById("lightbox");
const img = document.getElementById("lbImg");
const fotos = [...document.querySelectorAll(".shot")];
let actual = 0;

function ver(i) {
  actual = (i + fotos.length) % fotos.length;
  img.src = fotos[actual].dataset.grande;
  img.alt = fotos[actual].querySelector("img").alt;
  if (!lb.open) lb.showModal();
}
fotos.forEach((f, i) => f.addEventListener("click", () => ver(i)));
document.getElementById("lbClose").addEventListener("click", () => lb.close());
document.getElementById("lbPrev").addEventListener("click", () => ver(actual - 1));
document.getElementById("lbNext").addEventListener("click", () => ver(actual + 1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") ver(actual - 1);
  if (e.key === "ArrowRight") ver(actual + 1);
});
