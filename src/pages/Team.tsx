import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Photo from '../components/ui/Photo';
import { LEAD, TEAM } from '../content/team';

/** Everyone together in one section: the founder large, the others beside her, each name right under its picture. */
export default function Team() {
  return (
    <>
      <PageHead title="The people who serve you" text="Our pastors, elders, worship leaders and coordinators. They teach the Word, lead us in song, pray with us and watch over the church family." image="/media/community/women-in-african-attire.webp" focus="50% 30%" />

      <section aria-label="Our team" className="wrap pb-20 pt-2 md:pb-28">
        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
          <li className="col-span-2 flex flex-col sm:col-span-4 sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-8 lg:col-span-2 lg:row-span-2 lg:flex lg:items-stretch">
            <Photo src={LEAD.photo} alt={LEAD.name} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" className="aspect-[4/5] w-full rounded-[22px] object-cover object-top lg:aspect-auto lg:min-h-0 lg:flex-1" />
            <div className="mt-4 sm:mt-0 lg:mt-4">
              <h2 className="text-[1.8rem] font-bold leading-tight">{LEAD.name}</h2>
              <p className="m-0 mt-1 font-bold text-iris-700">{LEAD.role}</p>
              <Link to="/founder-story" className="link mt-1.5 inline-block">
                Read her story
              </Link>
            </div>
          </li>
          {TEAM.map((p) => (
            <li key={p.name}>
              <Photo src={p.photo} alt={p.name} sizes="(min-width: 1024px) 200px, (min-width: 640px) 23vw, 46vw" className="aspect-[4/5] w-full rounded-[18px] object-cover" />
              <h2 className="mt-3 text-[1.25rem] font-bold leading-tight">{p.name}</h2>
              <p className="m-0 mt-1 text-[1.02rem] font-bold leading-snug text-iris-700">{p.role}</p>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block text-[1.02rem]">
                  {p.urlLabel}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden bg-iris-900 text-white">
        <Photo src="/media/church/praise-03.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover brightness-[0.8]" style={{ objectPosition: '60% 40%' }} />
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
        <div className="wrap py-20 md:py-28">
          <h2 className="h-lg max-w-[14ch] text-white">Sing and serve with us</h2>
          <p className="mb-0 mt-5 max-w-[32rem] text-[1.3rem] text-white/90">There is a place for you in the choir, the band and the media team.</p>
          <Link to="/giving/volunteer" className="btn-sun mt-9">
            Join the worship team
          </Link>
        </div>
      </section>
    </>
  );
}
