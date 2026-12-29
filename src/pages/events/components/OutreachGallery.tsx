import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function OutreachGallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const outreachEvents = [
    {
      title: 'Street Evangelism',
      location: 'Downtown Brampton',
      image: '/media/community/distribution-day.webp',
      description: 'Sharing the gospel and distributing food to the homeless and needy in downtown Brampton.',
    },
    {
      title: 'Prison Ministry',
      location: 'Toronto South Detention Centre',
      image: 'https://images.pexels.com/photos/8275630/pexels-photo-8275630.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Bringing hope and salvation to inmates through worship, preaching, and counseling.',
    },
    {
      title: 'Hospital Visitation',
      location: 'Brampton Civic Hospital',
      image: 'https://images.pexels.com/photos/2774546/pexels-photo-2774546.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Praying for the sick, encouraging patients, and sharing God\'s love with hospital staff.',
    },
    {
      title: 'School Outreach',
      location: 'Local Brampton Schools',
      image: 'https://images.pexels.com/photos/17518975/pexels-photo-17518975.jpeg?auto=compress&cs=tinysrgb&w=1200',
      description: 'Teaching students about faith, character, and purpose through interactive sessions.',
    },
    {
      title: 'Community Outreach',
      location: 'Brampton & Mississauga',
      image: '/media/community/food-bank-volunteers.webp',
      description: 'Taking the gospel to local communities with care packages, food distribution, and preaching.',
    },
    {
      title: 'Community Clean-Up',
      location: 'Brampton Neighborhoods',
      image: '/media/community/packing-food-bags.webp',
      description: 'Serving the community by cleaning streets and public spaces while sharing God\'s love.',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-black text-4xl sm:text-5xl text-primary-900 mb-4">
            Outreach & Community Impact
          </h2>
          <p className="text-xl text-gray-600">
            Serving our community and spreading God's love through action
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outreachEvents.map((outreach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className="relative aspect-video">
                <img src={outreach.image} alt={outreach.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display font-bold text-xl mb-1">{outreach.title}</h3>
                  <p className="text-sm text-white/90 flex items-center">
                    <i className="ri-map-pin-line mr-1"></i>
                    {outreach.location}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed">{outreach.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}