import { JsonLd } from '@/components/ui';
import { FEATURED, brandUrl } from '@/data/brands';
import { SITE, absolute } from '@/data/site';
import { crumbs, graph, organization, page } from '@/lib/seo';

export const metadata = page('/contact', 'Contact Maxed Labs', 'Get in touch with Maxed Labs about press, research, partnerships or one of our brands.');

const REASONS = [
  { title: 'Press and research', text: 'Interviews, data requests and corrections.', subject: 'Press and research' },
  { title: 'Partnerships', text: 'Working with one of our brands, or several.', subject: 'Partnership' },
  { title: 'Anything else', text: 'We’ll pass it to the right person.', subject: 'Hello' },
];

export default function Contact() {
  return (
    <div className="wrap page">
      <JsonLd data={graph(organization, { '@type': 'ContactPage', url: absolute('/contact'), name: 'Contact Maxed Labs' }, crumbs([['Home', '/'], ['Contact', '/contact']]))} />
      <h1>Contact</h1>
      <p className="big-link"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      <ul className="plain-list">
        {REASONS.map((r) => <li key={r.title}><a href={`mailto:${SITE.email}?subject=${encodeURIComponent(r.subject)}`}><strong>{r.title}</strong><span>{r.text}</span></a></li>)}
      </ul>
      <section className="section-tight">
        <h2>Need help with a product?</h2>
        <p className="measure">The brand’s own team will be quickest. Go to its website:</p>
        <ul className="inline-links">{FEATURED.map((b) => <li key={b.slug}><a href={brandUrl(b)}>{b.name}</a></li>)}</ul>
      </section>
    </div>
  );
}
