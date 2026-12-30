/** The church's real services, confirmed by the owner on 30 Dec 2026. Used by the Events and Contact pages. */
export const WEEKLY = [
  {
    day: 'Sunday',
    name: 'Sunday Service',
    time: '10:00 AM',
    description: 'Worship, the Word and fellowship. Come as you are, and bring your family.',
    icon: 'ri-sun-fill',
    color: 'from-accent-gold to-yellow-600',
  },
  {
    day: 'Wednesday',
    name: 'Midweek Service',
    time: '7:00 PM to 8:00 PM',
    description: 'One hour together in the middle of the week, in prayer and in the Word.',
    icon: 'ri-book-open-fill',
    color: 'from-primary-600 to-primary-800',
  },
];

/** No fixed date: announced each time. */
export const SEASONAL = [
  { name: 'Fasting and Prayer', when: 'From time to time', description: 'Days set apart to fast and pray together.', icon: 'ri-fire-fill' },
  { name: 'Christmas Service', when: 'December', description: 'We celebrate the birth of Christ as one family.', icon: 'ri-star-fill' },
  { name: 'Crossover Service', when: 'December 31', description: 'We cross into the new year in worship and thanksgiving.', icon: 'ri-sparkling-fill' },
];
