// בחירת תמונה לפי היעד, לטיולים שאין להם תמונה משלהם.
// עוברים לפי הסדר, והשורה הראשונה שמילה שלה מופיעה ביעד מנצחת.
const IMAGES = [
  { words: ['פריז', 'צרפת'], image: 'paris' },
  { words: ['רומא', 'איטליה'], image: 'rome' },
  { words: ['לונדון', 'אנגליה'], image: 'london' },
  { words: ['שווייץ', 'שוויץ'], image: 'switzerland' },
  { words: ['סנטוריני', 'יוון'], image: 'santorini' },
  { words: ['תאילנד'], image: 'thailand' },
  { words: ['ניו יורק', 'ארה"ב'], image: 'new-york' },
  { words: ['ברצלונה', 'ספרד'], image: 'barcelona' },
  { words: ['אמסטרדם', 'הולנד'], image: 'amsterdam' },
  { words: ['דובאי'], image: 'dubai' },
  { words: ['נורבגיה'], image: 'norway' },
  { words: ['יפן'], image: 'japan' },
];

export function imageForDestination(destination: string): string {
  const found = IMAGES.find(item => item.words.some(word => destination.includes(word)));
  // לא נמצאה התאמה: תמונת ברירת המחדל
  return found ? `/images/${found.image}.jpg` : '/images/default-trip.svg';
}
