'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { NAV, SITE } from '@/data/site';

export default function Header() {
  const path = usePathname();
  // Remember where the menu was opened, so following a link closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === path;
  const link = (href: string, label: string) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined} onClick={() => setOpenedAt(null)}>{label}</Link>
  );
  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && setOpenedAt(null)}>
      <div className="wrap">
        <Link href="/" className="wordmark" onClick={() => setOpenedAt(null)}>{SITE.name}</Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenedAt(open ? null : path)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          {NAV.map((n) => link(n.href, n.label))}
          {link('/contact', 'Contact')}
        </nav>
      </div>
    </header>
  );
}
