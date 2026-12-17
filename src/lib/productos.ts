// Carga todos los productos desde src/content/productos/*.json
// (un archivo por producto, editable desde el panel visual Pages CMS).
// La dirección de cada producto sale del nombre del archivo: /producto/<archivo>.

import { slugify, formatearPrecio } from "./utils";

const modules = import.meta.glob("../content/productos/*.json", { eager: true });

export interface Medida {
  medida: string;
  precio: number;
}

export interface Dato {
  dato: string;
  valor: string;
}

export interface Producto {
  id: string;
  slug: string;
  nombre: string;
  /** Línea: Barista Essentials, Tea Essentials o Home Essentials (en el CMS se llama "Línea"). */
  categoria: string;
  grupo: string;
  precio: number;
  resumen: string;
  descripcion: string;
  imagenes: string[];
  destacado: boolean;
  agotado: boolean;
  oculto: boolean;
  material: string;
  incluye: string;
  medidas: Medida[];
  datos: Dato[];
  pasos: string[];
}

export const productos: Producto[] = Object.entries(modules)
  .map(([ruta, mod]: [string, any]) => {
    const data = mod.default ?? mod;
    const id = ruta.split("/").pop()!.replace(/\.json$/, "");
    const imagenes = Array.isArray(data.imagenes)
      ? data.imagenes.filter(Boolean)
      : data.imagen
        ? [data.imagen]
        : [];
    return {
      id,
      slug: slugify(id),
      nombre: String(data.nombre ?? "").trim(),
      categoria: data.categoria ?? "",
      grupo: data.grupo ?? "",
      precio: data.precio ?? 0,
      resumen: data.resumen ?? "",
      descripcion: data.descripcion ?? "",
      imagenes,
      destacado: data.destacado ?? false,
      agotado: data.agotado ?? false,
      oculto: data.oculto ?? false,
      material: data.material ?? "",
      incluye: data.incluye ?? "",
      medidas: Array.isArray(data.medidas)
        ? data.medidas.filter((m: any) => m && m.medida)
        : [],
      datos: Array.isArray(data.datos)
        ? data.datos.filter((d: any) => d && d.dato && d.valor)
        : [],
      pasos: Array.isArray(data.pasos) ? data.pasos.filter(Boolean) : [],
    };
  })
  // Los productos "ocultos" no se muestran en ningún lado (ni tarjeta, ni
  // página, ni conteo de línea). El archivo queda: basta desactivar el
  // toggle para que reaparezca.
  .filter((p) => !p.oculto)
  .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

const porId = new Map(productos.map((p) => [p.id, p]));

/** Busca un producto por el nombre de su archivo o por la ruta que guarda Pages CMS. */
export function buscarProducto(ref: string): Producto | undefined {
  const id = String(ref ?? "").split("/").pop()!.replace(/\.json$/, "");
  return porId.get(id);
}

/** Medidas que tienen precio cargado. */
export function medidasConPrecio(p: Producto): Medida[] {
  return p.medidas.filter((m) => m.precio);
}

/** Precio para tarjetas: único, "Desde" si varía por medida, o "Consultar precio". */
export function precioCorto(p: Producto): { texto: string; consultar: boolean } {
  const ms = medidasConPrecio(p);
  if (ms.length) {
    const min = Math.min(...ms.map((m) => m.precio));
    const max = Math.max(...ms.map((m) => m.precio));
    return { texto: (min === max ? "" : "Desde ") + formatearPrecio(min), consultar: false };
  }
  if (p.precio) return { texto: formatearPrecio(p.precio), consultar: false };
  return { texto: "Consultar precio", consultar: true };
}

/** Resumen para tarjetas: el campo "Resumen" o, si está vacío, la primera oración de la descripción. */
export function resumenCorto(p: Producto): string {
  if (p.resumen) return p.resumen;
  const primera = p.descripcion.split(/(?<=[.!?])\s|\n/)[0] ?? "";
  return primera.length > 120 ? primera.slice(0, 117).trimEnd() + "…" : primera;
}

/** Datos técnicos completos: Material e Incluye del CMS, más los datos extra. */
export function datosTecnicos(p: Producto): Dato[] {
  const filas: Dato[] = [];
  const ya = new Set(p.datos.map((d) => d.dato.toLowerCase()));
  if (p.material && !ya.has("material")) filas.push({ dato: "Material", valor: p.material });
  filas.push(...p.datos);
  if (p.incluye && !ya.has("incluye")) filas.push({ dato: "Incluye", valor: p.incluye });
  return filas;
}
