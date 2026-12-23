import Icon from '../components/Icon';
import { Cta, Faqs, Img, Loop, fill } from '../components/ui';
import { Guide, When } from '../components/Guide';
import TentSize from '../components/TentSize';
import { guides } from '../content/guides';
import { posts } from '../content/journal';
import { Close, WorkCard } from './Home';
import { PostList } from './Journal';

// Articles for this service first, then the ones they point to.
function reading(path) {
  const own = posts.filter((p) => p.service === path);
  const near = own.flatMap((p) => p.next).map((x) => posts.find((p) => p.slug === x));
  return [...new Set([...own, ...near])].slice(0, 3);
}

export default function Service({ s }) {
  const g = guides[s.path];
  return (
    <>
      <section className="p-top wrap" data-icon-host>
        <Icon name={s.icon} size={88} /><h1>{s.title}.</h1><p className="lead">{s.lead}</p>
        <div className="btns"><Cta to={`/contact?event=${s.event}`}>Start my brief</Cta></div>
      </section>
      <div className="wrap"><div className="media">{s.video ? <Loop name={s.video} poster={s.hero} eager /> : <Img name={s.hero} eager />}</div></div>
      <section className="parts wrap">
        {s.parts.map(([t, d, img]) => <article key={t} data-rise><Img name={img} sizes={`(max-width: 800px) ${fill(img, 100, 4 / 3)}, ${fill(img, 31, 4 / 5)}`} /><h2>{t}</h2><p>{d}</p></article>)}
      </section>
      <Guide {...g} />
      {s.event === 'tents' && <TentSize />}
      <When {...g.when} />
      <section className="includes wrap"><h2>What we can take care of</h2><ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="more wrap"><h2>See it for real.</h2>
        <div className={`grid g${s.related.length}`}>{s.related.map((r) => <WorkCard key={r} slug={r} sizes="(max-width: 700px) 100vw, 46vw" />)}</div></section>
      <section className="ask wrap"><h2>Good questions.</h2><Faqs items={[...s.faqs, ...g.faqs]} /></section>
      <section className="more wrap"><h2>Read before you book.</h2><PostList items={reading(s.path)} /></section>
      <Close event={s.event} />
    </>
  );
}
