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
    instagram: "",
    tiktok:    ""
  },

  /*
    BANDA SONORA DEL RECORRIDO
    Cada zona de la página arranca una parte de un tema. Cuando esa parte
    termina, sigue sola con la parte siguiente de la lista.
    - temas: archivos de audio en /audio
    - partes: en orden; desde/hasta en segundos (hasta: null = hasta el final)
    - zonas: qué parte arranca al llegar a cada lugar
      ("fotos-7" = desde la foto 7 del book). La sección Escuchar
      queda en silencio para usar Spotify/YouTube.
    Si "temas" está vacío, la banda sonora no aparece.
  */
  soundtrack: {
    temas: [],
    partes: [],
    zonas: {}
  },

  // Integrantes: completá nombre e instrumento. La foto está en /img
  banda: [
    { nombre: "", rol: "Teclados", foto: "img/n01.jpg" },
    { nombre: "", rol: "Bajo",     foto: "img/n02.jpg" },
    { nombre: "", rol: "Piano",    foto: "img/n07.jpg" },
    { nombre: "", rol: "Guitarra", foto: "img/f01.jpg" }
  ]
};
