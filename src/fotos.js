/*
  Fotos de El viaje de Totoro, en el orden en que aparecen.
  c = columnas que ocupa (de 12) · mt = cuánto baja · sq = foto angosta · full = ancho completo
  Las fotos de Belgrano Oeste están guardadas en src/img/belgrano, por ahora sin usar.
*/
import tapa from "./img/totoro-cover.jpg";
const t = import.meta.glob("./img/totoro/*.jpg", { eager: true, import: "default" });
const foto = n => t[`./img/totoro/${n}.jpg`];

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
