// Genera versiones livianas (.webp) de las fotos de los productos antes del build.
// Las fotos originales que sube Pages CMS no se tocan: las versiones nuevas van a public/_img,
// que no se guarda en el repositorio (ver .gitignore) y se vuelve a generar en cada publicación.
import { readdir, readFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { ANCHOS, CARPETA, nombreOptimizado, nombreVistaPrevia } from "../src/lib/imagen-nombre.mjs";

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dirProductos = path.join(raiz, "src/content/productos");
const salida = path.join(raiz, "public", CARPETA);
await mkdir(salida, { recursive: true });

const fotos = new Set();
const principales = new Set(); // primera foto de cada producto: lleva además un JPG para compartir
for (const archivo of await readdir(dirProductos)) {
  if (!archivo.endsWith(".json")) continue;
  const p = JSON.parse(await readFile(path.join(dirProductos, archivo), "utf8"));
  if (p.oculto) continue;
  for (const src of p.imagenes ?? []) if (src) fotos.add(src);
  if (p.imagenes?.[0]) principales.add(p.imagenes[0]);
}

const tareas = [];
for (const src of fotos) {
  const original = path.join(raiz, "public", decodeURI(src));
  if (!existsSync(original)) {
    console.warn(`[imagenes] no existe ${src}`);
    continue;
  }
  for (const ancho of ANCHOS) tareas.push({ src, original, ancho });
  if (principales.has(src)) tareas.push({ src, original, ancho: 1200, jpg: true });
}

let hechas = 0, salteadas = 0, errores = 0;
async function procesar({ src, original, ancho, jpg }) {
  const destino = path.join(salida, jpg ? nombreVistaPrevia(src) : nombreOptimizado(src, ancho));
  try {
    if (existsSync(destino) && (await stat(destino)).mtimeMs >= (await stat(original)).mtimeMs) {
      salteadas++;
      return;
    }
    const base = sharp(original).rotate().resize({ width: ancho, withoutEnlargement: true });
    if (jpg) await base.flatten({ background: "#ffffff" }).jpeg({ quality: 82, mozjpeg: true }).toFile(destino);
    else await base.webp({ quality: ancho <= 200 ? 70 : 80 }).toFile(destino);
    hechas++;
  } catch (e) {
    errores++;
    console.warn(`[imagenes] no se pudo procesar ${src} (${ancho}px): ${e.message}`);
  }
}

const inicio = Date.now();
const cola = [...tareas];
const trabajadores = Array.from({ length: 4 }, async () => {
  while (cola.length) await procesar(cola.shift());
});
await Promise.all(trabajadores);
console.log(
  `[imagenes] ${fotos.size} fotos: ${hechas} versiones nuevas, ${salteadas} ya estaban, ${errores} con error (${((Date.now() - inicio) / 1000).toFixed(1)} s)`
);
