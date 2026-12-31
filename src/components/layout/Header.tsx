import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV, SITE } from '../../content/site';
import Icon from '../ui/Icon';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, key } = useLocation();
  const overPhoto = pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overPhoto ? 'text-white' : scrolled || open ? 'bg-mist/95 text-ink shadow-[0_1px_0_#e4e1ee] backdrop-blur-md' : 'text-ink'}`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 no-underline" aria-label={`${SITE.name}, home`}>
          <img src="/brand/logo-disc.webp" alt="" width={52} height={52} className="h-[50px] w-[50px]" />
          <span className="whitespace-nowrap font-display text-[1.25rem] font-bold leading-[1.05]">
            Jesus Revival
            <span className="block text-[1rem] font-medium">For All Nations</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-2.5 py-2 text-[1.02rem] font-medium xl:px-4 xl:text-[1.08rem] no-underline transition-colors ${isActive ? 'bg-iris-100 text-iris-700' : overPhoto ? 'hover:bg-white/15' : 'hover:bg-iris-50'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Link to="/giving" className="btn-sun ml-3 !px-6 !py-3">
            Give
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`grid h-12 w-12 cursor-pointer place-items-center rounded-full border-0 lg:hidden ${overPhoto ? 'bg-white/15 text-white' : 'bg-iris-100 text-iris-700'}`}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      {open && (
        <nav id="menu" aria-label="Main" className="wrap max-h-[calc(100dvh-76px)] overflow-y-auto pb-7 lg:hidden">
          <ul className="m-0 list-none border-t border-iris-100 p-0">
            {[{ to: '/', label: 'Home' }, ...NAV].map((n) => (
              <li key={n.to} className="border-b border-iris-100">
                <NavLink to={n.to} end className={({ isActive }) => `block py-3.5 font-display text-[1.5rem] font-bold no-underline ${isActive ? 'text-iris-700' : 'text-ink'}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/giving" className="btn-sun mt-5 w-full">
            Give
          </Link>
        </nav>
      )}
    </header>
  );
}
