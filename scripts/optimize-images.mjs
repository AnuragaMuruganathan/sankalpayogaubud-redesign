// Resizes the original Sankalpa assets into lean WebP variants for /public/img
// and writes lib/images.json (widths + aspect ratio) for responsive srcset.
// Usage: node scripts/optimize-images.mjs <folder-with-original-downloads>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fixLogoTypo } from './fix-logo.mjs';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder that holds the original downloads');

const OUT = path.resolve('public/img');
fs.mkdirSync(OUT, { recursive: true });

// name -> [original file id prefix, target widths]
const STD = [640, 1280];
const HERO = [960, 1920];
const list = {
  i3: ['1761278720', HERO], i4: ['1761279260', HERO], i24: ['1761280435', HERO],
  i20: ['1761280072', STD], i21: ['1761280084', STD], i22: ['1761280199', STD],
  i55: ['1761572981', STD], i56: ['1761573015', STD], i57: ['1761617477', STD],
};
// Every other photo used by the site: the timestamp prefix is unique per file.
const byIndex = fs.readFileSync(path.join(src, '..', 'sheet-index.txt'), 'utf8')
  .trim().split('\n').map((l) => l.split('\t'));
const wanted = [
  ...range(5, 19), ...range(25, 50), ...range(58, 110),
];
for (const [i, file] of byIndex) {
  if (wanted.includes(Number(i)) && !list['i' + i]) list['i' + i] = [file, STD];
}
function range(a, b) { return Array.from({ length: b - a + 1 }, (_, k) => a + k); }
// Not used by any page (stock shots and duplicates, removed in the audit): never ship them.
const SKIP = ['i21', 'i22', 'i26', 'i27', 'i28', 'i29', 'i30', 'i31', 'i32', 'i33', 'i34', 'i35', 'i36', 'i37', 'i38', 'i39', 'i40', 'i41', 'i42', 'i43', 'i44', 'i45', 'i46', 'i47', 'i48', 'i49', 'i50', 'i95', 'i105',
  // Stock covers and style shots replaced by real shala photos.
  'i5', 'i6', 'i10', 'i11', 'i15', 'i17', 'i58', 'i59', 'i60', 'i61', 'i62', 'i64'];
for (const k of SKIP) delete list[k];
// Package covers also get a 160 px thumbnail for the touch-screen package list.
const THUMB = ['i80', 'i96', 'i86', 'i81', 'i9', 'i13', 'i18'];
for (const k of THUMB) if (list[k]) list[k] = [list[k][0], [160, ...list[k][1]]];

const files = fs.readdirSync(src);
const manifest = {};
let total = 0;
for (const [name, [prefix, widths]] of Object.entries(list)) {
  const file = files.find((f) => f === prefix || f.startsWith(prefix + '-'));
  if (!file) { console.warn('missing', name, prefix); continue; }
  const img = sharp(path.join(src, file)).rotate();
  const meta = await img.metadata();
  const ws = [...new Set(widths.map((w) => Math.min(w, meta.width)))];
  for (const w of ws) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    await sharp(path.join(src, file)).rotate().resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 70, effort: 5, smartSubsample: true }).toFile(out);
    total += fs.statSync(out).size;
  }
  manifest[name] = { w: ws, r: +(meta.width / meta.height).toFixed(4) };
}

// Brand: logo wordmark (transparent), emblem, favicons.
const logo = files.find((f) => f.startsWith('1761540653'));
const emblem = files.find((f) => f.startsWith('1761543514'));
// fixLogoTypo trims the artwork and corrects "meditaton" → "meditation".
await sharp(await fixLogoTypo(path.join(src, logo))).resize({ width: 520 }).webp({ quality: 90, alphaQuality: 90 }).toFile(path.join(OUT, 'logo.webp'));
await sharp(path.join(src, emblem)).trim().resize({ width: 240 }).webp({ quality: 88 }).toFile(path.join(OUT, 'emblem.webp'));
fs.mkdirSync('app', { recursive: true });
await sharp(path.join(src, emblem)).trim().resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('app/icon.png');
await sharp(path.join(src, emblem)).trim().resize(180, 180, { fit: 'contain', background: '#F7F2EC' }).flatten({ background: '#F7F2EC' }).png().toFile('app/apple-icon.png');
// Light version of the same logo artwork for the dark footer (alpha kept, fill recoloured).
{
  const base = sharp(path.join(OUT, 'logo.webp'));
  const { width, height } = await base.metadata();
  const alpha = await base.clone().ensureAlpha().extractChannel(3).toBuffer();
  await sharp({ create: { width, height, channels: 3, background: '#EAD6CC' } })
    .joinChannel(alpha).webp({ quality: 90, alphaQuality: 90 }).toFile(path.join(OUT, 'logo-light.webp'));
}
const lm = await sharp(path.join(OUT, 'logo.webp')).metadata();
manifest.logo = { w: [lm.width], r: +(lm.width / lm.height).toFixed(4) };

fs.mkdirSync('lib', { recursive: true });
fs.writeFileSync('lib/images.json', JSON.stringify(manifest, null, 0));
console.log(Object.keys(manifest).length, 'images,', (total / 1024 / 1024).toFixed(2), 'MB of photos');
