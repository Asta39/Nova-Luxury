import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { stops } from '../content/trip';
import { setDark } from '../theme';
import { reduced } from './ui';

const W = 5300;
// The gold line: in from the air, along the ground, over the sea, and up again.
const route = `M-700 -20 C-300 0 60 60 270 128 C440 183 480 340 700 340 H3420 ${'q18 -14 36 0 t36 0 '.repeat(7)} H4560 C4740 340 4800 215 4960 150 C5120 85 5400 10 5900 -60`;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (t) => t * t * (3 - 2 * t);
const n = stops.length;

const Plane = ({ at }) => (
  <g transform={at}>
    <path d="M-92 -2C-88 -14-72 -17-52 -17H54C76 -17 92 -8 98 2 92 12 76 15 56 15H-44C-66 15-86 10-92 -2Z" />
    <path d="M-86 -9L-110 -56H-90L-54 -17M14 3L-34 50H-14L46 4M62 -16L70 -6H90" />
    <path d="M-44 -5H44" strokeDasharray="1 12" />
  </g>
);
const Car = ({ at, roof }) => (
  <g transform={at}>
    <path d="M-60 -14H-66V-54L-54 -80H12L34 -52 62 -46Q68 -44 68 -36V-14H54M26 -14H-28M-44 -80V-52M-14 -80V-52M-66 -52H34" />
    <circle cx="-44" cy="-12" r="12" /><circle cx="40" cy="-12" r="12" />
    {roof && <path d="M-48 -80V-98H6V-80M-54 -98H12" />}
  </g>
);
const Acacia = ({ at }) => (
  <g transform={at}><path d="M0 0C4 -40-2 -70 0 -96M0 -62C-16 -80-34 -92-50 -104M0 -70C14 -86 34 -96 52 -106M-96 -104C-84 -124-52 -128-34 -124-18 -140 22 -140 38 -126 60 -130 88 -122 98 -106 60 -98-56 -98-96 -104Z" /></g>
);
const Palm = ({ at }) => (
  <g transform={at}><path d="M0 0C6 -50 14 -90 34 -132M34 -132C10 -150-18 -146-34 -122M34 -132C16 -138-6 -124-10 -98M34 -132C58 -152 86 -146 98 -120M34 -132C52 -138 70 -124 74 -100M34 -132C32 -156 46 -172 66 -176" /></g>
);
const windows = (x, y, cols, rows, dx = 20, dy = 24) => Array.from({ length: cols * rows }, (_, i) => `M${x + (i % cols) * dx} ${y + Math.floor(i / cols) * dy}v9`).join('');

const scenes = [
  <><path d="M60 340H640M90 340V292Q210 236 360 292V340M90 292H360M144 340V292M198 340V292M252 340V292M306 340V292" /><path d="M468 340L476 226H504L512 340M456 226L464 190H516L524 226ZM490 190V160M464 208H516" /><Plane at="translate(300 132) rotate(14)" /></>,
  <><path d="M880 340V112H1010V340M1010 214H1110V340M866 112H1024M932 340V306H958V340M916 306H974M1066 340V312H1084V340" /><path className="lit" d={windows(906, 138, 5, 6) + windows(1034, 236, 4, 3)} /><path d="M838 340V296M838 296C812 296 808 252 838 240 868 252 864 296 838 296Z" /></>,
  <><path d="M1448 340V258H1512V340M1438 258L1480 234 1522 258M1464 278H1496V304H1464Z" /><path d="M1530 340V296H1542V340M1536 296L1700 232" /><path className="lit" d="M1560 287L1578 280M1604 270L1622 263M1648 253L1666 246" /><Car at="translate(1690 340)" /><Car at="translate(1336 340)" /></>,
  <><path d="M1990 340V250M2490 340V250M1990 250Q2068 222 2084 142 2100 214 2160 230 2222 204 2240 92 2258 204 2320 230 2380 214 2396 142 2412 222 2490 250" /><path d={`M1990 250${'q12.5 18 25 0'.repeat(20)}`} /><path d="M2084 142V120M2240 92V66M2396 142V120M2202 340C2218 316 2222 286 2220 254M2278 340C2262 316 2258 286 2260 254" /><path className="lit" d="M2084 120L2108 127 2084 134M2240 66L2268 74 2240 82M2396 120L2420 127 2396 134" /><path className="lit" d="M2010 274Q2100 304 2196 270M2284 270Q2380 304 2470 274" strokeDasharray="1 14" /><path d="M2048 340V318H2150V340M2060 318V300M2138 318V300M2330 340V318H2432V340M2342 318V300M2420 318V300" /></>,
  <><path d="M2620 296C2720 292 2740 214 2820 208H2990C3080 212 3110 280 3300 296" opacity=".45" /><circle className="lit" cx="3130" cy="150" r="38" /><Acacia at="translate(2790 340)" /><Acacia at="translate(3190 340) scale(.62)" /><Car at="translate(2980 340)" roof /><path d="M2920 130q10 -10 18 0q8 -10 18 0M2976 104q8 -8 14 0q6 -8 14 0" /></>,
  <><Palm at="translate(3420 340)" /><Palm at="translate(3376 340) scale(-.72 .72)" /><path d="M3600 306C3640 342 3730 342 3786 300L3594 306M3680 306L3692 118M3622 296C3640 230 3680 160 3752 104 3764 180 3756 250 3730 294Z" /><path d="M3500 372q18 -12 36 0t36 0M3800 368q18 -12 36 0t36 0" opacity=".45" /></>,
  <><path d="M4060 340V220H4120V340M4120 340V176H4176V340M4440 340V204H4500V340M4500 340V248H4560V340" /><path d="M4206 340V122H4274V340M4196 122H4284L4270 98H4210ZM4240 98V62M4300 340L4290 292H4384L4374 340M4290 292L4337 252 4384 292M4400 340V146L4420 128 4440 146V340" /><path className="lit" d={windows(4078, 242, 2, 4) + windows(4138, 198, 2, 6) + windows(4224, 142, 3, 8, 17) + windows(4460, 226, 2, 4) + windows(4420, 168, 1, 7)} /><path className="lit" d="M4354 64A34 34 0 1 0 4390 108 28 28 0 0 1 4354 64Z" /><path d="M4100 90v1M4160 56v1M4300 40v1M4460 74v1M4520 130v1M4040 150v1" /></>,
  <><path d="M4600 340H5260M5060 340V296Q5140 262 5236 296V340M5060 296H5236M5104 340V296M5148 340V296M5192 340V296" /><path className="lit" d="M4640 356H5040" strokeDasharray="2 26" /><Plane at="translate(4960 146) rotate(-22)" /></>,
];

