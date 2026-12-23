// Serves dist/ the way the live host does, for checking a build: node scripts/serve.mjs [port]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = Number(process.argv[2] || 4600);
createServer((req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  let f = join('dist', p === '/' ? 'index.html' : p); let code = 200;
  if (existsSync(`${f}.html`)) f += '.html';
  if (!existsSync(f) || statSync(f).isDirectory()) { f = 'dist/404.html'; code = 404; }
  const size = statSync(f).size; const h = { 'Content-Type': types[extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  if (m && code === 200) { const a = +m[1], b = m[2] ? +m[2] : size - 1; res.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': b - a + 1 }); return createReadStream(f, { start: a, end: b }).pipe(res); }
  res.writeHead(code, { ...h, 'Content-Length': size }); createReadStream(f).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
