/*
  Las fotos de cada disco, en el orden en que aparecen.
  c = columnas que ocupa (de 12) · mt = cuánto baja · sq = foto angosta · full = ancho completo
*/
import tapa from "./img/totoro-cover.jpg";
import portada from "./img/hero.jpg";
const t = import.meta.glob("./img/totoro/*.jpg", { eager: true, import: "default" });
const foto = n => t[`./img/totoro/${n}.jpg`];
const b = import.meta.glob("./img/belgrano/*.jpg", { eager: true, import: "default" });
const belgrano = n => b[`./img/belgrano/${n}.jpg`];

export const fotosBelgrano = [
  { img: belgrano("f04"), full: true },
  { img: belgrano("f01"), c: "1 / span 7" },
  { img: belgrano("n02"), c: "9 / span 4", sq: true },
  { img: belgrano("n07"), c: "2 / span 4", sq: true },
  { img: belgrano("f03"), c: "7 / span 6" },
  { img: belgrano("f05"), c: "2 / span 10" },
  { img: belgrano("n01"), c: "1 / span 5", sq: true },
  { img: belgrano("n05"), c: "7 / span 5", sq: true },
  { img: belgrano("f02"), c: "1 / span 8" },
  { img: belgrano("n09"), c: "9 / span 4", sq: true },
  { img: belgrano("f06"), c: "3 / span 8" },
  { img: belgrano("n04"), c: "1 / span 5", sq: true },
  { img: belgrano("f07"), c: "6 / span 7" },
  { img: belgrano("n03"), c: "2 / span 4", sq: true },
  { img: belgrano("f09"), c: "7 / span 6" },
  { img: belgrano("f11"), c: "1 / span 7" },
  { img: belgrano("n08"), c: "9 / span 4", sq: true },
  { img: belgrano("f08"), c: "2 / span 10" },
  { img: belgrano("n06"), c: "1 / span 4", sq: true },
  { img: belgrano("f10"), c: "6 / span 7" },
  { img: belgrano("n10"), c: "2 / span 4", sq: true },
  { img: belgrano("n12"), c: "8 / span 4", sq: true },
  { img: belgrano("f12"), c: "1 / span 6" },
  { img: belgrano("n13"), c: "8 / span 5", sq: true },
  { img: belgrano("n14"), c: "3 / span 8", sq: true },
  { img: portada, full: true }
];

export const fotosTotoro = [
  { img: foto("t10"), alt: "Destino en la terraza mirando el horizonte", full: true },
  { img: foto("t01"), c: "1 / span 7" },
  { img: foto("t05"), alt: "Martu", c: "9 / span 4", mt: "14%", sq: true },
  { img: foto("t09"), alt: "Martin", c: "2 / span 4", sq: true },
  { img: foto("t02"), c: "7 / span 6", mt: "16%" },
  { img: foto("t04"), alt: "Facu y Martin", c: "1 / span 5", sq: true },
  { img: foto("t07"), alt: "Martu", c: "7 / span 4", mt: "10%", sq: true },
  { img: foto("t03"), c: "2 / span 10" },
  { img: foto("t08"), alt: "Facu", c: "1 / span 4", sq: true },
  { img: foto("t06"), alt: "Martin", c: "7 / span 5", mt: "18%", sq: true },
  { img: tapa, alt: "El viaje de Totoro", c: "3 / span 6", sq: true }
];
