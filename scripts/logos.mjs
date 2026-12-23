// Client logos: one ink colour on transparent, trimmed and sized to look equally large.
// Run `node scripts/logos.mjs` after adding a file to photos/clients.
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

// file, name, luminance that becomes full ink, luminance that becomes clear, size nudge
const logos = [
  ['iucn.webp', 'IUCN', 20, 246, 1.05],
  ['kws.webp', 'Kenya Wildlife Service', 90, 245, 1.1],
  ['tourism.webp', 'Ministry of Tourism & Wildlife', 20, 240, 1.2],
  ['wrti.webp', 'Wildlife Research & Training Institute', 110, 245, 1.2],
  ['wildlifedirect.png', 'WildlifeDirect', 45, 190, 1.1],
  ['adede.jpg', 'Adede & Co. Advocates', 30, 235, 1],
  ['nordel.jpeg', 'Nordel Logistics', 175, 30, 1.05],
  ['harmani.jpg', 'Harmani Technology', 70, 235, 1],
  ['appex.jpg', 'Appex ICT Solutions', 95, 235, 0.95],
  ['sleepypanda.jpg', 'Sleepy Panda Enterprise', 0, 150, 1.05],
  ['luna.png', 'Luna Graphics', 150, 66, 0.95],
];
const AREA = 7600; const MAX_W = 156; const MAX_H = 92;

mkdirSync('public/img/clients', { recursive: true });
const out = [];
for (const [file, name, ink, clear, nudge] of logos) {
  const id = file.split('.')[0];
  const { data, info } = await sharp(`photos/clients/${file}`).flatten({ background: '#fff' }).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const px = Buffer.alloc(W * H * 4, 26);
  let l = W, r = 0, t = H, b = 0;
  const edge = Math.round(W * 0.01) * (clear < ink); // dark tiles can have a pale rim
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const inside = x >= edge && y >= edge && x < W - edge && y < H - edge;
    const a = inside ? Math.max(0, Math.min(1, (clear - data[(y * W + x) * C]) / (clear - ink))) : 0;
    px[(y * W + x) * 4 + 3] = Math.round(a * 255);
    if (a > 0.12) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
  }
  const w = r - l + 1, h = b - t + 1;
  const k = Math.min(Math.sqrt((AREA * nudge) / (w * h)), MAX_W / w, MAX_H / h);
  const [cw, ch] = [Math.round(w * k), Math.round(h * k)];
  await sharp(px, { raw: { width: W, height: H, channels: 4 } }).extract({ left: l, top: t, width: w, height: h })
    .resize(cw * 3, ch * 3, { fit: 'fill', withoutEnlargement: false }).webp({ quality: 88 }).toFile(`public/img/clients/${id}.webp`);
  out.push({ id, name, w: cw, h: ch });
  console.log(id, `${w}x${h} source, shown at ${cw}x${ch}`);
}
writeFileSync('src/content/clients.json', `[\n${out.map((o) => `  ${JSON.stringify(o)}`).join(',\n')}\n]\n`);
