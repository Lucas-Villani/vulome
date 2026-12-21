// Guías cortas (src/content/guias/*.json), editables desde Pages CMS en "Guías".
import { buscarProducto, type Producto } from "./productos";
import { slugify } from "./utils";

const modules = import.meta.glob("../content/guias/*.json", { eager: true });

export interface Guia {
  id: string;
  /** Dirección de su página: /guias/<slug>/ */
  slug: string;
  titulo: string;
  tituloItalica: string;
  /** La pregunta que la gente busca en Google (título de su página). */
  pregunta: string;
  descripcionSeo: string;
  intro: string;
  consejos: string[];
  etiqueta: string;
  nota: string;
  pasos: string[];
  tablaTitulo: string;
  tabla: { si_mide: string; entonces: string }[];
  productosTitulo: string;
  productos: Producto[];
  ancho: boolean;
  /** Nombre de la línea donde se muestra (ej. "Barista Essentials"). Vacío: va en la sección Guías. */
  linea: string;
  orden: number;
}

export const guias: Guia[] = Object.entries(modules)
  .map(([ruta, mod]: [string, any]) => {
    const d = mod.default ?? mod;
    return {
      id: ruta.split("/").pop()!.replace(/\.json$/, ""),
      slug: slugify(ruta.split("/").pop()!.replace(/\.json$/, "")),
      titulo: d.titulo ?? "",
      tituloItalica: d.titulo_italica ?? "",
      pregunta: (d.pregunta ?? "").trim(),
      descripcionSeo: (d.descripcion_seo ?? "").trim(),
      intro: (d.intro ?? "").trim(),
      consejos: (d.consejos ?? []).filter(Boolean),
      etiqueta: d.etiqueta ?? "",
      nota: d.nota ?? "",
      pasos: (d.pasos ?? []).filter(Boolean),
      tablaTitulo: d.tabla_titulo ?? "",
      tabla: (d.tabla ?? []).filter((f: any) => f && (f.si_mide || f.entonces)),
      productosTitulo: d.productos_titulo || "Usás",
      productos: (d.productos ?? []).map(buscarProducto).filter(Boolean) as Producto[],
      ancho: Boolean(d.ancho),
      linea: d.linea ?? "",
      orden: typeof d.orden === "number" ? d.orden : 999,
    };
  })
  .sort((a, b) => a.orden - b.orden);

/** Guías que van en la sección "Guías" del inicio. */
export const guiasSueltas = guias.filter((g) => !g.linea);
/** Guías que se muestran dentro de una línea. */
export const guiasDeLinea = (nombre: string) => guias.filter((g) => g.linea === nombre);
/** Guía de compra (con tabla) que menciona a este producto, para enlazarla desde su ficha. */
export const guiaDeCompra = (slug: string) => guias.find((g) => g.tabla.length > 0 && g.productos.some((p) => p.slug === slug));
/** Ancla de una guía en el inicio. */
export const anclaGuia = (g: Guia) => `guia-${g.id}`;
/** Dirección de la página de la guía. */
export const urlGuia = (g: Guia) => `/guias/${g.slug}/`;
/** Título completo para mostrar: la pregunta, o el título con su continuación. */
export const tituloGuia = (g: Guia) => g.pregunta || `${g.titulo} ${g.tituloItalica}`.replace(/[.,]\s*$/, "").trim();
/** Guías que usan este producto (para enlazarlas desde su ficha). */
export const guiasConProducto = (slug: string) => guias.filter((g) => g.productos.some((p) => p.slug === slug));
