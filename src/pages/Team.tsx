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

const Watch = ({ p }: { p: Person }) =>
  p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-soft mt-5 whitespace-nowrap !px-5 sm:!px-7">
      <Icon name="youtube" /> {p.urlLabel}
    </a>
  ) : null;

/** People whose portrait we do not have yet: the name and the role, in a quiet line. */
function Names({ people }: { people: Person[] }) {
  if (!people.length) return null;
  return (
    <ul className="m-0 mt-10 list-none border-t border-iris-200 p-0 md:mt-12">
      {people.map((p) => (
        <li key={p.name} className="border-b border-iris-200 py-6">
          <h3 className="text-[1.6rem] font-bold leading-tight">{p.name}</h3>
          <p className="m-0 mt-1 font-bold text-iris-700">{p.role}</p>
          <Watch p={p} />
        </li>
      ))}
    </ul>
  );
}

function Portraits({ people }: { people: Person[] }) {
  return (
    <>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-9 p-0 md:gap-x-6 lg:grid-cols-4">
        {people.filter((p) => p.photo).map((p) => (
          <li key={p.name}>
            <Photo src={p.photo!} alt={p.name} sizes="(min-width: 1024px) 280px, 46vw" className="aspect-[4/5] w-full rounded-[22px] object-cover" />
            <h3 className="mt-4 text-[1.3rem] font-bold leading-tight md:text-[1.55rem]">{p.name}</h3>
            <p className="m-0 mt-1 font-bold text-iris-700">{p.role}</p>
          </li>
        ))}
      </ul>
      <Names people={people.filter((p) => !p.photo)} />
    </>
  );
}

function Leaders({ people }: { people: Person[] }) {
  return (
    <>
      <ul className="m-0 grid list-none gap-10 p-0 lg:grid-cols-2 lg:gap-14">
        {people.filter((p) => p.photo).map((p) => (
          <li key={p.name} className="grid grid-cols-[0.8fr_1fr] items-center gap-5 sm:gap-8">
            <Photo src={p.photo!} alt={p.name} sizes="(min-width: 1024px) 260px, 44vw" className="aspect-[4/5] w-full rounded-[22px] object-cover" />
            <div>
              <h3 className="text-[1.45rem] font-bold leading-tight md:text-[1.9rem]">{p.name}</h3>
              <p className="m-0 mt-1 font-bold text-iris-700">{p.role}</p>
              {p.text && <p className="m-0 mt-3 hidden sm:block">{p.text}</p>}
              <Watch p={p} />
            </div>
          </li>
        ))}
      </ul>
      <Names people={people.filter((p) => !p.photo)} />
    </>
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
              <Portraits people={others} />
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
          <Leaders people={worship.people} />
        </section>
      )}
    </>
  );
}
