# Destino es andar · Belgrano Oeste

Web estática (solo front): HTML + CSS + JS, sin instalar nada.

## Cómo verla
Abrí `index.html` en el navegador. Para que los reproductores de Spotify y YouTube
funcionen bien conviene servirla (ej: `npx serve .`) o subirla a un hosting.

## Cargar la música
Editá `js/config.js` y pegá los links de Spotify y YouTube (artista, álbum, canción,
playlist o video). La página los convierte sola en reproductores.
También podés completar redes (Instagram, TikTok…) y los nombres de la banda.

## Publicarla gratis
Arrastrá la carpeta a https://app.netlify.com/drop, o subila a GitHub Pages / Vercel.

## Estructura
- `index.html` — la página
- `css/style.css` — estilos y animaciones
- `js/config.js` — links y datos de la banda (lo único que tenés que editar)
- `js/main.js` — reproductor, book de fotos, animaciones
- `img/` — fotos optimizadas
