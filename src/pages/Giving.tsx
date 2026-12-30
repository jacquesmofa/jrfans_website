import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import { mailto, SITE } from '../content/site';

function Copy({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      window.setTimeout(() => setDone(false), 2500);
    } catch {
      setDone(false);
    }
  };
  return (
    <button type="button" onClick={copy} className="btn !px-5 !py-2.5 bg-cloud text-iris-700 hover:bg-iris-100" aria-live="polite">
      <Icon name={done ? 'check' : 'file-copy'} size={18} /> {done ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function Giving() {
  return (
    <>
      <PageHead title="Give with love" text="Your gift keeps our doors open, our tables full, and the Word going out." image="/media/community/packing-food-bags.webp" focus="50% 60%" />

      <section className="wrap grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-[26px] bg-sun-100 px-8 py-10 md:px-12 md:py-14">
          <h2 className="h-lg">Interac e-Transfer</h2>
          <p className="mb-0 mt-4 max-w-[30rem]">The simplest way to give from any Canadian bank. Open your banking app and send your gift to:</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <strong className="font-display text-[clamp(1.12rem,5.6vw,2rem)] leading-tight">{SITE.email}</strong>
            <Copy value={SITE.email} />
          </div>
          <p className="mb-0 mt-6">
            If your bank asks for a security question, use <strong>beneficiary?</strong> and the answer <strong>jrfans</strong>. Write “food bank” in the message if your gift is for the food bank.
          </p>
        </div>
        <div className="grid gap-5">
          <div className="rounded-[26px] bg-iris-100 px-8 py-9">
            <h2 className="h-md">Bank transfer</h2>
            <p className="m-0 mt-2">We send you the account details by email.</p>
            <a className="link mt-3 inline-block" href={mailto('Bank transfer details', 'Hello,\n\nI would like to give by bank transfer. Please send me the details.\n\nName:\nPhone:\n')}>
              Ask for the details
            </a>
          </div>
          <div className="rounded-[26px] bg-ember-100 px-8 py-9">
            <h2 className="h-md">Cheque</h2>
            <p className="m-0 mt-2">
              Payable to {SITE.name}, mailed to {SITE.address.join(', ')}.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <div className="rise veil">
            <Photo src="/media/community/food-bank-volunteers.webp" alt="Volunteers gathered outside the food bank" sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="rise">
            <h2 className="h-lg">Where it goes</h2>
            <p className="lead mt-5">Every week the Bread of Life Food Bank feeds more than 500 people: seniors, students, parents, newcomers, and everyone who comes to the door.</p>
            <p className="verse mt-7 text-[1.35rem]">“God loves a cheerful giver.”</p>
            <p className="m-0 mt-1 text-ink-soft">2 Corinthians 9:7</p>
          </div>
        </div>
      </section>

      <section className="rays overflow-hidden">
        <div className="wrap grid gap-5 pb-20 pt-6 md:grid-cols-2 md:pb-28">
          <Link to="/giving/volunteer" className="group rounded-[26px] bg-cloud px-8 py-10 no-underline transition-colors hover:bg-iris-50 md:px-11">
            <h2 className="h-md">Give your time</h2>
            <p className="m-0 mt-2">Serve in worship, with children and youth, at the food bank or in the media team.</p>
            <span className="link mt-4 inline-flex items-center gap-2">
              Become a volunteer <Icon name="arrow-right" />
            </span>
          </Link>
          <Link to="/giving/items-donation" className="group rounded-[26px] bg-cloud px-8 py-10 no-underline transition-colors hover:bg-iris-50 md:px-11">
            <h2 className="h-md">Give equipment</h2>
            <p className="m-0 mt-2">Chairs, cameras, computers and more: see what the ministry needs.</p>
            <span className="link mt-4 inline-flex items-center gap-2">
              See the list <Icon name="arrow-right" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
