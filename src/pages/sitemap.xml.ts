// sitemap.xml: la lista de páginas que lee Google (inicio y cada ficha, con sus fotos).
// Se arma solo en cada publicación, así que los productos nuevos entran sin hacer nada.
import type { APIRoute } from "astro";
import { productos, urlProducto, textoFoto } from "../lib/productos";
import { img } from "../lib/imagenes";
import { SITIO } from "../lib/seo";
import { guias, urlGuia } from "../lib/guias";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (u: string) => new URL(u, SITIO + "/").href;

export const GET: APIRoute = () => {
  const urls = [
    `  <url>\n    <loc>${SITIO}/</loc>\n  </url>`,
    `  <url>\n    <loc>${SITIO}/guias/</loc>\n  </url>`,
    ...guias.map((g) => `  <url>\n    <loc>${esc(abs(urlGuia(g)))}</loc>\n  </url>`),
    ...productos.map((p) => {
      const fotos = p.imagenes
        .map((f, i) => `    <image:image>\n      <image:loc>${esc(abs(img(f, 1200)))}</image:loc>\n    </image:image>`)
        .join("\n");
      return `  <url>\n    <loc>${esc(abs(urlProducto(p)))}</loc>\n${fotos}\n  </url>`;
    }),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
