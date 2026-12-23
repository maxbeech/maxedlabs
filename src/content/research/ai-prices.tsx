import data from '@/data/research/models.json';
import { Bars, Figure, Table } from '@/components/charts';
import CostCalculator from '@/components/CostCalculator';
import { Word, money, num, price, word } from '@/lib/format';
import type { Report } from './types';

const by = (n: number) => [...data.models].sort((a, b) => a.jobs[n] - b.jobs[n]);

function Body() {
  return (
    <>
      <p>Anyone choosing an AI model this winter will notice something odd about the price lists. The companies compete hard on what their models can do, yet at {word(data.matched.length)} price points two of them charge exactly the same, to the cent.</p>
      <Figure title="Same price, different vendor" note="US dollars per million tokens, standard rate. A token is a short piece of text, often less than a word.">
        <Table numeric={2} head={['Model', 'Matching rival', 'Input', 'Output']} rows={data.matched.map((m) => [m.models[0], m.models[1], money(m.input), money(m.output)])} />
      </Figure>
      <p>Every current Anthropic model in our comparison has a twin at OpenAI or Google. The pattern goes further than the headline price, too. {num(data.fiveTimes)} of the {data.count} models charge exactly five times as much for a word they write as for a word they read. Only Grok and the two DeepSeek models break the rule.</p>

      <h2>The gap that matters is between sizes</h2>
      <p>Picking a different vendor at the same level may change nothing on the bill. Picking a different size changes almost everything: the dearest models here cost {data.spread} times as much per word written as the cheapest.</p>
      <Figure title="Price of a million output tokens" note="Standard rates on 22 December 2026. DeepSeek is shown at its peak-hours rate; off-peak is half.">
        <Bars head={['Model', 'US dollars']} rows={data.models.map((m) => ({ key: m.model, label: m.model, value: m.output, text: money(m.output) }))} />
      </Figure>
      <p>That range is why sorting work by difficulty pays. Take a very ordinary job: reading 100,000 support emails and labelling each one. At list price it costs {price(by(0)[0].jobs[0])} on the cheapest models here and {price(by(0)[data.count - 1].jobs[0])} on the dearest.</p>
      <Figure title="Three everyday jobs, priced on each model" note="Worked out from list prices. The handbook job assumes 20,000 tokens of handbook are reused from the cache on every question; storing it the first time costs a little extra with some vendors.">
        <Table head={['Model', ...data.jobs.map((j) => j.name)]} rows={by(0).map((m) => [m.model, ...m.jobs.map(price)])} />
      </Figure>

      <h2>Try your own numbers</h2>
      <CostCalculator models={data.models.map(({ model, input, cached, output }) => ({ model, input, cached, output }))} />

      <h2>What to check before you commit</h2>
      <h3>The same price isn’t the same bill</h3>
      <p>Vendors split text into tokens differently. Anthropic says its recent models produce about 30% more tokens from the same text than its earlier ones did. Run a sample of your own work through each model and compare the cost of a finished job, not the price of a token.</p>
      <h3>Repeated text should cost next to nothing</h3>
      <p>If you send the same instructions or documents each time, every model here discounts them, by between {data.minSaving}% and {data.maxSaving}%. On long, repetitive prompts this can matter more than the choice of model.</p>
      <h3>Look for the step in the price list</h3>
      <p>Several prices jump once a request gets long. Grok 4.7 doubles at 200,000 tokens. OpenAI’s models cost more above 272,000. Claude Haiku 5.5 costs five times as much above 100,000. If your documents are large, price them at the higher rate.</p>
      <h3>Ask whether it can wait</h3>
      <p>DeepSeek halves its prices outside peak hours, and Anthropic, OpenAI and Google all sell a cheaper batch service for work that doesn’t need an instant answer.</p>
    </>
  );
}

export const aiPrices: Report = {
  slug: 'ai-model-prices-december-2026',
  kind: 'White paper',
  title: 'At four price points, rival AI models cost exactly the same',
  short: 'AI model prices',
  seoTitle: 'AI API pricing compared, December 2026',
  description: `LLM API pricing for ${data.count} current models from OpenAI, Anthropic, Google, xAI and DeepSeek, checked on 22 December 2026, with a cost calculator.`,
  standfirst: `We checked the prices of ${data.count} current models from ${word(data.vendors)} vendors. Competitors match each other to the cent at every level from the largest models to the smallest. The savings are in choosing the right size.`,
  published: '2026-12-23',
  covers: 'List prices on 22 December 2026',
  brands: ['meterary', 'llm11'],
  findings: [
    `${Word(data.matched.length)} pairs of rival models have identical input and output prices.`,
    `${data.fiveTimes} of ${data.count} models charge exactly five times more for output than input.`,
    `The most expensive models cost ${data.spread} times as much per output token as the cheapest.`,
    `Reusing text from a cache cuts its price by ${data.minSaving}% to ${data.maxSaving}%.`,
  ],
  method: [
    'Meterary keeps a running record of AI model prices. For this paper we took the current general-purpose text models from five vendors and read each price again on the vendor’s own page on 22 December 2026.',
    'Prices are the standard pay-as-you-go rate in US dollars per million tokens, for requests short enough to avoid long-context charges. Job costs multiply those prices by the token counts shown.',
  ],
  limits: [
    'It covers price only. Models at the same price can differ in quality, speed and the number of tokens they use.',
    'It leaves out older models still on sale, models with restricted access, negotiated discounts, and prices through cloud resellers.',
    'Prices change often. Meterary has the latest.',
  ],
  sources: [...new Map(data.models.map((m) => [m.vendor, { name: `${m.vendor} price list`, url: m.source }])).values()],
  file: { name: 'ai-model-prices-december-2026.csv', what: 'All 14 models with input, cached and output prices' },
  Body,
};
