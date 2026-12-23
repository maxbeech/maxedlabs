import Link from 'next/link';
import type { ComponentType } from 'react';
import { BRANDS } from '@/data/brands';
import { RESEARCH, report } from '@/content/research';
import medicare from '@/data/research/medicare.json';
import models from '@/data/research/models.json';
import { money, num, word } from '@/lib/format';

export interface Release { slug: string; title: string; description: string; published: string; report?: string; Body: ComponentType }

const to = (slug: string) => `/research/${slug}`;

export const NEWS: Release[] = [
  {
    slug: 'maxed-labs-research-launch',
    title: `Maxed Labs opens its research library with ${word(RESEARCH.length)} studies`,
    description: `Maxed Labs has published its first ${word(RESEARCH.length)} studies, on AI prices, Medicare drugs, lottery grants, travel allowances and tennis prize money.`,
    published: '2026-12-23',
    Body: () => (
      <>
        <p>Maxed Labs, the company behind {BRANDS.length} software brands including OpenHelm, Remery and Maindraw, has today opened a research library drawn from the data its brands work with.</p>
        <p>The first {word(RESEARCH.length)} studies cover subjects as different as Medicare drug plans and entry-level professional tennis:</p>
        <ul>{RESEARCH.map((r) => <li key={r.slug}><Link href={to(r.slug)}>{r.title}</Link></li>)}</ul>
        <p>Each study names its sources, explains its method and limits, and comes with the data as a free download. Figures and charts can be reused with a link to the original.</p>
        <p>More studies will follow in 2027.</p>
      </>
    ),
  },
  {
    slug: 'medicare-plans-disagree-on-prior-authorization',
    title: `Medicare drug plans disagree on prior authorization for ${Math.round(medicare.mixedShare)}% of widely covered drugs`,
    description: `A Benefily analysis of ${medicare.formularies} Medicare Part D formularies finds that ${num(medicare.mixed)} drug products need prior authorization on some plans and not on others.`,
    published: '2026-12-23',
    report: 'medicare-part-d-prior-authorization',
    Body: () => (
      <>
        <p>Whether a Medicare patient’s prescription needs approval in advance often depends on the plan they chose, according to an analysis published today by Maxed Labs using data from its brand Benefily.</p>
        <p>The study compared all {medicare.formularies} drug lists used by {num(medicare.plans)} Medicare Part D plans in June 2026. Of {num(medicare.wide)} widely covered drug products, {num(medicare.mixed)} required prior authorization on some lists but not on others. Only {num(medicare.always)} required it everywhere.</p>
        <p>Overall, {medicare.share}% of listings carried the requirement. On tier five, usually reserved for specialty medicines, it was {medicare.tiers[4].share}%.</p>
        <p>Among the largest insurers, a typical {medicare.payers[0].name} plan applied it to {medicare.payers[0].share}% of listed drugs and a typical {medicare.payers.at(-1)!.name} plan to {medicare.payers.at(-1)!.share}%.</p>
        <p>The findings describe plan rules. They aren’t weighted by the number of people enrolled.</p>
      </>
    ),
  },
  {
    slug: 'ai-vendors-match-prices',
    title: `Rival AI companies charge identical prices at ${word(models.matched.length)} levels, study finds`,
    description: `A Maxed Labs white paper compares ${models.count} current AI models and finds ${word(models.matched.length)} pairs of rivals with exactly the same prices.`,
    published: '2026-12-23',
    report: 'ai-model-prices-december-2026',
    Body: () => (
      <>
        <p>Leading AI companies now charge exactly the same for several competing models, according to a white paper published today by Maxed Labs using data from its brand Meterary.</p>
        <p>The paper checked the list prices of {models.count} current models from {word(models.vendors)} vendors on 22 December 2026. It found {word(models.matched.length)} pairs with identical input and output prices:</p>
        <ul>{models.matched.map((m) => <li key={m.input}>{m.models.join(' and ')}, at {money(m.input)} and {money(m.output)} per million tokens</li>)}</ul>
        <p>{num(models.fiveTimes)} of the {models.count} models charge five times as much for output as for input. Prices still vary widely by size: the dearest models cost {models.spread} times as much per output token as the cheapest.</p>
        <p>The paper includes a calculator that prices a month of use on every model.</p>
      </>
    ),
  },
];

export const release = (slug: string) => NEWS.find((n) => n.slug === slug);
export const releaseReport = (n: Release) => (n.report ? report(n.report) : undefined);
