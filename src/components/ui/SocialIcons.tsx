import { SOCIAL } from '../../content/site';
import Icon from './Icon';

/** The church's own channels. `named` shows the names too. */
export default function SocialIcons({ named = false, className = '' }: { named?: boolean; className?: string }) {
  return (
    <ul className={`m-0 flex list-none flex-wrap gap-2.5 p-0 ${className}`}>
      {SOCIAL.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={named ? undefined : `${s.name} (opens in a new tab)`}
            className={`flex items-center justify-center gap-2.5 rounded-full bg-iris-100 font-bold text-iris-700 no-underline transition-colors hover:bg-iris-200 ${named ? 'px-5 py-3' : 'h-11 w-11'}`}
          >
            <Icon name={s.icon} size={named ? 22 : 19} />
            {named && s.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
