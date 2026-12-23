'use client';

import { useState } from 'react';
import { price } from '@/lib/format';
import { Bars } from './charts';

interface Price { model: string; input: number; cached: number; output: number }

const FIELDS = [
  { id: 'requests', label: 'Requests a month', max: 1e9 },
  { id: 'read', label: 'Tokens sent each time', max: 1e6 },
  { id: 'reused', label: 'Of those, reused each time (%)', max: 100 },
  { id: 'written', label: 'Tokens written back', max: 1e6 },
] as const;
type Field = (typeof FIELDS)[number]['id'];

export function monthlyCost(p: Price, v: Record<Field, number>) {
  const reused = v.read * (v.reused / 100);
  return (v.requests * ((v.read - reused) * p.input + reused * p.cached + v.written * p.output)) / 1e6;
}

export default function CostCalculator({ models }: { models: Price[] }) {
  const [text, setText] = useState<Record<Field, string>>({ requests: '50000', read: '3000', reused: '50', written: '500' });
  const value = Object.fromEntries(FIELDS.map((f) => [f.id, Math.min(f.max, Math.max(0, Number(text[f.id]) || 0))])) as Record<Field, number>;
  // The sums always use a value in range. Leaving a field shows the value that was used.
  const rows = models.map((m) => ({ ...m, cost: monthlyCost(m, value) })).sort((a, b) => a.cost - b.cost);
  return (
    <div className="calculator">
      <form onSubmit={(e) => e.preventDefault()}>
        {FIELDS.map((f) => (
          <label key={f.id}>
            <span>{f.label}</span>
            <input type="number" inputMode="numeric" min={0} max={f.max} value={text[f.id]} onChange={(e) => setText({ ...text, [f.id]: e.target.value })} onBlur={() => setText({ ...text, [f.id]: String(value[f.id]) })} />
          </label>
        ))}
      </form>
      <Bars head={['Model', 'US dollars a month']} max={rows[rows.length - 1].cost || 1} rows={rows.map((r) => ({ key: r.model, label: r.model, value: r.cost, text: price(r.cost) }))} />
    </div>
  );
}
