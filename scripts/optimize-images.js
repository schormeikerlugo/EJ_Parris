/**
 * optimize-images.js
 *
 * Pipeline simple con sharp:
 *  - Lee referencia/*.{jpg,jpeg,png}
 *  - Genera 3 tamaños WebP en public/images/optimized/{name}-{sm|md|lg}.webp
 *  - sm: 640w · md: 1024w · lg: 1920w
 *
 * Uso: npm run optimize:images
 */

import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

const SRC_DIR = join(ROOT, 'referencia');
const OUT_DIR = join(ROOT, 'public/images/optimized');

const SIZES = [
  { suffix: 'sm', width: 640 },
  { suffix: 'md', width: 1024 },
  { suffix: 'lg', width: 1920 },
];

const VALID_EXT = ['.jpg', '.jpeg', '.png'];

async function ensureDir(dir) {
  try {
    await stat(dir);
  } catch {
    await mkdir(dir, { recursive: true });
  }
}

async function processImage(srcPath, name) {
  const tasks = SIZES.map(async ({ suffix, width }) => {
    const outName = `${name}-${suffix}.webp`;
    const outPath = join(OUT_DIR, outName);
    try {
      await sharp(srcPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(outPath);
      console.log(`  ✓ ${outName}`);
    } catch (err) {
      console.error(`  ✗ ${outName}`, err.message);
    }
  });
  await Promise.all(tasks);
}

async function run() {
  console.log('— optimize-images.js —\n');
  console.log(`Source: ${SRC_DIR}`);
  console.log(`Output: ${OUT_DIR}\n`);

  await ensureDir(OUT_DIR);

  let entries;
  try {
    entries = await readdir(SRC_DIR);
  } catch {
    console.error(`Source folder not found: ${SRC_DIR}`);
    process.exit(1);
  }

  const images = entries.filter((f) => VALID_EXT.includes(extname(f).toLowerCase()));
  if (!images.length) {
    console.warn('No source images found in referencia/');
    return;
  }

  console.log(`Found ${images.length} image(s).\n`);

  for (const file of images) {
    const srcPath = join(SRC_DIR, file);
    const name = basename(file, extname(file)).replace(/\s+/g, '-').toLowerCase();
    console.log(`▸ ${file}`);
    await processImage(srcPath, name);
    console.log('');
  }

  console.log('Done.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
