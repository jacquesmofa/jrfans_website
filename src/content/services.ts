/** The church's real services and hours, confirmed by the owner on 30 Dec 2026. */
export const WEEKLY = [
  { day: 'Sunday', name: 'Sunday Service', time: '10:00 AM', text: 'Worship, the Word and fellowship. Come as you are, and bring your family.' },
  { day: 'Wednesday', name: 'Midweek Service', time: '7:00 to 8:00 PM', text: 'One hour together in the middle of the week, in prayer and in the Word.' },
];

export const FOOD_BANK = { days: 'Wednesday and Friday', time: '12:00 to 5:00 PM' };

/** The church announces each date. `when` shows only if it is known. */
export const SEASONAL: { name: string; when?: string; text: string }[] = [
  { name: 'Fasting and Prayer', text: 'Days set apart to fast and pray together.' },
  { name: 'Christmas Service', when: 'December', text: 'We celebrate the birth of Christ as one family.' },
  { name: 'Crossover Service', when: 'December 31, 7:00 PM', text: 'We cross into the new year in worship and thanksgiving.' },
];

/** Shown at the top of the site until `until`, then it disappears by itself. */
export const SPECIAL = {
  name: 'Crossover Service',
  date: 'Thursday, December 31',
  time: '7:00 PM',
  text: 'Step into 2027 in worship, prayer and thanksgiving.',
  until: '2027-01-01T06:00:00-05:00',
};
export const specialIsOn = () => Date.now() < Date.parse(SPECIAL.until);
