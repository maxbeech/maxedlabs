import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Board, BrandIcon, BrandLink, Crumbs, JsonLd, Marble } from '@/components/ui';
import { RESEARCH } from '@/content/research';
import { BRANDS, FEATURED, brandUrl } from '@/data/brands';
import { absolute } from '@/data/site';
import { ORG_ID, crumbs, graph, organization, page } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => FEATURED.map(({ slug }) => ({ slug }));
const find = async (params: Props['params']) => { const { slug } = await params; return FEATURED.find((b) => b.slug === slug); };

export async function generateMetadata({ params }: Props) {
  const b = await find(params);
  return b ? page(`/brands/${b.slug}`, `${b.name}: ${b.line.replace(/\.$/, '')}`, b.story.intro.length > 160 ? `${b.story.headline}. ${b.line} For ${b.story.audience[0].toLowerCase()}${b.story.audience.slice(1)}.` : b.story.intro) : {};
}

export default async function BrandPage({ params }: Props) {
  const b = await find(params);
  if (!b) notFound();
  const { story } = b;
  const reports = RESEARCH.filter((r) => r.brands.includes(b.slug));
  const related = BRANDS.filter((x) => x.category === b.category && x.slug !== b.slug).slice(0, 6);
  return (
    <div className="wrap page brand-page">
      <JsonLd data={graph(organization, {
        '@type': 'WebPage', url: absolute(`/brands/${b.slug}`), name: b.name, description: story.intro,
        about: { '@type': 'Brand', name: b.name, url: brandUrl(b), description: b.line, logo: absolute(`/brands/icons/${b.slug}.webp`) }, publisher: { '@id': ORG_ID },
      }, crumbs([['Home', '/'], ['Brands', '/brands'], [b.name, `/brands/${b.slug}`]]))} />
      <Crumbs trail={[{ href: '/brands', label: 'Brands' }]} />
      <header className="brand-head">
        <div>
          <p className="brand-name"><BrandIcon brand={b} size={48} />{b.name}</p>
          <h1>{story.headline}</h1>
        </div>
        <div>
          <p className="intro">{story.intro}</p>
          <p className="actions"><a href={brandUrl(b)} className="button">Visit {b.name}</a></p>
        </div>
      </header>
      <a href={brandUrl(b)} className="brand-board" tabIndex={-1} aria-hidden="true"><Board brand={b} eager sizes="(min-width: 1280px) 1200px, 94vw" /></a>
      <section aria-label={`What ${b.name} does`} className="does">
        {story.does.map((d) => <div key={d.title}><h2>{d.title}</h2><p>{d.text}</p></div>)}
      </section>
      <dl className="facts">
        <div><dt>Made for</dt><dd>{story.audience}</dd></div>
        <div><dt>Subject</dt><dd>{b.category}</dd></div>
        <div><dt>Website</dt><dd><a href={brandUrl(b)}>{b.domain}</a></dd></div>
      </dl>
      {reports.length > 0 && (
        <section className="section-tight">
          <h2>Research using {b.name} data</h2>
          {reports.map((r) => (
            <article key={r.slug} className="lead-report small">
              <Link href={`/research/${r.slug}`} className="cover" tabIndex={-1} aria-hidden="true"><Marble name={r.slug} sizes="(min-width: 900px) 40vw, 94vw" /></Link>
              <div><h3><Link href={`/research/${r.slug}`}>{r.title}</Link></h3><p>{r.standfirst}</p></div>
            </article>
          ))}
        </section>
      )}
      <section className="section-tight">
        <h2>More in {b.category.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</h2>
        <ul className="plain-list">{related.map((x) => <li key={x.slug}><BrandLink brand={x}><strong>{x.name}</strong><span>{x.line}</span></BrandLink></li>)}</ul>
      </section>
    </div>
  );
}
