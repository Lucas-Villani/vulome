// Carga las líneas (Barista, Tea y Home Essentials) desde src/content/categorias/*.json.
// En Pages CMS esta colección se llama "Líneas"; los productos la eligen en su campo "Línea".

import { slugify } from "./utils";
import { productos, type Producto } from "./productos";

const modules = import.meta.glob("../content/categorias/*.json", { eager: true });

export interface Linea {
  nombre: string;
  /** Ancla de la sección en el inicio: barista, tea, home… */
  id: string;
  slug: string;
  descripcion: string;
  orden: number;
  productos: Producto[];
  /** Grupos con productos, en el orden en que aparecen en el CMS. */
  grupos: string[];
}

const ORDEN_GRUPOS = ["Preparación", "Espresso", "Orden", "Infusores", "Saquitos", "Teteras", "Vasos", "Mesa", "Especieros", "Bambú"];

export const lineas: Linea[] = Object.values(modules)
  .map((mod: any) => {
    const data = mod.default ?? mod;
    const nombre: string = data.nombre;
    const delaLinea = productos
      .filter((p) => p.categoria === nombre)
      // primero los que tienen stock, después los agotados
      .sort((a, b) => Number(a.agotado) - Number(b.agotado) || ORDEN_GRUPOS.indexOf(a.grupo) - ORDEN_GRUPOS.indexOf(b.grupo) || a.nombre.localeCompare(b.nombre, "es"));
    const grupos = [...new Set(delaLinea.map((p) => p.grupo).filter(Boolean))].sort(
      (a, b) => ORDEN_GRUPOS.indexOf(a) - ORDEN_GRUPOS.indexOf(b)
    );
    return {
      nombre,
      id: slugify(nombre.split(" ")[0]),
      slug: slugify(nombre),
      descripcion: data.descripcion ?? "",
      orden: typeof data.orden === "number" ? data.orden : 999,
      productos: delaLinea,
      grupos,
    };
  })
  .sort((a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre, "es"));

export function lineaDe(p: Producto): Linea | undefined {
  return lineas.find((l) => l.nombre === p.categoria);
}
