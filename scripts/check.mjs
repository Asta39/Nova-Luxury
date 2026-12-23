// Checks the finished build: every link, image, video and heading, on every page.
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';

const files = (await readdir('dist', { recursive: true })).filter((f) => f.endsWith('.html'));
const bad = []; const titles = new Map(); const descs = new Map();
const ok = (u) => { const p = u.split(/[?#]/)[0]; return p === '/' || existsSync(`dist${p}.html`) || (/\.\w+$/.test(p) && existsSync(`dist${p}`)); };
for (const f of files) {
  const h = await readFile(`dist/${f}`, 'utf8'); const say = (m) => bad.push(`${f}: ${m}`);
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!ok(u)) say(`broken ${u}`);
  for (const [, s] of h.matchAll(/srcset="([^"]*)"/gi)) for (const u of s.split(', ')) if (!ok(u.split(' ')[0])) say(`broken ${u}`);
  const h1 = (h.match(/<h1/g) || []).length; if (h1 !== 1) say(`${h1} h1 headings`);
  for (const [i] of h.matchAll(/<img [^>]*>/g)) if (!/ alt(=|\s|\/|>)/.test(i)) say('image without alt');
  const t = h.match(/<title>(.*?)<\/title>/)[1], d = h.match(/name="description" content="(.*?)"/)[1];
  if (titles.has(t)) say(`same title as ${titles.get(t)}`); titles.set(t, f);
  if (descs.has(d)) say(`same description as ${descs.get(d)}`); descs.set(d, f);
  const len = (x) => x.replace(/&amp;/g, '&').length;
  if (len(t) > 60) say(`title is ${len(t)} characters`);
  if (f !== '404.html' && (len(d) < 70 || len(d) > 160)) say(`description is ${len(d)} characters`);
  const share = h.match(/og:image" content="https?:\/\/[^/]+(?:\/Nova-Luxury)?(\/og\/[^"]+)"/)?.[1]; if (!share || !existsSync(`dist${share}`)) say('no share picture');
  const levels = [...h.matchAll(/<h([1-6])/g)].map((m) => +m[1]); if (levels.some((x, i) => i && x > levels[i - 1] + 1)) say('skips a heading level');
  for (const [, j] of h.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(j);
  if (/undefined|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) say('leaked undefined');
}
for (const f of await readdir('dist/assets')) if (f.endsWith('.js') && !f.includes('.map')) for (const [, v] of (await readFile(`dist/assets/${f}`, 'utf8')).matchAll(/"(\/video\/[^"`$]+)"/g)) if (!ok(v)) bad.push(`missing ${v}`);
for (const v of ['field', 'field-tall', 'clearing', 'conservation', 'garden', 'render', 'render-small']) if (!existsSync(`dist/video/${v}.mp4`)) bad.push(`missing video ${v}`);
console.log(bad.length ? bad.join('\n') : `${files.length} pages checked, no problems`);
process.exit(bad.length ? 1 : 0);
