import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Every link opens the new page at its top (or at the section named after #).
 * The Back button returns to where the visitor was.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    // Kept up to date while scrolling, so a tap right after a scroll is remembered too.
    const save = () => sessionStorage.setItem(`y:${history.state?.key ?? 'first'}`, String(Math.round(window.scrollY)));
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, []);

  useLayoutEffect(() => {
    if (hash) {
      const go = () => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start', behavior: 'instant' });
      go();
      const t = window.setTimeout(go, 250);
      return () => window.clearTimeout(t);
    }
    let y = 0;
    if (type === 'POP') y = Number(sessionStorage.getItem(`y:${history.state?.key ?? 'first'}`) ?? 0);
    window.scrollTo({ top: y, behavior: 'instant' });
    if (y) {
      const t = window.setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' }), 60);
      return () => window.clearTimeout(t);
    }
  }, [pathname, hash, key, type]);

  return null;
}
