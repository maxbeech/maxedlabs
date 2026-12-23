import Link from 'next/link';
import { JsonLd, Marble } from '@/components/ui';
import { BRANDS, CATEGORIES } from '@/data/brands';
import { SITE, absolute } from '@/data/site';
import { word } from '@/lib/format';
import { crumbs, graph, organization, page } from '@/lib/seo';

export const metadata = page('/about', 'About Maxed Labs', `Maxed Labs is a London company that builds and owns ${BRANDS.length} software brands and publishes research from their data.`);

export default function About() {
  return (
    <>
      <JsonLd data={graph(organization, { '@type': 'AboutPage', url: absolute('/about'), name: 'About Maxed Labs' }, crumbs([['Home', '/'], ['About', '/about']]))} />
      <div className="wrap page about">
        <h1>Software for particular people with particular problems</h1>
        <div className="prose">
          <p>A tournament director has to get forty players to a practice court on time. A trustee has a tax form due in January. A small charity has a grant application and a word limit. Each of them deserves software made for exactly that.</p>
          <p>Maxed Labs is a London company that builds and owns {BRANDS.length} brands like these, across {word(CATEGORIES.length)} subjects. Each has its own name, its own website and one job to do well. <Link href="/brands">See them all</Link>.</p>
        </div>
      </div>
      <div className="report-cover"><Marble name="hero" /></div>
      <div className="wrap prose about-more">
        <h2>Why we publish research</h2>
        <p>Our brands work with a lot of detailed information: drug lists, grant records, price lists, rulebooks. Often it’s public but hard to make sense of. When we find something worth knowing, we write it up, show where it came from and share the data. <Link href="/research">Read the research</Link>.</p>
        <h2>Talk to us</h2>
        <p>For press, partnerships or a question about a brand, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    </>
  );
}
