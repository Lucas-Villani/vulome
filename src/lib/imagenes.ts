// Devuelve la versión liviana (.webp) de una foto si el script de optimización la generó;
// si no existe (por ejemplo, en desarrollo sin correr "npm run imagenes"), usa la original.
import { existsSync } from "node:fs";
import path from "node:path";
import { CARPETA, nombreOptimizado, nombreVistaPrevia } from "./imagen-nombre.mjs";

export function img(src: string | undefined, ancho: 200 | 640 | 1200): string {
  if (!src) return "";
  const nombre = nombreOptimizado(src, ancho);
  if (existsSync(path.join(process.cwd(), "public", CARPETA, nombre))) return `/${CARPETA}/${nombre}`;
  return encodeURI(src);
}

/** Foto en JPG para la vista previa al compartir (WhatsApp, Facebook, Instagram). */
export function imgVistaPrevia(src: string | undefined): string {
  if (!src) return "";
  const nombre = nombreVistaPrevia(src);
  if (existsSync(path.join(process.cwd(), "public", CARPETA, nombre))) return `/${CARPETA}/${nombre}`;
  return encodeURI(src);
}
