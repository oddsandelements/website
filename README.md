# Odds & Elements website

Astro static site, built and published by Netlify from this repository (every push to `main`).

This repository is public, because Netlify's free plan can't deploy private repositories owned by an
organization. Everything here is sent to visitors' browsers anyway. Never commit secrets: they live in
Netlify's "Keys and secrets" and in the Cloudflare Worker's settings.

Pages: home with Just in Case Club signup (Netlify Forms, form name `club`), /bazi-calculator/
(the free chart, hidden from search until the beta is done), /thanks/, /privacy/, 404.

- `npm install` then `npm run dev` to preview at http://localhost:4321
- `npm run build` writes the finished site to `dist/`; that folder is what goes on Netlify
- `netlify.toml` lets Netlify build it automatically once the site is linked to a Git repository
- The font is self-hosted (Fontsource): Outfit, for headings and text. No Google Fonts calls
- Brand tokens are in `src/layouts/Base.astro` and match the brand kit (Lilac theme, 30 Dec 2026)

## The chart page (/bazi-calculator/)

- `src/pages/bazi-calculator/index.astro`: the form, the result and the club sign-up (Netlify form `chart-club`,
  fields email, day_master, strength, favorable; never birth details).
- `src/data/chart-content.ts`: every visitor-facing sentence about the chart, with its source noted. Strength,
  tests and the year note follow the bazi-paipan skill's references. The Day Master lines follow the Di Tian Sui
  stem verses; the "bring in more" cards take season, color and direction from the classics, and the rest are
  modern suggestions (approved 29 Dec 2026).
- The browser calls `/api/chart`; `netlify.toml` forwards it, signed, to the chart API Worker
  (repository oddsandelements/chart-api). Netlify and the Worker both need `NETLIFY_SIGNING_SECRET`.
- Birthplace search reads `public/data/cities.json` (about 7,200 cities with time zones), built by
  `scripts/build-cities.py` from the city-timezones package (MIT). Missing places, nicknames and Chinese names are
  added by hand in `src/data/city-extras.ts`. Anything still missing: the visitor picks a time zone.
- The last chart is kept in the visitor's browser (localStorage key `oe-chart-v1`) until they press
  "Forget my chart on this device".
