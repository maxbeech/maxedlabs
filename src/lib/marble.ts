/**
 * Marbled paper, drawn the way it's made.
 *
 * A drop of ink on water pushes the ink already there outwards without changing
 * its area. For a drop of radius r at C, every other point P moves to
 *   C + (P - C) * sqrt(1 + r² / |P - C|²)
 * Drawing a comb through the bath drags nearby points along with it, less the
 * further away they are. (Jaffer, "The Mathematics of Marbling"; Lu et al. 2012.)
 *
 * Units: the sheet is WIDTH × 1. Everything is seeded, so a sheet looks the same
 * on the server, in the image script and in the browser.
 */
export const WIDTH = 1.6;
const MAX_EDGE = 0.014;

export interface Blob {
  color: string;
  /** x0, y0, x1, y1, … */
  pts: number[];
}

export interface Sheet {
  paper: string;
  blobs: Blob[];
}

/** Mulberry32: small, fast, repeatable. */
export function seeded(seed: string | number) {
  let a = typeof seed === 'number' ? seed : [...seed].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Split any edge that has been stretched, so curves stay smooth. */
function refine(blob: Blob) {
  const { pts } = blob;
  const n = pts.length;
  let out: number[] | null = null;
  for (let i = 0; i < n; i += 2) {
    const x = pts[i], y = pts[i + 1];
    const nx = pts[(i + 2) % n], ny = pts[(i + 3) % n];
    const long = Math.hypot(nx - x, ny - y) > MAX_EDGE;
    if (long && !out) out = pts.slice(0, i);
    if (out) {
      out.push(x, y);
      if (long) out.push((x + nx) / 2, (y + ny) / 2);
    }
  }
  if (out) blob.pts = out;
}

/** Push every blob out of the way of ink spreading at (cx, cy) by area r². */
export function spread(blobs: Blob[], cx: number, cy: number, r2: number) {
  for (const blob of blobs) {
    const { pts } = blob;
    for (let i = 0; i < pts.length; i += 2) {
      const dx = pts[i] - cx, dy = pts[i + 1] - cy;
      const k = Math.sqrt(1 + r2 / Math.max(dx * dx + dy * dy, 1e-9));
      pts[i] = cx + dx * k;
      pts[i + 1] = cy + dy * k;
    }
    refine(blob);
  }
}

export function circle(cx: number, cy: number, r: number, color: string, n = 72): Blob {
  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  return { color, pts };
}

export function drop(sheet: Sheet, cx: number, cy: number, r: number, color: string) {
  spread(sheet.blobs, cx, cy, r * r);
  sheet.blobs.push(circle(cx, cy, r, color));
}

/** Draw a comb through (x, y) along `angle`. `pull` is how far ink travels on the line, `reach` how wide it's felt. */
export function comb(sheet: Sheet, x: number, y: number, angle: number, pull: number, reach: number) {
  const mx = Math.cos(angle), my = Math.sin(angle);
  for (const blob of sheet.blobs) {
    const { pts } = blob;
    for (let i = 0; i < pts.length; i += 2) {
      const d = Math.abs((pts[i] - x) * -my + (pts[i + 1] - y) * mx);
      const k = (pull * reach) / (reach + d * d / reach);
      pts[i] += mx * k;
      pts[i + 1] += my * k;
    }
    refine(blob);
  }
}

/** Turn the ink around (cx, cy), most at the centre and fading out by `reach`. */
export function swirl(sheet: Sheet, cx: number, cy: number, turn: number, reach: number) {
  for (const blob of sheet.blobs) {
    const { pts } = blob;
    for (let i = 0; i < pts.length; i += 2) {
      const dx = pts[i] - cx, dy = pts[i + 1] - cy;
      const a = turn * Math.exp(-(dx * dx + dy * dy) / (reach * reach));
      const c = Math.cos(a), s = Math.sin(a);
      pts[i] = cx + dx * c - dy * s;
      pts[i + 1] = cy + dx * s + dy * c;
    }
    refine(blob);
  }
}

export interface SheetOptions {
  seed: string;
  /** Strongest first. */
  inks: readonly string[];
  /** What the ink floats on. */
  paper: string;
  /** The fine line between inks. */
  vein: string;
  /** Places the ink is dropped. */
  pools: number;
  /** Drops at each place, one inside another. */
  rings: number;
  /** Size of a drop. */
  size: number;
  combs: number;
  swirls: number;
}

export function makeSheet({ seed, inks, paper, vein, pools, rings, size, combs, swirls }: SheetOptions): Sheet {
  const rnd = seeded(seed);
  const between = (a: number, z: number) => a + rnd() * (z - a);
  const sheet: Sheet = { paper, blobs: [] };
  const order = inks.flatMap((c) => [c, vein]);
  const cols = Math.ceil(Math.sqrt(pools * WIDTH));
  const rows = Math.ceil(pools / cols);
  const centres = Array.from({ length: cols * rows }, (_, i) => ({
    x: (((i % cols) + between(0.15, 0.85)) / cols) * WIDTH,
    y: (Math.floor(i / cols) + between(0.15, 0.85)) / rows,
    first: Math.floor(rnd() * order.length),
  }));
  for (let ring = 0; ring < rings; ring++) {
    for (const c of centres) {
      const at = (c.first + ring) % order.length;
      const r = size * (order[at] === vein ? between(0.22, 0.42) : between(0.55, 1.35));
      drop(sheet, c.x + between(-0.02, 0.02), c.y + between(-0.02, 0.02), r, order[at]);
    }
  }
  const lean = between(-0.35, 0.35);
  for (let i = 0; i < combs; i++) {
    const across = (i + 0.5) / combs - 0.5;
    comb(sheet, WIDTH / 2 - Math.sin(lean) * across * WIDTH, 0.5 + Math.cos(lean) * across * 1.3, lean + (i % 2 ? Math.PI : 0), between(0.1, 0.2), between(0.035, 0.07));
  }
  for (let i = 0; i < swirls; i++) {
    swirl(sheet, between(0.15, WIDTH - 0.15), between(0.15, 0.85), between(1.2, 2.4) * (rnd() < 0.5 ? -1 : 1), between(0.16, 0.3));
  }
  return sheet;
}

/** Trace a blob as a smooth closed curve through the midpoints of its edges. */
export function trace(pts: ArrayLike<number>, path: { moveTo(x: number, y: number): void; quadraticCurveTo(a: number, b: number, x: number, y: number): void; closePath(): void }) {
  const n = pts.length;
  path.moveTo((pts[n - 2] + pts[0]) / 2, (pts[n - 1] + pts[1]) / 2);
  for (let i = 0; i < n; i += 2) {
    const j = (i + 2) % n;
    path.quadraticCurveTo(pts[i], pts[i + 1], (pts[i] + pts[j]) / 2, (pts[i + 1] + pts[j + 1]) / 2);
  }
  path.closePath();
}

/** The sheet as SVG, cropped to fill width × height. */
export function toSvg(sheet: Sheet, width: number, height: number) {
  const s = Math.max(width / WIDTH, height);
  const ox = (width - WIDTH * s) / 2, oy = (height - s) / 2;
  const f = (v: number, o: number) => (v * s + o).toFixed(1);
  const paths = sheet.blobs.map(({ pts, color }) => {
    let d = '';
    trace(pts, {
      moveTo: (x, y) => { d += `M${f(x, ox)} ${f(y, oy)}`; },
      quadraticCurveTo: (a, b, x, y) => { d += `Q${f(a, ox)} ${f(b, oy)} ${f(x, ox)} ${f(y, oy)}`; },
      closePath: () => { d += 'Z'; },
    });
    return `<path fill="${color}" d="${d}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${sheet.paper}"/>${paths.join('')}</svg>`;
}
