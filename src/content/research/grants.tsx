import data from '@/data/research/grants.json';
import { Columns, Figure } from '@/components/charts';
import { money, num } from '@/lib/format';
import type { Report } from './types';

const gbp = (n: number) => money(n, '£');
const k = (n: number) => `£${n / 1000}k`;
const bands = (rows: typeof data.oldBands) => rows.map((b, i) => ({ label: i ? `${k(b.from)}–${b.to / 1000}k` : `Under ${k(b.to)}`, value: b.share, text: `${b.share}%`, strong: i === 9 }));

function Body() {
  return (
    <>
      <p>Awards for All is the National Lottery’s small grants scheme, open to charities, community groups and schools. Anyone filling in the form soon reaches the same question: how much should we ask for?</p>
      <p>The record of what was awarded is public. We went through {num(data.grants)} grants worth {gbp(Math.round(data.total / 1e6))} million, made between January 2016 and June 2025.</p>

      <h2>Most groups got close to the maximum</h2>
      <p>Until November 2023 a grant could be up to £10,000. {data.oldExactShare}% of awards were for exactly that, and {data.oldNearShare}% landed within £500 of it. Very few groups received a small sum.</p>
      <Figure title="Size of grants while the limit was £10,000" note={`${num(data.oldCount)} grants awarded before 15 November 2023, all UK nations.`}>
        <Columns label="Share of grants by size, £10,000 limit" rows={bands(data.oldBands)} />
      </Figure>

      <h2>When the limit doubled, so did ambitions</h2>
      <p>The Fund raised the limit to £20,000 in November 2023. In Scotland, Wales and Northern Ireland, where the published record continues, the typical grant went from {gbp(data.beforeMedian)} to {gbp(data.afterMedian)}. {data.afterNearShare}% of awards now come within £1,000 of the new limit.</p>
      <Figure title="Size of grants since the limit became £20,000" note={`${num(data.afterCount)} grants in Scotland, Wales and Northern Ireland, January 2024 to June 2025.`}>
        <Columns label="Share of grants by size, £20,000 limit" rows={bands(data.newBands)} />
      </Figure>
      <p>Not everyone followed. {data.afterUnderOldCapShare}% of grants under the new rules were still for £10,000 or less, so a modest request is hardly unusual.</p>

      <h2>Few groups come back</h2>
      <p>The {num(data.grants)} grants went to {num(data.organisations)} organisations. {data.onceShare}% appear only once in nine and a half years. That may be because they never needed to return, or never thought to.</p>

      <h2>If you’re applying</h2>
      <p>These figures show what was awarded, not what was turned down, so they can’t tell you that asking for more improves your chances. They do suggest that asking for the full amount is normal, provided the budget explains it. Check the current limit and rules on the Fund’s own page before you write anything.</p>
    </>
  );
}

export const grants: Report = {
  slug: 'awards-for-all-grant-sizes',
  kind: 'Report',
  title: `What ${num(data.grants)} Awards for All grants say about how much to ask for`,
  short: 'Awards for All grants',
  seoTitle: 'National Lottery Awards for All: how much do grants pay?',
  description: `We analysed ${num(data.grants)} National Lottery Awards for All grants. ${data.oldNearShare}% came within £500 of the old £10,000 limit, and the typical grant rose when it doubled.`,
  standfirst: `Most successful bids come close to the limit. When the National Lottery doubled it to £20,000, the typical grant in Scotland, Wales and Northern Ireland rose to ${gbp(data.afterMedian)}.`,
  published: '2026-12-23',
  covers: 'Grants from January 2016 to June 2025',
  brands: ['hicrafty'],
  findings: [
    `${data.oldExactShare}% of grants under the old limit were for exactly £10,000.`,
    `The typical grant in Scotland, Wales and Northern Ireland rose from ${gbp(data.beforeMedian)} to ${gbp(data.afterMedian)} after the limit doubled.`,
    `${data.afterUnderOldCapShare}% of grants under the new limit are still for £10,000 or less.`,
    `${data.onceShare}% of organisations received one grant in the whole period.`,
  ],
  method: [
    'Crafty helps charities write Awards for All applications. We used the grants it holds from 360Giving’s GrantNav, published by The National Lottery Community Fund under the Open Government Licence v3.0.',
    'Typical means the median: half of grants were bigger and half smaller. To compare before and after the change, we used the same three nations on both sides: January 2022 to mid November 2023, and January 2024 onwards.',
  ],
  limits: [
    'The file has almost no grants in England after 2020, so the later figures describe Scotland, Wales and Northern Ireland only.',
    'It stops in March 2024 and picks up again in April 2025. We don’t read anything into the number of grants in a given year.',
    'It lists successful applications only. It can’t show success rates.',
  ],
  sources: [
    { name: '360Giving GrantNav', url: 'https://grantnav.threesixtygiving.org/' },
    { name: 'The National Lottery Community Fund on the higher limit', url: 'https://www.tnlcommunityfund.org.uk/news/the-national-lottery-community-fund-turbocharges-funding-available-to-grassroots-causes' },
  ],
  file: { name: 'awards-for-all-by-year-and-region.csv', what: 'Number, typical size and total value of grants by year and region' },
  Body,
};
