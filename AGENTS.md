## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Hosting and content

- Hosted on **Cloudflare Pages** (project `vulome`), auto-deployed from `main` on GitHub. Domains: `vulome.com.ar`, `www.vulome.com.ar`. Build settings live in the Cloudflare dashboard, not in the repo. Netlify is not used.
- Catalog content is edited through **Pages CMS** (`.pages.yml`), which commits directly to `main`. Run `git pull` before working and before pushing, since the remote usually has new CMS commits.
- See `README.md` for details.
