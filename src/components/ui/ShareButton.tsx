import { useEffect, useState } from 'react';
import { CHURCH } from '../../content/gallery';
import Icon from './Icon';

/** Sends a page of the gallery: the phone's own list of apps, or on a computer a copy ready to paste. The message is the gallery, the church and the link. */
export default function ShareButton({ path, title, look }: { path: string; title: string; look: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://jesusrevivalforallnations.com${path}`;
  const text = `${title}\n${CHURCH}`;
  useEffect(() => setCopied(false), [path]);
  const share = async () => {
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) return navigator.share({ title, text: `${text}\n`, url }).catch(() => undefined);
    await navigator.clipboard?.writeText(`${text}\n${url}`).then(() => setCopied(true), () => undefined);
  };
  return (
    <button type="button" onClick={share} className={look}>
      <Icon name={copied ? 'check' : 'share'} /> <span aria-live="polite">{copied ? 'Copied, ready to paste' : 'Share'}</span>
    </button>
  );
}
