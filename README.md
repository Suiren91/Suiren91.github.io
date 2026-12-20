# suiren91.dev

Personal portfolio built with [Astro](https://astro.build), hosted on GitHub Pages at <https://suiren91.dev>.
Japanese is the default language; English lives under `/en/`.

## Commands

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Start the dev server (`localhost:4321`) |
| `npm run build`   | Build the site to `./dist/`             |
| `npm run preview` | Preview the build locally               |

## Where to edit

- `src/profile.ts` — name, icon, tagline, about, skills, biography, contact links (ja/en)
- `src/resume.ts` — résumé PDFs (put the files in `public/`; an empty `href` shows the entry grayed out)
- `src/content/{articles,products,talks}/{ja,en}/*.md` — content; set `draft: true` to hide an entry
- `src/i18n.ts` — fixed UI strings and locale helpers
- `src/styles/global.css` — all styling
- `public/icon.jpg` — avatar and favicon, `public/og.png` — social preview image (1200×630)

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yaml`, which builds the site and deploys it to GitHub Pages.
The custom domain is set by `public/CNAME` and `site` in `astro.config.mjs`.
