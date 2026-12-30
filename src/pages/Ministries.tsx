import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Photo from '../components/ui/Photo';
import data from '../content/ministries.json';
import { FOOD_BANK } from '../content/services';

export default function Ministries() {
  return (
    <>
      <PageHead title="Faith that serves every generation" text={data.intro} image="/media/community/women-in-african-attire.webp" focus="50% 30%">
        {data.items.map((m) => (
          <a key={m.slug} href={`#${m.slug}`} className="rounded-full bg-cloud/85 px-4 py-2 font-medium text-iris-700 no-underline transition-colors hover:bg-iris-100">
            {m.name}
          </a>
        ))}
      </PageHead>
      <div className="wrap">
        {data.items.map((m, i) => (
          <section key={m.slug} id={m.slug} className="grid items-center gap-x-16 gap-y-7 border-t border-iris-100 py-14 first:border-t-0 md:grid-cols-2 md:py-20">
            <div className={`rise veil ${i % 2 ? 'md:order-2' : ''}`}>
              <Photo src={m.image} alt={m.imageAlt} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="rise">
              <p className="kicker">{m.area}</p>
              <h2 className="h-lg">{m.name}</h2>
              <p className="lead mt-4">{m.text}</p>
              {i === 0 && (
                <p className="mb-0 mt-5 inline-block rounded-2xl bg-sun-100 px-5 py-3 font-display text-[1.3rem] font-bold">
                  Open {FOOD_BANK.days}, {FOOD_BANK.time}
                </p>
              )}
              <ul className="m-0 mt-5 list-disc space-y-1 pl-5 marker:text-iris-400">
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <section className="rays overflow-hidden">
        <div className="wrap flex flex-col items-start gap-7 py-20 md:flex-row md:items-end md:justify-between md:py-28">
          <div>
            <h2 className="h-lg">{data.cta.heading}</h2>
            <p className="lead mt-4 max-w-[34rem]">{data.cta.text}</p>
          </div>
          <Link to={data.cta.to} className="btn-iris shrink-0">
            {data.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
