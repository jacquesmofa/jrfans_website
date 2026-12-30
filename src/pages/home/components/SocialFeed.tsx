import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function SocialFeed() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const socialLinks = [
    { icon: 'ri-facebook-fill', url: 'https://www.facebook.com/profile.php?id=61570726168326', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: 'ri-youtube-fill', url: 'https://www.youtube.com/@JesusRevivalForAllNations', label: 'YouTube', color: 'hover:bg-red-600' },
    { icon: 'ri-instagram-fill', url: 'https://www.instagram.com/jesusrevivalforallnations/', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: 'ri-tiktok-fill', url: 'https://www.tiktok.com/@jesusrevivalforallnations', label: 'TikTok', color: 'hover:bg-black' },
    { icon: 'ri-twitter-x-fill', url: 'https://x.com/jrfan_official', label: 'X', color: 'hover:bg-gray-800' },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display font-black text-4xl sm:text-5xl text-primary-900 mb-4">
            Connect With Us
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Follow us on social media for daily inspiration and updates
          </p>
          <div className="flex justify-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-14 h-14 flex items-center justify-center bg-primary-600 text-white rounded-xl transition-all hover:scale-110 ${social.color}`}
                aria-label={social.label}
              >
                <i className={`${social.icon} text-2xl`}></i>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}