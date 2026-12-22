// Builds every gallery image the site uses from local originals.
//
//   node scripts/make-images.mjs <mapsDir> [othersDir]
//
// mapsDir   - print-resolution map exports, listed in MAPS below.
// othersDir - certificate and conference originals (any file name).
//
// Each image is written as WebP to public/portfolio/:
//   thumb/  1200 px wide      grid tiles and the flagship tile
//   large/  up to 2800 px     fullscreen viewer
//   full/   original size     "Raw High-Res" button
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// original file name -> name used in src/components/PortfolioGallery.tsx
const MAPS = {
  'KSA.jpg': 'ksa',
  'Arctic Atlas.jpg': 'arctic-atlas',
  'THE RESTLESS EARTH  Other Face.jpg': 'the-restless-earth-other-face',
  'craterLake.jpg': 'crater-lake',
  'craterLake_1.jpg': 'crater-lake-line',
  'NileAtlas_Plate00_NB_150dpi.png': 'nile-atlas-00-nile-basin',
  'NileAtlas_Plate01_LV_150dpi.png': 'nile-atlas-01-lake-victoria',
  'NileAtlas_Plate02_VN_150dpi.png': 'nile-atlas-02-victoria-nile',
  'NileAtlas_Plate03_AL_150dpi.png': 'nile-atlas-03-lake-albert',
  'NileAtlas_Plate04_BJ_150dpi.png': 'nile-atlas-04-bahr-el-jebel',
  'NileAtlas_Plate05_BG_150dpi.png': 'nile-atlas-05-bahr-el-ghazal',
  'NileAtlas_Plate06_BS_150dpi.png': 'nile-atlas-06-baro-akobo-sobat',
  'NileAtlas_Plate07_WN_150dpi.png': 'nile-atlas-07-white-nile',
  'NileAtlas_Plate08_BN_150dpi.png': 'nile-atlas-08-blue-nile',
  'NileAtlas_Plate09_TA_150dpi.png': 'nile-atlas-09-tekeze-atbara',
  'NileAtlas_Plate10_MN_150dpi.png': 'nile-atlas-10-main-nile',
};

const slug = (n) =>
  n.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

const [mapsDir, othersDir] = process.argv.slice(2);
if (!mapsDir) {
  console.error('Usage: node scripts/make-images.mjs <mapsDir> [othersDir]');
  process.exit(1);
}

const jobs = [];
for (const file of fs.readdirSync(mapsDir)) {
  if (MAPS[file]) jobs.push([path.join(mapsDir, file), MAPS[file]]);
  else console.warn('Not listed in MAPS, skipped:', file);
}
if (othersDir) for (const file of fs.readdirSync(othersDir)) jobs.push([path.join(othersDir, file), slug(file)]);

const out = path.resolve(import.meta.dirname, '../public/portfolio');
for (const d of ['thumb', 'large', 'full']) fs.mkdirSync(path.join(out, d), { recursive: true });

const open = (f) => sharp(f, { limitInputPixels: false }).rotate().flatten({ background: '#ffffff' });
async function build([src, name]) {
  const to = (d) => path.join(out, d, `${name}.webp`);
  await open(src).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(to('thumb'));
  await open(src).resize({ width: 2800, height: 2800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(to('large'));
  await open(src).webp({ quality: 85 }).toFile(to('full'));
  console.log(name, ['thumb', 'large', 'full'].map((d) => Math.round(fs.statSync(to(d)).size / 1024) + 'KB').join(' / '));
}

// A few at a time: the originals are large once decoded.
const queue = [...jobs];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await build(queue.shift()); }));
console.log('images:', jobs.length);
