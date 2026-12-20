export interface StoryMilestone {
  id: string;
  year: string;
  city: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
}

export interface WeddingEvent {
  id: string;
  indexLabel: string;
  title: string;
  sanskritTag: string;
  theme: 'emerald' | 'sapphire' | 'turmeric' | 'crimson';
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  highlights: string;
  isoStart: string;
  isoEnd: string;
  mapsQuery: string;
}

export interface GalleryPiece {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  location: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface BlessingNote {
  id: string;
  author: string;
  relation: string;
  message: string;
  timestamp: string;
}

export const COUPLE_INFO = {
  brideFirst: 'Ananya',
  brideFull: 'Ananya Rajesh Sharma',
  brideParents: 'Daughter of Smt. Meera & Shri Rajesh Sharma',
  brideFamily: 'Sharma Family, Jaipur',
  groomFirst: 'Rohan',
  groomFull: 'Rohan Vikram Verma',
  groomParents: 'Son of Smt. Sunita & Shri Vikram Verma',
  groomFamily: 'Verma Family, New Delhi',
  weddingDateDisplay: '04 December 2027',
  weddingWeekDisplay: '03 – 05 December 2027',
  targetIsoDate: '2027-12-04T09:30:00+05:30',
  venueName: 'The City Palace & Taj Lakefront Grounds',
  venueCity: 'Lake Pichola, Udaipur, Rajasthan 313001',
  hashtag: '#AnanyaWedsRohan',
  mapsUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan',
  photos: {
    bridePortrait: '/photos/bride-portrait.jpg',
    brideSmile: '/photos/bride-smile.jpg',
    brideMehendi: '/photos/bride-mehendi.jpg',
    brideMirror: '/photos/bride-mirror.jpg',
    groomPortrait: '/photos/groom-portrait.jpg',
    groomSmile: '/photos/groom-smile.jpg',
    coupleArch: '/photos/couple-arch.jpg',
    coupleJoy: '/photos/couple-joy.jpg',
    coupleTender: '/photos/couple-tender.jpg',
    venuePichola: '/photos/venue-pichola.jpg',
    venuePalace: '/photos/venue-palace.jpg',
    mehendiHands: '/photos/mehendi-hands.jpg',
    ritualHands: '/photos/ritual-hands.jpg',
    diyaGlow: '/photos/diya-glow.jpg',
    marigoldBells: '/photos/marigold-bells.jpg',
    haldiCouple: '/photos/haldi-couple.jpg',
  },
};

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'jaipur-2023',
    year: 'Autumn 2023',
    city: 'Jaipur',
    title: 'A Courtyard Serendipity',
    subtitle: 'Two architecture books & one monsoon chai',
    description:
      'What began as a spirited debate over sandstone jharokha restoration inside a quiet Johari Bazaar heritage café turned into four hours of effortless laughter.',
    quote: '“Some souls recognise each other long before names are exchanged.”',
    imageSrc: '/photos/couple-tender.jpg',
    imageAlt: 'Ananya and Rohan sharing a quiet moment together',
  },
  {
    id: 'udaipur-2026',
    year: 'Monsoon 2026',
    city: 'Lake Pichola',
    title: 'Lanterns Over The Water',
    subtitle: 'A quiet promise beneath the Aravallis',
    description:
      'As dusk painted the palace domes in molten gold, Rohan knelt beside the marble ghat with an heirloom emerald ring—and Ananya said yes before he finished asking.',
    quote: '“In every lifetime, I would still find my way back to your lakeside.”',
    imageSrc: '/photos/couple-arch.jpg',
    imageAlt: 'Ananya and Rohan beneath a carved palace archway',
  },
  {
    id: 'vivah-2027',
    year: 'December 2027',
    city: 'Udaipur',
    title: 'Seven Sacred Vows',
    subtitle: 'Two families woven into one timeless bond',
    description:
      'Surrounded by the warmth of the Sharma and Verma families, marigold canopies, and the gentle shimmer of Lake Pichola, we begin our forever.',
    quote: '“Two hearts, one auspicious dawn.”',
    imageSrc: '/photos/couple-joy.jpg',
    imageAlt: 'Ananya and Rohan laughing together in wedding attire',
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'mehendi',
    indexLabel: 'Ceremony I',
    title: 'Mehendi Courtyard',
    sanskritTag: 'मेहंदी उत्सव',
    theme: 'emerald',
    date: '03 December 2027',
    day: 'Friday',
    time: '03:00 PM – 06:30 PM',
    venue: 'Champa Bagh Heritage Courtyard',
    address: 'City Palace Complex, Udaipur',
    dressCode: 'Botanical Greens & Ivory Silk',
    highlights: 'Folk dholak songs, artisanal henna, rose-cardamom sherbets & floral swings.',
    isoStart: '20271203T093000Z',
    isoEnd: '20271203T130000Z',
    mapsQuery: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan',
  },
  {
    id: 'sangeet',
    indexLabel: 'Ceremony II',
    title: 'Sangeet Starlight Gala',
    sanskritTag: 'संगीत संध्या',
    theme: 'sapphire',
    date: '03 December 2027',
    day: 'Friday Night',
    time: '07:30 PM Onwards',
    venue: 'Zenana Mahal Mirror Terrace',
    address: 'City Palace Complex, Udaipur',
    dressCode: 'Midnight Jewel Tones & Shimmer',
    highlights: 'Live Sufi-fusion ensemble, family choreographies & lakeside candlelit banquet.',
    isoStart: '20271203T140000Z',
    isoEnd: '20271203T180000Z',
    mapsQuery: 'https://maps.google.com/?q=Zenana+Mahal+Udaipur',
  },
  {
    id: 'haldi',
    indexLabel: 'Ceremony III',
    title: 'Haldi Sunlit Ritual',
    sanskritTag: 'हल्दी मंगल',
    theme: 'turmeric',
    date: '04 December 2027',
    day: 'Saturday Morning',
    time: '09:00 AM – 11:30 AM',
    venue: 'Surya Darshan Marble Pavilion',
    address: 'Lakefront Terrace, Udaipur',
    dressCode: 'Saffron, Mustard & Marigold Pastels',
    highlights: 'Sandalwood-turmeric blessings, flower petal showers & traditional Rajasthani brunch.',
    isoStart: '20271204T033000Z',
    isoEnd: '20271204T060000Z',
    mapsQuery: 'https://maps.google.com/?q=Lake+Pichola+Udaipur',
  },
  {
    id: 'vivah',
    indexLabel: 'The Sacred Union',
    title: 'Shubh Vivah & Reception',
    sanskritTag: 'शुभ विवाह',
    theme: 'crimson',
    date: '04 – 05 December 2027',
    day: 'Saturday & Sunday',
    time: 'Baraat 04:30 PM • Pheras 06:30 PM',
    venue: 'Grand Lotus Lakefront Mandap',
    address: 'Taj Lakefront Grounds, Udaipur',
    dressCode: 'Royal Crimson, Champagne & Heritage Gold',
    highlights: 'Vintage horse baraat, twilight lakeside pheras & Sunday evening Royal Reception.',
    isoStart: '20271204T110000Z',
    isoEnd: '20271204T170000Z',
    mapsQuery: 'https://maps.google.com/?q=Taj+Lake+Palace+Udaipur',
  },
];

