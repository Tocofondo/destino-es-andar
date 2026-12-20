/*
  CONFIGURACIÓN DE LA BANDA
  ─────────────────────────
  Pegá acá los links tal cual los copiás de la app (botón "Compartir → Copiar link").
  La página los convierte sola en reproductores.

  Spotify acepta: artista, álbum, canción o playlist
    ej: https://open.spotify.com/artist/XXXXXXXX
        https://open.spotify.com/album/XXXXXXXX
  YouTube acepta: video, playlist o short
    ej: https://www.youtube.com/watch?v=XXXXXXXX
        https://youtu.be/XXXXXXXX
        https://www.youtube.com/playlist?list=XXXXXXXX

  Si un link queda vacío (""), el reproductor muestra "Próximamente".
*/
// Reproductores de la sección "Escuchar"
export const plataformas = {
  spotify: "https://open.spotify.com/intl-es/album/6Q1w628D35Pr5EY5iX9kpp",
  youtube: "https://www.youtube.com/playlist?list=PLplysFAFoO75HCbCQjpX4SWnJOGiTkG4F"
};

// Links de redes (los vacíos no se muestran)
export const redes = {
  linktree:  "https://linktr.ee/destinoesandar",
  spotify:   plataformas.spotify,
  youtube:   plataformas.youtube,
  instagram: "https://www.instagram.com/destinoesandar",
  tiktok:    ""
};

// Primer disco: El viaje de Totoro (archivos en public/audio)
export const totoro = [
  { titulo: "Me mantiene viva",     archivo: "audio/01-me-mantiene-viva.mp3" },
  { titulo: "Callejón sin salida",  archivo: "audio/02-callejon-sin-salida.mp3" },
  { titulo: "Espacio tiempo",       archivo: "audio/03-espacio-tiempo.mp3" },
  { titulo: "Bastante despierto",   archivo: "audio/04-bastante-despierto.mp3" },
  { titulo: "El destino es andar",  archivo: "audio/05-el-destino-es-andar.mp3" }
];

/*
  MÚSICA DE FONDO (suena sola en las dos páginas)
  Pasa por las partes en orden. Cada tema se apaga del todo y recién después
  arranca el siguiente. Al terminar, vuelve a empezar.
  - temas:  la lista de donde salen. Cuando Belgrano Oeste tenga audio, va la suya.
  - partes: en el orden en que suenan. "tema" es la posición en la lista
            (0 = el primero), "desde" el segundo donde arranca y "dura"
            cuántos segundos suena, fundidos incluidos.
  - volumen: con cuánto arranca, de 0 a 1 (0.5 = la mitad). Después lo elige cada persona.
  - sube / baja / pausa: segundos de entrada, de salida y de silencio entre temas.
*/
export const musica = {
  disco: "El viaje de Totoro",
  temas: totoro,
  volumen: 0.5,
  sube: 2,
  baja: 3,
  pausa: 0.4,
  partes: [
    { tema: 0, desde: 62.8,  dura: 40 }, // Me mantiene viva
    { tema: 1, desde: 62.2,  dura: 40 }, // Callejón sin salida
    { tema: 2, desde: 163,   dura: 40 }, // Espacio tiempo
    { tema: 3, desde: 91.9,  dura: 40 }, // Bastante despierto
    { tema: 4, desde: 102.6, dura: 40 } // El destino es andar
  ]
};
