import data from '@/data/research/perdiem.json';
import { Bars, Figure, Table } from '@/components/charts';
import { money, num } from '@/lib/format';
import type { Report } from './types';

const top = data.risers[0], peak = data.peaks[0];

function Body() {
  return (
    <>
      <p>Each year the US government decides what it will pay for a night in a hotel, town by town. The rates bind federal staff, but plenty of private firms and contractors use them too, which makes them a handy measure of what a reasonable hotel room costs.</p>
      <p>After a year in which not a single rate moved, they’re going up almost everywhere. Of {data.places} destinations with their own rate in both years, {data.up} rose in fiscal 2027, {data.same} stayed put and none fell. The typical rise was {data.medianPct}%.</p>
      <p>Everywhere without its own rate gets the standard allowance, now {money(data.standard)} a night, up from {money(data.standardBefore)}.</p>

      <h2>The biggest rises are in the West</h2>
      <p>{top.place} leads, up {money(top.change)} a night averaged over the year. The next four are all in Arizona and California.</p>
      <Figure title="Largest increases in the nightly hotel allowance" note="Average of the 12 monthly rates, fiscal 2027 against fiscal 2026. Some areas cover several towns; we show the first.">
        <Bars head={['Destination', 'Increase']} rows={data.risers.map((r) => ({ key: r.place, label: r.place, value: r.change, text: `$${r.change.toFixed(0)}, to $${r.after}` }))} />
      </Figure>

      <h2>Ski towns and islands cost the most</h2>
      <p>Rates change with the season, and in resorts the difference is enormous. {peak.place} allows {money(peak.peak)} a night at its peak and {money(peak.low)} at its quietest. {num(data.over300)} destinations reach $300 or more in at least one month.</p>
      <Figure title="Highest monthly rates in fiscal 2027" note="Nightly hotel allowance before tax, in US dollars.">
        <Table head={['Destination', 'Dearest month', 'Cheapest month']} rows={data.peaks.map((p) => [p.place, money(p.peak), money(p.low)])} />
      </Figure>

      <h2>Meals haven’t moved</h2>
      <p>The allowance for meals and incidentals is the same as last year in all {data.places} places, starting at {money(data.meals)} a day. Anyone travelling on expenses will feel that at dinner.</p>
    </>
  );
}

export const perdiem: Report = {
  slug: 'gsa-per-diem-2027-hotel-rates',
  kind: 'Report',
  title: `US hotel allowances rise in ${data.up} places for 2027 and fall in none`,
  short: 'US per diem rates 2027',
  seoTitle: 'GSA per diem rates 2027: where hotel allowances rose',
  description: `GSA per diem rates for fiscal 2027 rose in ${data.up} of ${data.places} destinations. See the biggest increases, the most expensive towns and the new $${data.standard} standard rate.`,
  standfirst: `After a year’s freeze, the US government’s nightly hotel rates have gone up in almost every destination. ${top.place} is up most. Meal allowances haven’t changed.`,
  published: '2026-12-23',
  covers: 'Fiscal year 2027, October 2026 to September 2027',
  brands: ['perdiemwise'],
  findings: [
    `Hotel allowances rose in ${data.up} of ${data.places} destinations. None fell.`,
    `The standard rate is $${data.standard} a night, up from $${data.standardBefore}.`,
    `${top.place} rose most: $${top.change} a night on average, or ${top.changePct}%.`,
    `${peak.place} has the highest single rate, at $${peak.peak} a night in peak season.`,
  ],
  method: [
    'Perdiemwise calculates travel allowances from the rates set by the US General Services Administration (GSA). We matched each destination’s fiscal 2027 rate to the year before and compared the average of the 12 monthly figures.',
    'We hold two copies of the 2027 rates, one from GSA’s data service and one from its published spreadsheet, and checked them against each other.',
  ],
  limits: [
    'Rates cover the 48 adjoining states and Washington, DC. Alaska, Hawaii and overseas rates are set elsewhere.',
    'The average gives each month equal weight, whatever the number of travellers.',
    'One destination with its own rate in 2026 no longer has one, so it isn’t counted as a rise or a fall.',
  ],
  sources: [{ name: 'GSA per diem rates', url: 'https://www.gsa.gov/travel/plan-book/per-diem-rates' }],
  file: { name: 'gsa-hotel-allowances-2026-2027.csv', what: 'Average nightly rate for all 295 destinations, both years' },
  Body,
};
