// Loads live site content from Supabase before the app renders.
//
// Every section of the site still lives in src/portfolio.js, which is the
// fallback copy. On startup this file fetches the rows of the Supabase table
// `site_content` (one row per exported section of portfolio.js) and copies
// them over the matching objects in portfolio.js. Components keep importing
// from portfolio.js unchanged, so they render the live data.
//
// If Supabase is slow, paused or unreachable, the site renders the copy in
// portfolio.js after TIMEOUT_MS.
//
// Images: in the database, a bundled image is written as "asset:images/<file>",
// for example "asset:images/tesla.png" for src/assests/images/tesla.png.

import * as portfolio from "./portfolio";

// The publishable key is meant to be public: the table only allows reading.
const SUPABASE_URL =
  process.env.REACT_APP_SUPABASE_URL ||
  "https://ptuwmyfgattradgzpyqs.supabase.co";
const SUPABASE_KEY =
  process.env.REACT_APP_SUPABASE_KEY ||
  "sb_publishable__EB8bGSRS74U4cJZJ_WBRg_j8MGN4gj";
const TIMEOUT_MS = 3000;

// Map of "images/<path>" -> bundled URL for every image in src/assests/images.
const imageContext = require.context(
  "./assests/images",
  true,
  /\.(png|jpe?g|gif|webp|svg)$/i
);
const assetUrls = {};
imageContext.keys().forEach((key) => {
  const mod = imageContext(key);
  assetUrls["images/" + key.replace(/^\.\//, "")] =
    (mod && mod.default) || mod;
});

function resolveAssets(value) {
  if (typeof value === "string") {
    if (value.startsWith("asset:")) {
      const url = assetUrls[value.slice("asset:".length)];
      if (!url) console.warn("[content] unknown image:", value);
      return url || "";
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(resolveAssets);
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach((k) => {
      out[k] = resolveAssets(value[k]);
    });
    return out;
  }
  return value;
}

const isPlainObject = (v) =>
  v !== null && typeof v === "object" && !Array.isArray(v);

// Copy source into target in place, recursing into nested objects and arrays,
// so every existing import of a section (or a variable that points at part of
// one, like `const ContactData = contactPageData.contactSection`) sees the new
// data.
function replaceInPlace(target, source) {
  if (Array.isArray(target) && Array.isArray(source)) {
    target.splice(0, target.length, ...source);
    return true;
  }
  if (isPlainObject(target) && isPlainObject(source)) {
    Object.keys(target).forEach((k) => {
      if (!(k in source)) delete target[k];
    });
    Object.keys(source).forEach((k) => {
      if (!replaceInPlace(target[k], source[k])) target[k] = source[k];
    });
    return true;
  }
  return false;
}

export async function loadContent() {
  const controller =
    typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = setTimeout(() => controller && controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_content?select=section,data`,
      {
        headers: { apikey: SUPABASE_KEY },
        signal: controller ? controller.signal : undefined,
      }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    rows.forEach(({ section, data }) => {
      if (section === "settings" || !(section in portfolio)) return;
      if (!replaceInPlace(portfolio[section], resolveAssets(data))) {
        console.warn("[content] skipped section with a different shape:", section);
      }
    });
  } catch (err) {
    console.warn("[content] using built-in content:", err.message || err);
  } finally {
    clearTimeout(timer);
  }
}
