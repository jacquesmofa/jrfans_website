import { useEffect, useState } from 'react';
import { chapterFor, wordFor, type Word } from '../../content/daily';
import { SITE } from '../../content/site';
import Icon from './Icon';

const midnight = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const LONG = new Intl.DateTimeFormat('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// Asked for as soon as this file is read, so the page is ready when the book appears.
wordFor(new Date()).catch(() => undefined);

/** An open Bible: the Word on one page, the message on the other. A new page every day. */
export default function OpenBook({ browse = false }: { browse?: boolean }) {
  const [today, setToday] = useState(midnight);
  const [back, setBack] = useState(0);
  const [word, setWord] = useState<Word>();
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);

  // A page left open overnight turns by itself.
  useEffect(() => {
    const check = () => setToday((t) => (midnight().getTime() === t.getTime() ? t : midnight()));
    const t = window.setInterval(check, 60000);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(t);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  const stamp = date.getTime();
  useEffect(() => {
    let live = true;
    wordFor(new Date(stamp)).then((w) => live && setWord(w));
    return () => {
      live = false;
    };
  }, [stamp]);

  const chapter = chapterFor(date);
  const share = async () => {
    if (!word) return;
    const text = `${LONG.format(date)}\n${word.topic}\n\n“${word.verse}”\n${word.reference} (NKJV)\n\n${word.declaration}\n\n${SITE.name}`;
    const url = 'https://jesusrevivalforallnations.com/media';
    if (navigator.share) await navigator.share({ title: word.topic, text, url }).catch(() => undefined);
    else window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener');
  };

  return (
    <div>
      <p className="m-0 mb-9 text-[1.3rem] font-medium text-iris-700 md:mb-12" data-live="date">
        {LONG.format(date)}
      </p>
      <div className="book min-h-[34rem]" aria-live={browse ? 'polite' : undefined} aria-busy={!word}>
        <div className="page flex flex-col" data-live>
          {word && (
            <>
              <p className="m-0 font-bold text-iris-700">{word.topic}</p>
              <blockquote className="m-0 mb-9">
                <p className={`verse mt-5 ${word.verse.length > 260 ? 'text-[1.4rem] md:text-[1.6rem]' : 'text-[1.65rem] md:text-[2.05rem]'}`}>“{word.verse}”</p>
                <footer className="mt-5 font-bold text-ink-soft">{word.reference}</footer>
              </blockquote>
              <div className="mt-auto border-t border-iris-100 pt-6">
                <h3 className="mb-1.5 text-[1.35rem] font-bold">Declaration</h3>
                <p className="m-0 font-display text-[1.3rem] font-bold leading-snug text-iris-700">{word.declaration}</p>
              </div>
            </>
          )}
        </div>
        <div className="page flex flex-col" data-live>
          {word && (
            <>
              <h3 className="mb-1.5 text-[1.35rem] font-bold">Message</h3>
              <p className="m-0 text-[1.26rem] leading-[1.65]">{word.message}</p>
              <h3 className="mb-1.5 mt-8 text-[1.35rem] font-bold">Prayer</h3>
              <p className="m-0 font-display text-[1.24rem] italic leading-[1.55] text-ink-soft">{word.prayer}</p>
              <div className="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-iris-100 pt-6 md:mt-auto">
                <p className="m-0">
                  Read today:{' '}
                  <a className="link" href={chapter.link} target="_blank" rel="noopener noreferrer">
                    {chapter.name}
                  </a>
                </p>
                <button type="button" onClick={share} className="btn-soft !px-6 !py-3">
                  Share this word
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {browse && (
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-soft" onClick={() => setBack((b) => b + 1)} disabled={back >= 364}>
            <Icon name="arrow-left" /> Day before
          </button>
          {back > 0 && (
            <button type="button" className="btn-soft" onClick={() => setBack((b) => b - 1)}>
              Day after <Icon name="arrow-right" />
            </button>
          )}
          {back > 1 && (
            <button type="button" className="btn-iris" onClick={() => setBack(0)}>
              Today
            </button>
          )}
        </div>
      )}
      <p className="mb-0 mt-8 text-[0.95rem] leading-snug text-ink-soft">
        Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
      </p>
    </div>
  );
}
