export const SITE = {
  name: 'Sankalpa Yoga Ubud',
  phone: '+62 812-3647-6480',
  phoneHref: 'tel:+6281236476480',
  email: 'sankalpayogaubud@gmail.com',
  address: 'Gg. Sayang, Desa Sayan, Kec. Ubud, Kab. Gianyar, Bali 80571',
  addressShort: 'Gg. Sayang, Sayan, Ubud, Bali',
  tripadvisor:
    'https://www.tripadvisor.com/Attraction_Review-g297701-d33987638-Reviews-Sankalpa_Yoga_Ubud-Ubud_Gianyar_Regency_Bali.html',
  maps: 'https://www.google.com/maps/search/?api=1&query=Sankalpa+Yoga+Ubud+Gg.+Sayang+Sayan+Ubud+Bali',
  mapEmbed:
    'https://maps.google.com/maps?q=Sankalpa%20Yoga%20Ubud%2C%20Gg.%20Sayang%2C%20Sayan%2C%20Ubud%2C%20Bali&z=15&output=embed',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '28 Oct 2025' → '2025-10-28' for <time dateTime>. */
export function isoDate(d: string) {
  const [day, mon, year] = d.split(' ');
  return `${year}-${String(MONTHS.indexOf(mon) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
}

export function wa(subject?: string) {
  const text = subject
    ? `Hello Sankalpa Yoga Ubud, I would like to reserve: ${subject}. Please advise the available schedule. Thank you!`
    : 'Hello Sankalpa Yoga Ubud, I would like to book a class. Please advise the available schedule. Thank you!';
  return `https://wa.me/6281236476480?text=${encodeURIComponent(text)}`;
}

export const NAV = [
  { id: 'classes', label: 'Classes' },
  { id: 'studio', label: 'Studio' },
  { id: 'packages', label: 'Packages' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faq', label: 'FAQ' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_SLIDES = [
  { img: 'i4', alt: 'Meditating in lotus pose among yellow flowers', pos: '50% 30%' },
  { img: 'i3', alt: 'Group class in low lunge inside the timber shala in Sayan', pos: '50% 55%' },
  { img: 'i24', alt: 'Women circle seated around a flower mandala on the shala floor', pos: '50% 50%' },
];

export const TIMETABLE = [
  {
    day: 'Tuesday',
    rows: [
      ['07:00 – 08:00', 'Classical Hatha'],
      ['09:00 – 10:00', 'Chakra Balancing'],
      ['15:30 – 16:30', 'Vinyasa Flow'],
      ['17:00 – 18:00', 'Restorative Yoga'],
    ],
  },
  {
    day: 'Saturday',
    rows: [
      ['07:00 – 08:00', 'Beginner Yoga'],
      ['09:00 – 10:00', 'Power Prana'],
      ['15:30 – 16:30', 'Yin Energy'],
      ['17:00 – 18:00', 'Power Yoga'],
    ],
  },
];

export const PILLARS = [
  { t: 'Authentic practice', d: 'Rooted in traditional yoga philosophy, guided by certified, caring instructors.' },
  { t: 'Personal approach', d: 'Small classes and private sessions matched to your intention and energy.' },
  { t: 'Healing & growth', d: 'Yoga, meditation and healing therapies that restore balance within.' },
  { t: 'Peaceful setting', d: 'A calm Sayan shala surrounded by jungle, made for mindful practice.' },
];

export type ClassStyle = { name: string; time?: string; img: string; d: string };
export type ClassPage = {
  slug: string;
  title: string;
  intro: string;
  from: string;
  was: string;
  unit: string;
  cover: string;
  photos: string[];
  prices: [string, string][];
  styles: ClassStyle[];
  include: string[];
  exclude: string[];
  bring: string[];
  terms: string[];
  /** Schedule facts shown beside the terms. */
  when: [string, string][];
};

const S = {
  hatha: 'Breath, meditation and asana to balance sun and moon energy.',
  vinyasa: 'Breath-led movement that flows pose to pose like a moving meditation.',
  restorative: 'Long, prop-supported poses that let the nervous system rest and digest.',
  chakra: 'Breathwork, mantra and gentle asana to align the body’s energy centres.',
  yin: 'Slow, held postures that open fascia, joints and a busy mind.',
  prana: 'Conscious breath control to raise vital energy and calm the system.',
  beginner: 'Foundational poses, breathing and alignment. No experience needed.',
  power: 'Dynamic, strength-building flow with a cardio edge.',
  sound: 'Bowls, gongs and tuning forks guide you into deep relaxation.',
  nidra: '“Yogic sleep”: a guided body scan into non-sleep deep rest.',
};

export const CLASSES: ClassPage[] = [
  {
    slug: 'regular',
    title: 'Regular classes',
    intro: 'Small group sessions for every level, bringing balance, strength and calm into your week.',
    from: 'IDR 160,000',
    was: 'IDR 180,000',
    unit: 'per class',
    cover: 'i65',
    photos: ['i68', 'i69', 'i70', 'i71'],
    when: [
      ['Tuesday', '07:00 · 09:00 · 15:30 · 17:00'],
      ['Saturday', '07:00 · 09:00 · 15:30 · 17:00'],
      ['Each class', '60 minutes'],
    ],
    prices: [
      ['Single drop-in', 'IDR 160,000'],
      ['3-class card', 'IDR 450,000'],
      ['5-class card', 'IDR 700,000'],
    ],
    styles: [
      { name: 'Classical Hatha', time: 'Tue 07:00', img: 'i66', d: S.hatha },
      { name: 'Chakra Balancing', time: 'Tue 09:00', img: 'i65', d: S.chakra },
      { name: 'Vinyasa Flow', time: 'Tue 15:30', img: 'i67', d: S.vinyasa },
      { name: 'Restorative Yoga', time: 'Tue 17:00', img: 'i88', d: S.restorative },
      { name: 'Beginner Yoga', time: 'Sat 07:00', img: 'i80', d: S.beginner },
      { name: 'Power Prana', time: 'Sat 09:00', img: 'i25', d: S.prana },
      { name: 'Yin Energy', time: 'Sat 15:30', img: 'i75', d: S.yin },
      { name: 'Power Yoga', time: 'Sat 17:00', img: 'i104', d: S.power },
    ],
    include: ['Guided class with an experienced instructor', 'Yoga mats and studio equipment', 'A peaceful space for personal growth'],
    exclude: ['Transport to the studio', 'Meals and drinks'],
    bring: ['Comfortable yoga clothes', 'Water bottle', 'An open mind'],
    terms: ['Subject to schedule and instructor availability', 'Booking in advance is recommended', 'Class cards are non-transferable and non-refundable'],
  },
  {
    slug: 'private',
    title: 'Private classes',
    intro: 'One-to-one or small group sessions shaped around your level, pace and intention.',
    from: 'IDR 400,000',
    was: 'IDR 420,000',
    unit: 'per session',
    cover: 'i74',
    photos: ['i76', 'i77', 'i78', 'i79'],
    when: [
      ['Days', 'Any day, on request'],
      ['Length', '60 or 90 minutes'],
      ['Group', '1 to 15 people'],
    ],
    prices: [
      ['1–2 people, 60 or 90 min', 'IDR 400,000'],
      ['4–6 people, 60 or 90 min', 'IDR 1,200,000'],
      ['10–15 people, 60 or 90 min', 'IDR 2,000,000'],
    ],
    styles: [
      { name: 'Classical Hatha', img: 'i72', d: S.hatha },
      { name: 'Vinyasa Flow', img: 'i73', d: S.vinyasa },
      { name: 'Yin Energy', img: 'i75', d: S.yin },
      { name: 'Restorative Yoga', img: 'i88', d: S.restorative },
      { name: 'Chakra Balancing', img: 'i74', d: S.chakra },
      { name: 'Power Prana', img: 'i25', d: S.prana },
      { name: 'Beginner Yoga', img: 'i80', d: S.beginner },
      { name: 'Power Yoga', img: 'i104', d: S.power },
      { name: 'Sound Healing', img: 'i96', d: S.sound },
      { name: 'Yoga Nidra', img: 'i102', d: S.nidra },
    ],
    include: ['Certified instructor, one-to-one attention', 'Mat and all equipment', 'Personal adjustments'],
    exclude: ['Transport to and from the studio', 'Meals and drinks'],
    bring: ['Comfortable yoga clothes', 'Water bottle', 'Towel'],
    terms: ['Book at least 1 day ahead', 'Full payment or deposit confirms the booking', 'Non-refundable within 24 hours of class'],
  },
];

export type Pkg = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  from: string;
  duration?: string;
  cover: string;
  photos: string[];
  highlights: string[];
  itinerary?: [string, string][];
  prices: [string, string, string?][];
  include: string[];
  exclude: string[];
  note?: string;
};

export const PACKAGES: Pkg[] = [
  {
    slug: 'ubud-morning-yoga-wellness',
    title: 'Ubud Morning Yoga & Wellness Experience',
    short: 'Yoga, a healthy breakfast, coffee culture and the Tegalalang rice terraces.',
    intro: 'A private Ubud morning: yoga, fresh juice and breakfast, a coffee plantation and the Tegalalang rice terraces.',
    from: 'IDR 990,000',
    duration: 'About 6 hours',
    cover: 'i80',
    photos: ['i106', 'i107', 'i108', 'i109', 'i110'],
    highlights: ['75-min Gentle or Vinyasa yoga', 'Fresh juice & healthy breakfast', 'Local coffee plantation', 'Tegalalang Rice Terrace', 'Private transport & guide'],
    itinerary: [
      ['06:15', 'Hotel pick-up'],
      ['07:00', 'Gentle / Vinyasa yoga'],
      ['08:15', 'Fresh healthy juice'],
      ['08:30', 'Healthy breakfast'],
      ['09:15', 'Coffee plantation visit'],
      ['10:15', 'Tegalalang Rice Terrace'],
      ['11:30', 'Return to hotel'],
    ],
    prices: [['1 person', 'IDR 1,815,000', 'USD 110'], ['2 people', 'IDR 1,320,000', 'USD 80'], ['3 people', 'IDR 1,155,000', 'USD 70'], ['4 people', 'IDR 1,075,000', 'USD 65'], ['5+ people', 'IDR 990,000', 'USD 60']],
    include: ['75-min yoga session', 'Fresh juice & breakfast', 'Private transport', 'Hotel pick-up & drop-off', 'Entrance fees', 'English-speaking guide', 'Bottled water'],
    exclude: ['Bali Swing (optional, pay on site)', 'Personal expenses'],
    note: 'Pick-up in Ubud and nearby areas. Prices per person.',
  },
  {
    slug: 'healing-purification-journey',
    title: 'Sankalpa Healing & Purification Journey',
    short: 'Yoga, sound healing, a Balinese ritual and water purification in one day.',
    intro: 'A private full day of gentle yoga, breathwork, sound healing, a Balinese wellness ritual and a traditional water purification.',
    from: 'IDR 1,900,000',
    duration: '7–8 hours',
    cover: 'i96',
    photos: ['i97', 'i98', 'i99', 'i100', 'i101', 'i102', 'i103', 'i104'],
    highlights: ['75-min morning gentle yoga', 'Breathwork & meditation', 'Sound healing', 'Balinese wellness ritual', 'Water purification ceremony', 'Healthy Balinese lunch'],
    itinerary: [
      ['08:00', 'Hotel pick-up'],
      ['09:00', 'Morning gentle yoga'],
      ['10:15', 'Breathwork & meditation'],
      ['10:45', 'Sound healing'],
      ['11:30', 'Balinese relaxation ritual'],
      ['12:30', 'Healthy Balinese lunch'],
      ['13:30', 'Water purification ceremony'],
      ['15:00', 'Coffee plantation'],
      ['16:00', 'Hotel drop-off'],
    ],
    prices: [['1 person', 'IDR 2,970,000', 'USD 180'], ['2 people', 'IDR 2,395,000', 'USD 145'], ['3 people', 'IDR 2,230,000', 'USD 135'], ['4 people', 'IDR 2,065,000', 'USD 125'], ['5+ people', 'IDR 1,900,000', 'USD 115']],
    include: ['Yoga, breathwork & meditation', 'Sound healing', 'Balinese wellness ritual', 'Purification ceremony', 'Lunch & coffee experience', 'Private transport & guide', 'Entrance fees & water'],
    exclude: ['Personal expenses', 'Activities not listed'],
    note: 'Modest clothing is recommended for the ceremony. Prices per person.',
  },
  {
    slug: 'mount-batur-sunrise-jeep-yoga',
    title: 'Mount Batur Sunrise Jeep & Yoga Experience',
    short: 'A private sunrise jeep ride, black lava fields and restorative yoga.',
    intro: 'Watch sunrise over Mount Batur by private jeep, explore the black lava, then slow down with gentle, restorative yoga.',
    from: 'IDR 1,875,000',
    duration: '7–8 hours',
    cover: 'i86',
    photos: ['i87', 'i88', 'i89', 'i90', 'i91', 'i92', 'i93', 'i94'],
    highlights: ['Private sunrise jeep', 'Black lava exploration', 'Breakfast', 'Gentle & restorative yoga', 'Coffee plantation', 'Quiet time'],
    itinerary: [
      ['03:00', 'Pick-up in Ubud (02:00 south Bali)'],
      ['05:00', 'Private jeep sunrise'],
      ['07:00', 'Viewpoint & black lava'],
      ['07:30', 'Breakfast'],
      ['09:00', 'Gentle & restorative yoga'],
      ['10:15', 'Coffee plantation'],
      ['11:00', 'Relaxation & quiet time'],
      ['12:00', 'Hotel drop-off'],
    ],
    prices: [['1 person', 'IDR 3,050,000', 'USD 170'], ['2 people', 'IDR 2,450,000', 'USD 135'], ['3 people', 'IDR 2,250,000', 'USD 125'], ['4 people', 'IDR 2,050,000', 'USD 115'], ['5+ people', 'IDR 1,875,000', 'USD 105']],
    include: ['Early pick-up & drop-off', 'Private jeep experience', 'Sunrise & black lava', 'Breakfast', 'Yoga session', 'Coffee plantation', 'Guide, entrance & activity fees'],
    exclude: ['Personal expenses', 'Activities not listed'],
    note: 'Bring a warm layer for the early morning. Prices per person.',
  },
  {
    slug: 'ubud-yoga-waterfall-healing',
    title: 'Ubud Yoga, Waterfall & Healing Experience',
    short: 'Yoga, a waterfall walk, a Balinese massage and coffee culture.',
    intro: 'A full day in Ubud: yoga and breakfast, a waterfall and nature walk, lunch, a 60-minute Balinese massage and a coffee plantation.',
    from: 'IDR 1,175,000',
    duration: '8–9 hours',
    cover: 'i81',
    photos: ['i82', 'i83', 'i84', 'i85'],
    highlights: ['75-min Gentle or Vinyasa yoga', 'Juice & healthy breakfast', 'Waterfall & nature walk', 'Healthy Balinese lunch', '60-min Balinese massage', 'Coffee plantation'],
    itinerary: [
      ['06:15', 'Hotel pick-up'],
      ['07:00', 'Gentle / Vinyasa yoga'],
      ['08:15', 'Juice & breakfast'],
      ['09:30', 'Waterfall visit'],
      ['11:00', 'Nature walk & local experience'],
      ['12:00', 'Healthy Balinese lunch'],
      ['13:00', 'Balinese massage'],
      ['14:00', 'Coffee plantation'],
      ['15:00', 'Hotel drop-off'],
    ],
    prices: [['1 person', 'IDR 1,700,000', 'USD 95'], ['2 people', 'IDR 1,525,000', 'USD 85'], ['3 people', 'IDR 1,350,000', 'USD 75'], ['4 people', 'IDR 1,350,000', 'USD 75'], ['5+ people', 'IDR 1,175,000', 'USD 65']],
    include: ['Yoga session', 'Juice, breakfast & lunch', 'Waterfall entrance', 'Nature walk', '60-min massage', 'Coffee experience', 'Private transport & guide'],
    exclude: ['Personal expenses', 'Activities not listed'],
    note: 'Share your hotel when booking to confirm pick-up. Prices per person.',
  },
  {
    slug: 'yoga-canang-water-purification',
    title: 'Morning Yoga, Canang & Water Purification',
    short: 'Make Balinese canang offerings and join a melukat purification.',
    intro: 'Morning yoga, the art of making Balinese canang offerings, and a melukat purification ritual at a holy spring.',
    from: 'IDR 992,000',
    cover: 'i9',
    photos: ['i8', 'i7', 'i66'],
    highlights: ['Meditation, breath & body awareness', 'Canang offering making', 'Melukat at a holy spring', 'Local spiritual guidance'],
    prices: [['1 person', 'IDR 1,472,000'], ['2 people', 'IDR 1,088,000'], ['3 people', 'IDR 992,000']],
    include: ['Yoga & meditation session', 'Canang materials', 'Holy spring entry', 'Instructor guidance', 'Transport'],
    exclude: ['Personal expenses', 'Meals not listed', 'Travel insurance'],
    note: 'Bring a sarong and a change of clothes. Prices per person.',
  },
  {
    slug: 'yoga-massage-waterfall',
    title: 'Yoga, Balinese Massage & Waterfall',
    short: 'Morning yoga, a soothing Balinese massage and a waterfall escape.',
    intro: 'Morning yoga, an authentic Balinese massage and time at a scenic waterfall to restore your energy.',
    from: 'IDR 992,000',
    cover: 'i13',
    photos: ['i12', 'i14', 'i67'],
    highlights: ['Guided yoga session', 'Balinese massage', 'Waterfall visit', 'Wellness meets exploration'],
    prices: [['1 person', 'IDR 1,472,000'], ['2 people', 'IDR 1,088,000'], ['3 people', 'IDR 992,000']],
    include: ['Guided yoga', 'Professional massage', 'Waterfall excursion', 'Transport', 'Entry fees'],
    exclude: ['Personal expenses', 'Meals not listed', 'Travel insurance'],
    note: 'Bring swimwear and a towel. Prices per person.',
  },
  {
    slug: 'yoga-penglipuran-village',
    title: 'Yoga & Penglipuran Village Tour',
    short: 'Morning yoga and a guided walk through a preserved Balinese village.',
    intro: 'A refreshing morning yoga session followed by a guided tour of Penglipuran, famed for its traditional architecture.',
    from: 'IDR 992,000',
    cover: 'i18',
    photos: ['i16', 'i19', 'i65'],
    highlights: ['Morning yoga session', 'Penglipuran Village tour', 'Meet local artisans', 'Wellness & culture'],
    prices: [['1 person', 'IDR 1,472,000'], ['2 people', 'IDR 1,088,000'], ['3 people', 'IDR 992,000']],
    include: ['Guided morning yoga', 'Village cultural tour', 'Transport', 'Entry fees'],
    exclude: ['Personal expenses', 'Meals not listed', 'Travel insurance'],
    note: 'Bring a hat and water bottle. Prices per person.',
  },
];

export const FAQ = [
  { q: 'Where is Sankalpa Yoga Ubud?', a: 'In Gg. Sayang, Sayan, Ubud: a peaceful area surrounded by nature, a short ride from central Ubud.' },
  { q: 'Which yoga classes do you offer?', a: 'Classical Hatha, Vinyasa Flow, Chakra Balancing, Yin Energy, Power Yoga and Yoga Nidra, as group classes or private sessions.' },
  { q: 'Can beginners join?', a: 'Absolutely. Our Beginner Yoga class teaches foundational poses, breathing and alignment in a safe, welcoming space.' },
  { q: 'Do you offer private or healing sessions?', a: 'Yes: private yoga plus Sound Healing, Kundalini Therapy, Yoga Nidra, Deksa Healing and Women Circle.' },
  { q: 'How do I book?', a: 'Message us on WhatsApp at +62 812-3647-6480. Booking ahead secures your preferred time and instructor.' },
  { q: 'What do classes cost?', a: 'A drop-in class is IDR 160,000, with 3- and 5-class cards and private sessions from IDR 400,000.' },
];

export type Article = {
  slug: string;
  title: string;
  date: string;
  img: string;
  img2: string;
  excerpt: string;
  lead: string;
  points: { h: string; p: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'the-meaning-of-sankalpa',
    title: 'The Meaning of Sankalpa: How Intention Shapes Your Practice',
    date: '28 Oct 2025',
    img: 'i57',
    img2: 'i74',
    excerpt: 'Sankalpa is a heartfelt intention that aligns mind, body and spirit with your inner truth.',
    lead: 'Sankalpa is a Sanskrit word for a heartfelt intention or vow. It is not about external achievement, but about aligning mind, body and spirit with your inner truth.',
    points: [
      { h: 'The true meaning', p: '“San” is connection with higher truth, “Kalpa” a vow. Together: a sacred intention born from the deepest part of you.' },
      { h: 'Resolution vs. Sankalpa', p: 'A resolution comes from lack. A Sankalpa comes from acceptance: “I am strong, balanced and grounded.”' },
      { h: 'Intention in practice', p: 'Setting a clear intention before class turns movement into a mindful ritual, meditation in motion.' },
      { h: 'Create your own', p: 'Find stillness, listen within, use the present tense, keep it to one sentence and repeat it daily.' },
      { h: 'In Yoga Nidra', p: 'In deep relaxation the subconscious is receptive, so your Sankalpa is planted like a seed in fertile soil.' },
      { h: 'Beyond the mat', p: 'Your Sankalpa becomes a compass, helping you respond with mindfulness rather than reaction.' },
    ],
  },
  {
    slug: 'benefits-of-yoga-in-ubud',
    title: '5 Benefits of Practicing Yoga in Ubud’s Natural Serenity',
    date: '27 Oct 2025',
    img: 'i55',
    img2: 'i66',
    excerpt: 'Among rice fields, rivers and jungle, Ubud turns every practice into total connection.',
    lead: 'Hidden among rice fields, flowing rivers and lush trees, Ubud is a sanctuary for the soul, and nature here becomes part of the practice itself.',
    points: [
      { h: 'Connection with nature', p: 'Water, bamboo and birdsong replace daily noise. Every breath feels richer; every pose more grounded.' },
      { h: 'Stress relief & clarity', p: 'Nature and conscious breathing switch on “rest and restore”, calming racing thoughts.' },
      { h: 'Energy & vitality', p: 'Moving with breath in Ubud’s strong spiritual energy lets prana flow freely: energised yet centred.' },
      { h: 'Community', p: 'Intimate classes connect travellers, locals and teachers on a shared, kind journey.' },
      { h: 'Self-discovery', p: 'Ubud’s calm rhythm invites you to slow down and uncover a renewed sense of purpose.' },
    ],
  },
  {
    slug: 'sound-healing-in-bali',
    title: 'Sound Healing in Bali: A Journey to Inner Balance',
    date: '27 Oct 2025',
    img: 'i56',
    img2: 'i63',
    excerpt: 'Gongs, singing bowls and mantra realign energy and dissolve tension.',
    lead: 'Sound healing is one of the oldest ways to restore balance. Through gongs, singing bowls and mantra, energy realigns and tension dissolves.',
    points: [
      { h: 'What it is', p: 'Vibrational therapy: bowls, chimes and gongs bring brain waves into the calm alpha and theta states.' },
      { h: 'The science', p: 'Sound is felt as well as heard. Its micro-vibrations ease anxiety and lower heart rate.' },
      { h: 'The session', p: 'Breathwork, then a sound journey with bowls played around the body, ending with gentle grounding.' },
      { h: 'Benefits', p: 'Less stress, deeper sleep, emotional balance, freer energy flow and deeper meditation.' },
      { h: 'With your Sankalpa', p: 'Each session begins with a silent intention, which the sound helps anchor within you.' },
    ],
  },
];

/** Real photos of the Sayan shala only, each with its own description. */
export const GALLERY: { img: string; alt: string }[] = [
  { img: 'i68', alt: 'Group class under the shala roof' },
  { img: 'i65', alt: 'Seated twists on the wooden floor' },
  { img: 'i72', alt: 'Cobra pose beside the open windows' },
  { img: 'i66', alt: 'Pigeon pose in the morning sun' },
  { img: 'i69', alt: 'Students in pigeon pose under the roof' },
  { img: 'i67', alt: 'Three-legged dog with jungle views' },
  { img: 'i73', alt: 'Teacher guiding a triangle pose' },
  { img: 'i74', alt: 'Quiet meditation in the shala' },
  { img: 'i70', alt: 'Morning practice beneath the lanterns' },
  { img: 'i80', alt: 'Full class seen from the shala entrance' },
  { img: 'i75', alt: 'Supported forward fold with a block' },
  { img: 'i81', alt: 'Core work in a small group' },
  { img: 'i71', alt: 'Seated class in the open-air studio' },
  { img: 'i96', alt: 'Sound healing with singing bowls' },
  { img: 'i76', alt: 'Restorative rest on a bolster' },
  { img: 'i98', alt: 'Flower foot bath ritual' },
  { img: 'i77', alt: 'Standing balance under the lanterns' },
  { img: 'i25', alt: 'Low lunges facing the jungle' },
  { img: 'i78', alt: 'Seated meditation by the windows' },
  { img: 'i79', alt: 'Floor stretch in the afternoon light' },
  { img: 'i102', alt: 'Three students in seated meditation' },
  { img: 'i88', alt: 'Reclined stretches for the whole group' },
  { img: 'i104', alt: 'Balancing poses on colourful mats' },
];
