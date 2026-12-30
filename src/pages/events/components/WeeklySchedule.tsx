import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SEASONAL, WEEKLY } from '../../../content/services';

export default function WeeklySchedule() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...rise(0)} className="text-center mb-14">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-primary-900 mb-4">Every Week</h2>
          <p className="text-xl text-gray-600">Two services, at 101 West Dr Unit C2, Brampton</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WEEKLY.map((s, i) => (
            <motion.div key={s.day} {...rise(i * 0.1)} className={`bg-gradient-to-br ${s.color} rounded-3xl p-8 lg:p-10 shadow-lg ${s.day === 'Sunday' ? 'text-primary-900' : 'text-white'}`}>
              <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-xl mb-6">
                <i className={`${s.icon} text-3xl`} aria-hidden="true"></i>
              </div>
              <h3 className="font-display font-black text-4xl mb-2">{s.day}</h3>
              <p className="font-display font-bold text-2xl mb-5">{s.time}</p>
              <p className="font-semibold text-lg mb-1">{s.name}</p>
              <p className="text-lg leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...rise(0.2)} className="mt-20">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-900 mb-3">Through the year</h2>
          <p className="text-lg text-gray-600 mb-8">Follow our Facebook page for the dates and times.</p>
          <ul className="divide-y divide-primary-200 border-y border-primary-200">
            {SEASONAL.map((s) => (
              <li key={s.name} className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[3rem_1.1fr_0.8fr_1.6fr] md:items-center">
                <i className={`${s.icon} text-3xl text-accent-fire`} aria-hidden="true"></i>
                <h3 className="font-display font-bold text-xl text-primary-900">{s.name}</h3>
                <p className="font-semibold text-gray-700">{s.when}</p>
                <p className="text-gray-600">{s.description}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
