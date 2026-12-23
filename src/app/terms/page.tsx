import { SITE } from '@/data/site';
import { page } from '@/lib/seo';

export const metadata = page('/terms', 'Terms of use', 'The terms for using maxedlabs.com and the research published on it.');

export default function Terms() {
  return (
    <div className="wrap page">
      <h1>Terms of use</h1>
      <p className="meta">Last updated 23 December 2026</p>
      <div className="prose">
        <p>These terms cover maxedlabs.com, run by {SITE.legalName}. Our brands’ products have their own terms.</p>
        <h2>Using our research</h2>
        <p>You can quote our figures and reproduce our charts, including commercially, if you credit Maxed Labs and link to the page they came from. The original sources keep their own licences, which each report names.</p>
        <h2>Accuracy</h2>
        <p>We check our work and correct mistakes when we find them, but research is general information. It isn’t financial, medical, legal or tax advice, and you shouldn’t rely on it alone for a decision that matters.</p>
        <h2>Names and logos</h2>
        <p>Our brand names, logos and site design belong to {SITE.legalName}. Other companies’ names belong to them, and mentioning them doesn’t mean they endorse us.</p>
        <h2>Links</h2>
        <p>We link to other websites where they’re useful. We aren’t responsible for what’s on those we don’t own.</p>
        <h2>Law</h2>
        <p>These terms are governed by the law of England and Wales. Questions: <a href="mailto:terms@maxedlabs.com">terms@maxedlabs.com</a>.</p>
      </div>
    </div>
  );
}
