import { useId, useState } from 'react';
import { Cta } from './ui';

// Rough planning figures in square metres. Nova's crew confirms the real size on site.
const layouts = [['dinner', 'Dinner at round tables', 1.5], ['rows', 'Rows of chairs', 0.9], ['standing', 'Standing', 0.8]];
const extras = [['stage', 'Stage', () => 30], ['dance', 'Dance floor', (g) => Math.max(20, g * 0.35)], ['buffet', 'Buffet', (g) => Math.max(15, g * 0.15)]];
const band = (g) => (g <= 50 ? 'up to 50' : g <= 100 ? '50 to 100' : g <= 200 ? '100 to 200' : '200 to 500');

export default function TentSize() {
  const id = useId();
  const [g, setG] = useState(150);
  const [l, setL] = useState('dinner');
  const [x, setX] = useState(['dance']);
  const area = g * layouts.find(([k]) => k === l)[2] + extras.filter(([k]) => x.includes(k)).reduce((s, [, , f]) => s + f(g), 0);
  const m2 = Math.ceil(area / 10) * 10;
  const side = [10, 15, 20, 25].find((w) => m2 / w <= w * 2.6) || 30;
  return (
    <section className="size wrap"><div className="size-in">
      <h2>How big a tent?</h2>
      <div>
        <label htmlFor={id}>{g} guests</label>
        <input id={id} type="range" min="20" max="500" step="10" value={g} onChange={(e) => setG(+e.target.value)} />
        <fieldset><legend>They’ll be</legend><div className="chips">{layouts.map(([k, t]) => <button type="button" key={k} aria-pressed={k === l} onClick={() => setL(k)}>{t}</button>)}</div></fieldset>
        <fieldset><legend>Leave room for</legend><div className="chips">{extras.map(([k, t]) => <button type="button" key={k} aria-pressed={x.includes(k)} onClick={() => setX(x.includes(k) ? x.filter((v) => v !== k) : [...x, k])}>{t}</button>)}</div></fieldset>
      </div>
      <div>
        <output><b>{m2}<small>m²</small></b><span>Around {side} by {Math.ceil(m2 / side)} metres. It’s a rough guide to start from. We’ll confirm the size when we visit.</span></output>
        <div className="btns" style={{ marginTop: '1.6rem' }}><Cta to={`/contact?event=tents&guests=${encodeURIComponent(band(g))}`}>Ask for a quote</Cta></div>
      </div>
    </div></section>
  );
}
