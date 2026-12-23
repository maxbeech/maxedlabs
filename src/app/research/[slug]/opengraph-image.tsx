import { RESEARCH } from '@/content/research';
import { COVERS } from '@/content/research/covers';
import { cover } from '@/lib/sheets';
import { card } from '@/lib/og';

export const alt = 'Maxed Labs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const generateStaticParams = () => RESEARCH.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = RESEARCH.find((r) => r.slug === slug)!;
  return card(cover(slug, COVERS[slug]), x.title, 'Maxed Labs Research');
}
