/* Animaciones de scroll y cursor, con GSAP (https://gsap.com/docs).
   Para sumar una nueva, este es el lugar. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add("listo"); // ver el final de "Aparición" en animaciones.css

// Menú: fondo sólido apenas se baja
ScrollTrigger.create({ start: 40, end: "max", toggleClass: { targets: ".nav", className: "solid" } });

// Bloques que aparecen una vez al llegar (el cómo está en animaciones.css)
gsap.utils.toArray(".reveal").forEach(el => {
  ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => el.classList.add("in") });
});

// Fotos: aparecen al entrar y se desvanecen al irse
gsap.utils.toArray(".shot").forEach(el => {
  ScrollTrigger.create({ trigger: el, start: "top 88%", end: "bottom 12%", toggleClass: "in" });
});

const mm = gsap.matchMedia();

// Fotos de Totoro: las angostas se mueven más que las anchas, da profundidad
mm.add("(min-width: 701px) and (prefers-reduced-motion: no-preference)", () => {
  gsap.utils.toArray(".photos.day .shot").forEach(el => {
    const k = el.classList.contains("sq") ? 0.08 : 0.04;
    const y = () => (innerHeight + el.offsetHeight) / 2 * k;
    gsap.fromTo(el, { y: () => -y() }, {
      y, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true }
    });
  });
});

// Luz que sigue al cursor
mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
  const luz = document.querySelector(".glow");
  if (!luz) return;
  gsap.set(luz, { x: innerWidth / 2, y: innerHeight * 0.3 });
  const x = gsap.quickTo(luz, "x", { duration: 0.5, ease: "power3" });
  const y = gsap.quickTo(luz, "y", { duration: 0.5, ease: "power3" });
  const mover = e => { x(e.clientX); y(e.clientY); };
  addEventListener("pointermove", mover, { passive: true });
  return () => removeEventListener("pointermove", mover);
});

document.fonts.ready.then(() => ScrollTrigger.refresh());
