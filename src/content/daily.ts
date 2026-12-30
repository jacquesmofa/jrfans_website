/**
 * Today's word: one page for each day of the year (src/content/devotions/<month>.json).
 * Each year the pages move by seven days inside their month, so the same date brings another page
 * for almost thirty years, and the chapter to read changes with it. Four days keep their own page every year.
 * Verses: New King James Version, word for word.
 */
export type Word = { day: number; topic: string; verse: string; reference: string; message: string; prayer: string; declaration: string };

const FILES = import.meta.glob<Word[]>('./devotions/*.json', { import: 'default' });
const KEEP = ['01-01', '12-24', '12-25', '12-30', '12-31'];
const two = (n: number) => String(n).padStart(2, '0');

export async function wordFor(date: Date): Promise<Word> {
  const month = two(date.getMonth() + 1);
  const pages = await FILES[`./devotions/${month}.json`]();
  const kept = (d: number) => KEEP.includes(`${month}-${two(d)}`);
  const own = pages.find((p) => p.day === date.getDate()) as Word;
  if (kept(date.getDate())) return own;
  const moving = pages.filter((p) => !kept(p.day));
  const shift = 7 * (date.getFullYear() - 2026);
  return moving[(((moving.indexOf(own) + shift) % moving.length) + moving.length) % moving.length];
}

const BOOKS =
  'Genesis 50,Exodus 40,Leviticus 27,Numbers 36,Deuteronomy 34,Joshua 24,Judges 21,Ruth 4,1 Samuel 31,2 Samuel 24,1 Kings 22,2 Kings 25,1 Chronicles 29,2 Chronicles 36,Ezra 10,Nehemiah 13,Esther 10,Job 42,Psalm 150,Proverbs 31,Ecclesiastes 12,Song of Solomon 8,Isaiah 66,Jeremiah 52,Lamentations 5,Ezekiel 48,Daniel 12,Hosea 14,Joel 3,Amos 9,Obadiah 1,Jonah 4,Micah 7,Nahum 3,Habakkuk 3,Zephaniah 3,Haggai 2,Zechariah 14,Malachi 4,Matthew 28,Mark 16,Luke 24,John 21,Acts 28,Romans 16,1 Corinthians 16,2 Corinthians 13,Galatians 6,Ephesians 6,Philippians 4,Colossians 4,1 Thessalonians 5,2 Thessalonians 3,1 Timothy 6,2 Timothy 4,Titus 3,Philemon 1,Hebrews 13,James 5,1 Peter 5,2 Peter 3,1 John 5,2 John 1,3 John 1,Jude 1,Revelation 22'
    .split(',')
    .map((b) => /^(.*) (\d+)$/.exec(b)!)
    .map((m) => [m[1], Number(m[2])] as const);
const TOTAL = BOOKS.reduce((n, b) => n + b[1], 0);

/** One chapter a day through the whole Bible, starting with Matthew 1 on 1 January 2027. */
export function chapterFor(date: Date) {
  const days = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2027, 0, 1)) / 86400000);
  let n = (((days + 929) % TOTAL) + TOTAL) % TOTAL;
  for (const [book, chapters] of BOOKS) {
    if (n < chapters) {
      const name = `${book} ${n + 1}`;
      return { name, link: `https://www.biblegateway.com/passage/?search=${encodeURIComponent(name)}&version=NKJV` };
    }
    n -= chapters;
  }
  return { name: 'Genesis 1', link: 'https://www.biblegateway.com/passage/?search=Genesis+1&version=NKJV' };
}
