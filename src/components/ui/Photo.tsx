import type { CSSProperties } from 'react';
import sizes from '../../content/photo-sizes.json';

const SIZES = sizes as unknown as Record<string, [number, number, number]>;
export const ratioOf = (src: string) => (SIZES[src] ? SIZES[src][0] / SIZES[src][1] : 4 / 3);

type Props = { src: string; alt: string; sizes?: string; className?: string; style?: CSSProperties; priority?: boolean; eager?: boolean };

/** A photo of this site, with its small copy for phones. */
export default function Photo({ src, alt, sizes: shown = '100vw', className, style, priority = false, eager = priority }: Props) {
  const s = SIZES[src];
  return (
    <img
      src={src}
      srcSet={s && s[2] ? `${src.replace('.webp', '-sm.webp')} ${s[2]}w, ${src} ${s[0]}w` : undefined}
      sizes={shown}
      width={s?.[0]}
      height={s?.[1]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      className={className}
      style={style}
    />
  );
}
