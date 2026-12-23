import { FEATURED } from '@/data/brands';
import { HERO, cover } from '@/lib/sheets';
import { card } from '@/lib/og';

export const alt = 'Maxed Labs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = () => FEATURED.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = FEATURED.find((b) => b.slug === slug);
  return card(x ? cover(x.slug, x.story.inks) : HERO, x?.story.headline ?? 'Maxed Labs', x?.name);
}
