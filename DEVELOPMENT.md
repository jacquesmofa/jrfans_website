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
| Gallery page (/gallery) albums | `src/content/gallery.json` (photos in `public/media/church/`, sizes in `photo-sizes.json`) |
| The affirmation (home, About, Watch and read) | `src/content/affirmation.ts` |
| Today's word (366 pages: verse, message, prayer, declaration) | `src/content/devotions/<month>.json`, calendar rule in `src/content/daily.ts` |
| Reading plan | `src/content/reading-plan.json` |
| Team page: add a name and it appears | `src/content/team.ts` |
| Beliefs, values | `src/content/beliefs.json`, `values.json` |
| Pastor's story | `src/content/founder-story.json` |
| Page titles, descriptions, share pictures | `src/content/seo.json` |

- Address, phone and hours are also in the Google data block of `index.html`: change both.
- Share pictures: `node scripts/share-cards.mjs` writes `public/social/card-*.jpg` (run it after changing a title).
- Photos: `public/media/`, WebP, each with a small `-sm.webp` copy; sizes in `src/content/photo-sizes.json`.
- `public/media/church/`: the church's own photos (Nov 2025 to Nov 2026), chosen from the hard drive the church lent. The originals are not in the repository. An album opens directly with `/gallery/crossover` (or worship, word, praise, christmas, family, food-bank), a photo with `/gallery/crossover-01` (its file name).
- Nothing is ever written about the people in a photo (no "a singer", "a preacher"): only the album and the photo's number. A shared link says the gallery, the church and the address, nothing else (owner's decision, 30 Dec 2026).
- Large photos: swipe, trackpad, wheel, mouse pull, arrows and keys all move one photo (`Gallery.tsx`).
- Sharing: every album and photo has its own page and picture preview, made at build time by `scripts/gallery-pages.mjs`. The "100+ photos" mark is `scripts/assets/more-photos.png`. The address of a bare image file leads to its gallery page (`.htaccess`).
- Children are shown in groups or with an adult only. If someone asks for a photo to be removed: delete its line in `gallery.json`, its two files, and search the project for its name.
- Address: 101 West Drive, Unit 7 (moved from Unit C2, 30 Dec 2026). The map and the directions use the exact door (43.70803, -79.73083) marked by the owner: Google's own pin for Unit 7 is on the other side of the building.
- Today's word: the visitor's own date decides the page, and it turns by itself at midnight. Pages move by seven days inside their month every year, so a date brings the same page again only after 27 years or more. January 1 and December 24, 25, 30 and 31 keep their page. "Read today" goes through all 1,189 chapters, starting with Matthew 1 on 1 January 2027.
- Bible text: New King James Version, copied word for word from the owner's PDF (451 verses). The publisher's notice allows up to 1,000 verses with the credit line shown under the book. Never publish the whole NKJV text on the site: chapters link to Bible Gateway.
- The crossover announcement on the home page disappears by itself on 1 January 2027 at 6 AM.
- Forms (contact, volunteer, equipment) open the visitor's own email app with the message written. No outside form service.
- `ScrollToTop.tsx`: every link opens the new page at the top; the Back button returns to the same place.
