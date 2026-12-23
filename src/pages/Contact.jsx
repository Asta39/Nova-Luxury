import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { wa } from '../components/ui';
import { site } from '../content/site';
import { brief, budgets, events, guests } from '../content/brief';

const blank = { event: '', date: '', guests: '', place: '', budget: '', name: '', email: '', notes: '' };
export default function Contact() {
  const [f, setF] = useState(blank);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState('');
  const [min, setMin] = useState('');
  const form = useRef(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const e = q.get('event'), g = q.get('guests');
    setF((p) => ({ ...p, event: events.some(([v]) => v === e) ? e : '', guests: guests.includes(g) ? g : '' }));
    const t = new Date(Date.now() + 864e5); setMin(new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10));
  }, []);
  const up = (k) => (e) => { const v = e.target.value; setF((p) => ({ ...p, [k]: v })); setErr((p) => ({ ...p, [k]: undefined })); setSent(''); };
  const text = brief(f);
  const send = (how) => {
    const x = {};
    if (!f.event) x.event = 'Pick the closest type of event.';
    if (f.date && f.date < min) x.date = 'Choose a date from tomorrow onwards, or leave it empty.';
    if (!f.name.trim()) x.name = 'Tell us your name.';
    if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) x.email = 'Check this address. It should look like name@example.com.';
    setErr(x);
    const bad = Object.keys(x)[0];
    if (bad) { form.current.querySelector(`[name="${bad}"]`)?.focus(); return; }
    if (how === 'wa') window.open(wa(text), '_blank', 'noopener');
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Event enquiry')}&body=${encodeURIComponent(text)}`;
    setSent(how);
  };
  const tel = `tel:${site.phone.replace(/ /g, '')}`;
  const field = (k, label, input, hint) => (
    <div className="f"><label htmlFor={k}>{label}{hint && <span> {hint}</span>}</label>{input}{err[k] && <p className="err" id={`${k}-err`}>{err[k]}</p>}</div>
  );
  const a11y = (k) => ({ id: k, name: k, value: f[k], onChange: up(k), 'aria-invalid': err[k] ? true : undefined, 'aria-describedby': err[k] ? `${k}-err` : undefined });
  const pills = (k, legend, opts, hint) => (
    <fieldset className="f" aria-describedby={err[k] ? `${k}-err` : undefined}><legend>{legend}{hint && <span> {hint}</span>}</legend>
      <div className="pills">{opts.map(([v, t]) => <label key={v}><input type="radio" name={k} value={v} checked={f[k] === v} onChange={up(k)} /><span>{t}</span></label>)}</div>
      {err[k] && <p className="err" id={`${k}-err`}>{err[k]}</p>}</fieldset>
  );
  return (
    <>
      <section className="p-top wrap"><h1>Tell us about it.</h1><p className="lead">Fill in what you know. We’ll write the message, and you send it from your own WhatsApp or email.</p></section>
      <section className="brief wrap">
        <form ref={form} noValidate onSubmit={(e) => { e.preventDefault(); send('wa'); }}>
          {pills('event', 'What kind of event?', events.map(([v, t]) => [v, t]))}
          {field('date', 'When?', <input type="date" min={min || undefined} {...a11y('date')} />, 'Leave empty if you’re not sure')}
          {pills('guests', 'How many guests?', guests.map((g) => [g, g[0].toUpperCase() + g.slice(1)]), 'Optional')}
          {field('place', 'Where?', <input type="text" {...a11y('place')} placeholder="A venue, a town or “no idea yet”" />, 'Optional')}
          {field('budget', 'Budget in US dollars', <select {...a11y('budget')}><option value="">Skip this</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>, 'Optional, but it helps us suggest the right things')}
          {field('notes', 'Anything else?', <textarea rows={4} {...a11y('notes')} placeholder="Colours, customs, a must-have, a worry" />, 'Optional')}
          <div className="two">{field('name', 'Your name', <input type="text" autoComplete="name" {...a11y('name')} />)}
            {field('email', 'Email', <input type="email" autoComplete="email" {...a11y('email')} />, 'Optional')}</div>
          <div className="send"><button type="submit" className="btn btn-solid">Send on WhatsApp</button><button type="button" className="btn btn-quiet" onClick={() => send('mail')}>Send by email</button></div>
          {sent && <Icon name="clap" size={72} />}
          <p className="sent" role="status">{sent === 'wa' && <>WhatsApp should now be open with your message. Press send there to reach us. Nothing opened? <a href={wa(text)}>Try this link</a> or call <a href={tel}>{site.phone}</a>.</>}
            {sent === 'mail' && <>Your email app should now be open. Press send there to reach us. Nothing opened? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</>}</p>
        </form>
        <aside>
          <div className="note" aria-label="Your message so far"><h2>Your message</h2><pre>{text}</pre></div>
          <div className="direct" data-icon-host><Icon name="phone" size={44} /><h2>Or just call</h2><p><a href={tel}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a><br /><a href={site.map}>{site.area}</a></p>
            <dl className="hours">{site.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl></div>
        </aside>
      </section>
    </>
  );
}
