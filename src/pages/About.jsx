import Icon from '../components/Icon';
import { Cta, Img } from '../components/ui';
import { figures, site } from '../content/site';
import { Guide } from '../components/Guide';
import { Clients, Close, Quotes, Steps } from './Home';

const beliefs = [
  ['family', 'Tradition leads', 'For cultural ceremonies we ask the elders first. The drapes come second.'],
  ['paper', 'Say it plainly', 'You’ll know what’s included, what it costs and who’s doing it. If an idea won’t work on your site, we’ll tell you early.'],
  ['clock', 'The crew stays', 'The people who set up are the people who stay through the day.'],
];
const visit = [
  ['car', 'Free parking', 'For every client consultation.'],
  ['tea', 'Something to drink', 'A comfortable place to sit, with refreshments.'],
  ['wifi', 'Room to present', 'Fast internet and a screen for your plans.'],
];
const notes = [
  { h: 'Where we started', p: ['Weddings taught us the job. A wedding has every problem an event can have, plus two families watching.', 'It taught us to listen before drawing, to have a rain plan, and to keep the couple’s phones out of their hands on the day. When organisations began asking us to set up their conferences and launches, we worked the same way. A delegate and an aunt want similar things: a good seat, to hear what’s being said, and lunch on time.'], photos: ['arbour-roses', 'petal-line'] },
  { h: 'Custom comes first', p: ['Kenya has more than forty communities, and no two do a ceremony alike. We’ve no business telling a family how theirs should go.', 'So we ask. Who speaks first, where the elders sit, what has to be carried in and by whom, what mustn’t be photographed. The same goes for faith: Christian, Muslim, Hindu or traditional, we meet whoever is leading it and set the space around what they need.'], photos: ['garden-under-canopy'] },
  { h: 'What we build with', p: ['We bring the tents, drapes, tables and lights, and work with florists, caterers, sound crews and photographers for the rest.', 'For larger rooms we model the space in 3D first. It’s easier to move a stage on a screen than on the morning of the event.'], photos: ['render-still'] },
];
export default function About() {
  return (
    <>
      <section className="p-top wrap"><h1>We like the part before anyone arrives.</h1></section>
      <div className="wrap"><div className="media"><Img name="tent12" eager /></div></div>
      <section className="story wrap">
        <p>The chairs are straight, the flowers are in water and the field looks like it was always meant to be this. That quiet half hour is why we do the work.</p>
        <div><p>Nova Luxury Events is a Nairobi team of planners, designers and builders. We started with weddings. Today we also set up national conferences, launches, birthdays and family ceremonies around the country.</p>
          <p>We work to international standards and with Kenyan customs, and we don’t see those as two different jobs.</p>
          {figures.length > 0 && <ul className="figures">{figures.map(([n, t]) => <li key={t}><b>{n}</b>{t}</li>)}</ul>}</div>
      </section>
      <section className="facts wrap"><h2>Nova in short.</h2><dl>
        <div><dt>What we do</dt><dd>Event planning, decor and tent hire</dd></div><div><dt>Kinds of event</dt><dd>Weddings, ruracio, conferences, launches, birthdays</dd></div>
        <div><dt>Based in</dt><dd>{site.area}</dd></div><div><dt>We work</dt><dd>Across Kenya</dd></div><div><dt>Worked with</dt><dd>IUCN, Ministry of Tourism &amp; Wildlife</dd></div><div><dt>First consultation</dt><dd>Free</dd></div></dl></section>
      <Guide title="The longer version." articles={notes} />
      <Steps title="How we work." items={beliefs} />
      <Quotes />
      <Clients />
      <Steps title="Come and see us." items={visit} />
      <section className="visit wrap"><p>{site.area}</p><dl className="hours">{site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl><Cta href={site.map} kind="quiet">Open in Google Maps</Cta></section>
      <Close />
    </>
  );
}
