# Destino es andar

Web de la banda: https://tocofondo.github.io/destino-es-andar/

Hecha con [Astro](https://docs.astro.build) (se escribe casi como HTML y genera páginas estáticas)
y [GSAP](https://gsap.com/docs) para las animaciones.

- `src/pages/index.astro`: Belgrano Oeste (próximo disco). De noche.
- `src/pages/totoro.astro`: El viaje de Totoro (primer disco). De día, con el reproductor del disco completo.

## Verla en la compu
```
npm install
npm run dev
```
Abre en http://localhost:4321/destino-es-andar/ y se actualiza sola al guardar.

## Qué se edita
- `src/config.js`: links de plataformas y redes, los temas del disco y la música de fondo
  (qué partes suenan, en qué orden, desde qué segundo, cuánto duran y los fundidos).
- `src/fotos.js`: las fotos de cada disco y cómo se acomodan.

La música de fondo arranca con el volumen en la mitad (`volumen` en `src/config.js`). Cada persona puede
cambiarlo y elegir temas enteros con el botón "Entero"; el navegador se acuerda.

## Dónde está cada cosa
- `src/layouts/Pagina.astro`: lo que comparten las dos páginas.
- `src/components/`: los bloques (fotos, reproductor, plataformas, redes, música).
- `src/scripts/`: el comportamiento. Las animaciones nuevas van en `animaciones.js`.
- `src/styles/`: los estilos, un archivo por sección.

## Publicar
Cada push a `main` compila y publica solo (`.github/workflows/publicar.yml`).

## Música automática
Los navegadores no dejan que una web suene sola sin interacción: la página
intenta sonar al cargar y, si se lo bloquean, arranca con el primer toque,
clic o tecla en cualquier parte.
