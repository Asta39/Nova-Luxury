import { useEffect } from 'react';

// The page goes dark while anything here asks for it.
const asking = new Set();
export function setDark(key, on) {
  if (on) asking.add(key); else asking.delete(key);
  document.documentElement.classList.toggle('dark', asking.size > 0);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', asking.size ? '#141414' : '#ffffff');
}

// Sections marked data-dark darken the page while they cross the middle of the screen.
export function useDarkSections() {
  useEffect(() => {
    const parts = [...document.querySelectorAll('main [data-dark]')];
    const io = new IntersectionObserver((es) => es.forEach((e) => setDark(e.target, e.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' });
    parts.forEach((p) => io.observe(p));
    return () => { io.disconnect(); parts.forEach((p) => setDark(p, false)); };
  }, []);
}
