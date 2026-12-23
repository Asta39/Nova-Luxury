export const events = [
  ['wedding', 'Wedding', 'a wedding'],
  ['traditional', 'Traditional ceremony', 'a traditional ceremony'],
  ['corporate', 'Corporate event', 'a corporate event'],
  ['celebration', 'Birthday or celebration', 'a celebration'],
  ['tents', 'Tents and decor only', 'tents and decor'],
  ['other', 'Something else', 'something else'],
];
export const guests = ['up to 50', '50 to 100', '100 to 200', '200 to 500', 'more than 500'];
export const budgets = ['$1,000 to $2,500', '$2,500 to $5,000', '$5,000 to $10,000', '$10,000 to $25,000', 'Over $25,000', 'I’d rather discuss it'];

const day = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export function brief(f) {
  const type = events.find(([v]) => v === f.event)?.[1];
  return [
    `Hello Nova, I’m ${f.name.trim() ? `${f.name.trim()}.` : '…'}`,
    '',
    `Event: ${type || '…'}`,
    `Date: ${f.date ? day(f.date) : 'Not decided yet'}`,
    f.guests && `Guests: ${f.guests}`,
    f.place.trim() && `Place: ${f.place.trim()}`,
    f.budget && `Budget: ${f.budget}`,
    f.email.trim() && `Email: ${f.email.trim()}`,
    f.notes.trim() && `\n${f.notes.trim()}`,
  ].filter((x, i) => i === 1 || x).join('\n');
}
