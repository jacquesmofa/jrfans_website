import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ALBUMS, find, photoId, TOTAL } from '../../content/gallery';
import Icon from './Icon';
import Photo, { ratioOf } from './Photo';
import ShareButtons from './ShareButtons';

const STAY = { stay: true };

/**
 * Photo albums. The title says what the pictures are; tap one to see it large.
 * The address always says what is on screen (/gallery/christmas, /gallery/christmas-01), so any photo can be sent to someone.
 */
export default function Gallery() {
  const { id } = useParams();
  const [query] = useSearchParams();
  const go = useNavigate();
  const { state } = useLocation();
  const { album: tab, photo: open } = find(id ?? query.get('album') ?? '');
  const dialog = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const album = ALBUMS[tab];
  const n = album.photos.length;
  const address = (i: number) => `/gallery/${photoId(album.photos[i].src)}`;
  // Opened from the album, the phone's Back button closes the photo. Next and previous do not pile up in the history.
  const inside = Boolean((state as { inside?: boolean } | null)?.inside);
  const step = (by: number) => open !== null && go(address((open + by + n) % n), { replace: true, state: { ...STAY, inside } });
  const close = () => {
    if (open === null) return;
    if (inside) return go(-1);
    go(`/gallery/${album.slug}`, { replace: true, state: STAY });
    // Someone who came from a shared link sees the whole album next.
    top.current?.scrollIntoView({ block: 'start' });
  };

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  return (
    <div ref={top} className="scroll-mt-24">
      <div className="mb-8 flex flex-wrap gap-2 md:gap-2.5" role="group" aria-label="Albums">
        {ALBUMS.map((a, i) => (
          <button key={a.slug} type="button" aria-pressed={i === tab} onClick={() => go(`/gallery/${a.slug}`, { replace: true, state: STAY })} className={`btn !px-4 !py-2.5 !text-[1.02rem] md:!px-6 md:!py-3.5 md:!text-[1.12rem] ${i === tab ? 'bg-iris-500 text-white' : 'bg-iris-100 text-iris-700 hover:bg-iris-200'}`}>
            {a.title}
          </button>
        ))}
      </div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 className="h-md">
          {album.title}
          {album.when && <span className="ml-3 font-sans text-[1.15rem] font-medium text-ink-soft">{album.when}</span>}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-ink-soft sm:mr-1 sm:w-auto">Send this album:</span>
          <ShareButtons path={`/gallery/${album.slug}`} text={`${album.title}: see the photos of our church, Jesus Revival for All Nations.`} look="btn bg-iris-100 !px-4 !py-2.5 !text-[1.02rem] text-iris-700 hover:bg-iris-200" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5 md:gap-3.5">
        {album.photos.map((p, i) => {
          const r = Math.min(2, Math.max(0.72, ratioOf(p.src)));
          return (
            <button key={p.src} type="button" onClick={() => go(address(i), { state: { ...STAY, inside: true } })} aria-label={`See larger: ${p.alt}`} className="group cursor-zoom-in border-0 bg-transparent p-0" style={{ flexGrow: r * 10, flexBasis: `clamp(${Math.round(r * 105)}px, ${Math.round(r * 19)}vw, ${Math.round(r * 250)}px)` }}>
              <span className="veil h-full !rounded-[16px]">
                <Photo src={p.src} alt="" sizes="(min-width: 768px) 30vw, 50vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" style={{ aspectRatio: r }} />
              </span>
            </button>
          );
        })}
        <span aria-hidden="true" className="h-0 grow-[999]" />
      </div>
      <dialog
        ref={dialog}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === dialog.current && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        aria-label={album.title}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-iris-900/95"
      >
        {open !== null && (
          <>
            <Photo src={album.photos[open].src} alt={album.photos[open].alt} sizes="92vw" priority className="mx-auto h-auto max-h-[68vh] w-auto max-w-[94vw] rounded-2xl object-contain md:max-h-[76vh]" />
            <div className="mx-auto mt-4 flex max-w-[94vw] flex-wrap items-center justify-center gap-x-3 gap-y-3">
              <div className="flex items-center gap-3">
                <button type="button" className="btn-glass !px-4" aria-label="Previous photo" onClick={() => step(-1)}>
                  <Icon name="arrow-left" />
                </button>
                <span aria-live="polite" className="whitespace-nowrap">
                  {open + 1} of {n}
                </span>
                <button type="button" className="btn-glass !px-4" aria-label="Next photo" onClick={() => step(1)}>
                  <Icon name="arrow-right" />
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <ShareButtons path={address(open)} text={`${album.photos[open].alt}. See this photo of our church, and ${TOTAL - 1} more:`} look="btn-glass !px-4" />
              </div>
              <button type="button" className="btn-sun !px-6" onClick={close}>
                See all the photos
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
