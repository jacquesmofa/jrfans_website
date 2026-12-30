import { useSearchParams } from 'react-router-dom';
import PageHead from '../components/layout/PageHead';
import EmailForm, { Field } from '../components/ui/EmailForm';
import Icon from '../components/ui/Icon';
import { WEEKLY } from '../content/services';
import { SITE } from '../content/site';

const ABOUT = ['A first visit', 'A prayer request', 'The food bank', 'Giving', 'Volunteering', 'Something else'];

export default function Contact() {
  const [params] = useSearchParams();
  const about = params.get('about') === 'prayer' ? ABOUT[1] : ABOUT[0];
  return (
    <>
      <PageHead title="We would love to hear from you" image="/media/community/community-celebration.webp" focus="50% 30%" />

      <section className="wrap grid gap-x-16 gap-y-12 pb-20 md:pb-28 lg:grid-cols-[1.25fr_0.75fr]">
        <div id="write" className="rounded-[26px] bg-iris-50 px-6 py-9 md:px-12 md:py-14">
          <h2 className="h-lg mb-8">Write to us</h2>
          <EmailForm key={about} subject={(d) => `${d.get('About')}: ${d.get('Name')}`} button="Send">
            <label className="grid gap-1.5 font-bold">
              What is it about?
              <select name="About" defaultValue={about} className="field cursor-pointer font-normal">
                {ABOUT.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" required autoComplete="name" />
              <Field label="Phone" type="tel" autoComplete="tel" />
            </div>
            <Field label="Email" type="email" required autoComplete="email" />
            <label className="grid gap-1.5 font-bold">
              Your message
              <textarea name="Message" rows={6} required className="field font-normal" />
            </label>
          </EmailForm>
        </div>

        <div className="lg:pt-6">
          <h2 className="h-md">Find us</h2>
          <ul className="m-0 mt-4 list-none space-y-3.5 p-0">
            <li className="flex gap-3">
              <Icon name="map-pin" className="mt-1.5 text-iris-500" />
              <span>
                {SITE.address[0]}
                <br />
                {SITE.address[1]}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-1.5 text-iris-500" />
              <a className="link" href={SITE.phoneLink}>
                {SITE.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-1.5 text-iris-500" />
              <a className="link break-all" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
          </ul>
          <h2 className="h-md mt-10">Our services</h2>
          <dl className="m-0 mt-4">
            {WEEKLY.map((s) => (
              <div key={s.day} className="flex justify-between gap-4 border-b border-iris-200 py-3">
                <dt className="font-bold">{s.day}</dt>
                <dd className="m-0">{s.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-label="Map" className="relative h-[420px] bg-iris-100">
        <iframe src={SITE.map} title={`Map to ${SITE.address.join(', ')}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 saturate-[0.6]" />
        <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className="btn-iris absolute bottom-6 left-1/2 -translate-x-1/2 shadow-lg">
          Get directions
        </a>
      </section>
    </>
  );
}
