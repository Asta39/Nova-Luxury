import { base } from '../base';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Icon from '../components/Icon';
import Starter from '../components/Starter';
import Trip from '../components/Trip';
import { Cta, Img, Loop, ratio } from '../components/ui';
import clients from '../content/clients.json';
import { quotes, steps } from '../content/site';
import { services } from '../content/services';
import { bySlug, work } from '../content/work';
import { useDarkSections } from '../theme';

export function Quotes() {
  const [i, setI] = useState(0);
  return (
    <section className="quotes wrap" id="words" data-dark aria-label="What clients say">
      <Icon name="review" />
      <div className="quote-stack">
        {quotes.map((q, n) => (
          <figure key={q.who} className={n === i ? 'on' : ''} aria-hidden={n !== i}>
            <blockquote>{q.text}</blockquote>
            <figcaption><span className="script">{q.who}</span><span>{q.what}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="dots">
        {quotes.map((q, n) => <button type="button" key={q.who} aria-pressed={n === i} aria-label={`Words from ${q.who}`} onClick={() => setI(n)} />)}
      </div>
    </section>
  );
}

export function WorkCard({ slug, sizes, name }) {
  const w = bySlug(slug);
  return (
    <Link to={`/work/${slug}`} className="card" data-rise>
      <Img name={name || w.cover} alt="" sizes={sizes} />
      <h3>{w.title}</h3><p>{w.meta}</p>
    </Link>
  );
}

export function Close({ event, title = 'What are you planning?' }) {
  return (
    <section className="close"><div className="wrap" data-icon-host>
      <Icon name="invite" /><h2>{title}</h2><Starter event={event} />
      <p className="note-line">The first conversation is free, with no obligation.</p>
    </div></section>
  );
}

export function Steps({ title, items }) {
  return (
    <section className="steps wrap"><h2>{title}</h2>
      <ol className={`n${items.length}`}>{items.map(([icon, t, d]) => <li key={t} data-rise><Icon name={icon} /><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  );
}

export const Clients = () => (
  <section className="clients wrap" aria-label="Clients">
    <h2>We’ve worked with</h2>
    <ul>{clients.map((c) => <li key={c.id}><img src={`${base}/img/clients/${c.id}.webp`} width={c.w} height={c.h} alt={c.name} loading="lazy" /></li>)}</ul>
  </section>
);

function Services() {
  const [on, setOn] = useState(0);
  return (
    <section className="pick wrap" aria-label="Services">
      <h2>One team, start to finish.</h2>
      <div className="pick-in">
        <ul>
          {services.map((s, i) => (
            <li key={s.path} className={i === on ? 'on' : ''} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <Link to={s.path}><Icon name={s.icon} size={56} /><span><strong>{s.nav}</strong><span>{s.line}</span></span></Link>
            </li>
          ))}
        </ul>
        <div className="pick-view" aria-hidden="true">
          {services.map((s, i) => <div key={s.path} className={i === on ? 'on' : ''}><Img name={s.hero} alt="" sizes="(max-width: 900px) 1px, 55vw" /></div>)}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const rail = useRef(null);
  const go = (d) => rail.current.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: 'smooth' });
  return (
    <section className="gallery" aria-label="Our work" data-dark>
      <div className="wrap head"><h2>Built, lit and photographed.</h2>
        <div className="arrows">
          <button type="button" aria-label="Previous events" onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" aria-label="More events" onClick={() => go(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <ul className="rail" ref={rail}>
        {work.map((w) => (
          <li key={w.slug} style={{ '--r': ratio(w.cover) }}><Link to={`/work/${w.slug}`} className="card"><Img name={w.cover} alt="" sizes="(max-width: 700px) 84vw, 900px" /><h3>{w.title}</h3><p>{w.meta}</p></Link></li>
        ))}
      </ul>
      <div className="wrap"><Cta to="/work" kind="text">See all our work</Cta></div>
    </section>
  );
}

export default function Home() {
  useDarkSections();
  return (
    <>
      <Hero />
      <Services />
      <Gallery />
      <section className="render" data-dark><div className="wrap">
        <div className="render-text"><h2>See the room before it exists.</h2>
          <p>For larger events we can model the space in 3D, so you can check the stage, the tables and the sightlines before anything is built.</p></div>
        <div className="render-video"><Loop name="render" small="render-small" poster="render-still" alt="3D render of a ballroom with a lit stage, screens and black-draped tables" sizes="94vw" /></div>
      </div></section>
      <Trip />
      <Quotes />
      <Steps title="How it goes." items={steps} />
      <Clients />
      <Close />
    </>
  );
}
