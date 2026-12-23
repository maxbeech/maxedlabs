import Link from 'next/link';
import MarbleCanvas from '@/components/MarbleCanvas';
import { Board, BrandIcon, JsonLd, Marble } from '@/components/ui';
import { NEWS } from '@/content/news';
import { RESEARCH } from '@/content/research';
import { BRANDS, CATEGORIES, tier, type Brand } from '@/data/brands';
import { SITE, absolute } from '@/data/site';
import { anchor } from '@/lib/anchor';
import { longDate } from '@/lib/format';
import { ORG_ID, graph, organization, page } from '@/lib/seo';

export const metadata = page('/', `${SITE.name}: software brands and research`, SITE.description);

const Showcase = ({ brand, className, sizes, eager }: { brand: Brand; className: string; sizes: string; eager?: boolean }) => (
  <Link href={`/brands/${brand.slug}`} className={`showcase ${className}`}>
    <Board brand={brand} sizes={sizes} eager={eager} />
    <span className="showcase-text">
      <BrandIcon brand={brand} />
      <span><strong>{brand.name}</strong><span>{brand.line}</span></span>
    </span>
  </Link>
);

export default function Home() {
  const [lead, ...rest] = RESEARCH;
  const [first, ...pair] = tier(1);
  return (
    <>
      <JsonLd data={graph(organization, { '@type': 'WebSite', name: SITE.name, url: absolute('/'), publisher: { '@id': ORG_ID } })} />
      <section className="hero">
        <Marble name="hero" eager />
        <MarbleCanvas />
        <div className="hero-label">
          <h1>We build and own software brands.</h1>
          <p>There are {BRANDS.length} here, for everything from tennis tournaments to trust tax returns. We publish what we learn from their data, too.</p>
          <p className="actions"><Link href="/brands" className="button">See all brands</Link><Link href="/research">Read the research</Link></p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="brands">
        <h2 id="brands">Our brands</h2>
        <div className="showcases">
          <Showcase brand={first} className="lead" sizes="(min-width: 1280px) 1200px, 94vw" />
          {pair.map((b) => <Showcase key={b.slug} brand={b} className="half" sizes="(min-width: 800px) 46vw, 94vw" />)}
          {tier(2).map((b) => <Showcase key={b.slug} brand={b} className="quarter" sizes="(min-width: 1000px) 23vw, 46vw" />)}
        </div>
        <ul className="brand-list">
          {tier(3).map((b) => (
            <li key={b.slug}><Link href={`/brands/${b.slug}`}><BrandIcon brand={b} /><span><strong>{b.name}</strong><span>{b.line}</span></span></Link></li>
          ))}
        </ul>
        <div className="by-category">
          <h3>Browse by subject</h3>
          <ul>{CATEGORIES.map((c) => <li key={c}><Link href={`/brands#${anchor(c)}`}>{c} <span>{BRANDS.filter((b) => b.category === c).length}</span></Link></li>)}</ul>
        </div>
      </section>

      <section className="tint" aria-labelledby="research">
        <div className="wrap section">
          <h2 id="research">Research</h2>
          <article className="lead-report">
            <Link href={`/research/${lead.slug}`} className="cover" tabIndex={-1} aria-hidden="true"><Marble name={lead.slug} sizes="(min-width: 900px) 50vw, 94vw" /></Link>
            <div>
              <h3><Link href={`/research/${lead.slug}`}>{lead.title}</Link></h3>
              <p>{lead.standfirst}</p>
              <p className="meta">{lead.kind}, {longDate(lead.published)}</p>
            </div>
          </article>
          <ul className="report-grid">
            {rest.map((r) => (
              <li key={r.slug}>
                <Link href={`/research/${r.slug}`} className="cover" tabIndex={-1} aria-hidden="true"><Marble name={r.slug} sizes="(min-width: 900px) 23vw, 46vw" /></Link>
                <h3><Link href={`/research/${r.slug}`}>{r.title}</Link></h3>
                <p className="meta">{r.kind}</p>
              </li>
            ))}
          </ul>
          <p className="more"><Link href="/research">All research</Link></p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="news">
        <h2 id="news">News</h2>
        <ul className="news-list">
          {NEWS.slice(0, 3).map((n) => <li key={n.slug}><Link href={`/news/${n.slug}`}>{n.title}</Link><time dateTime={n.published}>{longDate(n.published)}</time></li>)}
        </ul>
        <p className="more"><Link href="/news">All news</Link></p>
      </section>
    </>
  );
}
