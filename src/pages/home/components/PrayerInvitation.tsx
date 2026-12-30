import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

export default function PrayerInvitation() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-8 sm:p-14 text-white grid lg:grid-cols-[1fr_auto] gap-10 items-center"
        >
          <div>
            <h2 className="font-display font-black text-4xl sm:text-5xl mb-4">How can we pray for you?</h2>
            <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
              Whatever you are carrying, you do not have to carry it alone. Send us your prayer request and our church will stand with you.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
            <Link to="/contact" className="bg-accent-gold hover:bg-accent-gold/90 text-primary-900 px-8 py-4 rounded-lg font-bold text-center transition-all hover:scale-105">
              Send a Prayer Request
            </Link>
            <Link to="/events" className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-lg font-bold text-center transition-all">
              See Weekly Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
