// Draws the picture people see when a page is shared: public/og/<page>.jpg, 1200 x 630.
// Run `npm run share` after changing a page's title or cover photo. Needs Google Chrome.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { build } from 'vite';

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const run = promisify(execFile);
const tmp = await mkdtemp(join(tmpdir(), 'nova-share-'));
await build({ logLevel: 'error', build: { ssr: 'src/head.js', outDir: '.share', emptyOutDir: true } });
const { shareCards } = await import(resolve('.share/head.js'));
await rm('.share', { recursive: true, force: true });
const uri = async (f, type) => `data:${type};base64,${(await readFile(f)).toString('base64')}`;
const inter = await uri('node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2', 'font/woff2');
const brush = await uri('node_modules/@fontsource/alex-brush/files/alex-brush-latin-400-normal.woff2', 'font/woff2');
const mark = await uri('public/img/mark-dark.png', 'image/png');
const meta = JSON.parse(await readFile('src/generated/images.json', 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

async function card({ name, photo, words }) {
  const w = meta[photo].widths.find((x) => x >= 900) || meta[photo].widths.at(-1);
  const pic = await uri(`public/img/${photo}-${w}.webp`, 'image/webp');
  const n = words.length; const size = n < 26 ? 82 : n < 42 ? 70 : n < 56 ? 60 : 52;
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:I;src:url(${inter});font-weight:100 900}@font-face{font-family:B;src:url(${brush})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff;font-family:I;color:#1a1a1a;display:grid;grid-template-columns:556px 1fr;overflow:hidden}
.t{padding:52px 36px 54px 56px;display:flex;flex-direction:column;justify-content:space-between}.b{display:flex;align-items:center;gap:16px;font-size:27px;font-weight:600;letter-spacing:-.02em}.b img{width:58px;height:58px;object-fit:contain}
h1{font-size:${size}px;line-height:1.04;letter-spacing:-.045em;font-weight:600;text-wrap:balance}em{font:400 1.24em/0.7 B;letter-spacing:0;color:#b8860b}
.p{border-radius:44px 0 0 44px;background:url(${pic}) center/cover}</style>
<div class="t"><div class="b"><img src="${mark}">Nova Luxury Events</div><h1>${esc(words).replace(/\*(.+?)\*/g, '<em>$1</em>')}</h1></div><div class="p"></div>`;
  const page = join(tmp, `${name}.html`), png = join(tmp, `${name}.png`);
  await writeFile(page, html);
  await run(chrome, ['--headless=new', `--user-data-dir=${join(tmp, `p-${name}`)}`, '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${png}`, `file://${page}`], { timeout: 40000 });
  await sharp(png).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${name}.jpg`);
}
await mkdir('public/og', { recursive: true });
let i = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (i < shareCards.length) await card(shareCards[i++]); }));
await rm(tmp, { recursive: true, force: true });
console.log(`${shareCards.length} share pictures ready`);
