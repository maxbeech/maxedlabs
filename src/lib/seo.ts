import type { Metadata } from 'next';
import { SITE, absolute } from '@/data/site';
import type { Report } from '@/content/research';
import type { Release } from '@/content/news';

export const ORG_ID = `${SITE.url}/#organization`;

/** Search results cut titles at about 60 characters, so our name only goes on when it fits. */
export const fullTitle = (title: string) => (title.includes(SITE.name) || title.length > 47 ? title : `${title} | ${SITE.name}`);

/** Title, description, canonical and social tags for a page. */
export function page(path: string, title: string, description: string, extra: Partial<Metadata> = {}): Metadata {
  const { openGraph, ...rest } = extra;
  return {
    title: { absolute: fullTitle(title) },
    description,
    alternates: { canonical: absolute(path) },
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_GB', title, description, url: absolute(path), ...openGraph },
    twitter: { card: 'summary_large_image', title, description },
    ...rest,
  };
}

export const organization = {
  '@type': 'Organization', '@id': ORG_ID, name: SITE.name, legalName: SITE.legalName, url: absolute('/'), email: SITE.email,
  logo: absolute('/icon.png'), description: SITE.description,
};

export const crumbs = (trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export function reportSchema(r: Report) {
  const url = absolute(`/research/${r.slug}`);
  const author = { '@type': 'Organization', name: 'Maxed Labs Research', parentOrganization: { '@id': ORG_ID }, url: absolute('/research') };
  return graph(
    organization,
    {
      '@type': r.kind === 'Report' ? 'Report' : 'Article', '@id': `${url}#article`, headline: r.title, description: r.description, url, mainEntityOfPage: url,
      image: absolute(`/marble/${r.slug}.webp`), datePublished: r.published, dateModified: r.updated ?? r.published, author, publisher: { '@id': ORG_ID }, inLanguage: 'en-GB',
      citation: r.sources.map((s) => s.url), isBasedOn: { '@id': `${url}#data` },
    },
    {
      '@type': 'Dataset', '@id': `${url}#data`, name: `${r.short}: data`, description: `${r.file.what}. ${r.description}`, url, creator: author, dateModified: r.updated ?? r.published,
      temporalCoverage: r.covers, isAccessibleForFree: true, isBasedOn: r.sources.map((s) => s.url),
      distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absolute(`/data/${r.file.name}`) },
    },
    crumbs([['Home', '/'], ['Research', '/research'], [r.short, `/research/${r.slug}`]]),
  );
}

export function releaseSchema(n: Release) {
  const url = absolute(`/news/${n.slug}`);
  return graph(
    organization,
    { '@type': 'NewsArticle', headline: n.title, description: n.description, url, mainEntityOfPage: url, image: absolute(`/news/${n.slug}/opengraph-image`), datePublished: n.published, dateModified: n.published, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID } },
    crumbs([['Home', '/'], ['News', '/news'], [n.title, `/news/${n.slug}`]]),
  );
}
