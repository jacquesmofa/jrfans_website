import data from './gallery.json';

/**
 * The photo albums, and the address of every album and photo:
 *   /gallery/christmas      an album
 *   /gallery/christmas-01   one photo, opened inside its album (the name of its file)
 * scripts/social-pages.mjs writes a page with its own picture preview for each of them, from the same gallery.json.
 */
export const ALBUMS = data.albums;
export const TOTAL = ALBUMS.reduce((n, a) => n + a.photos.length, 0);
export const photoId = (src: string) => src.split('/').pop()!.replace('.webp', '');

/** What an address after /gallery/ shows. Unknown names show the first album. */
export function find(id = '') {
  for (let a = 0; a < ALBUMS.length; a++) {
    if (ALBUMS[a].slug === id) return { album: a, photo: null };
    const photo = ALBUMS[a].photos.findIndex((p) => photoId(p.src) === id);
    if (photo >= 0) return { album: a, photo };
  }
  return { album: 0, photo: null };
}

export const describe = (alt: string) => `${alt}. Open the gallery to see this photo and ${TOTAL - 1} more from our church family in Brampton.`;
