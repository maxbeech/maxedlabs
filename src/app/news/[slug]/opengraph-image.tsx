import { NEWS } from '@/content/news';
import { HERO } from '@/lib/sheets';
import { card } from '@/lib/og';

export const alt = 'Maxed Labs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = () => NEWS.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return card(HERO, NEWS.find((n) => n.slug === slug)!.title, 'Maxed Labs News');
}
