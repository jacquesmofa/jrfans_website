/**
 * The team page: everyone in one place, in this order. Add a person to TEAM and they appear at once.
 * Portraits: 800 x 1000 with a 400 x 500 copy, person cut out on the same light background, in public/media/team/.
 * Only names confirmed by the church go here.
 */
export type Person = { name: string; role: string; photo: string; url?: string; urlLabel?: string };

export const LEAD = {
  name: 'Rev. Dr. Irine Ashu',
  role: 'Founder and lead pastor',
  photo: '/media/team/rev-dr-irine-ashu.webp',
};

export const TEAM: Person[] = [
  { name: 'Pastor Collette', role: 'Assistant pastor', photo: '/media/team/pastor-collette.webp' },
  { name: 'Pastor Beverly Thompson', role: 'Assistant pastor', photo: '/media/team/pastor-beverly-thompson.webp' },
  { name: 'Pastor Bill Jay', role: 'Worship leader and psalmist', photo: '/media/team/pastor-bill-jay.webp', url: 'https://www.youtube.com/@billjaypsalmist4115', urlLabel: 'YouTube channel' },
  { name: 'Minister Marie', role: 'Minister', photo: '/media/team/minister-marie.webp' },
  { name: 'Elder Sonia', role: 'Church elder', photo: '/media/team/elder-sonia.webp' },
  { name: 'Elder Stanley', role: 'Church elder', photo: '/media/team/elder-stanley.webp' },
  { name: 'Brittley Mokube', role: 'Choir coordinator', photo: '/media/team/brittley-mokube.webp' },
  { name: 'Iloh Nnayah', role: 'Head of media', photo: '/media/team/iloh-nnayah.webp' },
];
