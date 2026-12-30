import type { ReactNode } from 'react';
import Photo from '../ui/Photo';

/** Top of every inner page: the title in the light, a photo that dissolves into the page. */
export default function PageHead({ title, text, image, focus = '50% 50%', children }: { title: string; text?: string; image?: string; focus?: string; children?: ReactNode }) {
  return (
    <header className="rays relative overflow-hidden pt-[76px]">
      {image && (
        <div aria-hidden="true" className="head-photo absolute inset-y-0 right-0 -z-10 hidden w-[46%] md:block lg:w-[58%]">
          <Photo src={image} alt="" sizes="56vw" priority className="h-full w-full object-cover" style={{ objectPosition: focus }} />
        </div>
      )}
      <div className="wrap py-14 md:py-24">
        <h1 className="h-xl max-w-[13ch]">{title}</h1>
        {text && <p className="lead mt-6 max-w-[34rem]">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
