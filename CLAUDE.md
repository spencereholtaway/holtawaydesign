# holtawaydesign

Astro site for holtawaydesign.com. `npm run dev` to preview, `npm run build` to build.

## Apps

Every app lives in one list, `APP_LIST` in `src/data/apps.ts`. The footers, `/links` (the Instagram bio page), `/apps.json` and the App Store buttons all read it. Don't keep app names, links or statuses anywhere else.

**Add an app**

1. Put its images in `src/assets/apps/<slug>/` (icon, hero, screenshots).
2. Add an entry to `APP_LIST`. Every field is required; use `null` for anything not known yet rather than guessing. Every image needs alt text. Give it one or more `categories` from `CATEGORIES` (the filters on `/links`).
3. Add its page at `src/pages/<slug>.astro`, its path to `src/pages/sitemap.xml.ts`, a trailing-slash redirect in `netlify.toml`, and a line in `public/llms.txt`.

**Feature an app** (after posting about it on Instagram)

Set `dateFeatured` (YYYY-MM-DD) and `instagramUrl` on its entry. `/links` and `/apps.json` sort by `dateFeatured`, newest first, and the newest one leads `/links` with its hero image. Apps with no date follow, in the order they're written in the list.

**When an app goes live**

Set `status: 'live'` and `appStoreUrl`. `/links` then sends people straight to the App Store; until then it links to the app's page on this site.
