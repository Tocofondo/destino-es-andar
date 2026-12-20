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
    BANDA SONORA DE BELGRANO OESTE (index.html)
    Cada zona de la página arranca en una parte de un tema; cuando la parte
    termina, sigue sola con la siguiente de la lista (el tema continúa y
    después pasa al próximo).
    - temas: null = usa los de El viaje de Totoro. Cuando Belgrano Oeste
      tenga audio, se pone acá su lista (igual que "totoro").
    - partes: en orden; desde/hasta en segundos (hasta: null = hasta el final)
    - zonas: número de parte (contando desde 0) que suena al llegar a cada lugar.
      "fotos-10" = desde la foto 10 del book.
  */
  soundtrack: {
    disco: "El viaje de Totoro",
    temas: null,
    partes: [
      { tema: 0, desde: 0,   hasta: 58 },   // 0  Me mantiene viva · intro
      { tema: 0, desde: 58,  hasta: 150 },  // 1
      { tema: 0, desde: 150, hasta: null }, // 2
      { tema: 1, desde: 0,   hasta: 15 },   // 3  Callejón sin salida
      { tema: 1, desde: 15,  hasta: 130 },  // 4
      { tema: 1, desde: 130, hasta: null }, // 5
      { tema: 2, desde: 0,   hasta: 27 },   // 6  Espacio tiempo
      { tema: 2, desde: 27,  hasta: 163 },  // 7
      { tema: 2, desde: 163, hasta: null }, // 8
      { tema: 3, desde: 0,   hasta: 14 },   // 9  Bastante despierto
      { tema: 3, desde: 14,  hasta: 157 },  // 10
      { tema: 3, desde: 157, hasta: null }, // 11
      { tema: 4, desde: 0,   hasta: 21 },   // 12 El destino es andar
      { tema: 4, desde: 21,  hasta: 176 },  // 13
      { tema: 4, desde: 176, hasta: null }  // 14
    ],
    zonas: {
      inicio:     0,  // portada        → 1 Me mantiene viva
      disco:      3,  // el disco       → 2 Callejón sin salida
      "fotos-1":  6,  // book, foto 1   → 3 Espacio tiempo
      "fotos-10": 9,  // book, foto 10  → 4 Bastante despierto
      "fotos-19": 12, // book, foto 19  → 5 El destino es andar (sigue en el puente y Redes)
      anterior:   12,
      redes:      12
    }
  }
};
