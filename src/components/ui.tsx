import Link from 'next/link';
import type { ReactNode } from 'react';
import { brandHref, type Brand } from '@/data/brands';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** A marbled sheet. Decorative, so it has no alt text. */
export function Marble({ name, eager, sizes = '100vw' }: { name: string; eager?: boolean; sizes?: string }) {
  return (
    <img
      className="marble" src={`/marble/${name}.webp`} srcSet={`/marble/${name}-small.webp ${name === 'hero' ? 1200 : 640}w, /marble/${name}.webp ${name === 'hero' ? 2400 : 1600}w`}
      sizes={sizes} width={1600} height={1000} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
    />
  );
}

export function BrandIcon({ brand, size = 40 }: { brand: Brand; size?: number }) {
  return <img className="brand-icon" src={`/brands/icons/${brand.slug}.webp`} width={size} height={size} alt="" loading="lazy" decoding="async" />;
}

/** A brand's website, resting on its own marbled sheet. */
export function Board({ brand, eager, sizes }: { brand: Brand; eager?: boolean; sizes: string }) {
  return (
    <div className="board">
      <Marble name={brand.slug} sizes={sizes} eager={eager} />
      <img
        className="board-screen" src={`/brands/screens/${brand.slug}-1440.webp`} srcSet={`/brands/screens/${brand.slug}-720.webp 720w, /brands/screens/${brand.slug}-1440.webp 1440w`}
        sizes={sizes} width={1440} height={960} alt={`The ${brand.name} website`} loading={eager ? 'eager' : 'lazy'} decoding="async"
      />
    </div>
  );
}

/** Links to a brand's page here, or straight to its own site if it hasn't got one. */
export function BrandLink({ brand, className, children }: { brand: Brand; className?: string; children: ReactNode }) {
  return brand.story
    ? <Link href={brandHref(brand)} className={className}>{children}</Link>
    : <a href={brandHref(brand)} className={className}>{children}</a>;
}

export function Crumbs({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>{trail.map((t) => <li key={t.href}><Link href={t.href}>{t.label}</Link></li>)}</ol>
    </nav>
  );
}
