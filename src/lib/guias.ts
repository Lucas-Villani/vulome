// Guías cortas (src/content/guias/*.json), editables desde Pages CMS en "Guías".
import { buscarProducto, type Producto } from "./productos";

const modules = import.meta.glob("../content/guias/*.json", { eager: true });

export interface Guia {
  id: string;
  titulo: string;
  tituloItalica: string;
  etiqueta: string;
  nota: string;
  pasos: string[];
  tablaTitulo: string;
  tabla: { si_mide: string; entonces: string }[];
  productosTitulo: string;
  productos: Producto[];
  ancho: boolean;
  orden: number;
}

export const guias: Guia[] = Object.entries(modules)
  .map(([ruta, mod]: [string, any]) => {
    const d = mod.default ?? mod;
    return {
      id: ruta.split("/").pop()!.replace(/\.json$/, ""),
      titulo: d.titulo ?? "",
      tituloItalica: d.titulo_italica ?? "",
      etiqueta: d.etiqueta ?? "",
      nota: d.nota ?? "",
      pasos: (d.pasos ?? []).filter(Boolean),
      tablaTitulo: d.tabla_titulo ?? "",
      tabla: (d.tabla ?? []).filter((f: any) => f && (f.si_mide || f.entonces)),
      productosTitulo: d.productos_titulo || "Usás",
      productos: (d.productos ?? []).map(buscarProducto).filter(Boolean) as Producto[],
      ancho: Boolean(d.ancho),
      orden: typeof d.orden === "number" ? d.orden : 999,
    };
  })
  .sort((a, b) => a.orden - b.orden);
