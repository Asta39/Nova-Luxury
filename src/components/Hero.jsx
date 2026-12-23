import { useEffect, useRef, useState } from 'react';
import { Cta, Img, Loop, reduced } from './ui';

const scenes = [
  [null, 'It starts as a field.'],
  ['tent-aerial', 'Then a roof goes up.', 'White marquee seen from above, standing alone in a clearing between trees'],
  ['reception-wide', 'Drape, floor, flowers.', 'Inside the marquee: draped white ceiling, wooden chairs and flower centrepieces on grass'],
  ['green-napkins', 'Every place is set.', 'Round table with green napkins tied on woven mats'],
  ['tent1', 'And the lights come on.', 'Marquee at night, its frame drawn in fairy lights'],
];
const cover = 'max(100vw, 178vh)'; // the photos fill the screen, so on tall screens they are wider than it
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (t) => t * t * (3 - 2 * t);

// One frame. Scrolling opens it to the full screen, then the event builds inside it.
export default function Hero() {
  const root = useRef(null);
  const [rest, setRest] = useState(false); // the later scenes wait for the first picture
  useEffect(() => {
    const go = () => setRest(true); const first = root.current.querySelector('.loop img');
    if (first.complete) { go(); return undefined; }
    first.addEventListener('load', go, { once: true }); first.addEventListener('error', go, { once: true });
    return () => { first.removeEventListener('load', go); first.removeEventListener('error', go); };
  }, []);
  useEffect(() => {
    const el = root.current;
    if (reduced()) { el.classList.add('still'); return undefined; }
    const pics = [...el.querySelectorAll('.shot')]; const lines = [...el.querySelectorAll('.cap')]; const bars = [...el.querySelectorAll('.ticks i')];
    let raf = 0;
    const draw = () => {
      raf = 0;
      const y = clamp(-el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight));
      el.style.setProperty('--open', ease(clamp(y / 0.16)).toFixed(4));
      el.style.setProperty('--shut', ease(clamp((y - 0.94) / 0.06)).toFixed(4));
      const t = clamp((y - 0.16) / 0.8) * scenes.length;
      pics.forEach((p, i) => {
        const on = i === 0 ? 1 : ease(clamp((t - i) / 0.35 + 0.5));
        p.style.opacity = on.toFixed(3); p.style.visibility = on ? 'visible' : 'hidden';
        p.style.setProperty('--z', (1.08 - 0.08 * clamp((t - i + 0.2) / 1.2)).toFixed(4));
      });
      lines.forEach((l, i) => {
        const into = i === 0 ? clamp((y - 0.1) / 0.05) : clamp((t - i - 0.02) / 0.2);
        const out = i === lines.length - 1 ? 0 : clamp((t - i - 0.8) / 0.16);
        l.style.opacity = (into * (1 - out)).toFixed(3); l.style.transform = `translateY(${((1 - ease(into)) * 24 - out * 16).toFixed(1)}px)`;
      });
      bars.forEach((b, i) => b.style.setProperty('--f', clamp(t - i).toFixed(3)));
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return (
    <section className="hero" ref={root}>
      <div className="hero-pin">
        <div className="hero-copy wrap">
          <h1>We build the day you <span><em>imagined</em>.</span></h1>
          <div>
            <p>From Nairobi, Nova plans, builds and runs weddings, conferences and celebrations across Kenya.</p>
            <div className="btns"><Cta to="/contact">Plan an event</Cta><Cta to="/work" kind="text">See our work</Cta></div>
          </div>
        </div>
        <div className="frame">
          {scenes.map(([img, line, alt]) => (
            <figure className="shot" key={line}>
              {img ? rest && <Img later name={img} alt={alt} sizes={cover} tall={img !== 'tent1'} /> : <Loop name="field" tall="field-tall" poster="field-aerial" sizes={cover} eager alt="Aerial view of a green clearing with rows of white chairs set for a ceremony" />}
              <figcaption className="cap-still">{line}</figcaption>
            </figure>
          ))}
          <div className="caps" aria-hidden="true">{scenes.map(([, line]) => <p className="cap" key={line}>{line}</p>)}</div>
          <div className="ticks" aria-hidden="true">{scenes.map(([, line]) => <i key={line} />)}</div>
        </div>
      </div>
    </section>
  );
}
