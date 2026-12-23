import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>That page isn’t here</h1>
      <p className="intro">The address may be wrong, or the page may have been removed.</p>
      <p className="actions"><Link href="/brands" className="button">See all brands</Link><Link href="/research">Read the research</Link></p>
    </div>
  );
}
