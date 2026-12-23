import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Crumbs, JsonLd } from '@/components/ui';
import { NEWS, release, releaseReport } from '@/content/news';
import { BRANDS } from '@/data/brands';
import { SITE } from '@/data/site';
import { longDate } from '@/lib/format';
import { page, releaseSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => NEWS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const n = release((await params).slug);
  return n ? page(`/news/${n.slug}`, n.title, n.description, { openGraph: { type: 'article', publishedTime: n.published } }) : {};
}

export default async function ReleasePage({ params }: Props) {
  const n = release((await params).slug);
  if (!n) notFound();
  const study = releaseReport(n);
  return (
    <article className="wrap page">
      <JsonLd data={releaseSchema(n)} />
      <Crumbs trail={[{ href: '/news', label: 'News' }]} />
      <header className="report-head">
        <h1>{n.title}</h1>
        <p className="meta">Press release, <time dateTime={n.published}>{longDate(n.published)}</time></p>
      </header>
      <div className="prose release">
        <n.Body />
        {study && <p><Link href={`/research/${study.slug}`} className="button">Read the full {study.kind.toLowerCase()}</Link></p>}
        <section className="method">
          <h2>About Maxed Labs</h2>
          <p>{SITE.legalName} builds and owns {BRANDS.length} software brands across business, finance, health, law, property and everyday life. It’s based in London.</p>
          <p>Press contact: <a href={`mailto:${SITE.email}?subject=Press`}>{SITE.email}</a></p>
        </section>
      </div>
    </article>
  );
}
