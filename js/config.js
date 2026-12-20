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
window.BANDA = {
  spotify: "https://open.spotify.com/intl-es/album/6Q1w628D35Pr5EY5iX9kpp",
  youtube: "https://www.youtube.com/playlist?list=PLplysFAFoO75HCbCQjpX4SWnJOGiTkG4F",

  // Links de redes (los vacíos no se muestran)
  redes: {
    linktree:  "https://linktr.ee/destinoesandar",
    spotify:   "https://open.spotify.com/intl-es/album/6Q1w628D35Pr5EY5iX9kpp",
    youtube:   "https://www.youtube.com/playlist?list=PLplysFAFoO75HCbCQjpX4SWnJOGiTkG4F",
    instagram: "https://www.instagram.com/destinoesandar",
    tiktok:    ""
  },

  // Primer disco: El viaje de Totoro (archivos en /audio)
  totoro: [
    { titulo: "Me mantiene viva",     archivo: "audio/01-me-mantiene-viva.mp3" },
    { titulo: "Callejón sin salida",  archivo: "audio/02-callejon-sin-salida.mp3" },
    { titulo: "Espacio tiempo",       archivo: "audio/03-espacio-tiempo.mp3" },
    { titulo: "Bastante despierto",   archivo: "audio/04-bastante-despierto.mp3" },
    { titulo: "El destino es andar",  archivo: "audio/05-el-destino-es-andar.mp3" }
  ],

  /*
    MÚSICA DE FONDO (suena sola en las dos páginas)
    Pasa por los temas en orden: un fragmento de cada uno durante "segundos"
    y cambia al siguiente con un fundido de "fundido" segundos. Al terminar,
    vuelve a empezar.
    - temas: null = usa los de El viaje de Totoro. Cuando Belgrano Oeste
      tenga audio, se pone acá su lista (igual que "totoro").
    - partes: desde qué segundo suena cada tema (la parte más fuerte).
  */
  soundtrack: {
    disco: "El viaje de Totoro",
    temas: null,
    segundos: 25,
    fundido: 6,
    partes: [
      { tema: 0, desde: 67 },  // Me mantiene viva
      { tema: 1, desde: 125 }, // Callejón sin salida
      { tema: 2, desde: 163 }, // Espacio tiempo
      { tema: 3, desde: 157 }, // Bastante despierto
      { tema: 4, desde: 176 }  // El destino es andar
    ]
  }
};
