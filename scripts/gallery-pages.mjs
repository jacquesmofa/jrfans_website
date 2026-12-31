/**
 * One page for every album and every photo of the gallery, each with its own large picture preview, so a link sent on
 * WhatsApp or Facebook shows the photo and opens it inside the gallery. Used by social-pages.mjs and prerender.mjs.
 * Source: src/content/gallery.json (add a photo there and its page and preview appear by themselves).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const albums = JSON.parse(fs.readFileSync(path.join(root, 'src/content/gallery.json'), 'utf8')).albums.map((a) => ({ ...a, photos: a.photos.map((src) => ({ src })) }));
export const photoId = (src) => path.basename(src, '.webp');

// A shared link says the gallery and the church, nothing else: never a description of the people in the photo.
const CHURCH = 'Jesus Revival for All Nations';
const page = (a) => ({
  title: `${a.title} gallery | ${CHURCH}`,
  description: `Photos: ${a.title}, at ${CHURCH}, a church in Brampton, Ontario. Tap a photo to see it large, or choose another album.`,
  shareTitle: `${a.title} gallery`,
  shareDescription: CHURCH,
  imageAlt: `${a.title} gallery`,
});
export const albumPages = albums.map((a) => ({ ...page(a), path: `/gallery/${a.slug}`, image: `/social/photo/${a.slug}.jpg` }));
/** Photo pages point search engines to their album: the album is the page that ranks. */
export const photoPages = albums.flatMap((a) =>
  a.photos.map((p) => ({ ...page(a), path: `/gallery/${photoId(p.src)}`, image: `/social/photo/${photoId(p.src)}.jpg`, canonical: `/gallery/${a.slug}` })),
);

/** 1200 x 630: the photo, large, and next to it other photos of the same album with "100+ photos" on the last one. */
export async function drawPreviews(outDir) {
  const { default: sharp } = await import('sharp');
  const dir = path.join(outDir, 'social/photo');
  fs.mkdirSync(dir, { recursive: true });
  const file = (src) => path.join(root, 'public', src);
  const tile = (src, width, height) => sharp(file(src)).resize(width, height, { fit: 'cover', position: sharp.strategy.attention }).toBuffer();
  const more = path.join(root, 'scripts/assets/more-photos.png');
  const jobs = albums.flatMap((a) => a.photos.map((p, i) => ({ a, i, names: i ? [photoId(p.src)] : [photoId(p.src), a.slug] })));
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const { a, i, names } = job;
      const { width, height } = await sharp(file(a.photos[i].src)).metadata();
      const tall = height > width;
      const next = (k) => a.photos[(i + k * 3 + 1) % a.photos.length].src;
      const main = tall ? 500 : 812;
      const cols = tall ? 2 : 1;
      const w = tall ? 344 : 380;
      const cells = Array.from({ length: cols * 2 }, (_, k) => ({ src: next(k), left: main + 8 + (k % cols) * (w + 4), top: Math.floor(k / cols) * 319 }));
      const last = cells[cells.length - 1];
      const layers = [{ input: await tile(a.photos[i].src, main, 630), left: 0, top: 0 }];
      for (const c of cells) layers.push({ input: await tile(c.src, w, 311), left: c.left, top: c.top });
      layers.push({ input: await sharp(more).resize(w, 311).toBuffer(), left: last.left, top: last.top });
      const jpg = await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } }).composite(layers).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
      for (const name of names) fs.writeFileSync(path.join(dir, `${name}.jpg`), jpg);
    }
  }));
}
