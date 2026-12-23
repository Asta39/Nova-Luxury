// Facts about the business live here, once. Change them here and every page follows.
export const site = {
  name: 'Nova Luxury Events',
  url: import.meta.env.VITE_SITE_URL || 'https://novaluxuryeventske.com',
  phone: '+254 703 334359',
  whatsapp: '254703334359',
  email: 'info@novaluxuryeventske.com',
  area: 'Garden Estate, Nairobi',
  map: 'https://www.google.com/maps/search/?api=1&query=-1.2299560317794829,36.864651643044745',
  geo: [-1.2299560317794829, 36.864651643044745],
  hours: [
    ['Monday to Friday', '8:00 am to 5:00 pm'],
    ['Saturday', '9:00 am to 4:00 pm'],
    ['Sunday', 'By appointment'],
  ],
  social: [
    ['Instagram', 'https://www.instagram.com/novaluxuryeventske/'],
    ['TikTok', 'https://www.tiktok.com/@novaluxuryevents'],
    ['Facebook', 'https://facebook.com/novaluxuryevents'],
    ['LinkedIn', 'https://linkedin.com/company/novaluxuryevents'],
  ],
  analytics: 'G-6BK6W50113',
};

// Numbers appear on the About page only when filled in. The old site gave
// conflicting figures, so these stay empty until Nova confirms them.
// Example: [['480+', 'events delivered'], ['2020', 'founded']]
export const figures = [];

export const nav = [
  ['Weddings', '/weddings'],
  ['Corporate', '/corporate-events'],
  ['Celebrations', '/celebrations'],
  ['Tents & decor', '/tents-and-decor'],
  ['Our work', '/work'],
  ['Journal', '/journal'],
  ['About', '/about'],
];

export const quotes = [
  { text: 'You understood our vision and went above and beyond to ensure that our day was nothing short of perfect.', who: 'Mac & Mwende', what: 'Traditional wedding' },
  { text: 'Your hard work, professionalism and friendly teamwork enabled us to shine all week. Tumeshukuru sana.', who: 'IUCN East Africa', what: 'Africa Conservation Forum 2024' },
  { text: 'Thank you again for your attention to detail, support through the day and for being part of such a beautiful day for us both.', who: 'Alleytia', what: 'Wedding' },
  { text: 'We really appreciate your service delivery, as well as the thoughtful gift, which we’ll hang on our walls forever.', who: 'Emmanuel & Mwende', what: 'Destination wedding' },
];

export const steps = [
  ['talk', 'We talk', 'A free consultation by phone, on WhatsApp or at our Garden Estate office. You tell us the date, the people and the feeling you’re after.'],
  ['paper', 'We draw it', 'You get a concept with colours, layout and a timeline. For larger rooms we can build a 3D render, so you can walk through before you commit.'],
  ['people', 'We line everyone up', 'Venue, tents, flowers, caterers, sound, photographers. One team chases all of them, so you don’t have to.'],
  ['calendar', 'We build it and run it', 'Our crew sets up, stays through the day and handles whatever comes up.'],
  ['tea', 'We meet once more', 'After the event we sit down with you, go over how it went and close everything off.'],
];
