import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Img } from '../components/ui';
import { services } from '../content/services';
import { Guide } from '../components/Guide';
import { Close, Steps } from './Home';

const extras = [
  ['lamp', 'Design and flowers', 'Colour, backdrops, centrepieces, arbours and hanging installations.'],
  ['tea', 'Catering', 'Menus and caterers matched to your guests, with dietary needs covered.'],
  ['clap', 'Entertainment', 'Bands, DJs, traditional dancers and MCs, booked and scheduled.'],
  ['wifi', 'Sound, screens and streaming', 'Audio, LED screens, recording and live streaming.'],
  ['car', 'Transport', 'Cars for the couple, coaches for the guests, transfers for VIPs.'],
  ['globe', 'Hosting from abroad', 'Airport pickup, hotels, security, and a safari or coast trip after.'],
];
const ways = [
  { h: 'Full planning', p: ['We take it from the first idea to the last chair on the truck: venue, design, suppliers, budget, guests and the day itself.', 'It suits weddings with more than one ceremony, events with visiting guests, and anyone with a full-time job. You make the decisions, and we do the chasing.'] },
  { h: 'Design and build', p: ['You have a venue and a caterer. You need it to look like something. We design the room, bring the tents, drapes, furniture, flowers and lights, build it and take it away.', 'It suits hotels, churches, homes and gardens, and planners who want a crew behind them.'] },
  { h: 'Hire only', p: ['A marquee, forty tables, a dance floor. Tell us what, where and when, and we’ll quote for delivery, set-up and collection.', 'If you’re not sure how much you need, send us your guest count and a photo of the space. We’ll work it out with you.'] },
];
export default function Services() {
  return (
    <>
      <section className="p-top wrap"><h1>Take the whole thing, or just the part you need.</h1><p className="lead">Some clients hand us a date and a budget. Others have everything except a tent. Both are fine, and you can change your mind halfway.</p></section>
      <section className="grid g2 wrap">
        {services.map((s) => (
          <Link to={s.path} key={s.path} className="card svc"><Img name={s.hero} alt="" sizes="(max-width: 700px) 100vw, 46vw" /><Icon name={s.icon} size={56} /><h2>{s.nav}</h2><p>{s.line}</p></Link>
        ))}
      </section>
      <Guide title="Three ways to work with us." lead="Not sure which? Tell us what’s keeping you up at night and we’ll suggest one." articles={ways} />
      <Steps title="Added to any event." items={extras} />
      <Close />
    </>
  );
}
