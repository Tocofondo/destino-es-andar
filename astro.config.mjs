import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tocofondo.github.io",
  base: "/destino-es-andar",
  build: { format: "file" }, // genera totoro.html, para no romper los links que ya circulan
});
