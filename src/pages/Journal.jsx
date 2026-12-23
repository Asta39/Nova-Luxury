import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Tool from '../components/PostTools';
import { Img, PhotoRow } from '../components/ui';
import { minutes, nice, postBySlug, postPath, posts, topics } from '../content/journal';
import { services } from '../content/services';
import { site } from '../content/site';
import { Close } from './Home';

// [text](/link) and **bold** inside a line of copy.
const rich = (t) => t.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((x, i) => {
  const l = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if (l) return <Link key={i} to={l[2]}>{l[1]}</Link>;
  return x.startsWith('**') ? <strong key={i}>{x.slice(2, -2)}</strong> : x;
});
const idOf = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Block({ b }) {
  if (typeof b === 'string') return <p>{rich(b)}</p>;
  if (b.ul) return <ul>{b.ul.map((x) => <li key={x}>{rich(x)}</li>)}</ul>;
  if (b.note) return <p className="aside">{rich(b.note)}</p>;
  if (b.tool) return <Tool id={b.tool} />;
  if (b.photos) return <PhotoRow names={b.photos} width={58} />;
  const { head, rows } = b.table;
  return <div className="table" tabIndex={0} role="region" aria-label={`Table: ${head.join(', ')}`}><table><thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody></table></div>;
}

export function PostList({ items }) {
  return (
    <ul className="posts">{items.map((p) => (
      <li key={p.slug}><Link to={postPath(p)}><Img name={p.cover} alt="" sizes="(max-width: 700px) 34vw, 24vw" /><div><h3>{p.title}</h3><p>{p.desc}</p></div><span>{p.topic}</span></Link></li>
    ))}</ul>
  );
}

export function Journal() {
  const [t, setT] = useState('All');
  const list = posts.filter((p) => t === 'All' || p.topic === t);
  const [top, ...rest] = list;
  return (
    <>
      <section className="p-top wrap"><h1>Before you book anything.</h1><p className="lead">Straight answers on money, rain, licences, tents and tradition, from people who put events up in Kenya for a living.</p>
        <div className="chips" role="group" aria-label="Filter by topic">{['All', ...topics].map((x) => <button type="button" key={x} aria-pressed={x === t} onClick={() => setT(x)}>{x}</button>)}</div>
      </section>
      <section className="wrap journal" aria-label="Articles">
        <Link to={postPath(top)} className="lead-post" key={top.slug}><Img name={top.cover} alt="" eager sizes="(max-width: 900px) 100vw, 60vw" /><div><p>{top.topic}</p><h2>{top.title}</h2><p>{top.desc}</p></div></Link>
        {rest.length > 0 && <PostList items={rest} />}
      </section>
      <Close title="Rather just ask someone?" />
    </>
  );
}

export function Post({ p }) {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const [copied, setCopied] = useState(false);
  const s = services.find((x) => x.path === p.service);
  const parts = [...p.body.map((x) => x.h), 'Questions people ask'];
  const url = site.url + postPath(p);
  useEffect(() => {
    const el = box.current; const heads = [...el.querySelectorAll(':scope > section > h2')]; let raf = 0;
    const draw = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      document.documentElement.style.setProperty('--read', Math.min(1, Math.max(0, (window.innerHeight * 0.4 - b.top) / (b.height - window.innerHeight * 0.4))).toFixed(4));
      setAt(Math.max(0, heads.filter((h) => h.getBoundingClientRect().top < window.innerHeight * 0.4).length - 1));
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    draw(); window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); document.documentElement.style.removeProperty('--read'); };
  }, []);
  const copy = async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.prompt('Copy this link', url); } };
  return (
    <>
      <i className="read" aria-hidden="true" />
      <article>
        <header className="p-top pr wrap">
          <p className="crumb"><Link to="/journal">Journal</Link> / {p.topic}</p>
          <h1>{p.title}</h1><p className="meta"><span>By <Link to="/about">{site.name}</Link></span><span>{minutes(p)} minute read</span><time dateTime={p.date}>{nice(p.date)}</time></p>
        </header>
        <div className="wrap"><Img className="post-cover" name={p.cover} eager /></div>
        <div className="post wrap">
          <nav className="toc" aria-label="In this article"><ol>{parts.map((h, i) => <li key={h} className={i < at ? 'past' : i === at ? 'on' : ''}><a href={`#${idOf(h)}`} aria-current={i === at ? 'true' : undefined}>{h}</a></li>)}</ol></nav>
          <div className="post-body" ref={box}>
            <div className="short"><p>The short answer</p><p>{p.short}</p></div>
            {p.body.map(({ h, b }) => <section key={h}><h2 id={idOf(h)}>{h}</h2>{b.map((x, i) => <Block key={i} b={x} />)}</section>)}
            <section><h2 id="questions-people-ask">Questions people ask</h2><div className="faqs">{p.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{rich(a)}</p></details>)}</div></section>
            {(p.sources.length > 0 || p.caution) && <footer className="src">{p.caution && <p>{p.caution}</p>}{p.sources.length > 0 && <><p>Sources</p><ul>{p.sources.map(([t, u]) => <li key={u}><a href={u} rel="noopener">{t}</a></li>)}</ul></>}</footer>}
            <div className="share"><a className="btn btn-quiet" href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} target="_blank" rel="noopener">Share on WhatsApp</a><button type="button" className="btn btn-quiet" onClick={copy}>{copied ? 'Copied' : 'Copy link'}</button><Link className="btn btn-text" to={s.path}>{s.nav} with Nova</Link></div>
          </div>
        </div>
      </article>
      <section className="more wrap"><h2>Read next.</h2><PostList items={p.next.map(postBySlug)} /></section>
      <Close event={s.event} title="Planning something like this?" />
    </>
  );
}
