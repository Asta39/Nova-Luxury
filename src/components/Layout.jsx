import { base } from '../base';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { nav, site } from '../content/site';
import { applyHead } from '../head';
import { wa } from './ui';

const hello = 'Hello Nova, I’d like to ask about an event.';
const Mark = () => (<Link to="/" className="mark"><i aria-hidden="true" /><span>Nova Luxury Events</span></Link>);

const menuLinks = [['Home', '/'], ...nav, ['Contact', '/contact']];

// The pill stays on top; on phones a dark panel opens out from underneath it.
function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const burger = useRef(null);
  const close = () => setOpen(false);
  useEffect(close, [pathname]);
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll('main, .foot');
    const wide = window.matchMedia('(min-width: 1081px)');
    const key = (e) => { if (e.key === 'Escape') { close(); burger.current.focus(); } };
    document.documentElement.classList.add('menu-open');
    behind.forEach((n) => { n.inert = true; });
    window.addEventListener('keydown', key); wide.addEventListener('change', close);
    return () => {
      document.documentElement.classList.remove('menu-open');
      behind.forEach((n) => { n.inert = false; });
      window.removeEventListener('keydown', key); wide.removeEventListener('change', close);
    };
  }, [open]);
  return (
    <header className="top">
      <div className="pill" onClick={(e) => e.target.closest('a') && close()}>
        <Mark />
        <nav className="top-nav" aria-label="Main">{nav.map(([t, to]) => <NavLink key={to} to={to}>{t}</NavLink>)}</nav>
        <Link to="/contact" className="btn btn-solid btn-sm top-cta">Plan an event</Link>
        <button type="button" className="burger" ref={burger} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className={`menu${open ? ' is-open' : ''}`} id="menu" onClick={(e) => e.target.closest('a') && close()}>
        <nav aria-label="Menu">
          <ul>{menuLinks.map(([t, to], i) => (
            <li key={to} style={{ '--i': i }}><NavLink to={to} end={to === '/'}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{t}</NavLink></li>
          ))}</ul>
        </nav>
        <div className="menu-end">
          <p><a href={`tel:${site.phone.replace(/ /g, '')}`}>{site.phone}</a><a href={wa(hello)}>WhatsApp</a></p>
          <p>{site.social.map(([t, u]) => <a key={t} href={u} rel="noopener">{t}</a>)}</p>
        </div>
      </div>
    </header>
  );
}

function startAnalytics() {
  if (document.getElementById('ga')) return;
  const s = Object.assign(document.createElement('script'), { id: 'ga', async: true, src: `https://www.googletagmanager.com/gtag/js?id=${site.analytics}` });
  document.head.append(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', site.analytics);
}
const KEY = 'nova-cookies';
const local = () => base !== '' || ['localhost', '127.0.0.1'].includes(window.location.hostname);

function Consent({ open, setOpen }) {
  useEffect(() => {
    let v = null; try { v = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (v === 'yes' && !local()) startAnalytics();
    if (!v) { const t = setTimeout(() => setOpen(true), 2500); return () => clearTimeout(t); }
  }, [setOpen]);
  const choose = (v) => {
    let had = null; try { had = localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch { /* storage blocked */ }
    setOpen(false);
    if (v === 'yes' && !local()) startAnalytics();
    if (v === 'no' && had === 'yes') window.location.reload();
  };
  if (!open) return null;
  return (
    <section className="consent" aria-label="Cookies">
      <p>Allow analytics cookies? <Link to="/privacy">Privacy</Link></p>
      <div><button type="button" onClick={() => choose('no')}>No</button><button type="button" onClick={() => choose('yes')}>Allow</button></div>
    </section>
  );
}

function Footer({ onCookies }) {
  return (
    <footer className="foot"><div className="foot-card">
      <div className="foot-in">
        <div className="foot-brand">
          <img src={`${base}/img/crest-dark.png`} width="520" height="520" alt="Nova Luxury Events crest" loading="lazy" />
          <p>Weddings, conferences and celebrations, planned and built in Kenya.</p>
        </div>
        <nav aria-label="Footer">{nav.map(([t, to]) => <Link key={to} to={to}>{t}</Link>)}<Link to="/services">All services</Link><Link to="/contact">Contact</Link></nav>
        <address>
          <a href={`tel:${site.phone.replace(/ /g, '')}`}>{site.phone}</a>
          <a href={wa(hello)}>WhatsApp</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.map}>{site.area}</a>
        </address>
        <div className="foot-social">{site.social.map(([t, u]) => <a key={t} href={u} rel="noopener">{t}</a>)}</div>
      </div>
      <div className="foot-end">
        <span>© Nova Luxury Events</span>
        <Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link>
        <button type="button" onClick={onCookies}>Cookie choice</button>
        <span>Icons by <a href="https://lordicon.com" rel="noopener">Lordicon</a>. Site by <a href="https://evoqcreative.co.ke" rel="noopener">Evoq</a></span>
      </div>
    </div></footer>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const [cookies, setCookies] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    applyHead(pathname);
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (!first.current) { window.scrollTo(0, 0); document.getElementById('main')?.focus({ preventScroll: true }); }
    first.current = false;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-rise]').forEach((n) => { if (n.getBoundingClientRect().top < window.innerHeight) n.classList.add('in'); else io.observe(n); });
    document.documentElement.classList.add('motion');
    return () => io.disconnect();
  }, [pathname, hash]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer onCookies={() => setCookies(true)} />
      <Consent open={cookies} setOpen={setCookies} />
    </>
  );
}
