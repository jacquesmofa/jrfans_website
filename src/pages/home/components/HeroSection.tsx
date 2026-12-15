import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/media/community/distribution-day.webp',
      alt: 'Families gathered at a food distribution day',
      type: 'service',
      verse: 'For I was hungry and you gave me something to eat, I was thirsty and you gave me something to drink, I was a stranger and you invited me in. - Matthew 25:35'
    },
    {
      image: 'https://images.pexels.com/photos/2774546/pexels-photo-2774546.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'A congregation in heartfelt prayer',
      type: 'spiritual',
      verse: 'For where two or three gather in my name, there am I with them. - Matthew 18:20'
    },
    {
      image: 'https://images.pexels.com/photos/7156155/pexels-photo-7156155.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Hands holding donated groceries',
      type: 'service',
      verse: 'In everything I did, I showed you that by this kind of hard work we must help the weak, remembering the words the Lord Jesus himself said: It is more blessed to give than to receive. - Acts 20:35'
    },
    {
      image: 'https://images.pexels.com/photos/17518975/pexels-photo-17518975.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'A cross on a hill at sunset',
      type: 'spiritual',
      verse: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life. - John 3:16'
    },
    {
      image: 'https://images.pexels.com/photos/14831642/pexels-photo-14831642.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Volunteers sharing food with neighbours',
      type: 'service',
      verse: 'Each of you should use whatever gift you have received to serve others, as faithful stewards of God\'s grace in its various forms. - 1 Peter 4:10'
    },
    {
      image: 'https://images.pexels.com/photos/18093715/pexels-photo-18093715.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'A hill under an evening sky',
      type: 'spiritual',
      verse: 'I was glad when they said to me, Let us go to the house of the LORD. - Psalm 122:1'
    },
    {
      image: '/media/community/christmas-gift-bags.webp',
      alt: 'Christmas gift bags ready for families',
      type: 'service',
      verse: 'Share your food with the hungry, and give shelter to the homeless. Give clothes to those who need them, and do not hide from relatives who need your help. - Isaiah 58:7'
    },
    {
      image: 'https://images.pexels.com/photos/8815016/pexels-photo-8815016.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Members gathered in worship',
      type: 'spiritual',
      verse: 'Again, truly I tell you that if two of you on earth agree about anything they ask for, it will be done for them by my Father in heaven. - Matthew 18:19'
    },
    {
      image: 'https://images.pexels.com/photos/19775974/pexels-photo-19775974.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'A senior woman smiling warmly',
      type: 'service',
      verse: 'Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress. - James 1:27'
    },
    {
      image: 'https://images.pexels.com/photos/8275630/pexels-photo-8275630.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'An open Bible',
      type: 'spiritual',
      verse: 'Your word is a lamp for my feet, a light on my path. - Psalm 119:105'
    },
    {
      image: '/media/community/food-bank-volunteers.webp',
      alt: 'Food bank volunteers and neighbours together',
      type: 'service',
      verse: 'If anyone has material possessions and sees a brother or sister in need but has no pity on them, how can the love of God be in that person? - 1 John 3:17'
    },
    {
      image: 'https://images.pexels.com/photos/8815002/pexels-photo-8815002.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'A choir in red robes leads worship',
      type: 'spiritual',
      verse: 'Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit. - Matthew 28:19'
    },
    {
      image: '/media/community/fresh-eggs.webp',
      alt: 'A volunteer holding a tray of fresh eggs',
      type: 'service',
      verse: 'And do not forget to do good and to share with others, for with such sacrifices God is pleased. - Hebrews 13:16'
    },
    {
      image: 'https://images.pexels.com/photos/8815064/pexels-photo-8815064.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Members clapping and praising together',
      type: 'spiritual',
      verse: 'Shout for joy to the LORD, all the earth. Worship the LORD with gladness; come before him with joyful songs. - Psalm 100:1-2'
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
        </div>
      ))}

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6"
          >
            <p className="text-accent-gold font-bold text-xl sm:text-2xl mb-2 tracking-wide">
              HE LOVES YOU NO MATTER WHAT
            </p>
          </motion.div>

          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-2xl">
            Experience the Fire<br />of <span className="text-accent-gold">Revival</span>
          </h1>
          
          <motion.p
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg sm:text-xl text-white font-medium mb-4 italic drop-shadow-lg"
          >
            "{slides[currentSlide].verse}"
          </motion.p>

          <p className="text-xl sm:text-2xl text-white/95 mb-10 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            A Home for Love, Freedom, Mercy, Rest, Restoration, Worship and Fellowship.<br />
            Join us as we spread God's love, salvation, and serve our community through weekly food bank ministry serving 500+ families.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/events"
              className="bg-accent-fire hover:bg-accent-fire/90 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 shadow-2xl whitespace-nowrap flex items-center cursor-pointer"
            >
              <i className="ri-calendar-event-fill mr-2"></i>
              Join Our Next Service
            </Link>
            <Link
              to="/media"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 border-2 border-white/50 whitespace-nowrap flex items-center cursor-pointer"
            >
              <i className="ri-play-circle-fill mr-2"></i>
              Watch Messages
            </Link>
            <Link
              to="/giving"
              className="bg-accent-gold hover:bg-accent-gold/90 text-primary-900 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 shadow-2xl whitespace-nowrap flex items-center cursor-pointer"
            >
              <i className="ri-heart-fill mr-2"></i>
              Give with Love
            </Link>
          </div>

          {/* Slide indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  index === currentSlide ? 'bg-accent-gold w-8' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <i className="ri-arrow-down-line text-white text-3xl animate-bounce"></i>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}