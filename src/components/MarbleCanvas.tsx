'use client';

import { useEffect, useRef } from 'react';
import { HERO, INKS } from '@/lib/sheets';
import { WIDTH, circle, makeSheet, trace, type Blob } from '@/lib/marble';

/** One blob on the live sheet: where its points rest, and how far they've been pushed. */
interface Live { color: string; rest: Float32Array; push: Float32Array; at: Float32Array }
interface Spreading { x: number; y: number; r: number; age: number; turn: number; blob: Live }

const DROP_INKS = [INKS.sky, INKS.madder, '#F1F7EF', INKS.mint, INKS.ink, INKS.ochre];
const MAX_NEW = 28;
const SPREAD_TIME = 0.9;
/** After landing, a drop is drawn round into its neighbours. */
const TURN_TIME = 2.6;
/** Movement stops this long after the last touch. */
const SETTLE = 5;

const live = ({ color, pts }: Blob): Live => ({ color, rest: Float32Array.from(pts), push: new Float32Array(pts.length), at: new Float32Array(pts.length) });
const ease = (t: number) => 1 - (1 - t) ** 3;

/**
 * The homepage sheet, live. It starts identical to the still image beneath it,
 * takes a few drops of ink, then rests until someone stirs it or adds a drop.
 */
export default function MarbleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sheet = makeSheet(HERO);
    const blobs = sheet.blobs.map(live);
    const printed = blobs.length;
    let spreading: Spreading[] = [];
    let scale = 1, ox = 0, oy = 0;
    let frame = 0, last = 0, clock = 0, awake = SETTLE, inkAt = 0;
    let onScreen = true;
    let pointer: { x: number; y: number } | null = null;

    const measure = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      scale = Math.max(canvas.width / WIDTH, canvas.height);
      ox = (canvas.width - WIDTH * scale) / 2;
      oy = (canvas.height - scale) / 2;
    };

    const addDrop = (x: number, y: number, r: number) => {
      // Once the bath is full, the oldest new drop makes room.
      if (blobs.length - printed >= MAX_NEW) blobs.splice(printed, 1);
      const blob = live(circle(x, y, 0.002, DROP_INKS[inkAt++ % DROP_INKS.length], 110));
      blobs.push(blob);
      spreading.push({ x, y, r, age: 0, turn: inkAt % 2 ? 1.9 : -1.9, blob });
      wake();
    };

    const step = (dt: number) => {
      clock += dt;
      awake -= dt;
      for (const s of spreading) {
        if (s.age < 0) { s.age = Math.min(0, s.age + dt); continue; }
        const landed = (age: number) => ease(Math.min(1, age / SPREAD_TIME)) * s.r;
        const turned = (age: number) => { const t = Math.max(0, age - 0.25) / (TURN_TIME - 0.25); return t * t * (3 - 2 * t) * s.turn; };
        const from = landed(s.age), wasAt = turned(s.age);
        s.age = Math.min(TURN_TIME, s.age + dt);
        const to = landed(s.age), turn = turned(s.age) - wasAt;
        const grow = to * to - from * from;
        // Turning about a point off to one side is what pulls the circle into a comma.
        const px = s.x + s.r * 0.75, py = s.y + s.r * 0.6, reach = (s.r * 1.5) ** 2;
        for (const { rest } of blobs) {
          for (let i = 0; i < rest.length; i += 2) {
            const dx = rest[i] - s.x, dy = rest[i + 1] - s.y;
            const k = Math.sqrt(1 + grow / Math.max(dx * dx + dy * dy, 1e-7));
            const qx = s.x + dx * k - px, qy = s.y + dy * k - py;
            const a = turn * Math.exp(-(qx * qx + qy * qy) / reach);
            const c = Math.cos(a), n = Math.sin(a);
            rest[i] = px + qx * c - qy * n;
            rest[i + 1] = py + qx * n + qy * c;
          }
        }
      }
      spreading = spreading.filter((s) => s.age < TURN_TIME);

      // The bath breathes while it's awake and eases to a stop. Pushed ink drifts back.
      const breath = 0.006 * Math.min(1, Math.max(0, awake / 2)) * Math.min(1, clock / 1.5);
      const calm = Math.exp(-dt / 3.2);
      for (const { rest, push, at } of blobs) {
        for (let i = 0; i < rest.length; i += 2) {
          push[i] *= calm;
          push[i + 1] *= calm;
          const x = rest[i], y = rest[i + 1];
          at[i] = x + push[i] + breath * Math.sin(y * 5.1 + clock * 0.9);
          at[i + 1] = y + push[i + 1] + breath * Math.sin(x * 4.3 - clock * 0.7);
        }
      }
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = sheet.paper;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      for (const { color, at } of blobs) {
        ctx.beginPath();
        trace(at, ctx);
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000 || 0.016);
      last = now;
      step(dt);
      draw();
      frame = onScreen && (awake > 0 || spreading.length) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      awake = SETTLE;
      if (!frame && onScreen) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };

    const locate = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const dpr = canvas.width / box.width;
      return { x: ((e.clientX - box.left) * dpr - ox) / scale, y: ((e.clientY - box.top) * dpr - oy) / scale };
    };
    const stir = (e: PointerEvent) => {
      const p = locate(e);
      if (pointer) {
        const mx = p.x - pointer.x, my = p.y - pointer.y;
        const speed = Math.hypot(mx, my);
        if (speed > 0.0005 && speed < 0.3) {
          for (const { rest, push } of blobs) {
            for (let i = 0; i < rest.length; i += 2) {
              const dx = rest[i] + push[i] - p.x, dy = rest[i + 1] + push[i + 1] - p.y;
              const near = dx * dx + dy * dy;
              if (near > 0.09) continue;
              const k = 0.85 * Math.exp(-near / 0.011);
              push[i] += mx * k;
              push[i + 1] += my * k;
            }
          }
          wake();
        }
      }
      pointer = p;
    };
    const leave = () => { pointer = null; };
    const tap = (e: PointerEvent) => { const p = locate(e); addDrop(p.x, p.y, 0.055 + (inkAt % 3) * 0.014); };

    measure();
    step(0);
    draw();
    canvas.dataset.live = 'true';

    // The opening: five drops land, one after another, on the open side of the sheet.
    [[1.18, 0.3, 0.085], [0.86, 0.2, 0.05], [1.36, 0.62, 0.07], [1.02, 0.56, 0.045], [0.6, 0.14, 0.04]].forEach(([x, y, r], i) => {
      addDrop(x, y, r);
      spreading[spreading.length - 1].age = -(0.35 + i * 0.32);
    });

    const resize = new ResizeObserver(() => { measure(); draw(); });
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && awake > 0) wake();
    });
    watch.observe(canvas);
    canvas.addEventListener('pointermove', stir);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointerdown', tap);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener('pointermove', stir);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointerdown', tap);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
