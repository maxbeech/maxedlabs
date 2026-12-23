'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { anchor } from '@/lib/anchor';

export interface Row { name: string; line: string; domain: string; category: string; href: string }

const label = (b: Row) => <><strong>{b.name}</strong><span>{b.line}</span></>;

/** The full list is in the page from the start; searching and filtering only hide rows. */
export default function BrandDirectory({ brands, categories }: { brands: Row[]; categories: string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setCategory(categories.find((c) => anchor(c) === location.hash.slice(1)) ?? null);
    read();
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, [categories]);

  const choose = (c: string | null) => {
    setCategory(c);
    history.replaceState(null, '', c ? `#${anchor(c)}` : location.pathname);
  };

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return brands.filter((b) => (!category || b.category === category) && words.every((w) => `${b.name} ${b.line} ${b.category} ${b.domain}`.toLowerCase().includes(w)));
  }, [brands, query, category]);

  return (
    <div className="directory">
      <div className="directory-tools">
        <label htmlFor="brand-search">Search brands</label>
        <input id="brand-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try tax, sleep or trucks" autoComplete="off" />
        <div className="filters" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={!category} onClick={() => choose(null)}>All</button>
          {categories.map((c) => <button type="button" key={c} aria-pressed={category === c} onClick={() => choose(c)}>{c}</button>)}
        </div>
        <p role="status" className="count">{shown.length === 1 ? '1 brand' : `${shown.length} brands`}</p>
      </div>
      <div className="directory-list">
        {categories.map((c) => {
          const rows = shown.filter((b) => b.category === c);
          return rows.length > 0 && (
            <section key={c} aria-labelledby={`c-${anchor(c)}`}>
              <h2 id={`c-${anchor(c)}`}>{c}</h2>
              <ul>{rows.map((b) => <li key={b.domain}>{b.href.startsWith('/') ? <Link href={b.href}>{label(b)}</Link> : <a href={b.href}>{label(b)}</a>}</li>)}</ul>
            </section>
          );
        })}
        {shown.length === 0 && (
          <p className="empty">No brand matches that. <button type="button" className="text-button" onClick={() => { setQuery(''); choose(null); }}>Show all brands</button></p>
        )}
      </div>
    </div>
  );
}
