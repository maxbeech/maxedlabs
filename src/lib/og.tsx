import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { makeSheet, toSvg } from './marble';
import type { SheetOptions } from './marble';

export const size = { width: 1200, height: 630 };

/** Social card: a paper label on a marbled board, like the site itself. */
export async function card(sheet: SheetOptions, title: string, note = 'Maxed Labs') {
  const font = (w: number) => readFile(join(process.cwd(), `src/fonts/schibsted-grotesk-latin-${w}-normal.woff`));
  const [medium, bold] = await Promise.all([font(500), font(700)]);
  const art = `data:image/svg+xml;base64,${Buffer.from(toSvg(makeSheet(sheet), size.width, size.height)).toString('base64')}`;
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'flex-end', padding: 56 }}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img src={art} width={size.width} height={size.height} style={{ position: 'absolute', top: 0, left: 0 }} />
      <div style={{ display: 'flex', flexDirection: 'column', background: '#fff', color: '#22223A', padding: '40px 48px 44px', maxWidth: 860 }}>
        <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>{note}</div>
        <div style={{ fontSize: title.length > 70 ? 46 : 58, fontWeight: 500, lineHeight: 1.12, letterSpacing: '-0.02em' }}>{title}</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Schibsted', data: medium, weight: 500 }, { name: 'Schibsted', data: bold, weight: 700 }] },
  );
}
