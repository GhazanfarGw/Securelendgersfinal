"""Record each public page's SEO tags for the build-time HTML (dev tool).

Run after changing a page's title, description, canonical, structured data
or main heading, or after adding a page to public/sitemap.xml:

    npm run build
    pip install playwright && playwright install chromium   # first time only
    python3 scripts/seo-snapshot.py

It serves build/ locally, opens every URL in public/sitemap.xml in a
headless browser, and writes scripts/seo-pages.json. Commit that file:
scripts/prerender-heads.js reads it after every build.
"""
import functools
import http.server
import json
import os
import re
import threading
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(ROOT, "build")
OUT = os.path.join(ROOT, "scripts", "seo-pages.json")
PORT = 5057


class SpaHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_head(self):
        path = self.translate_path(self.path)
        is_bare_dir = os.path.isdir(path) and not os.path.exists(os.path.join(path, "index.html"))
        if not os.path.exists(path) or is_bare_dir:
            self.path = "/index.html"
        return super().send_head()


def main():
    sitemap = open(os.path.join(ROOT, "public", "sitemap.xml"), encoding="utf-8").read()
    paths = [urlparse(u).path or "/" for u in re.findall(r"<loc>([^<]+)</loc>", sitemap)]

    handler = functools.partial(SpaHandler, directory=BUILD)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    pages = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        # Keep analytics and ads scripts out of the snapshot run.
        page.route(re.compile(r"googletagmanager|google-analytics|doubleclick|facebook|googleadservices"),
                   lambda r: r.abort())
        for path in paths:
            page.goto(f"http://127.0.0.1:{PORT}{path}", wait_until="networkidle")
            page.wait_for_timeout(500)
            data = page.evaluate(
                """() => {
                  const m = (sel, attr = 'content') => {
                    const el = document.head.querySelector(sel);
                    return el ? el.getAttribute(attr) : null;
                  };
                  const h1 = document.querySelector('main h1, h1');
                  const intro = h1 && h1.parentElement ? h1.parentElement.querySelector('p') : null;
                  return {
                    title: document.title,
                    description: m('meta[name="description"]'),
                    canonical: m('link[rel="canonical"]', 'href'),
                    robots: m('meta[name="robots"]'),
                    ogTitle: m('meta[property="og:title"]'),
                    ogDescription: m('meta[property="og:description"]'),
                    ogImage: m('meta[property="og:image"]'),
                    ogType: m('meta[property="og:type"]'),
                    h1: h1 ? h1.innerText.trim() : null,
                    intro: intro ? intro.innerText.trim() : null,
                    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
                  };
                }"""
            )
            pages[path] = data
            print(f"{path}: {data['title']}")
        browser.close()
    server.shutdown()

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(pages, f, indent=1, ensure_ascii=False)
        f.write("\n")
    print(f"Wrote {len(pages)} pages to {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
