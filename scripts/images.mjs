// Turns photos/ into responsive AVIF + WebP in public/img and writes a manifest.
// Only re-encodes when a source photo or its recipe below has changed.
import sharp from 'sharp';
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const WIDTHS = [480, 900, 1400, 2000];
// tall: also cut the middle 2:3 for phones and tablets held upright (the hero).
// crop: [left, top, right, bottom] as fractions. sat: tames photos graded too hot.
const R = {
  'field-aerial': { tall: true }, 'field-topdown': {}, 'ceremony-aisle': {}, 'ceremony-hedge': {}, 'arbour-roses': {}, 'petal-line': {},
  'tent-aerial': { tall: true }, 'tent-aerial-close': {}, 'reception-stage': {}, 'reception-wide': { tall: true }, 'top-table': {}, 'green-napkins': { tall: true }, cake: {},
  'savannah-interior': { sat: 0.82, crop: [0, 0, 1, 0.9] }, 'savannah-chairs': { sat: 0.85, crop: [0, 0, 0.8, 1] },
  'garden-under-canopy': { crop: [0, 0, 0.78, 1] },
  seats3: { sat: 0.82, crop: [0, 0, 1, 0.86] }, seats4: { sat: 0.72, crop: [0, 0, 1, 0.8] }, tent4: { sat: 0.72, crop: [0, 0, 1, 0.82] },
  tent6: { sat: 0.85, crop: [0, 0, 1, 0.8] },
  seats5: { sat: 0.88, crop: [0, 0, 1, 0.8] }, seats6: { crop: [0, 0, 1, 0.79] }, seats8: { sat: 0.88, crop: [0, 0, 1, 0.8] },
  seats9: { sat: 0.92, crop: [0, 0, 1, 0.81] }, seats10: { crop: [0.16, 0, 1, 1] }, seats11: { crop: [0, 0, 1, 0.88] },
  stage2: { crop: [0.15, 0.1, 1, 0.8] }, stage4: { crop: [0, 0, 1, 0.8] }, stage6: {}, stage8: {}, stage9: { sat: 0.88 }, stage10: {}, stage11: {}, stage12: {},
  'render-still': {},
  tent1: { crop: [0.05, 0.15, 0.95, 0.95], tall: true }, tent3: { sat: 0.9, crop: [0, 0, 1, 0.8] }, tent7: { crop: [0, 0, 1, 0.86] }, tent8: { sat: 0.72 },
  tent9: { sat: 0.9, crop: [0, 0, 1, 0.82] }, tent11: {}, tent12: { crop: [0, 0, 0.86, 1] },
  IUCN2: { sat: 0.88, crop: [0, 0, 1, 0.88] }, IUCN3: { sat: 0.8, crop: [0, 0, 1, 0.8] }, IUCN4: { sat: 0.82, crop: [0, 0, 1, 0.86] }, IUCN5: { crop: [0, 0, 1, 0.78] },
};

await mkdir('public/img', { recursive: true });
await mkdir('src/generated', { recursive: true });
const file = 'src/generated/images.json';
const old = existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : {};
const out = {};
const names = Object.keys(R);

async function one(name) {
  const { crop, sat, tall } = R[name];
  const src = ['jpeg', 'jpg'].map((e) => `photos/${name}.${e}`).find(existsSync);
  if (!src) throw new Error(`photos/${name} is missing`);
  const key = `${(await stat(src)).size}|${JSON.stringify(R[name])}|${WIDTHS}${R[name].tall ? '|42' : ''}`;
  if (old[name]?.key === key && existsSync(`public/img/${name}-480.webp`)) return (out[name] = old[name]);
  const base = await sharp(src).rotate().toBuffer({ resolveWithObject: true });
  let { width: w, height: h } = base.info;
  let img = sharp(base.data);
  if (crop) {
    const box = { left: Math.round(crop[0] * w), top: Math.round(crop[1] * h), width: Math.round((crop[2] - crop[0]) * w), height: Math.round((crop[3] - crop[1]) * h) };
    img = img.extract(box); w = box.width; h = box.height;
  }
  if (sat) img = img.modulate({ saturation: sat });
  const buf = await img.jpeg({ quality: 96 }).toBuffer();
  const widths = WIDTHS.filter((x) => x <= w); if (!widths.length || (w < 2000 && w > widths.at(-1) * 1.15)) widths.push(w);
  for (const x of widths) {
    const r = sharp(buf).resize(x);
    await r.clone().avif({ quality: 52, effort: 3 }).toFile(`public/img/${name}-${x}.avif`);
    await r.clone().webp({ quality: 74 }).toFile(`public/img/${name}-${x}.webp`);
  }
  if (tall) {
    const r = sharp(buf).resize(Math.round((Math.min(h, 1400) * 2) / 3), Math.min(h, 1400), { fit: 'cover' });
    await r.clone().avif({ quality: 42, effort: 6 }).toFile(`public/img/${name}-tall.avif`);
    await r.clone().webp({ quality: 72 }).toFile(`public/img/${name}-tall.webp`);
  }
  const { dominant: d } = await sharp(buf).resize(40).stats();
  out[name] = { w, h, widths, color: `rgb(${d.r} ${d.g} ${d.b})`, key };
}
let i = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (i < names.length) await one(names[i++]); }));

// Crest: black-on-white artwork becomes transparent, in dark and light inks.
if (!existsSync('public/img/crest-dark.png')) {
  const logo = sharp('photos/logo.png').flatten({ background: '#fff' }).greyscale().negate();
  const { data, info } = await logo.raw().toBuffer({ resolveWithObject: true });
  const tint = async (rgb, name, round) => {
    const px = Buffer.alloc(info.width * info.height * 4);
    for (let p = 0; p < info.width * info.height; p++) { px.set(rgb, p * 4); px[p * 4 + 3] = data[p * info.channels]; }
    const im = sharp(await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer());
    const W = info.width, H = info.height;
    const box = round ? { left: Math.round(W * 0.3), top: Math.round(H * 0.21), width: Math.round(W * 0.4), height: Math.round(H * 0.4) }
      : { left: Math.round(W * 0.2), top: Math.round(H * 0.2), width: Math.round(W * 0.6), height: Math.round(H * 0.6) };
    await im.extract(box).resize(round ? 160 : 520).png({ compressionLevel: 9 }).toFile(`public/img/${name}.png`);
  };
  await tint([26, 26, 26], 'mark-dark', true);
  await tint([26, 26, 26], 'crest-dark', false);
}
await writeFile(file, JSON.stringify(Object.fromEntries(names.map((n) => [n, out[n]])), null, 1));
console.log(`${names.length} photos ready`);
