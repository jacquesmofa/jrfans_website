import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Photo from '../components/ui/Photo';
import { FOOD_BANK, SEASONAL, WEEKLY } from '../content/services';
import { SITE } from '../content/site';

const EXPECT = [
  ['A warm welcome', 'Someone will greet you at the door and help you find a seat.'],
  ['Worship together', 'We sing, we pray, and people of many nations lift one voice.'],
  ['A message from the Bible', 'Practical teaching you can live by during the week.'],
];

export default function Services() {
  return (
    <>
      <PageHead title="Come as you are" text="Two services every week in Brampton, and special gatherings through the year." image="/media/church/worship-08.webp" focus="50% 8%">
        <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className="btn-iris">
          Get directions
        </a>
      </PageHead>

      <section className="wrap grid gap-5 pb-4 pt-4 md:grid-cols-2">
        {WEEKLY.map((s, i) => (
          <div key={s.day} className={`rounded-[26px] px-8 py-9 md:px-11 md:py-12 ${i ? 'bg-iris-100' : 'bg-sun-100'}`}>
            <h2 className="font-display text-[1.7rem] font-bold">{s.day}</h2>
            <p className="m-0 mt-2 font-display font-extrabold leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              {s.time}
            </p>
            <p className="mb-0 mt-5 max-w-[26rem]">{s.text}</p>
          </div>
        ))}
      </section>

      <section className="band">
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h2 className="h-lg">Through the year</h2>
            <p className="mb-0 mt-5">
              For the next dates, <a className="link" href={SITE.phoneLink}>call us</a> or <Link className="link" to="/contact#write">write to us</Link>.
            </p>
            <Link to="/gallery?album=crossover" aria-label="See the photos of crossover night" className="veil mt-9 max-w-[420px]">
              <Photo src="/media/church/crossover-04.webp" alt="Women and children in white praying by candlelight on crossover night" sizes="(min-width: 1024px) 420px, 92vw" className="aspect-[3/2] w-full object-cover" />
            </Link>
          </div>
          <ul className="m-0 list-none border-t border-iris-200 p-0">
            {SEASONAL.map((s) => (
              <li key={s.name} className="grid gap-x-8 gap-y-1 border-b border-iris-200 py-6 md:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <h3 className="text-[1.6rem] font-bold leading-tight">{s.name}</h3>
                  <p className="m-0 mt-1 text-ink-soft">{s.text}</p>
                </div>
                {s.when && <p className="m-0 font-bold text-iris-700 md:text-right">{s.when}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-iris-50">
        <div className="wrap flex flex-col gap-x-12 gap-y-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="h-md">Bread of Life Food Bank</h2>
            <p className="m-0 mt-2 text-[1.3rem]">
              Open {FOOD_BANK.days}, {FOOD_BANK.time}. Everyone is welcome.
            </p>
          </div>
          <Link to="/ministries#bread-of-life-food-bank" className="btn-soft shrink-0 !bg-cloud">
            About the food bank
          </Link>
        </div>
      </section>

      <section className="rays band overflow-hidden">
        <div className="wrap">
          <h2 className="h-lg mb-10">Your first visit</h2>
          <div className="veil mb-12">
            <Photo src="/media/church/word-06.webp" alt="The church hall during a service, with the words Welcome to Jesus Revival for All Nations on the wall" sizes="(min-width: 1280px) 1180px, 92vw" className="aspect-[4/3] w-full object-cover object-top md:aspect-[2.2/1]" />
          </div>
          <dl className="m-0 grid gap-x-14 gap-y-8 md:grid-cols-3">
            {EXPECT.map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-[1.6rem] font-bold leading-tight">{t}</dt>
                <dd className="m-0 mt-2">{d}</dd>
              </div>
            ))}
          </dl>
          <Link to="/contact#write" className="btn-soft mt-10">
            Tell us you are coming
          </Link>
        </div>
      </section>
    </>
  );
}
