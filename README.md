# VULOME

Catálogo online de VULOME Home, hecho con [Astro](https://astro.build) como sitio 100% estático.

Sitio en vivo: https://vulome.com.ar

## Cómo se publica

El sitio está hospedado en **Cloudflare Pages** (proyecto `vulome` en *Workers & Pages*), conectado a este repositorio de GitHub.

- Cada commit que llega a `main` dispara un deploy automático. El estado se ve en la pestaña **Deployments** del proyecto en Cloudflare.
- Dominios: `vulome.com.ar` y `www.vulome.com.ar`, con SSL de Cloudflare. También responde en `vulome.pages.dev`.
- La configuración del build vive en el panel de Cloudflare, no en el repo:
  - Comando de build: `npm run build`
  - Carpeta de salida: `dist`
  - Versión de Node: la toma de [.nvmrc](.nvmrc) (Node 22)

No se usa Netlify ni ningún otro hosting.

## Cómo se editan los productos

El contenido del catálogo se carga desde **[Pages CMS](https://pagescms.org)**, un panel visual que guarda cada cambio como un commit directo en `main` de GitHub. Al llegar el commit, Cloudflare publica el sitio actualizado solo.

- Configuración del panel: [.pages.yml](.pages.yml)
- Productos: `src/content/productos/*.json`. Además de nombre, precio, medidas, fotos y descripción, cada producto tiene:
  - **Línea** (Barista, Tea o Home Essentials) y **Grupo** (los filtros de cada línea en el inicio).
  - **Resumen**: una línea corta para la tarjeta del catálogo.
  - **Datos técnicos** y **Cómo se usa**: aparecen en la ficha del producto.
  - **Destacado**: el primero con stock de cada línea aparece grande al principio de su sección.
- Líneas: `src/content/categorias/*.json` (en el panel se llaman "Líneas").
- Guías: `src/content/guias/*.json` (pasos, tabla opcional y productos que se usan). Con el campo "Mostrarla dentro de una línea" la guía sale dentro de esa línea en vez de en la sección Guías (así está la de 51 o 58 mm, en Barista); si tiene tabla, las fichas de sus productos la enlazan.
- Ritual del inicio (los 4 pasos con video): `src/data/ritual.json` y los videos en `public/video/`.
- Imágenes de productos: `public/images/productos/`
- Datos generales del sitio (contacto, redes): `src/data/sitio.json`

**Direcciones de los productos:** salen del nombre del archivo, que Pages CMS arma con el nombre del producto cuando lo creás. Si después le cambiás el nombre, la dirección no cambia; para un producto distinto, conviene crear uno nuevo en vez de reutilizar otro. Las direcciones viejas se redirigen en [public/_redirects](public/_redirects).

**Fotos:** antes de cada build, `scripts/optimizar-imagenes.mjs` genera versiones livianas (.webp de 200, 640 y 1200 px) en `public/_img/`. Las fotos originales no se tocan y esa carpeta no se guarda en el repositorio.

**Importante:** como Pages CMS sube cambios a GitHub sin pasar por tu computadora, antes de tocar código hay que correr `git pull`. Si no, el `git push` va a ser rechazado por tener commits nuevos en GitHub.

## Estructura

```text
/
├── public/
│   └── images/productos/   # fotos de productos (las sube Pages CMS)
├── src/
│   ├── components/         # Header, Contacto, Linea, Tarjeta, Mini
│   ├── content/            # productos, líneas y guías (JSON)
│   ├── data/sitio.json     # datos de contacto del sitio
│   ├── layouts/
│   ├── lib/                # helpers para productos y categorías
│   ├── pages/              # inicio y /producto/...
│   └── styles/
├── .pages.yml              # configuración de Pages CMS
└── .nvmrc                  # versión de Node (22)
```

## Comandos

Desde la raíz del proyecto:

| Comando           | Qué hace                                        |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Instala las dependencias                        |
| `npm run dev`     | Levanta el servidor local en `localhost:4321`   |
| `npm run build`   | Genera el sitio final en `./dist/`              |
| `npm run preview` | Muestra localmente el sitio generado            |
