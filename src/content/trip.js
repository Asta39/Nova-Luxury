// "From arrival to departure": what Nova arranges for guests who fly in.
// x is where each stop sits along the drawing in components/Trip.jsx.
export const stops = [
  { id: 'Arrival', x: 330, title: 'We meet them at the airport.', text: 'Someone is at arrivals to welcome your guests, with a car waiting. The first hour in Kenya sets the tone, so nobody spends it looking for a taxi.' },
  { id: 'Stay', x: 960, title: 'Their room is ready.', text: 'We book hotels or private residences to suit your standards and your budget, close enough to the venue that mornings stay calm.' },
  { id: 'Security', x: 1580, title: 'They’re looked after, quietly.', text: 'Professional, discreet security for the whole stay and at the event itself. Guests should feel it’s easy, not that it’s guarded.' },
  { id: 'The event', x: 2240, title: 'The reason they came.', text: 'Venue, stage, decor, sound and the running of the day, all handled by the same team that met them at the airport.' },
  { id: 'Safari', x: 2960, title: 'Then out to the Mara.', text: 'When the work is done, a guided safari in the Maasai Mara. For many visitors it’s the part they’ll talk about at home.' },
  { id: 'Coast', x: 3650, title: 'Or a few days by the sea.', text: 'White sand, warm water and nothing on the agenda. A good place for a team to unwind together before the flight.' },
  { id: 'Nairobi', x: 4300, title: 'One night in the city.', text: 'For guests who’d rather stay in town, an evening at some of Nairobi’s best clubs and lounges, planned, with a ride home.', night: true },
  { id: 'Departure', x: 4960, title: 'And safely home.', text: 'A car to the airport, in good time. You get one team, one plan and one number to call, from the first landing to the last take-off.' },
];
