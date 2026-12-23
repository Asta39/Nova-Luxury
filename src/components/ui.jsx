import { base } from '../base';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import images from '../generated/images.json';
import { site } from '../content/site';
import { alts } from '../content/alts';

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const ratio = (n) => images[n].w / images[n].h;
// Width a photo is really drawn at, in vw, when it is cropped to fill a box `vw` wide with the given shape.
export const fill = (n, vw, box) => `${Math.ceil(vw * Math.max(1, ratio(n) / box))}vw`;

const set = (n, ext) => images[n].widths.map((w) => `${base}/img/${n}-${w}.${ext} ${w}w`).join(', ');
// tall: phones and tablets held upright get a crop of the middle, so a full-height photo stays sharp.
const upright = '(max-width: 1024px) and (max-aspect-ratio: 3/4) and (prefers-reduced-motion: no-preference)';
export function Img({ name, alt = alts[name], sizes = '100vw', eager, later, tall, className = '', style }) {
  const m = images[name];
  if (!m) throw new Error(`Unknown photo: ${name}`);
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    <picture className={`img ${className}`} style={{ backgroundColor: m.color, ...style }}>
      {tall && ['avif', 'webp'].map((x) => <source key={x} media={upright} type={`image/${x}`} srcSet={`${base}/img/${name}-tall.${x}`} />)}
      <source type="image/avif" srcSet={set(name, 'avif')} sizes={sizes} />
      <img src={`${base}/img/${name}-${mid}.webp`} srcSet={set(name, 'webp')} sizes={sizes} width={m.w} height={m.h} alt={alt}
        loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchpriority: 'high' } : later ? { fetchpriority: 'low' } : {})} />
    </picture>
  );
}

// Silent background loop. Loads only near the viewport, stops off-screen, and can be paused.
// small: a lighter file for phone-width screens.
export function Loop({ name, tall, small, poster, alt, sizes = '100vw', eager, button = true }) {
  const box = useRef(null); const vid = useRef(null);
  const [src, setSrc] = useState(null);
  const [paused, setPaused] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduced() || navigator.connection?.saveData) { setPaused(true); }
    const file = tall && window.matchMedia(upright).matches ? tall : small && window.matchMedia('(max-width: 700px)').matches ? small : name;
    let seen = false;
    // The page and its photos come first; the video starts downloading after them.
    const start = () => setSrc(`${base}/video/${file}.mp4`);
    const io = new IntersectionObserver(([e]) => {
      setOn(e.isIntersecting);
      if (e.isIntersecting && !seen) { seen = true; if (!eager || document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true }); }
    }, { rootMargin: '120px' });
    io.observe(box.current);
    return () => { io.disconnect(); window.removeEventListener('load', start); };
  }, [name, tall, small, eager]);
  useEffect(() => {
    const v = vid.current; if (!v || !src) return;
    if (on && !paused) v.play().catch(() => {}); else v.pause();
  }, [on, paused, src]);
  return (
    <div className="loop" ref={box}>
      <Img name={poster} alt={alt} sizes={sizes} eager={eager} tall={!!tall} />
      <video ref={vid} src={src && !(paused && !vid.current?.currentTime) ? src : undefined} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onPlaying={(e) => e.currentTarget.classList.add('ready')} />
      {button && (
        <button type="button" className="loop-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play video' : 'Pause video'}>
          <svg viewBox="0 0 16 16" aria-hidden="true">{paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}</svg>
        </button>
      )}
    </div>
  );
}

export function Cta({ to, href, children, kind = 'solid', ...rest }) {
  const c = `btn btn-${kind}`;
  return to ? <Link className={c} to={to} {...rest}>{children}</Link> : <a className={c} href={href} {...rest}>{children}</a>;
}

// Photos in a row share one height; each takes width in proportion to its shape.
export function PhotoRow({ names, eager, width = 94 }) {
  const total = names.reduce((s, n) => s + ratio(n), 0);
  return (
    <div className={`row ${total < 1 ? 'row-tall' : ''}`}>
      {names.map((n, i) => (
        <div key={n} data-rise style={{ '--r': ratio(n) }}>
          <Img name={n} eager={eager} sizes={`(max-width: 700px) 100vw, ${Math.round((ratio(n) / total) * width)}vw`} />
        </div>
      ))}
    </div>
  );
}

export function Faqs({ items }) {
  return (
    <div className="faqs">
      {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  );
}
