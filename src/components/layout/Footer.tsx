import { Link } from 'react-router-dom';
import { NAV, SITE } from '../../content/site';
import { FOOD_BANK, WEEKLY } from '../../content/services';
import SocialIcons from '../ui/SocialIcons';

const LINK = 'no-underline transition-colors hover:text-iris-700 hover:underline';

/** Two short lines: where we are, where to go. */
export default function Footer() {
  return (
    <footer className="border-t border-iris-100 bg-cloud text-[0.98rem] leading-snug text-ink-soft">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-4">
        <Link to="/" className="flex items-center gap-2.5 text-ink no-underline" aria-label={`${SITE.name}, home`}>
          <img src="/brand/logo-disc.webp" alt="" width={36} height={36} loading="lazy" className="h-9 w-9" />
          <span className="hidden font-display text-[1.08rem] font-bold sm:inline">{SITE.name}</span>
        </Link>
        <SocialIcons className="!gap-1.5 lg:order-3" />
        <nav aria-label="Footer" className="w-full lg:order-2 lg:w-auto">
          <ul className="m-0 flex list-none flex-wrap gap-x-4 p-0 sm:gap-x-5">
            {[...NAV, { to: '/giving', label: 'Give' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={`inline-block py-1 ${LINK}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="m-0 flex w-full flex-wrap gap-x-6 gap-y-1 border-t border-iris-100 pt-3 lg:order-4">
          {WEEKLY.map((s) => (
            <span key={s.day}>
              <strong className="text-ink">{s.day}</strong> {s.time}
            </span>
          ))}
          <span>
            <strong className="text-ink">Food bank</strong> {FOOD_BANK.days}, {FOOD_BANK.time}
          </span>
        </p>
        <p className="m-0 flex w-full flex-wrap gap-x-6 lg:order-5">
          <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className={`py-1 ${LINK}`}>
            {SITE.address.join(', ')}
          </a>
          <a href={SITE.phoneLink} className={`py-1 ${LINK}`}>
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className={`py-1 ${LINK}`}>
            {SITE.email}
          </a>
          <span className="py-1 lg:ml-auto">© {new Date().getFullYear()} {SITE.name}</span>
        </p>
      </div>
    </footer>
  );
}
