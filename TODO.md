# Website TODO, by priority

_Last reviewed: Dec 20, 2026_

## P0: Go live on yashphalle.com

- [x] Headline, full-time Tesla role, past-tense descriptions, end dates for Northeastern roles, MS AI completion date.
- [x] Content moved to Supabase (`site_content` table) with `portfolio.js` as fallback. See README.
- [x] One deploy path (GitHub Actions). gh-pages scripts, committed build output and dead workflows removed.
- [x] React bumped to 16.14 so `npm ci && npm run build` works again.
- [ ] Settings → Pages → Source: **GitHub Actions**.
- [ ] Namecheap DNS → GitHub Pages, then Settings → Pages → Custom domain `yashphalle.com` + Enforce HTTPS.
- [ ] Bullets for the Tesla ML Engineer role (edit the `experience` row in Supabase).
- [ ] Venue/link for the blood supply chain publication (edit the `publications` row).

## P1: Repo hygiene

- [ ] Remove the leftover `fs` package from dependencies.
- [ ] `.gitignore` ignores every dot-folder (`.*/`), so new files under `.github/` need `git add -f`. Narrow that rule.

## P2: Content gaps (make it current)

- [ ] **Projects**: add recent work, e.g. robohack (Dec 2026), ros2-sensor-stack, HuskyAI (AIMES Lab). Re-rank so the strongest 6–8 are on top.
- [ ] **Skills**: add factory/industrial CV tools from the Tesla work (e.g. Halcon, 3D laser profilers, ToF).
- [ ] **Bold the key metrics and impact** in Experience bullets (from old todo).
- [ ] **Experience photos**: 2–3 per role (from old todo).
- [ ] **Resume link**: make sure the downloadable resume is the current version.

## P3: Polish

- [ ] **Responsive pass**: test on phone widths (header, experience accordion, project cards).
- [ ] **Competitions section**: hackathon and workshop photos.
- [ ] **Dependency refresh**: React 16, baseui 9, react-reveal etc. are old. Upgrade, or plan a move from CRA to Vite.
- [ ] Lighthouse check (performance, accessibility, SEO) after the cleanup.

## Later

- [ ] Blogs ×3: GSoC, IISc, USA.
- [ ] Gallery: miscellaneous photos.
