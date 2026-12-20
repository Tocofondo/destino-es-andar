import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tocofondo.github.io",
  base: "/destino-es-andar",
  devToolbar: { enabled: false }, // tapaba el reproductor en celular
  build: { format: "file", inlineStylesheets: "always" }, // genera totoro.html, para no romper los links que ya circulan; los estilos van dentro de cada página
});
