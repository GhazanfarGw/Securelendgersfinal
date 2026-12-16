# Secure Ledgers Solutions

Website for [secureledgerssolutions.com](https://www.secureledgerssolutions.com), built with React (Create React App), Tailwind CSS and React Router.

## Repository and deployment

- Code: **[GhazanfarGw/Securelendgersfinal](https://github.com/GhazanfarGw/Securelendgersfinal)**. While this account was suspended in December 2026 the work continued in a temporary copy (`Greatgroupgwi/secureledgersolutions`); it was all merged back here.
- Hosting: the Vercel project **`securelendgersfinal`**, connected to this repository under **Settings → Git**.
- Every push to `main` deploys to production; other branches and pull requests get preview deployments.

## Local development

Requires Node.js 18 or newer.

```sh
npm install
npm start        # http://localhost:3000
npm run build    # production build in build/
npm test         # tests in watch mode
```

## Project layout

| Path | What it holds |
| --- | --- |
| `src/pages` | Main hub pages (recovery, consulting, case review, services, about) |
| `src/components`, `src/ui` | Shared layout and UI components |
| `src/content`, `src/Blog`, `src/Blog Details` | Page content and blog |
| `src/seo` | Page titles, descriptions and structured data |
| `public` | Images, icons, `sitemap.xml`, `robots.txt` |
| `docs/marketing` | Growth plan, GTM/GA4 setup runbook and a GTM container import file |

## Analytics

Tracking is set up through Google Tag Manager. See `docs/marketing/GTM-GA4-SETUP.md` for the events and parameters, and import `docs/marketing/gtm-container-import.json` into the GTM container to create the tags and triggers.

## SEO

The site's main address is **https://www.secureledgerssolutions.com**: Vercel redirects the non-www address to it. Write every absolute URL (canonical tags, structured data, sitemap, robots.txt, `llms.txt`) with `www.`, so none of them points at a redirect. The base URL lives in `src/seo/site.js` (`SITE_URL`).

Keep `public/sitemap.xml` in step with the routes in `src/App.js`: add a `<loc>` for every new public page.

After each build, `scripts/prerender-heads.js` (the `postbuild` script) writes `build/<page>/index.html` for every page in `scripts/seo-pages.json`, so the first HTML Google receives already has that page's own title, description, canonical and structured data. After changing a page's SEO tags or adding a page to the sitemap, run `npm run build` and then `npm run seo:snapshot` (needs Python and Playwright), and commit the updated `scripts/seo-pages.json`.
