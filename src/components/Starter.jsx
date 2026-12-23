import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { events, guests } from '../content/brief';

// A sentence the visitor finishes. It carries their answers to the enquiry page.
export default function Starter({ event = 'wedding' }) {
  const go = useNavigate();
  const [e, setE] = useState(event);
  const [g, setG] = useState('100 to 200');
  return (
    <form className="starter" action="/contact" onSubmit={(ev) => { ev.preventDefault(); go(`/contact?event=${e}&guests=${encodeURIComponent(g)}`); }}>
      <p>
        I’m planning{' '}
        <select name="event" aria-label="Type of event" value={e} onChange={(x) => setE(x.target.value)}>{events.map(([v, , phrase]) => <option key={v} value={v}>{phrase}</option>)}</select>{' '}
        for{' '}
        <select name="guests" aria-label="Number of guests" value={g} onChange={(x) => setG(x.target.value)}>{guests.map((x) => <option key={x}>{x}</option>)}</select>{' '}
        people.
      </p>
      <button className="btn btn-solid" type="submit">Start my brief</button>
    </form>
  );
}
