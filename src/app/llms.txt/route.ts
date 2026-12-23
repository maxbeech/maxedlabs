import { RESEARCH } from '@/content/research';
import { BRANDS, CATEGORIES, brandUrl } from '@/data/brands';
import { SITE, absolute } from '@/data/site';

export const dynamic = 'force-static';

export function GET() {
  const text = [
    `# ${SITE.name}`, `> ${SITE.description}`,
    '## Research', ...RESEARCH.map((r) => `- [${r.title}](${absolute(`/research/${r.slug}`)}): ${r.description}`),
    ...CATEGORIES.flatMap((c) => [`## ${c}`, ...BRANDS.filter((b) => b.category === c).map((b) => `- [${b.name}](${brandUrl(b)}): ${b.line}`)]),
  ].join('\n');
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
