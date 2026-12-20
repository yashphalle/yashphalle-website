# yashphalle.com

Personal portfolio of Yash Phalle. React (Create React App), hosted on GitHub Pages, with live content from Supabase.

## Updating content (no code, no redeploy)

1. Open the Supabase project **yashphalle-website** → Table Editor → `site_content`.
2. Each row is one section of the site (`experience`, `projects`, `greeting`, `skills`, …). Edit the `data` JSON of that row and save.
3. Reload the site. The change is live.

Images bundled with the site are written as `"asset:images/<file>"`, for example `"asset:images/tesla.png"` for `src/assests/images/tesla.png`. Any other string is used as-is, so a full `https://…` image URL also works.

## How it works

- `src/portfolio.js` holds every section of the site. It is also the fallback: if Supabase is slow (over 3 s), paused or down, the site shows this copy.
- `src/contentLoader.js` fetches all rows of `site_content` before the app renders and copies them over the matching sections of `portfolio.js`. Components import from `portfolio.js` as before.
- The Supabase table is read-only for visitors (row level security allows `select` only). Edits are made from the Supabase dashboard.
- `.github/workflows/supabase-keepalive.yml` queries the database twice a week so the free project is never paused for inactivity.

Keep `portfolio.js` roughly in sync with the database when you make big changes, so the fallback stays current.

## Deploying code changes

Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages. Do not commit the `build/` folder.

## Local development

```
npm ci
npm start
```
