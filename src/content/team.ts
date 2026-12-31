/**
 * The team page. Add a person to `people` and they appear on the page at once:
 *   { name: 'Name', role: 'Role', photo: '/media/photos/file.webp', url: 'https://…', urlLabel: 'Watch on YouTube' }   (photo and url are optional)
 * Portraits: 800 x 1000 with a 400 x 500 copy, person cut out on the same light background, in public/media/team/.
 * Only names confirmed by the church go here.
 */
export type Person = { name: string; role: string; text?: string; photo?: string; link?: string; url?: string; urlLabel?: string };
export type Group = { id: string; title: string; text: string; people: Person[] };

export const TEAM: Group[] = [
  {
    id: 'pastors-and-elders',
    title: 'Pastors and elders',
    text: 'They teach the Word, pray with us and watch over the church family.',
    people: [
      {
        name: 'Rev. Dr. Irine Ashu',
        role: 'Founder and lead pastor',
        text: 'She grew up in Cameroon and said yes to God when she was eight. After years of study in Toronto and many mission trips to Africa, she founded Jesus Revival for All Nations.',
        photo: '/media/photos/9y10e4o.webp',
        link: '/founder-story',
      },
      { name: 'Pastor Collette', role: 'Assistant pastor', photo: '/media/team/pastor-collette.webp' },
      { name: 'Pastor Beverly Thompson', role: 'Assistant pastor', photo: '/media/team/pastor-beverly-thompson.webp' },
      { name: 'Minister Marie', role: 'Minister', photo: '/media/team/minister-marie.webp' },
      { name: 'Elder Sonia', role: 'Church elder', photo: '/media/team/elder-sonia.webp' },
      { name: 'Elder Stanley', role: 'Church elder' },
    ],
  },
  {
    id: 'worship-leaders-and-coordinators',
    title: 'Worship leaders and coordinators',
    text: 'They lead us in song and prepare each service, so that every nation in the room can lift one voice.',
    people: [
      {
        name: 'Pastor Bill Jay',
        role: 'Worship leader and psalmist',
        photo: '/media/team/pastor-bill-jay.webp',
        text: 'Music minister, preacher and songwriter. His songs and messages are on his own YouTube channel.',
        url: 'https://www.youtube.com/@billjaypsalmist4115',
        urlLabel: 'YouTube channel',
      },
      { name: 'Brittley Mokube', role: 'Choir coordinator', photo: '/media/team/brittley-mokube.webp' },
      { name: 'Iloh Nnayah', role: 'Media' },
    ],
  },
];
