import { useEffect, useRef, type PointerEvent } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ALBUMS, find, photoId } from '../../content/gallery';
import Icon from './Icon';
import Photo, { ratioOf } from './Photo';
import ShareButton from './ShareButton';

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

  // The photos of the album stand side by side in a strip: swipe it with a finger or a trackpad, or pull it with the mouse.
  const strip = useRef<HTMLDivElement>(null);
  const heading = useRef<number | null>(null); // the photo a button or key is moving to; passing photos do not count until it arrives
  const pull = useRef<{ x: number; left: number; from: number; moved: boolean } | null>(null);
  const pulled = useRef(false);
  const nearest = (s: HTMLElement) => Math.min(n - 1, Math.max(0, Math.round(s.scrollLeft / s.clientWidth)));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open === null) {
      heading.current = null;
      if (d.open) d.close();
      return;
    }
    const first = !d.open;
    if (first) {
      d.showModal();
      d.focus();
    }
    const s = strip.current;
    if (!s) return;
    const at = Math.round(s.scrollLeft / s.clientWidth);
    if (at === open) return;
    const glide = !first && Math.abs(at - open) === 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    heading.current = open;
    s.scrollTo({ left: open * s.clientWidth, behavior: glide ? 'smooth' : 'instant' });
  }, [open]);

  const onScroll = () => {
    const s = strip.current;
    if (!s || open === null) return;
    const at = nearest(s);
    if (heading.current !== null) {
      if (at === heading.current) heading.current = null;
      return;
    }
    if (at !== open) go(address(at), { replace: true, state: { ...STAY, inside } });
  };
  const byHand = () => {
    heading.current = null;
  };
  // Trackpad or mouse wheel: one push moves one photo, however long the push rolls on. Stops at the first and last photo.
  const wheel = useRef({ time: 0, sum: 0, size: 0, moved: 0 });
  const onWheel = useRef<(e: globalThis.WheelEvent) => void>(() => {});
  onWheel.current = (e) => {
    const box = dialog.current;
    if (e.ctrlKey || open === null || !box) return;
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!sideways && box.scrollHeight > box.clientHeight + 1) return; // small window: the wheel is needed to reach the buttons
    e.preventDefault();
    const by = (sideways ? e.deltaX : e.deltaY) * (e.deltaMode ? 30 : 1);
    const w = wheel.current;
    const again = w.moved > 0 && e.timeStamp - w.moved > 300 && Math.abs(by) > w.size * 1.5 && Math.abs(by) > 15;
    if (e.timeStamp - w.time > 150 || again) Object.assign(w, { sum: 0, moved: 0 });
    Object.assign(w, { time: e.timeStamp, size: Math.abs(by), sum: w.sum + by });
    if (w.moved || Math.abs(w.sum) < 30) return;
    w.moved = e.timeStamp;
    const to = open + Math.sign(w.sum);
    if (to >= 0 && to < n) step(Math.sign(w.sum));
  };
  const showing = open !== null;
  useEffect(() => {
    const s = strip.current;
    if (!s) return;
    const roll = (e: globalThis.WheelEvent) => onWheel.current(e);
    s.addEventListener('wheel', roll, { passive: false });
    return () => s.removeEventListener('wheel', roll);
  }, [showing]);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    byHand();
    pulled.current = false;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    pull.current = { x: e.clientX, left: e.currentTarget.scrollLeft, from: nearest(e.currentTarget), moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = pull.current;
    if (!p) return;
    const s = e.currentTarget;
    const by = p.x - e.clientX;
    if (!p.moved) {
      if (Math.abs(by) < 6) return;
      p.moved = true;
      s.setPointerCapture(e.pointerId);
      s.style.scrollSnapType = 'none';
    }
    s.scrollLeft = p.left + by;
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const p = pull.current;
    pull.current = null;
    if (!p?.moved) return;
    pulled.current = true;
    const s = e.currentTarget;
    const by = p.x - e.clientX;
    const to = Math.min(n - 1, Math.max(0, Math.abs(by) > 50 ? p.from + Math.sign(by) : p.from));
    s.style.scrollSnapType = '';
    heading.current = to === nearest(s) ? null : to;
    s.scrollTo({ left: to * s.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    if (to !== open) go(address(to), { replace: true, state: { ...STAY, inside } });
  };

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
          <ShareButton path={`/gallery/${album.slug}`} title={album.gallery} look="btn bg-iris-100 !px-4 !py-2.5 !text-[1.02rem] text-iris-700 hover:bg-iris-200" />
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
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }}
        tabIndex={-1}
        aria-label={album.title}
        className="m-auto w-screen max-h-none max-w-none overflow-x-hidden bg-transparent p-0 outline-none text-white backdrop:bg-iris-900/95"
      >
        {open !== null && (
          <>
            <div
              ref={strip}
              role="group"
              aria-label="Photos: swipe left or right"
              tabIndex={0}
              onDragStart={(e) => e.preventDefault()}
              onScroll={onScroll}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="strip flex h-[68dvh] w-full cursor-grab snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain active:cursor-grabbing md:h-[76dvh]"
            >
              {album.photos.map((p, i) => (
                <div
                  key={p.src}
                  aria-hidden={i !== open}
                  onClick={(e) => e.target === e.currentTarget && !pulled.current && close()}
                  className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center"
                >
                  {Math.abs(i - open) <= 2 && <Photo src={p.src} alt={p.alt} sizes="92vw" priority={i === open} eager className="h-auto max-h-full w-auto max-w-[94vw] select-none rounded-2xl object-contain" />}
                </div>
              ))}
            </div>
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
              <ShareButton path={address(open)} title={album.gallery} look="btn-glass !px-4" />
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
