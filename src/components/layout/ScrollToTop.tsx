import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const slot = (path: string, key: string) => `y:${path}:${key}`;
const STOPS = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;

/** Typing the address or arriving from another site starts at the top; Reload and Back keep the place. */
const freshVisit = () => (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'navigate';

/**
 * Every link opens the new page at its top (or at the section named after #).
 * The Back button returns to where the visitor was.
 */
export default function ScrollToTop() {
  const { pathname, hash, key, state } = useLocation();
  const type = useNavigationType();
  // A choice inside the same page (another album, a photo opened large) does not move the page.
  const stay = type !== 'POP' && Boolean((state as { stay?: boolean } | null)?.stay);
  // The page on screen. Empty while a position is being restored, so nothing overwrites it.
  const current = useRef('');
  const first = useRef(true);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const save = () => {
      if (current.current) sessionStorage.setItem(current.current, String(Math.round(window.scrollY)));
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, []);

  useLayoutEffect(() => {
    const target = () => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        return el ? el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0) : null;
      }
      return type === 'POP' ? y : 0;
    };
    const place = slot(pathname, key);
    if (stay) {
      current.current = place;
      return;
    }
    const y = first.current && freshVisit() ? 0 : Number(sessionStorage.getItem(place) ?? 0);
    first.current = false;
    current.current = '';
    if (!hash) window.scrollTo({ top: type === 'POP' ? y : 0, behavior: 'instant' });

    // The page may still be loading: try again until the place exists, for a second and a half at most.
    const end = performance.now() + 1500;
    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      current.current = place;
    };
    const step = () => {
      const top = target();
      if (top !== null) {
        window.scrollTo({ top, behavior: 'instant' });
        if (Math.abs(window.scrollY - top) < 2) return stop();
      }
      if (performance.now() > end) return stop();
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    const opts = { passive: true, once: true } as const;
    STOPS.forEach((e) => window.addEventListener(e, stop, opts));
    return () => {
      cancelAnimationFrame(frame);
      current.current = '';
      STOPS.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [pathname, hash, key, type, stay]);

  return null;
}
