import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Affirmation from '../components/ui/Affirmation';
import Icon from '../components/ui/Icon';
import OpenBook from '../components/ui/OpenBook';
import Photo from '../components/ui/Photo';
import SocialIcons from '../components/ui/SocialIcons';
import { SLIDES } from '../content/hero';
import ministries from '../content/ministries.json';
import { FOOD_BANK, SPECIAL, specialIsOn, WEEKLY } from '../content/services';
import { mailto, SITE } from '../content/site';

function Hero() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setAt((i) => (i + 1) % SLIDES.length), 8000);
    return () => window.clearInterval(t);
  }, [playing]);

  const slide = SLIDES[at];
  // Only the photo on screen, the one leaving and the one coming next are loaded.
  const near = (i: number) => [0, 1, SLIDES.length - 1].includes((i - at + SLIDES.length) % SLIDES.length);
  return (
    <section className="relative isolate flex min-h-[min(100svh,980px)] flex-col justify-end overflow-hidden bg-iris-900 text-white">
      {SLIDES.map((s, i) => near(i) && (
        <div key={s.image} aria-hidden="true" className={`slide absolute inset-0 -z-20 ${i === at ? 'is-on opacity-100' : 'opacity-0'}`}>
          <Photo src={s.image} alt="" priority={i === 0} className="h-full w-full object-cover brightness-[0.72]" style={{ objectPosition: s.focus }} />
        </div>
      ))}
      <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
      <div className="wrap pb-28 pt-32 md:pb-36">
        <p className="m-0 mb-4 text-[1.2rem] font-medium text-sun-100">He loves you, no matter what.</p>
        <h1 className="max-w-[11ch] font-extrabold leading-[0.95] tracking-[-0.018em] text-white" style={{ fontSize: 'clamp(3.1rem, 8.2vw, 7.2rem)' }}>
          Experience the fire of revival
        </h1>
        <figure className="m-0 mt-7 min-h-[6.2em] max-w-[36rem] md:min-h-[5em]">
          <blockquote className="verse text-[1.4rem] text-white md:text-[1.6rem]">“{slide.verse}”</blockquote>
          <figcaption className="mt-1.5 text-white/85">{slide.reference}</figcaption>
        </figure>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to="/events" className="btn-sun">
            Plan your visit
          </Link>
          <a href={SITE.youtube} target="_blank" rel="noopener noreferrer" className="btn-glass">
            <Icon name="youtube" /> Watch our services
          </a>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Stop the changing photos' : 'Start the changing photos'}
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-white/85 transition-colors hover:bg-white/15"
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  const [special, setSpecial] = useState(false);
  // Read in the visitor's browser, so the announcement goes away by itself on the right day.
  useEffect(() => setSpecial(specialIsOn()), []);
  return (
    <section aria-label="When and where we meet" className="wrap relative z-10 -mt-16 md:-mt-20">
      <div className="overflow-hidden rounded-[26px] bg-cloud shadow-[0_40px_80px_-50px_rgba(47,46,78,0.55)]">
        {special && (
          <div className="flex flex-col gap-x-8 gap-y-3 bg-ember-100 px-7 py-6 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="m-0">
              <strong className="block font-display text-[1.6rem] leading-tight">
                {SPECIAL.name}: {SPECIAL.date}, {SPECIAL.time}
              </strong>
              <span className="text-ink-soft">{SPECIAL.text}</span>
            </p>
            <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className="link shrink-0">
              Get directions
            </a>
          </div>
        )}
        <div className="grid divide-y divide-iris-100 md:grid-cols-[1fr_1fr_1.15fr] md:divide-x md:divide-y-0">
          {WEEKLY.map((s) => (
            <div key={s.day} className="px-7 py-7 md:px-10 md:py-9">
              <h2 className="text-[1.2rem] font-bold text-iris-700">{s.day}</h2>
              <p className="m-0 mt-1 font-display text-[1.95rem] font-bold leading-tight">{s.time}</p>
              <p className="m-0 mt-1 text-ink-soft">{s.name}</p>
            </div>
          ))}
          <div className="px-7 py-7 md:px-10 md:py-9">
            <h2 className="text-[1.2rem] font-bold text-iris-700">Where</h2>
            <p className="m-0 mt-1 font-display text-[1.4rem] font-bold leading-snug">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </p>
            <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pastor() {
  return (
    <section className="band">
      <div className="wrap grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div className="rise veil mx-auto w-full max-w-[400px]">
          <Photo src="/media/photos/rpnekiq.webp" alt="Rev. Dr. Irine Ashu" sizes="(min-width: 768px) 400px, 90vw" className="aspect-[4/5] w-full object-cover object-top" />
        </div>
        <div className="rise">
          <h2 className="h-lg max-w-[15ch]">You have a family here</h2>
          <p className="lead mt-6">
            Jesus Revival for All Nations is a home for love, freedom, mercy, rest, restoration, worship and fellowship. Whatever nation you come from, and whatever you carry, you are welcome.
          </p>
          <blockquote className="verse m-0 mt-8 border-l-[3px] border-sun-400 pl-6 text-[1.45rem]">
            “I told my Papa that Jesus was calling him. He said: my daughter, you can answer Jesus if you want to.”
          </blockquote>
          <p className="mb-0 mt-4">
            <strong>Rev. Dr. Irine Ashu</strong>, founder and lead pastor, was eight years old that day.
          </p>
          <Link to="/founder-story" className="btn-soft mt-8">
            Read her story
          </Link>
        </div>
      </div>
    </section>
  );
}

function Today() {
  return (
    <section className="rays band overflow-hidden">
      <div className="wrap">
        <h2 className="h-lg mb-3">Today’s word</h2>
        <OpenBook />
        <Link to="/media" className="link mt-10 inline-block">
          Earlier days, and a plan to read the whole Bible
        </Link>
      </div>
    </section>
  );
}

function FoodBank() {
  const figures = [
    ['500+', 'people fed every week'],
    ['26,000+', 'meals shared in a year'],
    ['150+', 'volunteers who serve'],
  ];
  return (
    <section id="food-bank" className="band">
      <div className="wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.12fr]">
        <div className="rise lg:sticky lg:top-28">
          <h2 className="h-lg">Bread of Life Food Bank</h2>
          <p className="mb-0 mt-5 inline-block rounded-2xl bg-sun-100 px-5 py-3 font-display text-[1.45rem] font-bold leading-snug">
            {FOOD_BANK.days}, {FOOD_BANK.time}
          </p>
          <p className="lead mt-6">
            Fresh groceries, produce and essentials for families across Brampton. We welcome everyone warmly and without judgement, whatever their faith, story or situation.
          </p>
          <dl className="m-0 mt-8 grid gap-3">
            {figures.map(([n, t]) => (
              <div key={n} className="flex items-baseline gap-4 border-b border-iris-100 pb-3">
                <dt className="order-2 text-ink-soft">{t}</dt>
                <dd className="order-1 m-0 w-[7.2rem] font-display text-[2.1rem] font-bold leading-none text-iris-700">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/giving" className="btn-iris">
              Support the food bank
            </Link>
            <Link to="/giving/volunteer" className="btn-soft">
              Volunteer
            </Link>
          </div>
          <p className="mb-0 mt-6 text-ink-soft">
            Do you represent a company or a foundation?{' '}
            <a className="link" href={mailto('Bread of Life Food Bank: donor package request', 'Hello,\n\nPlease send me your donor package for the Bread of Life Food Bank.\n\nOrganization:\nName:\nPhone:\n')}>
              Ask for our donor package
            </a>
          </p>
        </div>
        <div className="grid grid-cols-6 gap-3 md:gap-4">
          <span className="rise veil col-span-6">
            <Photo src="/media/community/food-bank-volunteers.webp" alt="Volunteers and neighbours gathered outside the food bank" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[2/1] w-full object-cover" />
          </span>
          <span className="rise veil col-span-3">
            <Photo src="/media/community/fresh-eggs.webp" alt="A volunteer holding a tray of fresh eggs" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-square w-full object-cover object-top" />
          </span>
          <span className="rise veil col-span-3">
            <Photo src="/media/community/packing-food-bags.webp" alt="Volunteers packing rows of paper food bags" sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-square w-full object-cover" />
          </span>
          <span className="rise veil col-span-6">
            <Photo src="/media/photos/whatsapp-image-2026-11-08-at-18-45-56-zx5a03.webp" alt="Boxes of fruit, vegetables and groceries ready for a food bank day" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[2.1/1] w-full object-cover" />
          </span>
        </div>
      </div>
    </section>
  );
}

function MinistryIndex() {
  const [at, setAt] = useState(0);
  return (
    <section className="band bg-iris-50">
      <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="h-lg mb-8">Find your people</h2>
          <ul className="m-0 list-none border-t border-iris-200 p-0">
            {ministries.items.map((m, i) => (
              <li key={m.slug} className="border-b border-iris-200">
                <Link
                  to={`/ministries#${m.slug}`}
                  onMouseEnter={() => setAt(i)}
                  onFocus={() => setAt(i)}
                  className={`flex items-baseline justify-between gap-5 py-4 no-underline transition-[padding,color] duration-300 ${i === at ? 'lg:pl-4 lg:text-iris-700' : ''}`}
                >
                  <span className="font-display text-[1.55rem] font-bold leading-tight md:text-[2rem]">{m.name}</span>
                  <span className="shrink-0 text-ink-soft">{m.area}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="veil hidden aspect-[4/5] max-h-[640px] self-center lg:block">
          {ministries.items.map((m, i) => (
            <div key={m.slug} className="absolute inset-0 transition-opacity duration-500" style={{ opacity: i === at ? 1 : 0 }}>
              <Photo src={m.image} alt="" sizes="40vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MOMENTS: [string, string, string][] = [
  ['/media/church/worship-01.webp', 'Two singers lead worship on the blue stage', 'col-span-6 md:col-span-7 aspect-[3/2]'],
  ['/media/church/family-02.webp', 'A man, a woman and a little girl with a birthday cake', 'col-span-6 md:col-span-5 aspect-[3/2] md:aspect-auto'],
  ['/media/church/worship-05.webp', 'A drummer in a white shirt playing during the service', 'col-span-3 md:col-span-4 aspect-square md:aspect-[4/3]'],
  ['/media/church/family-03.webp', 'Two women in bright dresses smiling side by side', 'col-span-3 md:col-span-4 aspect-square md:aspect-[4/3]'],
  ['/media/church/christmas-01.webp', 'A full hall sharing the Christmas dinner', 'col-span-6 md:col-span-4 aspect-[2/1] md:aspect-[4/3]'],
];

function Moments() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="h-lg max-w-[14ch]">Life in our church</h2>
          <Link to="/gallery" className="btn-soft shrink-0">
            See all our photos
          </Link>
        </div>
        <div className="grid grid-cols-6 gap-3 md:grid-cols-12 md:gap-4">
          {MOMENTS.map(([src, alt, cell]) => (
            <Link key={src} to="/gallery" aria-label={`Open the gallery: ${alt}`} className={`rise veil group ${cell}`}>
              <Photo src={src} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prayer() {
  return (
    <section className="relative isolate overflow-hidden bg-iris-900 text-white">
      <Photo src="/media/photos/stock-18491815.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover brightness-75" style={{ objectPosition: '50% 40%' }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(37,36,63,0.82),rgba(37,36,63,0.35))]" />
      <div className="wrap flex flex-col items-start gap-8 py-24 md:flex-row md:items-end md:justify-between md:py-36">
        <div>
          <h2 className="h-lg max-w-[14ch] text-white">How can we pray for you?</h2>
          <p className="mb-0 mt-5 max-w-[34rem] text-[1.28rem] text-white/90">You do not have to carry it alone. Write to us, and our church will stand with you in prayer.</p>
        </div>
        <Link to="/contact?about=prayer#write" className="btn-sun shrink-0">
          Send a prayer request
        </Link>
      </div>
    </section>
  );
}

function Follow() {
  return (
    <section className="rays rays-left">
      <div className="wrap flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="h-lg max-w-[12ch]">Watch us, wherever you are</h2>
        <SocialIcons named />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Pastor />
      <Affirmation />
      <Today />
      <FoodBank />
      <MinistryIndex />
      <Moments />
      <Prayer />
      <Follow />
    </>
  );
}
