import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

// GitHub Pages only serves real files. Give each page its own copy of
// index.html so links like /projects open directly, and use one as the
// 404 page so any other path still loads the site.
function pageCopies() {
  return {
    name: "page-copies",
    closeBundle() {
      const out = path.resolve("build");
      const html = fs.readFileSync(path.join(out, "index.html"), "utf8");
      const src = fs.readFileSync(path.resolve("src/portfolio.js"), "utf8");
      const slugs = [...src.matchAll(/slug: "([a-z0-9-]+)"/g)].map(
        (m) => `project/${m[1]}`
      );
      const pages = [
        "home",
        "experience",
        "projects",
        "blogs",
        "gallery",
        "contact",
        "education",
        ...slugs,
      ];
      for (const page of pages) {
        const dir = path.join(out, page);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
      fs.writeFileSync(path.join(out, "404.html"), html);
    },
  };
}

export default defineConfig({
  plugins: [react(), pageCopies()],
  base: "/",
  build: { outDir: "build" },
  server: { port: 3000 },
});
