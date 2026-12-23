import BrandDirectory from '@/components/BrandDirectory';
import { JsonLd } from '@/components/ui';
import { BRANDS, CATEGORIES, brandHref, brandUrl } from '@/data/brands';
import { crumbs, graph, organization, page } from '@/lib/seo';

const description = `All ${BRANDS.length} Maxed Labs software brands, from AI and developer tools to tax, health, law, property, transport and everyday life.`;
export const metadata = page('/brands', 'Our software brands', description);

export default function Brands() {
  return (
    <div className="wrap page">
      <JsonLd data={graph(organization, {
        '@type': 'ItemList', name: 'Maxed Labs brands', numberOfItems: BRANDS.length,
        itemListElement: BRANDS.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, url: brandUrl(b) })),
      }, crumbs([['Home', '/'], ['Brands', '/brands']]))} />
      <h1>Brands</h1>
      <p className="intro">Search for what you need, or pick a subject.</p>
      <BrandDirectory categories={[...CATEGORIES]} brands={BRANDS.map((b) => ({ name: b.name, line: b.line, domain: b.domain, category: b.category, href: brandHref(b) }))} />
    </div>
  );
}
