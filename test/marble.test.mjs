import { test } from 'node:test';
import assert from 'node:assert/strict';
import { circle, drop, makeSheet, toSvg } from '../src/lib/marble.ts';
import { HERO, cover } from '../src/lib/sheets.ts';

const area = ({ pts }) => {
  let a = 0;
  for (let i = 0; i < pts.length; i += 2) { const j = (i + 2) % pts.length; a += pts[i] * pts[j + 1] - pts[j] * pts[i + 1]; }
  return Math.abs(a / 2);
};

test('the same seed always prints the same sheet', () => {
  const inks = ['#112233', '#445566', '#778899'];
  assert.equal(toSvg(makeSheet(cover('a', inks)), 80, 50), toSvg(makeSheet(cover('a', inks)), 80, 50));
  assert.notEqual(toSvg(makeSheet(cover('a', inks)), 80, 50), toSvg(makeSheet(cover('b', inks)), 80, 50));
});

test('ink keeps its area when another drop pushes it', () => {
  const sheet = { paper: '#fff', blobs: [circle(0.5, 0.5, 0.1, '#000')] };
  const before = area(sheet.blobs[0]);
  drop(sheet, 0.72, 0.5, 0.12, '#f00');
  assert.ok(Math.abs(area(sheet.blobs[0]) / before - 1) < 0.02);
  drop(sheet, 0.5, 0.5, 0.05, '#0f0');
  assert.ok(area(sheet.blobs[0]) > before, 'ink pushed from inside becomes a ring');
});

test('the homepage sheet is light enough to animate', () => {
  const points = makeSheet(HERO).blobs.reduce((n, b) => n + b.pts.length / 2, 0);
  assert.ok(points < 32000, `${points} points`);
  assert.ok(makeSheet(HERO).blobs.every((b) => b.pts.every(Number.isFinite)));
});