export const GALLERY_PIECES: GalleryPiece[] = [
  {
    id: 'g1',
    number: '01',
    title: 'Twilight at the Archway',
    subtitle: 'A first promise beneath carved sandstone',
    location: 'City Palace, Udaipur',
    imageSrc: '/photos/couple-arch.jpg',
    imageAlt: 'Ananya and Rohan holding hands under a palace archway',
    objectPosition: 'center 35%',
  },
  {
    id: 'g2',
    number: '02',
    title: 'The Bride’s Heirloom Grace',
    subtitle: 'Crimson silk, mehendi, and quiet radiance',
    location: 'Sharma Haveli, Jaipur',
    imageSrc: '/photos/bride-portrait.jpg',
    imageAlt: 'Ananya in a crimson bridal saree with gold jewellery',
    objectPosition: 'center 18%',
  },
  {
    id: 'g3',
    number: '03',
    title: 'The Groom’s Royal Cortège',
    subtitle: 'Ivory sherwani & a vermilion safa',
    location: 'Verma Residence, New Delhi',
    imageSrc: '/photos/groom-portrait.jpg',
    imageAlt: 'Rohan in an ivory sherwani and red turban',
    objectPosition: 'center 18%',
  },
  {
    id: 'g4',
    number: '04',
    title: 'Lotus Hour on Pichola',
    subtitle: 'Palace lights mirrored on still water',
    location: 'Lake Pichola, Udaipur',
    imageSrc: '/photos/venue-pichola.jpg',
    imageAlt: 'City Palace glowing across Lake Pichola at dusk',
    objectPosition: 'center 45%',
  },
  {
    id: 'g5',
    number: '05',
    title: 'Mehendi in Bloom',
    subtitle: 'Henna, jasmine, and a shy bridal smile',
    location: 'Champa Bagh Courtyard',
    imageSrc: '/photos/mehendi-hands.jpg',
    imageAlt: 'Bride showing intricate mehendi on both hands',
    objectPosition: 'center 28%',
  },
  {
    id: 'g6',
    number: '06',
    title: 'Haldi Under Marigolds',
    subtitle: 'Turmeric laughter before the sacred vows',
    location: 'Surya Darshan Pavilion',
    imageSrc: '/photos/haldi-couple.jpg',
    imageAlt: 'Couple celebrating Haldi beneath hanging marigold curtains',
    objectPosition: 'center 30%',
  },
  {
    id: 'g7',
    number: '07',
    title: 'A Thousand Temple Bells',
    subtitle: 'Marigold garlands for the sangeet night',
    location: 'Zenana Mahal Terrace',
    imageSrc: '/photos/marigold-bells.jpg',
    imageAlt: 'Marigold garlands and a brass temple bell',
    objectPosition: 'center 40%',
  },
  {
    id: 'g8',
    number: '08',
    title: 'The Sacred Fire Glow',
    subtitle: 'Diyas, petals, and a blessing for forever',
    location: 'Grand Lotus Mandap',
    imageSrc: '/photos/diya-glow.jpg',
    imageAlt: 'Brass diyas glowing among white and yellow petals',
    objectPosition: 'center 45%',
  },
];

