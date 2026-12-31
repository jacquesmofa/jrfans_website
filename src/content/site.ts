/** Facts about the church, in one place. Every page, the footer and Google's data read them from here. */
export const SITE = {
  name: 'Jesus Revival for All Nations',
  short: 'JRFAN',
  email: 'jrfanscommunity@gmail.com',
  phone: '+1 (647) 803-5901',
  phoneLink: 'tel:+16478035901',
  address: ['101 West Drive, Unit 7', 'Brampton, ON L6T 2J6'],
  /** The door itself, as marked by the owner on 30 Dec 2026. Google's own pin for "Unit 7" is on the other side of the building. */
  directions: 'https://www.google.com/maps/dir/?api=1&destination=43.70803%2C-79.73083',
  map: 'https://www.google.com/maps?q=43.70803,-79.73083&z=17&output=embed',
  /** Checked on 30 Dec 2026: this is the channel that opens. The short address without "c-g5u" does not exist. */
  youtube: 'https://www.youtube.com/@JesusRevivalForAllNationsc-g5u',
};

export const SOCIAL = [
  { name: 'YouTube', icon: 'youtube', url: SITE.youtube },
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=61570726168326' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/jesusrevivalforallnations/' },
  { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@jesusrevivalforallnations' },
  { name: 'X', icon: 'twitter-x', url: 'https://x.com/jrfan_official' },
] as const;

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Our team' },
  { to: '/ministries', label: 'Ministries' },
  { to: '/events', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/media', label: 'Watch and read' },
  { to: '/contact', label: 'Contact' },
];

export const mailto = (subject: string, body = '') => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
