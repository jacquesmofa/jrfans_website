import { Link } from 'react-router-dom';
import { NAV, SITE } from '../../content/site';
import SocialIcons from '../ui/SocialIcons';

const LINK = 'no-underline transition-colors hover:text-iris-700 hover:underline';

/** Two short lines: where we are, where to go. */
export default function Footer() {
  return (
    <footer className="border-t border-iris-100 bg-cloud text-[1.02rem] leading-snug text-ink-soft">
      <div className="wrap flex flex-col gap-4 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="flex items-center gap-3 text-ink no-underline" aria-label={`${SITE.name}, home`}>
            <img src="/brand/logo-disc.webp" alt="" width={40} height={40} loading="lazy" className="h-10 w-10" />
            <span className="font-display text-[1.12rem] font-bold">{SITE.name}</span>
          </Link>
          <nav aria-label="Footer">
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
              {[...NAV, { to: '/giving', label: 'Give' }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={LINK}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialIcons className="!gap-1.5" />
        </div>
        <div className="flex flex-col gap-x-6 gap-y-1.5 border-t border-iris-100 pt-4 md:flex-row md:flex-wrap md:justify-between">
          <p className="m-0">
            <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className={LINK}>
              {SITE.address.join(', ')}
            </a>
          </p>
          <p className="m-0 flex flex-wrap gap-x-5 gap-y-1.5">
            <a href={SITE.phoneLink} className={LINK}>
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className={LINK}>
              {SITE.email}
            </a>
          </p>
          <p className="m-0">© {new Date().getFullYear()} {SITE.name}</p>
        </div>
      </div>
    </footer>
  );
}
