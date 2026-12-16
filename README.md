# Nordic Energy Connection

Website for Karen Marie Sandgren. Built with Astro, admin page with Decap CMS.

## Where things are

| What | Where |
|---|---|
| Front page | `src/pages/index.astro` |
| Contact details, cases, appearances | `src/data/site.js` |
| Posts (written in the admin page) | `src/content/posts/` |
| Her photo | put `karen.jpg` in `public/images/` |
| Logo | `public/logo-mark.svg` |
| Colours and fonts | `src/styles/global.css` |
| Admin page settings | `public/admin/config.yml` |

## Hosting (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`

Every change to GitHub (yours or one Karen Marie publishes in /admin) rebuilds the site automatically.
