// Nombre del archivo liviano (.webp) que se genera para cada foto de producto.
// Lo usan el script de optimización y las páginas, así que tiene que ser igual en los dos lados.
import { createHash } from "node:crypto";

export const ANCHOS = [200, 640, 1200];
export const CARPETA = "_img";

export function nombreOptimizado(src, ancho) {
  const base = src.split("/").pop().replace(/\.[a-z0-9]+$/i, "");
  const limpio = base
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const hash = createHash("md5").update(src).digest("hex").slice(0, 6);
  return `${limpio}-${hash}-${ancho}.webp`;
}

/** Versión JPG de 1200 px de la foto principal, para la vista previa al compartir un producto. */
export function nombreVistaPrevia(src) {
  return nombreOptimizado(src, 1200).replace(/\.webp$/, ".jpg");
}
