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
- Productos: `src/content/productos/*.json`
- Categorías: `src/content/categorias/*.json`
- Imágenes de productos: `public/images/productos/`
- Datos generales del sitio (contacto, redes): `src/data/sitio.json`

**Importante:** como Pages CMS sube cambios a GitHub sin pasar por tu computadora, antes de tocar código hay que correr `git pull`. Si no, el `git push` va a ser rechazado por tener commits nuevos en GitHub.

## Estructura

```text
/
├── public/
│   └── images/productos/   # fotos de productos (las sube Pages CMS)
├── src/
│   ├── components/         # Header, Footer, Catalogo, ProductoCard, etc.
│   ├── content/            # productos y categorías (JSON)
│   ├── data/sitio.json     # datos de contacto del sitio
│   ├── layouts/
│   ├── lib/                # helpers para productos y categorías
│   ├── pages/              # inicio, /categoria/..., /producto/...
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
