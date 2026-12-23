import { useEffect, useRef } from 'react';
import { site } from '../content/site';
import { Img, ratio, reduced } from './ui';

const url = site.social.find(([t]) => t === 'Instagram')[1];
const handle = `@${new URL(url).pathname.replace(/\//g, '')}`;
// Nova's own photos, drifting in opposite directions as the page scrolls. Not a live feed.
const rows = [['tent6', 'arbour-roses', 'seats11', 'stage9', 'tent1', 'stage12', 'savannah-chairs'], ['seats3', 'tent12', 'stage8', 'green-napkins', 'tent7', 'stage10', 'stage6']];

export default function Insta() {
  const box = useRef(null);
  useEffect(() => {
    if (reduced()) return undefined;
    const el = box.current; let raf = 0;
    const draw = () => { raf = 0; const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > window.innerHeight) return; el.style.setProperty('--go', ((window.innerHeight - b.top) / (window.innerHeight + b.height) - 0.5).toFixed(4)); };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    draw(); window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return (
    <section className="insta" ref={box} data-dark aria-label="Instagram">
      <div className="insta-row" aria-hidden="true">{rows[0].map((n) => <div key={n} style={{ '--r': ratio(n) }}><Img name={n} alt="" sizes="(max-width: 700px) 60vw, 30vw" /></div>)}</div>
      <a className="insta-link" href={url} target="_blank" rel="noopener">
        <span className="insta-say">The rest is on Instagram.</span>
        <strong>{handle}</strong>
        <span className="insta-go">See what we’re building this week<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></span>
      </a>
      <div className="insta-row back" aria-hidden="true">{rows[1].map((n) => <div key={n} style={{ '--r': ratio(n) }}><Img name={n} alt="" sizes="(max-width: 700px) 60vw, 30vw" /></div>)}</div>
    </section>
  );
}
