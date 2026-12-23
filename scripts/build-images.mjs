/**
 * Prints every marbled cover, and turns brand icons and screenshots into web sizes.
 *
 *   npm run images                       covers only
 *   npm run images -- <icons> <shots>    also import raw icons and screenshots,
 *                                        named <domain>.<ext>
 */
import { mkdir, readdir, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';
import { makeSheet, toSvg } from '../src/lib/marble.ts';
import { HERO, cover } from '../src/lib/sheets.ts';
import { FEATURED } from '../src/data/brands.ts';
import { COVERS } from '../src/content/research/covers.ts';

const pub = new URL('../public/', import.meta.url).pathname;
const [icons, shots] = process.argv.slice(2);

async function print(options, name, width, height, small) {
  const art = await sharp(Buffer.from(toSvg(makeSheet(options), width, height))).png().toBuffer();
  await Promise.all([
    sharp(art).webp({ quality: 82 }).toFile(join(pub, `marble/${name}.webp`)),
    sharp(art).resize(small).webp({ quality: 82 }).toFile(join(pub, `marble/${name}-small.webp`)),
  ]);
}

await rm(join(pub, 'marble'), { recursive: true, force: true });
await mkdir(join(pub, 'marble'), { recursive: true });
await print(HERO, 'hero', 2400, 1500, 1200);
await Promise.all([
  ...FEATURED.map((b) => print(cover(b.slug, b.story.inks), b.slug, 1600, 1000, 640)),
  ...Object.entries(COVERS).map(([slug, inks]) => print(cover(slug, inks), slug, 1600, 1000, 640)),
]);
console.log(`Printed ${FEATURED.length + Object.keys(COVERS).length + 1} sheets`);

if (icons) {
  await mkdir(join(pub, 'brands/icons'), { recursive: true });
  const files = await readdir(icons);
  for (const b of FEATURED) {
    const file = files.find((f) => f.slice(0, -extname(f).length) === b.domain);
    if (!file) throw new Error(`No icon for ${b.domain}`);
    await sharp(join(icons, file), { density: 400 }).resize(96, 96, { fit: 'contain', background: '#ffffff00' })
      .webp({ quality: 90 }).toFile(join(pub, `brands/icons/${b.slug}.webp`));
  }
  console.log(`Imported ${FEATURED.length} icons`);
}

if (shots) {
  await mkdir(join(pub, 'brands/screens'), { recursive: true });
  await Promise.all(FEATURED.flatMap((b) => [1440, 720].map((w) =>
    sharp(join(shots, `${b.domain}.png`)).resize(w).webp({ quality: 80 }).toFile(join(pub, `brands/screens/${b.slug}-${w}.webp`)))));
  console.log(`Imported ${FEATURED.length} screenshots`);
}
