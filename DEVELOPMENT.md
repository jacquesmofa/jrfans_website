# Development notes: Jesus Revival for All Nations (JRFAN)

Brampton church led by Rev. Irine Ashu, with a food bank ministry serving 500+ people weekly.

- Live domain: https://jesusrevivalforallnations.com (live and verified 11 Nov 2026; the old canonical jrfanscommunity.com was replaced everywhere)
- Host: HostGator
- Design and audience: see `brand-dna.md`. Placeholders: `PLACEHOLDERS.md` (create it when you find one).

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element. No generic AI layout (centered hero + 3 icon cards + testimonial slider + CTA band) unless Jacques asks for it.
- Read `brand-dna.md` in this repo before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, you checked desktop and mobile yourself, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to the deploy branch only after the build passes and the change is verified (pushing deploys the live site). Never commit secrets.
- Report to Jacques in plain language, no jargon, with the live link. Anything he must do himself (secrets, DNS, accounts): click-by-click steps.
- Studio stack (zero recurring cost): client's own host via GitHub Actions FTP deploy; Cloudflare free in front; images in Cloudinary or the repo; video on YouTube or Mux (store the public Playback ID, never the Asset ID); forms via Web3Forms; editing via Pages CMS + Sveltia at `/admin`. No Vercel Hobby or Netlify for client sites.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Stack and build
- Originally a Readdy export: Vite + React + TypeScript + Tailwind + React Router, i18next installed.
- Install and build: `npm ci && npm run build` → output in `out/`.
- Dev preview: `npm run dev`.
- Routes: `/`, `/about`, `/contact`, `/events`, `/founder-story`, `/giving`, `/giving/items-donation`, `/giving/volunteer`, `/leadership/:slug`, `/media`.

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTP (secrets `HOSTGATOR_HOST`, `HOSTGATOR_USERNAME`, `HOSTGATOR_PASSWORD`).

## Share previews and SEO (11 Nov 2026)
- `src/content/seo.json`: title, description and share picture for all 18 addresses (9 pages + 9 leadership profiles). `SeoSync.tsx` applies it in the browser; `scripts/social-pages.mjs` (inside `npm run build`) writes one static page per address into `out/` plus `sitemap.xml`, so Facebook, WhatsApp, LinkedIn and X show the right preview.
- Share cards `public/social/*.jpg` (indigo/gold, cross rising from a flame, Montserrat + Inter) and app icons `public/icon-*.png` replace the Readdy placeholders. No JRFAN-owned photos exist yet (the food bank section uses YOFOAM photos), so cards are used instead of photos.
- `public/.htaccess`: https, clean addresses (a page and a folder can share a name: /giving and /giving/volunteer), per-page files, SPA fallback, caching.

## Where things live
- Pages: `src/pages/<page>/` (one folder per page, sections in `components/`). Routes: `src/router/`.
- Text, images and links are mostly hard-coded inside the page components (`src/pages/<page>/components/*.tsx`).
- Next studio step for this site: move client-facing content into `src/content/*.json` and wire up both editors (Pages CMS + Sveltia at `/admin`), exactly like `jacquesmofa/CAWAP` (see its DEVELOPMENT.md and `scripts/studio-tools/` for `extract.mjs`, `snapshot.mjs`, `compare.mjs`). Verify with before/after snapshots that visitors see no change.

## Known issues (found 10 Nov 2026)
- 121 Readdy AI placeholder image URLs (`readdy.ai/api/search-image`) are still in the code. Replace them with real photos and track the rest in `PLACEHOLDERS.md`.
- Some forms post to Readdy's form service (`readdy.ai/api/form`). Move them to Web3Forms with the client's email (studio standard) and test that a message actually arrives.
- Stripe/checkout code exists: check whether it is actually connected before telling anyone that payments work.
- Same leadership as CAWAP and Sankofa (Rev. Irine Ashu): related but each site keeps its own look.
- Design overlap with other clients: Stock Tailwind indigo + gold: no real identity yet.
