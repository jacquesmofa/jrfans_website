import PageHead from '../components/layout/PageHead';
import EmailForm, { Field } from '../components/ui/EmailForm';

const AREAS = ['Food bank', 'Worship team', 'Children', 'Youth', 'Media and technology', 'Hospitality', 'Prayer'];
const WHEN = ['Sunday', 'Wednesday', 'Friday', 'Other weekdays', 'Special events'];

function Choices({ legend, options }: { legend: string; options: string[] }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2.5 p-0 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="checkbox" name={legend} value={o} className="peer sr-only" />
            <span className="block rounded-full border border-iris-200 bg-cloud px-5 py-2.5 transition-colors hover:border-iris-400 peer-checked:border-iris-500 peer-checked:bg-iris-500 peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-iris-500">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Volunteer() {
  return (
    <>
      <PageHead title="Give your time" text="Every ministry needs willing hands. Tell us where your heart is, and we will find your place." image="/media/community/food-bank-volunteers.webp" focus="55% 50%" />
      <section className="wrap pb-20 md:pb-28">
        <div className="max-w-[820px] rounded-[26px] bg-iris-50 px-6 py-9 md:px-12 md:py-14">
          <EmailForm subject={(d) => `Volunteer: ${d.get('Name')}`} button="Send my offer">
            <Choices legend="Where I would like to serve" options={AREAS} />
            <Choices legend="When I am free" options={WHEN} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" required autoComplete="name" />
              <Field label="Phone" type="tel" autoComplete="tel" />
            </div>
            <Field label="Email" type="email" required autoComplete="email" />
            <label className="grid gap-1.5 font-bold">
              Anything you want us to know
              <textarea name="Message" rows={4} className="field font-normal" />
            </label>
          </EmailForm>
        </div>
      </section>
    </>
  );
}
