import Link from 'next/link';
import { notFound } from 'next/navigation';
import CopyButton from '@/components/CopyButton';
import { BrandLink, Crumbs, JsonLd, Marble } from '@/components/ui';
import { RESEARCH, report } from '@/content/research';
import { brand } from '@/data/brands';
import { SITE, absolute } from '@/data/site';
import { longDate } from '@/lib/format';
import { page, reportSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => RESEARCH.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const r = report((await params).slug);
  return r ? page(`/research/${r.slug}`, r.seoTitle, r.description, { openGraph: { type: 'article', publishedTime: r.published, modifiedTime: r.updated ?? r.published } }) : {};
}

export default async function ReportPage({ params }: Props) {
  const r = report((await params).slug);
  if (!r) notFound();
  const brands = r.brands.map((s) => brand(s)!);
  const url = absolute(`/research/${r.slug}`);
  const citation = `Maxed Labs Research (${r.published.slice(0, 4)}). ${r.title}. ${SITE.name}. ${url}`;
  const others = RESEARCH.filter((x) => x.slug !== r.slug).slice(0, 3);
  return (
    <article className="report">
      <JsonLd data={reportSchema(r)} />
      <div className="wrap page">
        <Crumbs trail={[{ href: '/research', label: 'Research' }]} />
        <header className="report-head">
          <h1>{r.title}</h1>
          <p className="intro">{r.standfirst}</p>
          <dl className="report-meta">
            <div><dt>By</dt><dd>Maxed Labs Research</dd></div>
            <div><dt>Data from</dt><dd>{brands.map((b, i) => <span key={b.slug}>{i > 0 && ' and '}<BrandLink brand={b}>{b.name}</BrandLink></span>)}</dd></div>
            <div><dt>Published</dt><dd><time dateTime={r.published}>{longDate(r.published)}</time></dd></div>
            <div><dt>Covers</dt><dd>{r.covers}</dd></div>
          </dl>
        </header>
      </div>
      <div className="report-cover"><Marble name={r.slug} eager /></div>
      <div className="wrap prose">
        <section className="findings" aria-labelledby="findings"><h2 id="findings">Main findings</h2><ul>{r.findings.map((f) => <li key={f}>{f}</li>)}</ul></section>
        <r.Body />
        <section className="method" aria-labelledby="method">
          <h2 id="method">How we did it</h2>
          {r.method.map((m) => <p key={m}>{m}</p>)}
          <h3>What this can’t tell you</h3>
          <ul>{r.limits.map((l) => <li key={l}>{l}</li>)}</ul>
          <h3>Sources</h3>
          <ul>{r.sources.map((s) => <li key={s.url}><a href={s.url}>{s.name}</a></li>)}</ul>
          <p>{brands.map((b) => b.name).join(' and ')} {brands.length > 1 ? 'are' : 'is'} owned by {SITE.name}.</p>
        </section>
        <section className="reuse" aria-labelledby="reuse">
          <h2 id="reuse">Use this research</h2>
          <p>You’re welcome to quote these figures and charts with a link to this page.</p>
          <p className="actions"><a href={`/data/${r.file.name}`} download className="button">Download the data (CSV)</a><CopyButton text={citation} label="Copy citation" /></p>
          <p className="small">{r.file.what}.</p>
          <p className="citation">{citation}</p>
          <p className="small">Questions, or a correction? <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(r.short)}`}>{SITE.email}</a></p>
        </section>
      </div>
      <aside className="wrap section-tight" aria-labelledby="next">
        <h2 id="next">More research</h2>
        <ul className="report-grid three">
          {others.map((x) => (
            <li key={x.slug}>
              <Link href={`/research/${x.slug}`} className="cover" tabIndex={-1} aria-hidden="true"><Marble name={x.slug} sizes="(min-width: 900px) 30vw, 46vw" /></Link>
              <h3><Link href={`/research/${x.slug}`}>{x.title}</Link></h3>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
