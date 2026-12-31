import { AFFIRMATION, ASSURANCE } from '../../content/affirmation';
import Photo from './Photo';

/** What the church declares together, over its own candlelight photo. */
export default function Affirmation() {
  return (
    <section id="affirmation" className="relative isolate overflow-hidden bg-iris-900 text-white">
      <Photo src="/media/church/crossover-02.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover brightness-[0.85]" style={{ objectPosition: '72% 40%' }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(24,22,41,0.93),rgba(24,22,41,0.8)_52%,rgba(24,22,41,0.32))]" />
      <div className="wrap py-20 md:py-32">
        <h2 className="h-lg text-white">Our affirmation</h2>
        <p className="mb-0 mt-4 max-w-[34rem] text-[1.2rem] text-white/85">What we declare as a church. Say it with us.</p>
        <ol className="verse mt-9 max-w-[42rem] list-none space-y-4 p-0 text-[1.45rem] md:text-[1.75rem]">
          {AFFIRMATION.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>
        <p className="mb-0 mt-8 font-display text-[1.6rem] font-bold text-sun-200 md:text-[1.95rem]">{ASSURANCE}</p>
      </div>
    </section>
  );
}
