// Addresses from the previous site. The build turns these into 301s in .htaccess;
// the app also follows them, so they work in development.
export const pages = {
  '/homepage': '/', '/about-us': '/about', '/services-overview': '/services', '/specialized-services': '/services',
  '/portfolio-gallery': '/work', '/testimonials': '/about#words', '/contact-booking': '/contact',
};
export const byService = {
  wedding: '/weddings', cultural: '/weddings', corporate: '/corporate-events',
  birthday: '/celebrations', private: '/celebrations', milestone: '/celebrations', family: '/celebrations',
};
export function oldPath(path, search) {
  const p = path.replace(/\/$/, '');
  if (p === '/individual-service-pages') return byService[new URLSearchParams(search).get('service')] || '/weddings';
  return pages[p];
}
