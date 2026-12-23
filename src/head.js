import { site } from './content/site';
import { services } from './content/services';
import { guides } from './content/guides';
import { alts } from './content/alts';
import { plain, postBySlug, posts } from './content/journal';
import { work } from './content/work';

// path: [search title, description, photo, words on the share card]
const pages = {
  '/': ['Nova Luxury Events | Wedding & event planners, Nairobi', 'Nova Luxury Events plans, builds and runs weddings, conferences and celebrations across Kenya. Tents, decor and full event planning from Nairobi.', 'field-aerial', 'We build the day you *imagined*.'],
  '/services': ['Event planning services in Nairobi, Kenya', 'Wedding planning, corporate events, celebrations, and tent and decor hire across Kenya from Nova Luxury Events in Nairobi.', 'reception-stage', 'The whole event, or just the part you need.'],
  '/work': ['Weddings and events we’ve built in Kenya', 'Real weddings, conferences and celebrations set up by Nova Luxury Events across Kenya, photographed on the day.', 'tent6', 'Real events. No stock pictures.'],
  '/journal': ['Event planning advice for Kenya', 'Plain guides to wedding budgets, ruracio, licences, tent sizes, weather, conferences and parties in Kenya, from the Nova Luxury Events team.', 'top-table', 'Before you book anything.'],
  '/about': ['About our event team in Nairobi', 'Nova Luxury Events is a Nairobi team of planners, designers and builders. See how we work, who we’ve worked with and where to find us.', 'seats6', 'We like the part before anyone arrives.'],
  '/contact': ['Contact our event planners in Nairobi', 'Tell Nova Luxury Events about your event. Send your brief on WhatsApp or email, or call +254 703 334359. The first consultation is free.', 'savannah-chairs', 'Tell us about your day.'],
  '/privacy': ['Privacy', 'What information Nova Luxury Events collects through this website, how it’s used, and how to ask us to change or delete it.'],
  '/terms': ['Terms of service', 'The terms for using the Nova Luxury Events website and for the services we provide in Kenya, in plain English.'],
};
services.forEach((s) => { pages[s.path] = [s.metaTitle, s.metaDesc, s.share, `${s.title}.`]; });
work.forEach((w) => { pages[`/work/${w.slug}`] = [...w.seo, w.cover, w.title]; });
posts.forEach((p) => { pages[`/journal/${p.slug}`] = [p.metaTitle, p.desc, p.cover, p.title]; });

