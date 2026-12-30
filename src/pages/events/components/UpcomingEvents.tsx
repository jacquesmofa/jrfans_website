import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ChurchEvent { title: string; date: string; time: string; location: string; description: string; image: string }

/** Only confirmed events, and only future ones: remove an event once it has passed. Empty list = the invitation below. */
const events: ChurchEvent[] = [];

export default function UpcomingEvents() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {events.length === 0 ? (
            <div className="rounded-3xl overflow-hidden shadow-lg bg-primary-50 grid lg:grid-cols-2">
              <img src="/media/community/community-celebration.webp" alt="Church members celebrating together" className="w-full h-full min-h-[260px] max-h-[460px] object-cover" loading="lazy" />
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="font-display font-black text-4xl text-primary-900 mb-4">Special events</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Follow our Facebook page for conferences, celebrations and outreach days, or write to us to ask what is coming up.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="https://www.facebook.com/profile.php?id=61570726168326" target="_blank" rel="noopener noreferrer" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-bold text-center transition-all">
                    <i className="ri-facebook-fill mr-2" aria-hidden="true"></i>
                    Follow on Facebook
                  </a>
                  <a href="/contact" className="border-2 border-primary-600 text-primary-700 hover:bg-primary-600 hover:text-white px-8 py-4 rounded-lg font-bold text-center transition-all">
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-primary-900 mb-12 text-center">Upcoming Events</h2>
              <div className="space-y-8">
                {events.map((event) => (
                  <article key={event.title} className="rounded-3xl overflow-hidden shadow-lg grid lg:grid-cols-2">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="p-8 lg:p-12">
                      <h3 className="font-display font-bold text-3xl text-primary-900 mb-4">{event.title}</h3>
                      <p className="text-gray-600 text-lg mb-6">{event.description}</p>
                      <p className="font-semibold text-gray-700">{event.date}, {event.time}</p>
                      <p className="font-semibold text-gray-700">{event.location}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
