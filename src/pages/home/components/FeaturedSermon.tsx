import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CHANNEL = 'https://www.youtube.com/@JesusRevivalForAllNations';

/** Points to the church's own YouTube channel. Add a named message here only with its real title, date and link. */
export default function FeaturedSermon() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2"
        >
          <a href={CHANNEL} target="_blank" rel="noopener noreferrer" aria-label="Watch JRFAN on YouTube" className="relative block min-h-[280px] group">
            <img src="/media/photos/stock-18093715.webp" alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
            <span className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all flex items-center justify-center">
              <span className="w-20 h-20 flex items-center justify-center bg-accent-fire rounded-full group-hover:scale-110 transition-transform">
                <i className="ri-play-fill text-4xl text-white" aria-hidden="true"></i>
              </span>
            </span>
          </a>
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <p className="text-accent-fire font-bold text-lg mb-2">MESSAGES</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-900 mb-4">Hear the Word, wherever you are</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Sermons, worship and prayer from Jesus Revival For All Nations are on our YouTube channel. Subscribe and you will know when a new message is posted.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-6 py-4 rounded-lg font-bold text-center transition-all">
                <i className="ri-play-fill mr-2" aria-hidden="true"></i>
                Watch on YouTube
              </a>
              <a href={`${CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="bg-accent-fire hover:bg-red-700 text-white px-6 py-4 rounded-lg font-bold text-center transition-all">
                <i className="ri-youtube-fill mr-2" aria-hidden="true"></i>
                Subscribe
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
