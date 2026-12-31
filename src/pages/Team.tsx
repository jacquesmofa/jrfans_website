import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import { TEAM, type Person } from '../content/team';

function Lead({ p }: { p: Person }) {
  return (
    <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[0.7fr_1.3fr]">
      {p.photo && (
        <div className="veil w-full max-w-[360px]">
          <Photo src={p.photo} alt={p.name} sizes="(min-width: 768px) 360px, 90vw" className="aspect-[4/5] w-full object-cover object-top" />
        </div>
      )}
      <div>
        <h3 className="text-[2.1rem] font-bold leading-tight">{p.name}</h3>
        <p className="m-0 mt-1 font-bold text-iris-700">{p.role}</p>
        {p.text && <p className="mb-0 mt-5 max-w-[34rem] text-[1.24rem]">{p.text}</p>}
        {p.link && (
          <Link to={p.link} className="btn-soft mt-7">
            Read her story
          </Link>
        )}
      </div>
    </div>
  );
}

function People({ people }: { people: Person[] }) {
  return (
    <ul className="m-0 list-none border-t border-iris-200 p-0">
      {people.map((p) => (
        <li key={p.name} className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-iris-200 py-7 md:py-8">
          {p.photo && <Photo src={p.photo} alt={p.name} sizes="120px" className="h-[120px] w-[96px] rounded-2xl object-cover object-top" />}
          <div className="min-w-[14rem] flex-1">
            <h3 className="text-[1.75rem] font-bold leading-tight md:text-[2.1rem]">{p.name}</h3>
            <p className="m-0 mt-1 font-bold text-iris-700">{p.role}</p>
            {p.text && <p className="m-0 mt-2 max-w-[34rem]">{p.text}</p>}
          </div>
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-soft shrink-0">
              <Icon name="youtube" /> {p.urlLabel}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Team() {
  const [pastors, worship] = TEAM;
  const [lead, ...others] = pastors.people;
  return (
    <>
      <PageHead title="The people who serve you" text="Meet the people who lead, teach and sing with you at Jesus Revival for All Nations." image="/media/community/women-in-african-attire.webp" focus="50% 30%" />

      <section id={pastors.id} className="band">
        <div className="wrap">
          <h2 className="h-lg">{pastors.title}</h2>
          <p className="lead mb-12 mt-4 max-w-[34rem]">{pastors.text}</p>
          <Lead p={lead} />
          {others.length > 0 && (
            <div className="mt-14 md:mt-20">
              <People people={others} />
            </div>
          )}
        </div>
      </section>

      <section id={worship.id} className="relative isolate overflow-hidden bg-iris-900 text-white">
        <Photo src="/media/church/praise-03.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover brightness-[0.8]" style={{ objectPosition: '60% 40%' }} />
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
        <div className="wrap py-24 md:py-36">
          <h2 className="h-lg max-w-[14ch] text-white">{worship.title}</h2>
          <p className="mb-0 mt-5 max-w-[32rem] text-[1.3rem] text-white/90">{worship.text}</p>
          <Link to="/giving/volunteer" className="btn-sun mt-9">
            Join the worship team
          </Link>
        </div>
      </section>
      {worship.people.length > 0 && (
        <section className="wrap py-16 md:py-24">
          <People people={worship.people} />
        </section>
      )}
    </>
  );
}
