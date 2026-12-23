import { useEffect, useRef } from 'react';
import { reduced } from './ui';

// Nova's animated icons (Lordicon). Each plays when it scrolls into view and
// again when the link or item around it is hovered or focused.
const files = {
  heart: 'nvsfzbop', building: 'gitajdzc', gift: 'kezeezyg', lamp: 'uyvoksqr', talk: 'jdgfsfzr', paper: 'sjoccsdj',
  people: 'fqbvgezn', calendar: 'uphbloed', tea: 'pwbcwjje', family: 'vqhlecvy', review: 'fozsorqm', clock: 'warimioc',
  car: 'njpauqoc', wifi: 'jezazvlx', globe: 'rpviwvwn', clap: 'rhmbrqqg', phone: 'tftaqjwp', house: 'osuxyevn', invite: 'apmrcxtj', target: 'weqkkuwt', medal: 'vttzorhw',
};
let player;
const load = () => (player ||= new Promise((ok, no) => {
  if (customElements.get('lord-icon')) return ok();
  const s = Object.assign(document.createElement('script'), { src: 'https://cdn.lordicon.com/lordicon.js', async: true, onload: ok, onerror: no });
  document.head.append(s);
}));

export default function Icon({ name, size = 64, dark }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current; const icon = el.firstElementChild; let live = true;
    const play = () => { if (live && !reduced() && icon.isReady) icon.playerInstance.playFromBeginning(); };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); load().catch(() => {}); } }, { rootMargin: '500px' });
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      if (icon.isReady) play(); else icon.addEventListener('ready', () => setTimeout(play, 150), { once: true });
    }, { threshold: 0.9 });
    near.observe(el); seen.observe(el);
    const host = el.closest('a, button, li, [data-icon-host]') || el;
    host.addEventListener('pointerenter', play); host.addEventListener('focusin', play);
    return () => { live = false; near.disconnect(); seen.disconnect(); host.removeEventListener('pointerenter', play); host.removeEventListener('focusin', play); };
  }, [name]);
  return (
    <span className="icon" ref={box} aria-hidden="true" style={{ width: size, height: size }}>
      <lord-icon key={name} src={`https://cdn.lordicon.com/${files[name]}.json`} colors={`primary:${dark ? '#ffffff' : '#1a1a1a'},secondary:#b8860b`} style={{ width: size, height: size }} />
    </span>
  );
}
