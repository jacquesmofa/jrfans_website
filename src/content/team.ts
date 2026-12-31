/**
 * The team page. Add a person to `people` and they appear on the page at once:
 *   { name: 'Name', role: 'Role', photo: '/media/photos/file.webp', url: 'https://…', urlLabel: 'Watch on YouTube' }   (photo and url are optional)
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
      { name: 'Pastor Collette', role: 'Assistant pastor' },
      { name: 'Pastor Beverly Thompson', role: 'Assistant pastor' },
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
        text: 'Music minister, preacher and songwriter. His songs and messages are on his own YouTube channel.',
        url: 'https://www.youtube.com/@billjaypsalmist4115',
        urlLabel: 'Watch him on YouTube',
      },
      { name: 'Brittley Mokube', role: 'Choir coordinator' },
      { name: 'Iloh Nnayah', role: 'Media' },
    ],
  },
];
