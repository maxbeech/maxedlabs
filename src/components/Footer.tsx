import Link from 'next/link';
import { FEATURED } from '@/data/brands';
import { SITE } from '@/data/site';
import { RESEARCH } from '@/content/research';
import { Marble } from './ui';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-strip"><Marble name="hero" /></div>
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">{SITE.name}</p>
          <p>{SITE.place}</p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
        <nav aria-label="Brands" className="footer-brands">
          <h2>Brands</h2>
          <ul>{FEATURED.map((b) => <li key={b.slug}><Link href={`/brands/${b.slug}`}>{b.name}</Link></li>)}<li><Link href="/brands">All brands</Link></li></ul>
        </nav>
        <nav aria-label="Research">
          <h2>Research</h2>
          <ul>{RESEARCH.slice(0, 5).map((r) => <li key={r.slug}><Link href={`/research/${r.slug}`}>{r.short}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy-policy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} {SITE.legalName}</p>
    </footer>
  );
}
