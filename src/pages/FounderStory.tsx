import { Link } from 'react-router-dom';
import Photo from '../components/ui/Photo';
import story from '../content/founder-story.json';

/** Her own words, laid out to be read slowly. */
export default function FounderStory() {
  return (
    <article>
      <header className="rays overflow-hidden pt-[76px]">
        <div className="wrap grid items-end gap-x-16 gap-y-10 py-14 md:grid-cols-[1.25fr_0.75fr] md:py-20">
          <div>
            <h1 className="h-xl max-w-[12ch]">“Here am I. Send me.”</h1>
            <p className="lead mt-6 max-w-[32rem]">The story of Rev. Dr. Irine Ashu, founder and lead pastor of Jesus Revival for All Nations, in her own words.</p>
          </div>
          <div className="veil mx-auto w-full max-w-[360px]">
            <Photo src="/media/photos/rpnekiq.webp" alt="Rev. Dr. Irine Ashu" priority sizes="360px" className="aspect-[4/5] w-full object-cover object-top" />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[44rem] px-5 pb-20 sm:px-8 md:pb-28">
        {story.chapters.map((c) => (
          <section key={c.title} className="pt-14">
            <h2 className="h-lg">{c.title}</h2>
            <div className="mt-6 space-y-5 text-[1.28rem] leading-[1.7]">
              {c.blocks.map((b) =>
                'quote' in b && b.quote ? (
                  <blockquote key={b.text} className="verse m-0 border-l-[3px] border-sun-400 py-1 pl-6 text-[1.5rem]">
                    {b.text}
                  </blockquote>
                ) : (
                  <p key={b.text} className="m-0">
                    {b.text}
                  </p>
                ),
              )}
            </div>
          </section>
        ))}
        <div className="mt-16 flex flex-wrap gap-3 border-t border-iris-200 pt-10">
          <Link to="/events" className="btn-iris">
            Come to a service
          </Link>
          <Link to="/contact" className="btn-soft">
            Write to us
          </Link>
        </div>
      </div>
    </article>
  );
}
