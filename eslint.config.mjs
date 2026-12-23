import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...ts,
  // Images are sized ahead of time by scripts/build-images.mjs, so the server never resizes any.
  { rules: { '@next/next/no-img-element': 'off' } },
  { ignores: ['.next/**', 'next-env.d.ts'] },
];
export default config;