export const INITIAL_BLESSINGS: BlessingNote[] = [
  {
    id: 'b1',
    author: 'Dadi & Dadaji Sharma',
    relation: 'Paternal Grandparents',
    message:
      'May Lord Ganesha bless Ananya and Rohan with a home overflowing with laughter, grace, and lifelong devotion.',
    timestamp: 'Blessing from Jaipur',
  },
  {
    id: 'b2',
    author: 'Vikram & Sunita Verma',
    relation: 'Groom’s Parents',
    message:
      'Welcoming our dearest Ananya into the Verma family with open arms and endless love. Counting down every day to Udaipur!',
    timestamp: 'Blessing from New Delhi',
  },
  {
    id: 'b3',
    author: 'Kavya & Aarav Mehta',
    relation: 'Childhood Friends',
    message:
      'From late-night coffee chats to a royal Udaipur wedding—cannot wait to dance the Sangeet floor down for you both!',
    timestamp: 'Blessing from Mumbai',
  },
];

export function buildGoogleCalendarUrl(ev: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ev.title} — ${COUPLE_INFO.brideFirst} & ${COUPLE_INFO.groomFirst} Wedding`,
    dates: `${ev.isoStart}/${ev.isoEnd}`,
    details: `${ev.highlights} Dress Code: ${ev.dressCode}`,
    location: `${ev.venue}, ${ev.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(ev: WeddingEvent): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AnanyaRohanWedding//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}-ananya-rohan-2027@royalinvite`,
    `DTSTART:${ev.isoStart}`,
    `DTEND:${ev.isoEnd}`,
    `SUMMARY:${ev.title} — ${COUPLE_INFO.brideFirst} & ${COUPLE_INFO.groomFirst}`,
    `DESCRIPTION:${ev.highlights} Dress Code: ${ev.dressCode}`,
    `LOCATION:${ev.venue}, ${ev.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}-ananya-rohan.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
