import { NEWS } from '@/content/news';
import { RESEARCH } from '@/content/research';
import { SITE, absolute } from '@/data/site';

export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function GET() {
  const items = [
    ...RESEARCH.map((r) => ({ title: r.title, text: r.description, url: absolute(`/research/${r.slug}`), date: r.published })),
    ...NEWS.map((n) => ({ title: n.title, text: n.description, url: absolute(`/news/${n.slug}`), date: n.published })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${SITE.name}</title><link>${absolute('/')}</link><description>${esc(SITE.description)}</description><language>en-gb</language>
<atom:link href="${absolute('/feed.xml')}" rel="self" type="application/rss+xml"/>
${items.map((i) => `<item><title>${esc(i.title)}</title><link>${i.url}</link><guid>${i.url}</guid><pubDate>${new Date(`${i.date}T09:00:00Z`).toUTCString()}</pubDate><description>${esc(i.text)}</description></item>`).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
