#!/usr/bin/env node
/**
 * Integrates scraped Gerrymandy Realtors property data and images into the app.
 *
 * - Reads Scrapper/properties/all_properties.json
 * - Optimizes images to WebP at responsive widths (400, 640, 960, 1200)
 * - Writes optimized assets to public/property-images/
 * - Generates src/data/properties.seed.json
 *
 * Run: npm run integrate:properties
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { adaptScrapedProperty, deriveFilterMetadata, slugFromUrl } from './lib/scrape-adapter.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SCRAPER_DIR = path.join(ROOT, 'Scrapper', 'properties');
const OUTPUT_DIR = path.join(ROOT, 'public', 'property-images');
const SEED_PATH = path.join(ROOT, 'src', 'data', 'properties.seed.json');
const META_PATH = path.join(ROOT, 'src', 'data', 'properties.meta.json');

const WIDTHS = [400, 640, 960, 1200];
const WEBP_QUALITY = 82;

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function emptyDir(dir) {
  await fs.rm(dir, { recursive: true, force: true });
  await ensureDir(dir);
}

function imageStem(filename) {
  return path.parse(filename).name;
}

async function optimizeImage(inputPath, outputDir, stem) {
  const image = sharp(inputPath, { failOn: 'none' });
  const metadata = await image.metadata();
  const aspect = metadata.width && metadata.height ? metadata.width / metadata.height : 16 / 10;

  const outputs = [];
  for (const width of WIDTHS) {
    const outName = `${stem}-${width}.webp`;
    const outPath = path.join(outputDir, outName);
    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toFile(outPath);
    outputs.push({
      width,
      path: `property-images/${path.basename(outputDir)}/${outName}`,
      height: Math.round(width / aspect),
    });
  }

  return {
    defaultPath: outputs.find((o) => o.width === 960)?.path || outputs.at(-1).path,
    width: metadata.width || 1200,
    height: metadata.height || Math.round(1200 / aspect),
    variants: outputs,
  };
}

async function processPropertyImages(slug, imageFiles) {
  const sourceDir = path.join(SCRAPER_DIR, slug);
  const targetDir = path.join(OUTPUT_DIR, slug);
  await ensureDir(targetDir);

  const paths = [];
  const meta = [];

  const sorted = [...imageFiles].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  for (const filename of sorted) {
    const inputPath = path.join(sourceDir, filename);
    try {
      await fs.access(inputPath);
    } catch {
      console.warn(`  ⚠ Missing image file: ${inputPath}`);
      continue;
    }

    const stem = imageStem(filename);
    const result = await optimizeImage(inputPath, targetDir, stem);
    paths.push(result.defaultPath);
    meta.push({ stem, ...result });
  }

  return { paths, meta };
}

async function main() {
  console.log('🏠 Integrating scraped property data...\n');

  const rawJson = await fs.readFile(path.join(SCRAPER_DIR, 'all_properties.json'), 'utf8');
  const rawProperties = JSON.parse(rawJson);

  await emptyDir(OUTPUT_DIR);

  const properties = [];
  let totalImagesProcessed = 0;
  let totalBytesBefore = 0;
  let totalBytesAfter = 0;
  const issues = [];

  for (let index = 0; index < rawProperties.length; index += 1) {
    const raw = rawProperties[index];
    const slug = slugFromUrl(raw.url);
    console.log(`[${index + 1}/${rawProperties.length}] ${raw.title}`);

    if (!slug) {
      issues.push({ title: raw.title, issue: 'Missing slug from URL' });
      continue;
    }

    const imageFiles = raw.images || [];
    const { paths, meta } = await processPropertyImages(slug, imageFiles);
    totalImagesProcessed += imageFiles.length;

    for (const filename of imageFiles) {
      const inputPath = path.join(SCRAPER_DIR, slug, filename);
      try {
        const stat = await fs.stat(inputPath);
        totalBytesBefore += stat.size;
      } catch {
        /* skip */
      }
    }

    for (const item of meta) {
      for (const variant of item.variants) {
        try {
          const stat = await fs.stat(path.join(ROOT, 'public', variant.path));
          totalBytesAfter += stat.size;
        } catch {
          /* skip */
        }
      }
    }

    const property = adaptScrapedProperty(raw, index, paths);

    if (!property.bedrooms) {
      issues.push({ title: property.title, issue: 'Bedrooms could not be parsed — defaulted in UI' });
      property.bedrooms = 3;
      property.bathrooms = Math.max(property.bathrooms, 3);
    }

    if (!property.priceValue) {
      issues.push({ title: property.title, issue: 'Price could not be parsed' });
    }

    if (!paths.length) {
      issues.push({ title: property.title, issue: 'No images processed' });
    }

    if (meta[0]) {
      property.imageWidth = meta[0].width;
      property.imageHeight = meta[0].height;
    }

    properties.push(property);
  }

  const filters = deriveFilterMetadata(properties);
  const seed = { properties, filters, importedAt: new Date().toISOString() };

  await fs.writeFile(SEED_PATH, `${JSON.stringify(seed, null, 2)}\n`);
  await fs.writeFile(
    META_PATH,
    `${JSON.stringify(
      {
        propertyCount: properties.length,
        imagesProcessed: totalImagesProcessed,
        bytesBefore: totalBytesBefore,
        bytesAfter: totalBytesAfter,
        compressionRatio: totalBytesBefore ? (1 - totalBytesAfter / (totalBytesBefore * WIDTHS.length)).toFixed(2) : null,
        issues,
      },
      null,
      2,
    )}\n`,
  );

  console.log('\n✅ Integration complete');
  console.log(`   Properties: ${properties.length}`);
  console.log(`   Source images: ${totalImagesProcessed}`);
  console.log(`   Optimized variants: ${totalImagesProcessed * WIDTHS.length} WebP files`);
  console.log(`   Seed data: ${SEED_PATH}`);
  if (issues.length) {
    console.log(`   ⚠ Issues: ${issues.length} (see properties.meta.json)`);
  }
}

main().catch((error) => {
  console.error('Integration failed:', error);
  process.exit(1);
});
