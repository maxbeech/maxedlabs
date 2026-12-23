import { SITE } from '@/data/site';
import { page } from '@/lib/seo';

export const metadata = page('/privacy-policy', 'Privacy policy', 'What maxedlabs.com records about visitors, and what it doesn’t.');

export default function Privacy() {
  return (
    <div className="wrap page">
      <h1>Privacy policy</h1>
      <p className="meta">Last updated 23 December 2026</p>
      <div className="prose">
        <p>This policy covers maxedlabs.com, run by {SITE.legalName}. Each of our brands has its own website and its own policy.</p>
        <h2>What we collect here</h2>
        <p>This site has no accounts, forms, advertising or tracking cookies, and it loads nothing from other companies. What you type into a calculator or the brand search stays in your browser.</p>
        <p>Like any website, our hosting keeps short technical logs, including IP addresses, to keep the site running and secure. Our legal basis is our legitimate interest in doing that.</p>
        <h2>If you email us</h2>
        <p>We keep your message and address for as long as we need them to deal with your enquiry, and we don’t add you to a mailing list.</p>
        <h2>Your rights</h2>
        <p>Under UK data protection law you can ask to see, correct or delete personal information we hold about you, or object to how we use it. Write to <a href="mailto:privacy@maxedlabs.com">privacy@maxedlabs.com</a>. If you’re unhappy with our answer you can complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
      </div>
    </div>
  );
}
