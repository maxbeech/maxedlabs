import Link from 'next/link';
import { JsonLd, Marble } from '@/components/ui';
import { RESEARCH } from '@/content/research';
import { absolute } from '@/data/site';
import { longDate } from '@/lib/format';
import { crumbs, graph, organization, page } from '@/lib/seo';

export const metadata = page('/research', 'Research and white papers', 'Original studies from Maxed Labs brands on AI prices, Medicare, charity grants, travel costs and professional sport. Free data with every one.');

export default function Research() {
  return (
    <div className="wrap page">
      <JsonLd data={graph(organization, { '@type': 'CollectionPage', name: 'Maxed Labs Research', url: absolute('/research'), hasPart: RESEARCH.map((r) => ({ '@type': 'Article', headline: r.title, url: absolute(`/research/${r.slug}`), datePublished: r.published })) }, crumbs([['Home', '/'], ['Research', '/research']]))} />
      <h1>Research</h1>
      <p className="intro">Studies built on the data our brands work with every day. Each one shows its sources and comes with the figures to download.</p>
      <div className="report-rows">
        {RESEARCH.map((r) => (
          <article key={r.slug}>
            <Link href={`/research/${r.slug}`} className="cover" tabIndex={-1} aria-hidden="true"><Marble name={r.slug} sizes="(min-width: 900px) 34vw, 94vw" /></Link>
            <div>
              <h2><Link href={`/research/${r.slug}`}>{r.title}</Link></h2>
              <p>{r.standfirst}</p>
              <p className="meta">{r.kind}, {longDate(r.published)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
