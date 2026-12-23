import { useEffect, useId, useState } from 'react';
import { lists } from '../content/journal';
import { site } from '../content/site';
import TentSize from './TentSize';

const ksh = (n) => `KSh ${Math.round(n).toLocaleString('en-US')}`;
const round = (n) => Math.round(n / 500) * 500;

// A starting split, not a quote. Shares add up to 100.
const split = [['Food, drinks and service', 28], ['Venue, tents and seating', 24], ['Decor, flowers and lighting', 14], ['Photography and film', 8], ['Set aside, just in case', 8], ['Outfits and rings', 7], ['Planning and coordination', 6], ['Music, sound and MC', 5]];
function Budget() {
  const id = useId();
  const [total, setTotal] = useState(1000000);
  const [guests, setGuests] = useState(150);
  return (
    <div className="tool">
      <h3>Split your budget</h3>
      <div className="tool-in">
        <div><label htmlFor={`${id}t`}>Total: <b>{ksh(total)}</b></label><input id={`${id}t`} type="range" min="100000" max="5000000" step="50000" value={total} aria-valuetext={ksh(total)} onChange={(e) => setTotal(+e.target.value)} /></div>
        <div><label htmlFor={`${id}g`}>Guests: <b>{guests}</b></label><input id={`${id}g`} type="range" min="20" max="600" step="10" value={guests} onChange={(e) => setGuests(+e.target.value)} /></div>
      </div>
      <output className="big">{ksh(round(total / guests))}<span>for each guest, everything included</span></output>
      <ul className="bars">{split.map(([t, p]) => <li key={t} style={{ '--w': p / 28 }}><span>{t}</span><b>{ksh(round((total * p) / 100))}</b><i /></li>)}</ul>
      <p className="fine">Food comes to about {ksh(round((total * 0.28) / guests))} a head. If no caterer you like can work with that, trim the guest list before anything else.</p>
    </div>
  );
}

// Nairobi averages: [month, rain mm, day °C, night °C, advice]
const months = [
  ['January', 28, 26, 13, 'Dry, blue and warm. Popular, so book early. Shade for the ceremony matters more than a rain plan.'],
  ['February', 33, 27, 14, 'The warmest month. Start later in the afternoon and serve cold drinks on arrival.'],
  ['March', 56, 27, 15, 'Warm, with the long rains usually arriving towards the end. Go early in the month if you can.'],
  ['April', 125, 25, 16, 'The wettest month. Lovely and green, but only with a proper tent, a floor and covered paths.'],
  ['May', 83, 23, 14, 'Still wet, and cooling down. Keep the rain plan and add warm lighting.'],
  ['June', 69, 22, 13, 'Cooler, with the rain easing off. Bring heaters for the evening.'],
  ['July', 32, 23, 13, 'Dry, cool and often grey. Soft light for photos, cold nights for guests.'],
  ['August', 33, 23, 14, 'Dry, mild and in the school holidays. Good for families travelling in.'],
  ['September', 31, 25, 14, 'Dry and warming up. Our quiet favourite: good weather, less competition.'],
  ['October', 61, 25, 15, 'Warm, with the short rains starting. Hold the ceremony before mid-afternoon.'],
  ['November', 67, 24, 15, 'Short rains. Green gardens and quick showers. Have the tent ready.'],
  ['December', 58, 24, 14, 'Some showers, and everybody’s home. Book venues and suppliers well ahead.'],
];
function Rain() {
  const [i, setI] = useState(0);
  const [m, mm, hi, lo, tip] = months[i];
  return (
    <div className="tool">
      <h3>Average rainfall in Nairobi</h3>
      <div className="rain" role="group" aria-label="Choose a month">
        {months.map(([t, r], n) => <button type="button" key={t} aria-pressed={n === i} aria-label={`${t}, ${r} millimetres`} style={{ '--h': r / 125 }} onClick={() => setI(n)}><i /><span>{t.slice(0, 3)}</span></button>)}
      </div>
      <div className="rain-say" aria-live="polite"><p><b>{m}</b><span>{mm} mm of rain</span><span>{hi}°C by day, {lo}°C at night</span></p><p>{tip}</p></div>
    </div>
  );
}

function Checklist({ id }) {
  const { name, groups } = lists[id];
  const key = `nova-list-${id}`;
  const [on, setOn] = useState([]);
  const all = groups.flatMap(([, x]) => x);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(key)); if (Array.isArray(v)) setOn(v); } catch { /* storage blocked */ } }, [key]);
  const save = (v) => { setOn(v); try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage blocked */ } };
  const done = all.filter((x) => on.includes(x)).length;
  const text = `*${name}*\n${groups.map(([g, x]) => `\n*${g}*\n${x.map((t) => `${on.includes(t) ? '✅' : '▫️'} ${t}`).join('\n')}`).join('\n')}\n\n${site.url}/journal`;
  return (
    <div className="tool list">
      <h3>{name}</h3>
      <p className="list-n" aria-live="polite" style={{ '--w': done / all.length }}>{done === all.length ? 'All done. Go and enjoy it.' : `${done} of ${all.length} done`}<i /></p>
      {groups.map(([g, x]) => (
        <fieldset key={g}><legend>{g}</legend>{x.map((t) => <label key={t}><input type="checkbox" checked={on.includes(t)} onChange={(e) => save(e.target.checked ? [...on, t] : on.filter((v) => v !== t))} /><span>{t}</span></label>)}</fieldset>
      ))}
      <div className="btns"><a className="btn btn-solid" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">Send on WhatsApp</a>{done > 0 && <button type="button" className="btn btn-text plain" onClick={() => save([])}>Clear ticks</button>}</div>
    </div>
  );
}

export default function Tool({ id }) {
  if (id === 'budget') return <Budget />;
  if (id === 'rain') return <Rain />;
  if (id === 'size') return <TentSize />;
  return <Checklist id={id} />;
}
