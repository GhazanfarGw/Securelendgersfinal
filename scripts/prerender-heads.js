// Runs after `npm run build` (the "postbuild" script).
//
// The site is a single-page React app, so every URL used to return the same
// index.html: the same title, description and no canonical until JavaScript
// ran. Google then treated some service pages as duplicates of each other.
//
// For every page in scripts/seo-pages.json this writes build/<path>/index.html:
// a copy of build/index.html whose default SEO tags are swapped for that
// page's own title, description, canonical, Open Graph tags and structured
// data, plus its heading and intro in the <noscript> block. React still loads
// and renders the page exactly as before; src/index.js removes every
// data-static-seo tag before React adds its own, so nothing is duplicated.
//
// Refresh scripts/seo-pages.json with scripts/seo-snapshot.py after changing
// a page's SEO tags or adding a page to the sitemap. A page missing from the
// file simply gets the default index.html, as before.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const DATA = path.join(__dirname, "seo-pages.json");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headFor(p) {
  const tags = [];
  const add = (html) => tags.push(`    ${html}`);
  add(`<title data-static-seo>${esc(p.title)}</title>`);
  if (p.description) add(`<meta data-static-seo name="description" content="${esc(p.description)}" />`);
  if (p.canonical) add(`<link data-static-seo rel="canonical" href="${esc(p.canonical)}" />`);
  if (p.robots) add(`<meta data-static-seo name="robots" content="${esc(p.robots)}" />`);
  add(`<meta data-static-seo property="og:site_name" content="Secure Ledger Solutions" />`);
  add(`<meta data-static-seo property="og:type" content="${esc(p.ogType || "website")}" />`);
  if (p.canonical) add(`<meta data-static-seo property="og:url" content="${esc(p.canonical)}" />`);
  add(`<meta data-static-seo property="og:title" content="${esc(p.ogTitle || p.title)}" />`);
  if (p.ogDescription || p.description)
    add(`<meta data-static-seo property="og:description" content="${esc(p.ogDescription || p.description)}" />`);
  if (p.ogImage) add(`<meta data-static-seo property="og:image" content="${esc(p.ogImage)}" />`);
  add(`<meta data-static-seo name="twitter:card" content="summary_large_image" />`);
  for (const json of p.jsonLd || []) {
    // "</" would end the script element early; JSON allows "<\/" instead.
    add(`<script data-static-seo type="application/ld+json">${json.replace(/<\//g, "<\\/")}</script>`);
  }
  return tags.join("\n");
}

function main() {
  if (!fs.existsSync(DATA)) {
    console.log("prerender-heads: no scripts/seo-pages.json, skipped");
    return;
  }
  const pages = JSON.parse(fs.readFileSync(DATA, "utf8"));
  const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");

  // The default tags in index.html, all marked data-static-seo.
  const staticTag = /<(title|meta|link|script)\b[^>]*\bdata-static-seo\b[^>]*>(?:[\s\S]*?<\/\1>)?/g;
  if (!staticTag.test(template)) throw new Error("prerender-heads: no data-static-seo tags in build/index.html");

  let written = 0;
  for (const [route, entry] of Object.entries(pages)) {
    if (!entry || !entry.title) continue;
    // build/index.html is also served for every URL without its own file
    // (blog posts, 404s), so it must not carry the homepage's canonical,
    // og:url or structured data.
    const p = route === "/" ? { ...entry, canonical: null, jsonLd: [] } : entry;
    let html = template.replace(staticTag, "");
    html = html.replace("</head>", `${headFor(p)}\n  </head>`);
    if (p.h1) {
      html = html.replace(
        /(<noscript>\s*<main[^>]*>\s*)<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/,
        `$1<h1>${esc(p.h1)}</h1><p>${esc(p.intro || p.description || "")}</p>`
      );
    }
    const file =
      route === "/" ? path.join(BUILD, "index.html") : path.join(BUILD, route.replace(/^\/+|\/+$/g, ""), "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    written++;
  }
  console.log(`prerender-heads: wrote ${written} pages`);
}

main();
