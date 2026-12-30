import { useEffect, useState } from 'react';
import devotions from '../../content/devotions.json';
import Icon from './Icon';

const dayOfYear = () => {
  const t = new Date();
  return Math.floor((Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) - Date.UTC(t.getFullYear(), 0, 0)) / 86400000);
};

/** An open Bible: the Word on one page, the prayer on the other. A new page every day. */
export default function OpenBook({ browse = false }: { browse?: boolean }) {
  const [at, setAt] = useState(0);
  // The day is read in the visitor's browser, never at build time.
  useEffect(() => setAt(dayOfYear() % devotions.length), []);
  const d = devotions[at];
  const turn = (step: number) => setAt((i) => (i + step + devotions.length) % devotions.length);

  return (
    <div>
      <div className="book" aria-live="polite">
        <div className="page">
          <p className="m-0 font-bold text-iris-700">{d.topic}</p>
          <blockquote className="m-0">
            <p className="verse mt-5 text-[1.7rem] md:text-[2.15rem]">“{d.verse}”</p>
            <footer className="mt-5 font-bold text-ink-soft">{d.reference}</footer>
          </blockquote>
        </div>
        <div className="page">
          <p className="m-0">{d.message}</p>
          <h3 className="mb-1.5 mt-7 text-[1.35rem] font-bold">A prayer for today</h3>
          <p className="m-0 font-display text-[1.2rem] italic leading-[1.55] text-ink-soft">{d.prayer}</p>
          {browse && (
            <>
              <h3 className="mb-1.5 mt-7 text-[1.35rem] font-bold">Say it aloud</h3>
              <p className="m-0">{d.confession}</p>
            </>
          )}
        </div>
      </div>
      {browse && (
        <div className="mt-9 flex justify-center gap-3">
          <button type="button" className="btn-soft" onClick={() => turn(-1)}>
            <Icon name="arrow-left" /> <span>Previous<span className="hidden sm:inline"> page</span></span>
          </button>
          <button type="button" className="btn-soft" onClick={() => turn(1)}>
            <span>Next<span className="hidden sm:inline"> page</span></span> <Icon name="arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}
