# Destino es andar

Web estática (HTML + CSS + JS), publicada con GitHub Pages.

- `index.html`: Belgrano Oeste (próximo disco). De noche, con música que cambia según la sección.
- `totoro.html`: El viaje de Totoro (primer disco). De día, con el reproductor del disco completo.

## Qué se edita
Todo en `js/config.js`:
- `spotify` / `youtube`: links del reproductor de plataformas.
- `redes`: Linktree, Spotify, YouTube, Instagram, TikTok (los vacíos no se muestran).
- `totoro`: los temas de El viaje de Totoro (archivos en `audio/`).
- `soundtrack`: la música de Belgrano Oeste. Por ahora usa los temas de Totoro;
  cuando Belgrano Oeste tenga audio, se carga su lista en `temas` y se ajustan
  `partes` y `zonas` (qué parte suena en cada lugar de la página).

## Música automática
Los navegadores no dejan que una web suene sola sin interacción: la página
intenta sonar al cargar y, si se lo bloquean, arranca con el primer toque,
clic o tecla en cualquier parte.