export const routes = Object.keys(pages);
export const shareName = (p) => (p === '/' ? 'home' : p.slice(1).replace(/\//g, '-'));
export const shareCards = routes.filter((p) => pages[p][2]).map((p) => ({ name: shareName(p), photo: pages[p][2], words: pages[p][3] }));

const full = (t) => (`${t} | ${site.name}`.length <= 60 ? `${t} | ${site.name}` : `${t} | Nova`);
export function head(path) {
  const p = path === '/' ? '/' : path.replace(/\/$/, '');
  const known = p in pages;
  const [t, d, photo, words] = pages[p] || ['Page not found', 'This page doesn’t exist.'];
  return {
    title: p === '/' ? t : full(t), desc: d, url: site.url + p, known, ld: known ? ld(p) : null, article: postBySlug(p.slice(9))?.date,
    img: photo ? `/og/${shareName(p)}.jpg` : '/og/home.jpg', imgAlt: photo ? `${words.replace(/\*/g, '')} ${alts[photo]}` : site.name, photo,
  };
}

const when = (d) => `${d}T08:00:00+03:00`;
const id = (x) => ({ '@id': `${site.url}/#${x}` });
const faq = (p, items) => ({ '@type': 'FAQPage', '@id': `${site.url + p}#faq`, mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
// One connected description per page: the business, the website, this page, and what the page is about.
function ld(p) {
  const url = site.url + p; const [t, d, photo] = pages[p];
  const post = p.startsWith('/journal/') && postBySlug(p.slice(9));
  const w = p.startsWith('/work/') && work.find((x) => `/work/${x.slug}` === p);
  const s = services.find((x) => x.path === p);
  const image = `${site.url}/og/${photo ? shareName(p) : 'home'}.jpg`;
  const parent = post ? ['Journal', '/journal'] : w ? ['Our work', '/work'] : s ? ['Services', '/services'] : null;
  const crumbs = [['Home', '/'], ...(parent ? [parent] : []), [post ? post.title : w ? w.title : s ? s.nav : t, p]];
  const graph = [
    {
      '@type': ['Organization', 'LocalBusiness'], ...id('business'), name: site.name, url: `${site.url}/`, description: pages['/'][1],
      logo: { '@type': 'ImageObject', url: `${site.url}/img/crest-dark.png`, width: 520, height: 520 }, image: `${site.url}/og/home.jpg`, telephone: site.phone, email: site.email,
      address: { '@type': 'PostalAddress', streetAddress: 'Garden Estate', addressLocality: 'Nairobi', addressCountry: 'KE' },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo[0], longitude: site.geo[1] }, hasMap: site.map, areaServed: { '@type': 'Country', name: 'Kenya' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '16:00' }],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Event services', itemListElement: services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.nav, url: site.url + x.path } })) },
      sameAs: site.social.map(([, u]) => u),
    },
    { '@type': 'WebSite', ...id('website'), url: `${site.url}/`, name: site.name, inLanguage: 'en-KE', publisher: id('business') },
    {
      '@type': { '/about': 'AboutPage', '/contact': 'ContactPage', '/work': 'CollectionPage', '/journal': 'CollectionPage', '/services': 'CollectionPage' }[p] || 'WebPage',
      '@id': `${url}#page`, url, name: t, description: d, inLanguage: 'en-KE', isPartOf: id('website'), about: id('business'), primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
      ...(p === '/' ? {} : { breadcrumb: { '@id': `${url}#crumbs` } }),
    },
  ];
  if (p !== '/') graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#crumbs`, itemListElement: crumbs.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + to })) });
  if (s) graph.push({ '@type': 'Service', '@id': `${url}#service`, name: s.metaTitle, serviceType: s.nav, description: s.metaDesc, url, image, areaServed: { '@type': 'Country', name: 'Kenya' }, provider: id('business') }, faq(p, [...s.faqs, ...guides[p].faqs]));
  if (post) graph.push({
    '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title, description: post.desc, image: [image, `${site.url}/img/${post.cover}-900.webp`], datePublished: when(post.date), dateModified: when(post.updated || post.date),
    articleSection: post.topic, inLanguage: 'en-KE', mainEntityOfPage: { '@id': `${url}#page` }, author: { ...id('business'), '@type': 'Organization', name: site.name, url: `${site.url}/about` }, publisher: id('business'),
    ...(post.sources.length ? { citation: post.sources.map(([name, u]) => ({ '@type': 'CreativeWork', name, url: u })) } : {}),
  }, faq(p, post.faqs));
  if (p === '/journal') graph.push({ '@type': 'ItemList', itemListElement: posts.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.title, url: `${site.url}/journal/${x.slug}` })) });
  if (p === '/work') graph.push({ '@type': 'ItemList', itemListElement: work.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.title, url: `${site.url}/work/${x.slug}` })) });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export function applyHead(path) {
  const h = head(path);
  document.title = h.title;
  document.querySelector('meta[name=description]')?.setAttribute('content', h.desc);
  document.querySelector('link[rel=canonical]')?.setAttribute('href', h.url);
  const tag = document.querySelector('script[type="application/ld+json"]');
  if (tag && h.ld) tag.textContent = JSON.stringify(h.ld);
}

// A plain summary for AI assistants, written from the same content as the pages.
export function llms() {
  const line = (p, name) => `- [${name}](${site.url}${p}): ${pages[p][1]}`;
  return `# ${site.name}

> ${pages['/'][1]}

- Based in: ${site.area}, Kenya. Works across Kenya.
- Phone and WhatsApp: ${site.phone}
- Email: ${site.email}
- Hours: ${site.hours.map(([a, b]) => `${a} ${b}`).join('; ')}
- First consultation: free
- Prices: quoted per event, by guest count, site and services. No fixed price list is published.

## Services
${services.map((s) => line(s.path, s.nav)).join('\n')}

## Work
${work.map((w) => line(`/work/${w.slug}`, w.title)).join('\n')}

## Guides
${posts.map((x) => `- [${x.title}](${site.url}/journal/${x.slug}): ${x.short}`).join('\n')}

## About and contact
${line('/about', 'About')}
${line('/contact', 'Contact')}
`;
}
