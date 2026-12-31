import { useEffect, useState } from 'react';
import { SITE } from '../../content/site';
import Icon from './Icon';

/** Sends a page of this site: WhatsApp in one tap, or the phone's own list of apps. On a computer the second button copies the link. */
export default function ShareButtons({ path, text, look }: { path: string; text: string; look: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://jesusrevivalforallnations.com${path}`;
  useEffect(() => setCopied(false), [path]);
  const share = async () => {
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) return navigator.share({ title: SITE.name, text, url }).catch(() => undefined);
    await navigator.clipboard?.writeText(url).then(() => setCopied(true), () => undefined);
  };
  return (
    <>
      <a href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`} target="_blank" rel="noopener noreferrer" className={look}>
        <Icon name="whatsapp" /> WhatsApp
      </a>
      <button type="button" onClick={share} className={look}>
        <Icon name={copied ? 'check' : 'share'} /> <span aria-live="polite">{copied ? 'Link copied' : 'Share'}</span>
      </button>
    </>
  );
}
