import { PhotoRow } from './ui';

export function Guide({ title, lead, articles }) {
  return (
    <section className="guide wrap"><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}
      <div className="guide-in">
        {articles.map(({ id, h, p, photos }) => (
          <article key={h} id={id}><h3>{h}</h3>
            <div className="prose">{p.map((x) => <p key={x}>{x}</p>)}{photos && <PhotoRow names={photos} width={57} />}</div></article>
        ))}
      </div>
    </section>
  );
}

export function When({ title, items }) {
  return (
    <section className="when wrap"><h2>{title}</h2>
      <ol>{items.map(([t, d]) => <li key={t} data-rise><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  );
}
