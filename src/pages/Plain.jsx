import Icon from '../components/Icon';
import { Cta } from '../components/ui';

export function Legal({ title, items }) {
  return <article className="legal p-top wrap"><h1>{title}</h1>{items.map(([t, ps]) => <section key={t}><h2>{t}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</section>)}</article>;
}
export function NotFound() {
  return <section className="p-top lost wrap" data-icon-host><Icon name="target" size={88} /><h1>Nothing’s been set up here yet.</h1><p className="lead">The page has moved or never existed.</p><div className="btns"><Cta to="/">Go home</Cta><Cta to="/work" kind="text">See our work</Cta></div></section>;
}
