import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import page from '../../content/ministries.json';

/** Ministries: every JRFAN programme with its own name, from content/ministries.json. */
export default function MinistriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <section className="relative pt-36 pb-20 bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-red-600 via-amber-400 to-red-600" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 font-semibold tracking-[0.25em] uppercase text-xs">{page.kicker}</p>
          <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-extrabold leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>{page.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-indigo-100 leading-relaxed">{page.intro}</p>
          <ul className="mt-10 flex flex-wrap gap-2 list-none p-0">
            {page.items.map((m) => (
              <li key={m.slug}><a href={`#${m.slug}`} className="inline-block rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:bg-white/10">{m.name}</a></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-20 bg-amber-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
          {page.items.map((m) => (
            <article key={m.slug} id={m.slug} className="scroll-mt-28 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-indigo-950/10 flex flex-col">
              <img src={m.image} alt={m.imageAlt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-8 flex flex-col flex-1">
                <p className="text-red-600 font-semibold tracking-[0.2em] uppercase text-xs">{m.area}</p>
                <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-indigo-950" style={{ fontFamily: 'Montserrat, sans-serif' }}>{m.name}</h2>
                <p className="mt-3 text-gray-700 leading-relaxed">{m.text}</p>
                <ul className="mt-5 space-y-2 list-none p-0">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-gray-800"><i className="ri-check-line text-amber-500 mt-0.5" aria-hidden="true" />{pt}</li>
                  ))}
                </ul>
                {'link' in m && m.link && (
                  <Link to={m.link} className="mt-6 self-start font-bold text-indigo-900 underline-offset-4 hover:underline">Learn more <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="py-20 bg-indigo-950 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: 'Montserrat, sans-serif' }}>{page.cta.heading}</h2>
          <p className="mt-4 text-lg text-indigo-100">{page.cta.text}</p>
          <Link to={page.cta.to} className="mt-8 inline-block px-8 py-4 rounded-full bg-amber-400 text-indigo-950 font-bold hover:bg-amber-300 transition-colors">{page.cta.label}</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
