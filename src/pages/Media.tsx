import { useEffect, useState } from 'react';
import PageHead from '../components/layout/PageHead';
import Gallery from '../components/ui/Gallery';
import Icon from '../components/ui/Icon';
import OpenBook from '../components/ui/OpenBook';
import SocialIcons from '../components/ui/SocialIcons';
import plan from '../content/reading-plan.json';

const AFFIRMATION = [
  'I am Christ’s, the seed of Abraham, an heir according to the promise of God.',
  'I have been redeemed to reign over all forces of darkness.',
  'I have the right to govern the kingdom of God as His joint heir.',
  'I was created to be a channel, so I must flourish in all I do.',
  'I am blessed to be a blessing.',
];

function ReadingPlan() {
  const [two, setTwo] = useState(false);
  const [now, setNow] = useState(-1);
  useEffect(() => setNow(new Date().getMonth()), []);
  const rows = two ? plan.twoYear : plan.oneYear;

  const print = () => {
    document.body.classList.add('print-plan');
    window.print();
    document.body.classList.remove('print-plan');
  };

  return (
    <section id="reading-plan" className="band bg-iris-50">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="h-lg">Read the whole Bible</h2>
            <p className="lead mt-4 max-w-[34rem]">Every day a little of the Old Testament, the New Testament, and a psalm or a proverb. Start on any day.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['In one year', 'In two years'].map((t, i) => (
              <button key={t} type="button" aria-pressed={two === !!i} onClick={() => setTwo(!!i)} className={`btn !px-6 ${two === !!i ? 'bg-iris-500 text-white' : 'bg-cloud text-iris-700 hover:bg-iris-200'}`}>
                {t}
              </button>
            ))}
            <button type="button" onClick={print} className="btn !px-6 bg-sun-200 text-ink hover:bg-sun-400">
              <Icon name="printer" /> Print
            </button>
          </div>
        </div>
        <div id="reading-plan-sheet" className="mt-10 overflow-hidden rounded-[22px] bg-cloud">
          <table className="block w-full border-collapse text-left md:table">
            <caption className="sr-only">{two ? 'Two-year' : 'One-year'} Bible reading plan</caption>
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-iris-200 text-ink-soft">
                {[two ? 'Period' : 'Month', 'Old Testament', 'New Testament', 'Psalms and Proverbs'].map((h) => (
                  <th key={h} scope="col" className="px-7 py-4 font-bold last:w-[21%]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {rows.map((r, i) => {
                const current = !two && i === now;
                return (
                  <tr key={r.period} className={`block border-b border-iris-100 px-6 py-5 last:border-b-0 md:table-row md:p-0 ${current ? 'bg-sun-100' : ''}`}>
                    <th scope="row" className="block font-display text-[1.35rem] font-bold leading-tight md:table-cell md:w-[16%] md:px-7 md:py-5 md:align-top">
                      {r.period}
                      {current && <span className="block font-sans text-[1rem] font-medium text-sun-800">This month</span>}
                    </th>
                    {[r.old, r.new, r.songs].map((t, k) => (
                      <td key={k} className="mt-1.5 block leading-snug md:table-cell md:px-7 md:py-5 md:align-top">
                        {t}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Media() {
  return (
    <>
      <PageHead title="Watch, read and pray" text="Our services and messages are on our own channels. Choose the one you use.">
        <SocialIcons named />
      </PageHead>
      <section className="band">
        <div className="wrap">
          <h2 className="h-lg mb-10 md:mb-14">Today’s word</h2>
          <OpenBook browse />
        </div>
      </section>
      <ReadingPlan />
      <section className="band">
        <div className="wrap">
          <h2 className="h-lg mb-8">Photos</h2>
          <Gallery />
        </div>
      </section>
      <section className="rays overflow-hidden">
        <div className="wrap py-20 md:py-28">
          <h2 className="h-lg">Our affirmation</h2>
          <div className="verse mt-8 max-w-[46rem] space-y-3 text-[1.5rem] md:text-[1.8rem]">
            {AFFIRMATION.map((a) => (
              <p key={a} className="m-0">
                {a}
              </p>
            ))}
            <p className="m-0 pt-3 font-bold not-italic text-iris-700">Blessed assurance, Jesus is mine.</p>
          </div>
        </div>
      </section>
    </>
  );
}
