import type { CSSProperties, ReactNode } from 'react';

export interface Bar { label: ReactNode; key?: string; value: number; text: string; strong?: boolean }

/** Title says what it shows, note says where it's from. */
export function Figure({ title, note, wide, children }: { title: string; note: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <figure className={wide ? 'figure wide' : 'figure'}>
      <figcaption>{title}</figcaption>
      {children}
      <p className="figure-note">{note}</p>
    </figure>
  );
}

/** Horizontal bars, built as a real table so the numbers are there for everyone. */
export function Bars({ rows, head, max }: { rows: Bar[]; head: [string, string]; max?: number }) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  const picked = rows.some((r) => r.strong);
  return (
    <table className="bars">
      <thead><tr><th scope="col">{head[0]}</th><th scope="col">{head[1]}</th></tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.key ?? i} className={picked && !r.strong ? 'quiet' : undefined}>
            <th scope="row">{r.label}</th>
            <td><span className="bar" style={{ width: `${(100 * r.value) / top}%` }} /><span className="bar-value">{r.text}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Vertical columns for a spread of sizes. They turn on their side on a phone. */
export function Columns({ rows, label }: { rows: { label: string; value: number; text: string; strong?: boolean }[]; label: string }) {
  const top = Math.max(...rows.map((r) => r.value));
  return (
    <ol className="columns" aria-label={label}>
      {rows.map((r) => (
        <li key={r.label} className={r.strong ? 'strong' : undefined}>
          <span className="column-value">{r.text}</span>
          <span className="column" style={{ '--size': `${(100 * r.value) / top}%` } as CSSProperties} />
          <span className="column-label">{r.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows, numeric = 1 }: { head: string[]; rows: (string | number)[][]; numeric?: number }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={`Table: ${head.join(', ')}`}>
      <table className="data">
        <thead><tr>{head.map((h, i) => <th key={h} scope="col" className={i >= numeric ? 'n' : undefined}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, i) => (i ? <td key={i} className={i >= numeric ? 'n' : undefined}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
      </table>
    </div>
  );
}
