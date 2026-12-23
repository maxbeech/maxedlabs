// Checks the content the site is built from: brands, research, news and links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BRANDS, CATEGORIES, FEATURED, brandHref, brandUrl, tier } from '../src/data/brands.ts';
import { COVERS } from '../src/content/research/covers.ts';
import { GONE, isGone } from '../src/lib/gone.ts';
import { price, word, longDate } from '../src/lib/format.ts';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), 'utf8');
const json = (n) => JSON.parse(read(`src/data/research/${n}.json`));

test('brands are unique and complete', () => {
  for (const key of ['slug', 'name', 'domain']) assert.equal(new Set(BRANDS.map((b) => b[key])).size, BRANDS.length, `duplicate ${key}`);
  for (const b of BRANDS) {
    assert.ok(CATEGORIES.includes(b.category), b.name);
    assert.ok(b.line.endsWith('.') || b.line.endsWith('?'), `${b.name}: line needs a full stop`);
    assert.ok(b.line.length <= 70, `${b.name}: line is ${b.line.length} characters`);
    assert.ok(new URL(brandUrl(b)).hostname.endsWith(b.domain));
  }
});

test('the brands that matter most get the most room', () => {
  const names = (n) => tier(n).map((b) => b.slug).sort();
  assert.deepEqual(names(1), ['maindraw', 'openhelm', 'remery']);
  assert.deepEqual(names(2), ['helm7', 'plenence', 'slothdom', 'threadcamp']);
  assert.deepEqual(names(3), ['contextely', 'fest8', 'guardtwo', 'ledgeur', 'llm11', 'pilotthree', 'pilottwo', 'replicly', 'yawnmail']);
});

test('sites we chose to leave out stay out', () => {
  const domains = BRANDS.map((b) => b.domain);
  for (const d of ['teaseay.com', 'controlbook.ai', 'kickstherapy.com', 'smoothiewars.com', 'motetmusic.org', 'maxbeech.com']) assert.ok(!domains.includes(d), d);
  for (const slug of ['neverprompted', 'watermarkremoverpro']) assert.equal(BRANDS.find((b) => b.slug === slug).story, undefined);
});

test('named brands have a page, icon, screenshots and cover; the rest link straight out', () => {
  for (const b of FEATURED) {
    assert.equal(brandHref(b), `/brands/${b.slug}`);
    for (const f of [`brands/icons/${b.slug}.webp`, `brands/screens/${b.slug}-720.webp`, `brands/screens/${b.slug}-1440.webp`, `marble/${b.slug}.webp`, `marble/${b.slug}-small.webp`]) assert.ok(existsSync(join(root, 'public', f)), f);
  }
  for (const b of BRANDS.filter((x) => !x.story)) assert.equal(brandHref(b), brandUrl(b));
});

test('every report has a cover and a data file, and names real brands', () => {
  const files = readdirSync(join(root, 'src/content/research')).filter((f) => f.endsWith('.tsx'));
  assert.equal(files.length, Object.keys(COVERS).length);
  for (const f of files) {
    const src = read(`src/content/research/${f}`);
    const slug = src.match(/slug: '([^']+)'/)[1];
    assert.ok(COVERS[slug], `${slug}: no cover inks`);
    assert.ok(existsSync(join(root, `public/marble/${slug}.webp`)), slug);
    assert.ok(existsSync(join(root, 'public/data', src.match(/file: \{ name: '([^']+)'/)[1])), `${slug}: no data file`);
    for (const s of src.match(/brands: \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)) assert.ok(BRANDS.some((b) => b.slug === s[1]), `${slug}: unknown brand ${s[1]}`);
  }
});

test('Medicare figures add up', () => {
  const d = json('medicare');
  assert.equal(d.always + d.never + d.mixed, d.wide);
  assert.equal(d.wide, read('public/data/medicare-prior-authorization-by-drug.csv').trim().split('\n').length - 1);
  assert.ok(d.lowest <= d.median && d.median <= d.highest);
});

test('grant figures add up', () => {
  const d = json('grants');
  const sum = (rows, key) => rows.reduce((a, r) => a + r[key], 0);
  assert.equal(sum(d.oldBands, 'count') + d.oldOver, d.oldCount);
  assert.equal(sum(d.newBands, 'count'), d.afterCount);
  assert.ok(Math.abs(sum(d.months, 'share') - 100) < 0.6);
});

test('AI price pairs and ratios match the price list', () => {
  const d = json('models');
  assert.equal(d.models.length, d.count);
  assert.equal(d.models.filter((m) => m.output / m.input === 5 || Math.abs(m.output / m.input - 5) < 1e-9).length, d.fiveTimes);
  for (const p of d.matched) {
    const pair = p.models.map((n) => d.models.find((m) => m.model === n));
    assert.ok(pair.every((m) => m.input === p.input && m.output === p.output));
    assert.equal(new Set(pair.map((m) => m.vendor)).size, 2, 'a pair must be rivals');
  }
});

test('hotel and tennis figures add up', () => {
  const h = json('perdiem');
  assert.equal(h.up + h.same + h.down, h.places);
  assert.equal(h.changed2026, 0);
  for (const e of json('tennis').events) {
    const paid = Object.values(e.pay).reduce((a, p, i) => a + p * [1, 1, 2, 4, 8, 16][i], 0);
    assert.ok(Math.abs(paid - e.total) <= 8, e.event);
  }
});

test('agency pages are gone, and the proxy watches every one of them', () => {
  for (const p of ['/services', '/services/app-development', '/blog/web-development', '/pricing']) assert.ok(isGone(p), p);
  for (const p of ['/', '/brands', '/research', '/blogging', '/sitemap.xml', '/contact']) assert.ok(!isGone(p), p);
  const matcher = read('src/proxy.ts').match(/matcher: \[([^\]]+)\]/)[1];
  assert.deepEqual([...matcher.matchAll(/'([^']+)'/g)].map((m) => m[1]), GONE.map((g) => `${g}/:path*`));
});

test('formatting', () => {
  assert.deepEqual([price(0.5), price(63.36), price(424), price(1630.4)], ['$0.50', '$63.36', '$424', '$1,630']);
  assert.equal(word(5), 'five');
  assert.equal(longDate('2026-12-22'), '22 December 2026');
});
