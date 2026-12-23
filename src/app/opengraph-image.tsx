import { card } from '@/lib/og';
import { HERO } from '@/lib/sheets';

export const alt = 'Maxed Labs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return card(HERO, 'We build and own software brands.'); }
