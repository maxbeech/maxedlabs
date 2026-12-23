import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { SITE } from '@/data/site';
import '@/styles/site.css';

const sans = localFont({ src: '../fonts/schibsted-grotesk-latin-wght-normal.woff2', variable: '--sans', weight: '400 900', display: 'swap' });
const serif = localFont({
  src: [
    { path: '../fonts/source-serif-4-latin-wght-normal.woff2', style: 'normal', weight: '200 900' },
    { path: '../fonts/source-serif-4-latin-wght-italic.woff2', style: 'italic', weight: '200 900' },
  ],
  variable: '--serif', display: 'swap', preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: software brands and research`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${SITE.name} research and news` }] } },
};
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
