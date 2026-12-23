import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { base } from './base';

export { base };
export { head, llms, routes } from './head';
export { pages, byService } from './redirects';
export { posts } from './content/journal';
export { site } from './content/site';
export const render = (url) => renderToString(<StaticRouter basename={base} location={base + url}><App /></StaticRouter>);
