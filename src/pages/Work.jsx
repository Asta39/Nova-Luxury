import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Img, Loop, PhotoRow } from '../components/ui';
import { whys } from '../content/guides';
import { kinds, work } from '../content/work';
import { services } from '../content/services';
import Insta from '../components/Insta';
import { useDarkSections } from '../theme';
import { Guide } from '../components/Guide';
import { Close, WorkCard } from './Home';

export function Work() {
  const [k, setK] = useState('All');
  useDarkSections();
  const list = work.filter((w) => k === 'All' || w.kind === k);
  return (
    <>
      <section className="p-top wrap"><h1>Real events. No stock pictures.</h1><p className="lead">Every photo here is from an event we set up. Open one to see how the room came together, and why it was done that way.</p>
        <div className="chips" role="group" aria-label="Filter by type">{['All', ...kinds].map((x) => <button type="button" key={x} aria-pressed={x === k} onClick={() => setK(x)}>{x}</button>)}</div>
      </section>
      <section className="grid g2 wrap" aria-live="polite">
        {list.map((w) => (
          <Link to={`/work/${w.slug}`} className="card" key={w.slug}><Img name={w.cover} alt="" sizes="(max-width: 700px) 100vw, 46vw" /><h2>{w.title}</h2><p>{w.meta}</p></Link>
        ))}
      </section>
      <Insta />
      <Close />
    </>
  );
}

export function Project({ w }) {
  const i = work.indexOf(w);
  const next = [work[(i + 1) % work.length], work[(i + 2) % work.length]];
  const s = services.find((x) => x.nav === w.kind);
  const [, pair, rest] = w.meta.match(/^(\w & \w)(?:, )?(.*)$/) || [null, '', w.meta];
  return (
    <>
      <section className="p-top pr wrap">
        <p className="crumb"><Link to="/work">Our work</Link> / <Link to={s.path}>{w.kind}</Link></p>
        <h1>{w.title}</h1><p className="meta">{pair && <span className="script">{pair}</span>}{rest && <span>{rest}</span>}</p>
      </section>
      <div className="wrap"><div className="media">{w.video ? <Loop name={w.video} poster={w.poster} eager /> : <Img name={w.cover} eager />}</div></div>
      <section className="pr-text wrap"><p className="lead">{w.intro}</p><ul>{w.details.map((d) => <li key={d}>{d}</li>)}</ul></section>
      <section className="rows wrap">{w.rows.filter((r) => w.video || r[0] !== w.cover || r.length > 1).map((r) => <PhotoRow key={r.join()} names={r} />)}
        {w.credit && <p className="credit">{w.credit}</p>}</section>
      <Guide title="Why it works." articles={[{ h: 'What we’d borrow for yours', p: whys[w.slug] }]} />
      <section className="more wrap"><h2>More work.</h2><div className="grid g2">{next.map((n) => <WorkCard key={n.slug} slug={n.slug} sizes="(max-width: 700px) 100vw, 46vw" />)}</div></section>
      <Close event={s.event} title="Planning something like this?" />
    </>
  );
}