export default function Trip() {
  const root = useRef(null);
  const [at, setAt] = useState(0);
  const jump = (i) => {
    const el = root.current; const y = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / n, behavior: 'smooth' });
  };
  useEffect(() => {
    const el = root.current;
    if (reduced()) return undefined;
    el.classList.add('go');
    const world = el.querySelector('.trip-world'); const line = el.querySelector('.trip-line'); const dot = el.querySelector('.trip-dot'); const view = el.querySelector('.trip-view');
    // Where along the line each stop sits.
    const total = line.getTotalLength();
    const marks = stops.map(({ x }) => { let a = 0, b = total; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (line.getPointAtLength(m).x < x) a = m; else b = m; } return a; });
    line.style.strokeDasharray = `${total} ${total}`;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const t = clamp(-box.top / (el.offsetHeight - window.innerHeight)) * n;
      const i = Math.min(n - 1, Math.floor(t));
      const f = t - 0.5; const a = Math.max(0, Math.min(n - 2, Math.floor(f)));
      const len = f <= 0 ? marks[0] * (0.9 + 0.1 * clamp((f + 0.5) * 2)) : marks[a] + (marks[a + 1] - marks[a]) * ease(clamp((f - a - 0.2) / 0.6));
      const p = line.getPointAtLength(len);
      const s = view.clientHeight / 420;
      line.style.strokeDashoffset = total - len;
      dot.setAttribute('transform', `translate(${p.x} ${p.y})`);
      world.style.transform = `translate3d(${(view.clientWidth * 0.5 - p.x * s).toFixed(1)}px,0,0)`;
      setAt(i);
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); el.classList.remove('go'); world.style.transform = ''; line.style.strokeDasharray = ''; };
  }, []);
  useEffect(() => { setDark('trip', Boolean(stops[at].night)); return () => setDark('trip', false); }, [at]);
  return (
    <section className="trip" id="arrival" ref={root} aria-label="From arrival to departure">
      <div className="trip-pin">
        <div className="trip-head wrap">
          <h2>From arrival to <span><em>departure</em>.</span></h2>
          <p>Flying people in? We host them for the whole trip, not just the day of the event. <Link to="/corporate-events#hosting">How it works</Link></p>
        </div>
        <div className="trip-view" aria-hidden="true">
          <svg className="trip-world" viewBox={`0 0 ${W} 420`} width={W} height="420" fill="none">
            <path className="trip-track" d={route} />
            {scenes.map((s, i) => <g key={stops[i].id} className={`scene${i <= at ? ' on' : ''}`}>{s}</g>)}
            <path className="trip-line" d={route} />
            <g className="trip-dot"><circle r="15" /><circle r="6.5" /></g>
          </svg>
        </div>
        <div className="trip-foot wrap">
          <ol className="trip-stops">
            {stops.map((s, i) => <li key={s.id} className={i === at ? 'on' : i < at ? 'past' : ''}><p>{s.id}</p><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
          <div className="trip-nav">
            {stops.map((s, i) => <button type="button" key={s.id} aria-current={i === at ? 'step' : undefined} onClick={() => jump(i)}><i />{s.id}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
