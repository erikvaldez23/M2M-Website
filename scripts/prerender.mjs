// Build-time static site generation for GitHub Pages.
//
// Why: GitHub Pages has no SPA fallback. Without a real file per route, /about etc.
// are served by 404.html with an HTTP 404 status, and Google never indexes them.
//
// What this does (runs after `vite build` + `vite build --ssr`):
//   1. Renders every route in src/seo/routes.js to full HTML (content + <head> + CSS).
//   2. Writes "/" -> dist/index.html and "/about" -> dist/about.html, which
//      GitHub Pages serves at the extensionless URL https://m2mdfw.com/about with 200.
//      (Flat files on purpose: a folder like dist/about/ would 301 to /about/.)
//   3. Writes dist/404.html (noindex) for unknown URLs.
//   4. Generates dist/sitemap.xml from the same route list, so it never goes stale.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

// Must be set before React loads: use its production build, which skips the dev-only
// warnings (from react-marquee-slider) that look like build errors.
process.env.NODE_ENV = "production";

const { render, routes, SITE_URL } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("index.html is missing the <!--app-head--> / <!--app-html--> placeholders");
}

const fileFor = (route) => (route === "/" ? "index.html" : `${route.slice(1)}.html`);

function renderPage(url) {
  const { html, head, styles } = render(url);
  return template
    .replace("<!--app-head-->", `${head}\n${styles}`)
    .replace("<!--app-html-->", html);
}

function assertPage(url, page) {
  const count = (re) => (page.match(re) || []).length;
  const problems = [];
  if (count(/<title[ >]/g) !== 1) problems.push(`expected 1 <title>, found ${count(/<title[ >]/g)}`);
  if (count(/<h1[ >]/g) < 1) problems.push("no <h1>");
  if (count(/rel="canonical"/g) > 1) problems.push("multiple canonicals");
  if (problems.length) throw new Error(`Prerender check failed for ${url}: ${problems.join(", ")}`);
}

for (const { path: url } of routes) {
  const page = renderPage(url);
  assertPage(url, page);
  const out = path.join(dist, fileFor(url));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  console.log(`  prerendered ${url.padEnd(22)} -> dist/${fileFor(url)}`);
}

// Unknown URLs: GitHub Pages serves this with a real 404 status.
fs.writeFileSync(path.join(dist, "404.html"), renderPage("/404"));
console.log(`  prerendered ${"(not found)".padEnd(22)} -> dist/404.html`);

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const urls = routes
  .map((r) => {
    const loc = r.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
    const images = (r.images || [])
      .map(
        (img) =>
          `    <image:image>\n      <image:loc>${SITE_URL}${img.loc}</image:loc>\n      <image:title>${esc(img.title)}</image:title>\n    </image:image>\n`
      )
      .join("");
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n${images}  </url>`;
  })
  .join("\n");

fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`
);
console.log(`  wrote sitemap.xml with ${routes.length} URLs`);
