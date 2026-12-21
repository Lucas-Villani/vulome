// Datos estructurados (schema.org) que lee Google: la tienda, la web y cada producto.
import sitio from "../data/sitio.json";
import type { Producto } from "./productos";
import { medidasConPrecio, urlProducto, resumenCorto } from "./productos";
import { lineaDe } from "./categorias";
import { type Guia, urlGuia, tituloGuia } from "./guias";
import { img } from "./imagenes";

export const SITIO = "https://vulome.com.ar";
const abs = (u: string) => new URL(u, SITIO + "/").href;
export const ID_TIENDA = `${SITIO}/#tienda`;

/** +54 9 11 7370-1353 a partir del número de WhatsApp. */
export function telefono(numero = sitio.whatsapp): string {
  const d = (numero || "").replace(/\D/g, "");
  if (/^549\d{10}$/.test(d)) return `+54 9 ${d.slice(3, 5)} ${d.slice(5, 9)}-${d.slice(9)}`;
  return d ? `+${d}` : "";
}

export const DESCRIPCION_TIENDA =
  "Herramientas de barista, infusores, teteras, tazas de vidrio doble y bazar para tu casa. Importamos directo, somos MercadoLíder y enviamos a todo el país.";

/** La tienda y la web (va en el inicio). */
export function datosTienda() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": ID_TIENDA,
        name: sitio.nombre,
        alternateName: ["Vulome", "Vulome Home"],
        url: `${SITIO}/`,
        logo: abs("/logo-vulome.png"),
        image: abs("/og-vulome.jpg"),
        description: DESCRIPCION_TIENDA,
        slogan: sitio.tagline,
        email: sitio.email || undefined,
        telephone: telefono(),
        areaServed: { "@type": "Country", name: "Argentina" },
        sameAs: [sitio.instagram ? `https://www.instagram.com/${sitio.instagram}/` : null].filter(Boolean),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: telefono(),
          email: sitio.email || undefined,
          availableLanguage: "es",
          areaServed: "AR",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITIO}/#web`,
        url: `${SITIO}/`,
        name: sitio.nombre,
        inLanguage: "es-AR",
        publisher: { "@id": ID_TIENDA },
      },
    ],
  };
}

/** Producto con precio, stock y fotos, y la ruta Catálogo › Línea › Producto. */
export function datosProducto(p: Producto) {
  const url = abs(urlProducto(p));
  const linea = lineaDe(p);
  const disponibilidad = p.agotado ? "https://schema.org/OutOfStock" : "https://schema.org/InStock";
  const ms = medidasConPrecio(p);
  const base = {
    priceCurrency: "ARS",
    availability: disponibilidad,
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller: { "@id": ID_TIENDA },
  };
  let offers: object | undefined;
  if (ms.length > 1) {
    const precios = ms.map((m) => m.precio);
    offers = {
      "@type": "AggregateOffer",
      ...base,
      lowPrice: Math.min(...precios),
      highPrice: Math.max(...precios),
      offerCount: ms.length,
      offers: ms.map((m) => ({ "@type": "Offer", name: `${p.nombre} ${m.medida}`, price: m.precio, ...base })),
    };
  } else {
    const precio = ms[0]?.precio ?? p.precio;
    if (precio) offers = { "@type": "Offer", price: precio, ...base };
  }
  const descripcion = (p.descripcion.split(/\n\s*\n/)[0] || resumenCorto(p)).trim();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#producto`,
        name: p.nombre,
        url,
        image: p.imagenes.map((f) => abs(img(f, 1200))),
        description: descripcion,
        category: [linea?.nombre, p.grupo].filter(Boolean).join(" > ") || undefined,
        material: p.material || undefined,
        offers,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Catálogo", item: `${SITIO}/` },
          ...(linea ? [{ "@type": "ListItem", position: 2, name: linea.nombre, item: `${SITIO}/#${linea.id}` }] : []),
          { "@type": "ListItem", position: linea ? 3 : 2, name: p.nombre },
        ],
      },
    ],
  };
}

/** Guía como artículo, con la ruta Catálogo › Guías › Guía. */
export function datosGuia(g: Guia) {
  const url = abs(urlGuia(g));
  const foto = g.productos[0]?.imagenes[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#guia`,
        headline: tituloGuia(g),
        description: g.descripcionSeo || g.intro || undefined,
        url,
        mainEntityOfPage: url,
        inLanguage: "es-AR",
        image: foto ? [abs(img(foto, 1200))] : undefined,
        author: { "@id": ID_TIENDA },
        publisher: { "@id": ID_TIENDA },
        about: g.productos.map((p) => ({ "@type": "Product", name: p.nombre, url: abs(urlProducto(p)) })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Catálogo", item: `${SITIO}/` },
          { "@type": "ListItem", position: 2, name: "Guías", item: `${SITIO}/guias/` },
          { "@type": "ListItem", position: 3, name: tituloGuia(g) },
        ],
      },
    ],
  };
}
