// Arma la dirección de un archivo o página del sitio, esté publicado donde esté
export const ruta = (p = "") => import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + p;
