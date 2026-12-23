import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter/opsz.css';
import '@fontsource/alex-brush/latin-400.css';
import './site.css';
import App from './App';
import { base } from './base';
import { oldPath } from './redirects';

const el = document.getElementById('root');
const moved = oldPath(window.location.pathname.slice(base.length), window.location.search);
const app = <BrowserRouter basename={base}><App /></BrowserRouter>;
if (moved) window.location.replace(base + moved);
else if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
