import type { MetadataRoute } from 'next';
import { NEWS } from '@/content/news';
import { RESEARCH } from '@/content/research';
import { FEATURED } from '@/data/brands';
import { absolute } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/brands', '/research', '/news', '/about', '/contact', '/privacy-policy', '/terms'].map((p) => ({ url: absolute(p) })),
    ...FEATURED.map((b) => ({ url: absolute(`/brands/${b.slug}`) })),
    ...RESEARCH.map((r) => ({ url: absolute(`/research/${r.slug}`), lastModified: r.updated ?? r.published })),
    ...NEWS.map((n) => ({ url: absolute(`/news/${n.slug}`), lastModified: n.published })),
  ];
}
