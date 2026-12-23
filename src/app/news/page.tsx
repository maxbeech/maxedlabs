import Link from 'next/link';
import { JsonLd } from '@/components/ui';
import { NEWS } from '@/content/news';
import { SITE } from '@/data/site';
import { longDate } from '@/lib/format';
import { crumbs, graph, organization, page } from '@/lib/seo';

export const metadata = page('/news', 'News and press releases', 'Announcements from Maxed Labs and its software brands, with contact details for journalists.');

export default function News() {
  return (
    <div className="wrap page">
      <JsonLd data={graph(organization, crumbs([['Home', '/'], ['News', '/news']]))} />
      <h1>News</h1>
      <p className="intro">Announcements from Maxed Labs and our brands. Journalists can reach us at <a href={`mailto:${SITE.email}?subject=Press`}>{SITE.email}</a>.</p>
      <ul className="news-list full">
        {NEWS.map((n) => <li key={n.slug}><div><h2><Link href={`/news/${n.slug}`}>{n.title}</Link></h2><p>{n.description}</p></div><time dateTime={n.published}>{longDate(n.published)}</time></li>)}
      </ul>
    </div>
  );
}
