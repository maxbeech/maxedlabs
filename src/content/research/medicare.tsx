import data from '@/data/research/medicare.json';
import { Bars, Figure, Table } from '@/components/charts';
import { num } from '@/lib/format';
import type { Report } from './types';

const kaiser = data.payers[0], strict = data.payers[data.payers.length - 1];

function Body() {
  return (
    <>
      <p>Prior authorization means a plan won’t pay for a drug until the prescriber has explained why the patient needs it. For anyone on Medicare Part D, whether that applies can depend less on the drug than on whose card is in their wallet.</p>
      <p>We went through all {data.formularies} drug lists that Medicare plans were using in June 2026, covering {num(data.plans)} plans. Across {num(data.rows)} listings, {data.share}% carry a prior authorization rule.</p>

      <h2>Half of common drugs are treated differently by different plans</h2>
      <p>Look only at drug products carried by at least 50 lists, and {num(data.never)} never need prior authorization, while {num(data.always)} always do. The remaining {num(data.mixed)}, or {data.mixedShare}%, need it on some lists and not on others.</p>
      <Figure title="How plans treat 4,196 widely covered drug products" note="A drug product is one strength and form of a drug.">
        <Bars head={['Prior authorization', 'Drug products']} rows={[
          { label: 'Never needed', value: data.never, text: num(data.never) },
          { label: 'Depends on the plan', value: data.mixed, text: num(data.mixed), strong: true },
          { label: 'Always needed', value: data.always, text: num(data.always) },
        ]} />
      </Figure>
      <p>For some brands it comes close to a coin toss. These are the ones that split the lists most evenly.</p>
      <Figure title="Brands where plans disagree most" note="One strength of each brand, among those on at least half of all lists.">
        <Table numeric={1} head={['Brand', 'Lists carrying it', 'Lists requiring authorization', 'Share']} rows={data.split.map((d) => [d.brand, num(d.formularies), num(d.requiring), `${d.share}%`])} />
      </Figure>

      <h2>Expensive tiers carry most of the rules</h2>
      <p>Plans sort drugs into tiers, and the fifth is usually kept for specialty medicines. There, {data.tiers[4].share}% of listings need authorization. On every other tier it’s closer to one in four or fewer.</p>
      <Figure title="Share of listings needing prior authorization, by tier" note="Tier numbers are each plan’s own, so the same number can mean slightly different things.">
        <Bars head={['Tier', 'Share of listings']} max={100} rows={data.tiers.map((t) => ({ label: `Tier ${t.tier}`, value: t.share, text: `${t.share}%`, strong: t.tier === 5 }))} />
      </Figure>

      <h2>Insurers differ, one of them a great deal</h2>
      <p>Among the insurers with the most plans, {kaiser.name} stands apart: a typical {kaiser.name} plan asks for authorization on {kaiser.share}% of the drugs it lists. At {strict.name} it’s {strict.share}%. The rest sit fairly close together.</p>
      <Figure title="Share of listed drugs needing prior authorization, by insurer" note="The middle plan for each of the 12 insurers with the most Part D plans.">
        <Bars head={['Insurer', 'Typical plan']} rows={data.payers.map((p) => ({ label: p.name, value: p.share, text: `${p.share}%` }))} />
      </Figure>
      <p>A low share doesn’t make a plan generous. A plan can also leave a drug off its list altogether, limit the quantity, or ask patients to try something cheaper first.</p>

      <h2>What it means if you’re choosing a plan</h2>
      <p>Comparing premiums won’t tell you this. If you take a brand-name or specialty drug, look up that exact drug and strength on each plan’s list before you enrol, and ask your prescriber’s office which plans they find easiest to deal with.</p>
    </>
  );
}

export const medicare: Report = {
  slug: 'medicare-part-d-prior-authorization',
  kind: 'Report',
  title: 'Whether Medicare drugs need prior authorization often depends on the plan',
  short: 'Medicare prior authorization',
  seoTitle: 'Medicare Part D prior authorization: which drugs need it?',
  description: `We compared ${data.formularies} Medicare Part D formularies. ${data.mixedShare}% of widely covered drugs need prior authorization on some plans but not others.`,
  standfirst: `Medicare plans disagree about ${num(data.mixed)} of ${num(data.wide)} widely covered drug products. The same prescription can go straight through on one plan and wait for approval on another.`,
  published: '2026-12-23',
  covers: 'Plans’ drug lists on 30 June 2026',
  brands: ['benefily'],
  findings: [
    `${data.share}% of all drug listings on Medicare Part D plans need prior authorization.`,
    `${data.mixedShare}% of widely covered drug products need it on some lists and not on others.`,
    `On tier five, usually specialty medicines, the share is ${data.tiers[4].share}%.`,
    `A typical ${kaiser.name} plan applies it to ${kaiser.share}% of listed drugs, against ${strict.share}% at ${strict.name}.`,
  ],
  method: [
    'Benefily imports the formulary files that Medicare’s administrators publish each month. We used the release dated 30 June 2026.',
    'A listing is one drug product on one formulary. Widely covered means at least 50 of the 328 formularies list it. For insurers, we worked out the share on every plan and took the middle one.',
  ],
  limits: [
    'Listings aren’t weighted by how many people are enrolled in a plan or take a drug, so this describes the rules, not how often patients meet them.',
    'The file says whether authorization is required, not how hard it is to get.',
    'Plans can change their lists during the year. Check yours before making a decision. This isn’t medical advice.',
  ],
  sources: [{ name: 'Centers for Medicare & Medicaid Services, prescription drug plan formulary files', url: 'https://data.cms.gov/provider-characteristics/medicare-advantage-and-part-d/monthly-prescription-drug-plan-formulary-and-pharmacy-network-information' }],
  file: { name: 'medicare-prior-authorization-by-drug.csv', what: 'All 4,196 widely covered drug products, with the number of lists requiring authorization' },
  Body,
};
