import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import data from '../../content/gallery.json';
import Icon from './Icon';
import Photo, { ratioOf } from './Photo';

/** Photo albums. The title says what the pictures are; tap one to see it large. An album has its own address: /gallery?album=christmas */
export default function Gallery() {
  const [query, setQuery] = useSearchParams();
  const tab = Math.max(0, data.albums.findIndex((a) => a.slug === query.get('album')));
  const setTab = (i: number) => setQuery(i ? { album: data.albums[i].slug } : {}, { replace: true, state: { stay: true } });
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const album = data.albums[tab];
  const n = album.photos.length;
  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + n) % n));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 md:gap-2.5" role="group" aria-label="Albums">
        {data.albums.map((a, i) => (
          <button key={a.slug} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={`btn !px-4 !py-2.5 !text-[1.02rem] md:!px-6 md:!py-3.5 md:!text-[1.12rem] ${i === tab ? 'bg-iris-500 text-white' : 'bg-iris-100 text-iris-700 hover:bg-iris-200'}`}>
            {a.title}
          </button>
        ))}
      </div>
      <h2 className="h-md mb-7">
        {album.title}
        {album.when && <span className="ml-3 font-sans text-[1.15rem] font-medium text-ink-soft">{album.when}</span>}
      </h2>
      <div className="flex flex-wrap gap-2.5 md:gap-3.5">
        {album.photos.map((p, i) => {
          const r = Math.min(2, Math.max(0.72, ratioOf(p.src)));
          return (
            <button key={p.src} type="button" onClick={() => setOpen(i)} aria-label={`See larger: ${p.alt}`} className="group cursor-zoom-in border-0 bg-transparent p-0" style={{ flexGrow: r * 10, flexBasis: `clamp(${Math.round(r * 105)}px, ${Math.round(r * 19)}vw, ${Math.round(r * 250)}px)` }}>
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
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
        aria-label={album.title}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-iris-900/90"
      >
        {open !== null && (
          <>
            <Photo src={album.photos[open].src} alt={album.photos[open].alt} sizes="92vw" priority className="h-auto max-h-[80vh] w-auto max-w-[92vw] rounded-2xl object-contain" />
            <div className="mt-4 flex items-center justify-center gap-4">
              <button type="button" className="btn-glass !px-4" aria-label="Previous photo" onClick={() => go(-1)}>
                <Icon name="arrow-left" />
              </button>
              <span aria-live="polite">
                {open + 1} of {n}
              </span>
              <button type="button" className="btn-glass !px-4" aria-label="Next photo" onClick={() => go(1)}>
                <Icon name="arrow-right" />
              </button>
              <button type="button" className="btn-glass !px-4" aria-label="Close" onClick={() => setOpen(null)}>
                <Icon name="close" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
