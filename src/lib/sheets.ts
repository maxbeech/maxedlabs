import type { SheetOptions } from './marble.ts';

/** House inks. Ink, moss and mint come from the logo; the rest are for marbling only. */
export const INKS = { ink: '#22223A', moss: '#2C6A45', mint: '#86D39E', madder: '#C5402F', ochre: '#E4A63A', sky: '#BBD8EA' } as const;

/** The homepage sheet. The still image and the live canvas are both drawn from this. */
export const HERO: SheetOptions = {
  seed: 'd',
  inks: [INKS.moss, INKS.ink, INKS.mint, INKS.ink, INKS.madder, INKS.sky],
  paper: INKS.moss, vein: '#F1F7EF', pools: 18, rings: 10, size: 0.062, combs: 2, swirls: 12,
};

export const cover = (seed: string, [main, second, third]: readonly string[]): SheetOptions => ({
  seed, inks: [main, second, main, third], paper: main, vein: '#FBFAF5', pools: 12, rings: 9, size: 0.07, combs: 2, swirls: 5,
});
