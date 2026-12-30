# Development notes: Jesus Revival for All Nations (JRFAN)

Church in Brampton, Ontario, led by Rev. Dr. Irine Ashu, with the Bread of Life Food Bank.

- Live site: https://jesusrevivalforallnations.com (host: HostGator)
- Design: `brand-dna.md`. What is still missing: `PLACEHOLDERS.md`.
- The whole site was redesigned and rewritten on 30 Dec 2026. The older version is in the git history (commit f947bfe).

## Studio rules
- Custom-made for this client. Never reuse another client's palette, fonts, layout rhythm or signature.
- Real copy and photos only. Never invent testimonials, figures, people, sermons or events. Missing information is left out of the page and listed in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, desktop, tablet and phone checked, alt text, AA contrast, page titles and descriptions, compressed images.
- Pushing to `main` publishes the live site. Never commit secrets.
- Commits: author Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>, no co-author, session or tool lines.

## Stack
- Vite, React 19, TypeScript, Tailwind 3, React Router. Fonts are in the project (@fontsource), nothing is loaded from outside except the Google map on the Contact page.
- `npm ci && npm run build` writes `out/`: the site, one page per address with its own share preview (`scripts/social-pages.mjs`), then the full text of each page for search engines (`scripts/prerender.mjs`, uses Chrome).
- `.github/workflows/deploy.yml`: push to `main`, build, upload to HostGator by FTP.

## Where things are
| To change | File |
|---|---|
| Address, phone, email, social links, menu | `src/content/site.ts` |
| Service times, food bank hours, yearly services, crossover announcement | `src/content/services.ts` |
| Home page photos and verses | `src/content/hero.ts` |
| Ministries | `src/content/ministries.json` |
| Photo albums | `src/content/gallery.json` |
| Daily devotions, reading plan | `src/content/devotions.json`, `reading-plan.json` |
| Beliefs, values | `src/content/beliefs.json`, `values.json` |
| Pastor's story | `src/content/founder-story.json` |
| Page titles, descriptions, share pictures | `src/content/seo.json` |

- Address, phone and hours are also in the Google data block of `index.html`: change both.
- Share pictures: `node scripts/share-cards.mjs` writes `public/social/card-*.jpg` (run it after changing a title).
- Photos: `public/media/`, WebP, each with a small `-sm.webp` copy; sizes in `src/content/photo-sizes.json`.
- The crossover announcement on the home page disappears by itself on 1 January 2027 at 6 AM.
- Forms (contact, volunteer, equipment) open the visitor's own email app with the message written. No outside form service.
- `ScrollToTop.tsx`: every link opens the new page at the top; the Back button returns to the same place.
