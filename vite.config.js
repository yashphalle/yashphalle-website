import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { metaFor, canonicalUrl } from "./src/pageMeta.js";

// GitHub Pages only serves real files. Give each page its own copy of
// index.html so links like /projects open directly, and use one as the
// 404 page so any other path still loads the site.
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function withMeta(html, meta) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = canonicalUrl(meta.path);
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(
      /(<meta name="description" data-react-helmet="true" content=")[^"]*/,
      `$1${description}`
    )
    .replace(
      /(<meta property="og:title" data-react-helmet="true" content=")[^"]*/,
      `$1${title}`
    )
    .replace(
      /(<meta property="og:description" data-react-helmet="true" content=")[^"]*/,
      `$1${description}`
    )
    .replace(
      /(<meta property="og:url" data-react-helmet="true" content=")[^"]*/,
      `$1${url}`
    )
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`)
    .replace(
      /(<meta name="twitter:description" content=")[^"]*/,
      `$1${description}`
    )
    .replace(
      "</head>",
      `  <link rel="canonical" data-react-helmet="true" href="${url}" />\n  </head>`
    );
}

function pageCopies() {
  return {
    name: "page-copies",
    closeBundle() {
      const out = path.resolve("build");
      const html = fs.readFileSync(path.join(out, "index.html"), "utf8");
      const src = fs.readFileSync(path.resolve("src/portfolio.js"), "utf8");
      const projects = [
        ...src.matchAll(
          /slug: "([a-z0-9-]+)",\s*title:\s*"([^"]+)",\s*description:\s*"([^"]+)"/g
        ),
      ].map((m) => ({ slug: m[1], title: m[2], description: m[3] }));
      const pages = [
        "home",
        "experience",
        "projects",
        "blogs",
        "gallery",
        "contact",
        "education",
        ...projects.map((p) => `project/${p.slug}`),
      ];
      fs.writeFileSync(
        path.join(out, "index.html"),
        withMeta(html, metaFor("/", projects))
      );
      for (const page of pages) {
        // Written as page.html, not page/index.html: GitHub Pages serves
        // /projects from projects.html directly, while a folder would make
        // it redirect to /projects/ and break relative links.
        const file = path.join(out, `${page}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, withMeta(html, metaFor(`/${page}`, projects)));
      }
      fs.writeFileSync(
        path.join(out, "404.html"),
        html.replace(
          "</head>",
          '  <meta name="robots" content="noindex" />\n  </head>'
        )
      );

      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        "/",
        ...pages.filter((p) => p !== "home").map((p) => `/${p}`),
      ];
      const sitemap =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls
          .map(
            (u) =>
              `  <url><loc>${canonicalUrl(
                u
              )}</loc><lastmod>${today}</lastmod></url>`
          )
          .join("\n") +
        "\n</urlset>\n";
      fs.writeFileSync(path.join(out, "sitemap.xml"), sitemap);
    },
  };
}

export default defineConfig({
  plugins: [react(), pageCopies()],
  base: "/",
  build: { outDir: "build" },
  server: { port: 3000 },
});
