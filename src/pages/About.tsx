import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Affirmation from '../components/ui/Affirmation';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import beliefs from '../content/beliefs.json';
import values from '../content/values.json';

const CALLED = ['Proclaim the Gospel to all nations', 'Teach people about their salvation and their identity in Christ', 'Show God’s love through service'];
const INVOLVED = [
  'Leadership and skills training',
  'Empowerment training and counselling',
  'Food pantry and clothing drives',
  'Young Battalion and cultural diversity programs',
  'No One Is Left Behind initiative',
  'Water Is Life program',
  'Support for orphans and local church building',
  'Children’s recreation and Bible foundation',
];

export default function About() {
  return (
    <>
      <PageHead title="A home for all nations" text="A Brampton church where people of every nation find love, freedom, mercy, rest, restoration, worship and fellowship." image="/media/community/community-celebration.webp" focus="50% 30%">
        <Link to="/events" className="btn-iris">
          Come to a service
        </Link>
      </PageHead>

      <section className="band">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[0.9fr_1.1fr]">
          <h2 className="h-lg max-w-[13ch]">He loves you, no matter what</h2>
          <div className="text-[1.24rem]">
            <p className="m-0">
              This is a place of spiritual reawakening. Here, believers learn to deepen their relationship with Christ through faith in the word of truth. The Gospel helps us break away from dry ritual and empty ceremony, and gives us a real longing for Him.
            </p>
            <blockquote className="verse m-0 mt-8 border-l-[3px] border-sun-400 pl-6 text-[1.4rem]">
              “For He Himself is our peace, who has made both one, and has broken down the middle wall of separation.”
              <footer className="mt-2 font-sans text-[1.1rem] not-italic text-ink-soft">Ephesians 2:14</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="bg-iris-50">
        <div className="wrap grid md:grid-cols-2 md:divide-x md:divide-iris-200">
          <div className="py-14 md:py-20 md:pr-14">
            <h2 className="h-md">Our mission</h2>
            <p className="mb-0 mt-4">
              To proclaim the Gospel of our Lord Jesus Christ through fellowship and evangelism, to make the mystery of the Cross known to the ends of the earth, and to teach people about their salvation and their identity in Christ.
            </p>
            <ul className="m-0 mt-6 list-none p-0">
              {CALLED.map((c) => (
                <li key={c} className="flex gap-3 py-1.5">
                  <Icon name="check" className="mt-1.5 text-iris-500" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-iris-200 py-14 md:border-t-0 md:py-20 md:pl-14">
            <h2 className="h-md">Our vision</h2>
            <p className="mb-0 mt-4">To show the love of God to the nations through the word of truth, leadership training, and community programs and services that empower people.</p>
            <p className="verse mt-6 text-[1.35rem]">“Where there is no vision, the people perish.”</p>
            <p className="m-0 mt-1 text-ink-soft">Proverbs 29:18 (KJV)</p>
          </div>
        </div>
      </section>

      <Affirmation />

      <section className="band">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div className="rise">
            <h2 className="h-lg">Our pastor</h2>
            <p className="mb-0 mt-5 text-[1.24rem]">
              Rev. Dr. Irine Ashu grew up in Cameroon and said yes to God when she was eight. After years of study in Toronto and many mission trips to Africa, she founded Jesus Revival for All Nations: a place where people of every nation and colour can worship in spirit and in truth.
            </p>
            <Link to="/founder-story" className="btn-soft mt-8">
              Read her story
            </Link>
          </div>
          <div className="rise veil mx-auto w-full max-w-[380px]">
            <Photo src="/media/photos/9y10e4o.webp" alt="Rev. Dr. Irine Ashu" sizes="(min-width: 768px) 380px, 90vw" className="aspect-[4/5] w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <section className="rays band overflow-hidden">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="h-lg">What we believe</h2>
            <p className="lead mt-5">The truths of the Bible our church is built on.</p>
          </div>
          <div className="border-t border-iris-200">
            {beliefs.map((b, i) => (
              <details key={b.title} className="ask border-b border-iris-200" open={i === 0}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-[1.5rem] font-bold leading-tight">
                  {b.title}
                  <Icon name="add" size={26} className="plus text-iris-500" />
                </summary>
                <p className="m-0 max-w-[40rem] pb-6">{b.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band pt-0 md:pt-0">
        <div className="wrap">
          <h2 className="h-lg mb-10">What guides us</h2>
          <dl className="m-0 grid gap-x-14 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <dt className="font-display text-[1.6rem] font-bold text-iris-700">{v.title}</dt>
                <dd className="m-0 mt-1">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-sun-50">
        <div className="wrap grid gap-x-20 gap-y-8 py-16 md:py-20 lg:grid-cols-[0.75fr_1.25fr]">
          <h2 className="h-md">We are also involved in</h2>
          <ul className="m-0 grid list-none gap-x-12 p-0 sm:grid-cols-2">
            {INVOLVED.map((t) => (
              <li key={t} className="border-b border-sun-200 py-3">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
