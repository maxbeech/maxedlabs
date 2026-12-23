import data from '@/data/research/tennis.json';
import { Bars, Figure, Table } from '@/components/charts';
import { money, num, word } from '@/lib/format';
import type { Report } from './types';

type Round = 'Champion' | 'Runner-up' | 'Semi-finalist' | 'Quarter-finalist' | 'Second round' | 'First round';
const rounds = data.rounds as Round[];
const event = (name: string) => data.events.find((e) => e.event === name)!;
const m15 = event('M15'), w15 = event('W15'), w100 = event('W100');
const titles = Math.ceil(10000 / m15.pay.Champion);

function Body() {
  return (
    <>
      <p>Most professional tennis isn’t played at Wimbledon. It’s played at small clubs on the ITF World Tennis Tour, where players start their careers and try to earn enough ranking points to leave. The prize money is fixed in the rulebook, so it’s possible to say exactly what a week’s work pays.</p>
      <p>At an M15, the lowest rung for men, winning the singles title is worth {money(m15.pay.Champion)}. Losing in the first round pays {money(m15.pay['First round'])}. That’s before flights, a hotel, stringing, coaching and tax.</p>
      <Figure title="What an M15 pays each singles player" note="ITF 2026 regulations, 32-player draw, in US dollars.">
        <Bars head={['Finish', 'Prize']} rows={rounds.map((r) => ({ key: r, label: r, value: m15.pay[r], text: money(m15.pay[r]) }))} />
      </Figure>
      <p>A player would need to win {word(titles)} M15 titles to pass $10,000 for the year. Reaching the quarter-finals every week, which takes two wins, pays {money(m15.pay['Quarter-finalist'])} a time.</p>

      <h2>Women’s champions earn more, first-round losers less</h2>
      <p>The women’s equivalent, the W15, pays its champion {money(w15.pay.Champion)}, or {Math.round((100 * w15.pay.Champion) / m15.pay.Champion - 100)}% more than the men’s. Players who lose their first match get {money(w15.pay['First round'])}, slightly less than the men. The women’s table simply tilts further towards the winner.</p>

      <h2>Climbing the ladder</h2>
      <p>Events are named for roughly how many thousand dollars they pay out. On the women’s side they run from W15 to W100. Men’s ITF events stop at M25, and above that players move to the ATP Challenger Tour, which sets its own prizes.</p>
      <Figure title="Singles prize money at each level" note="32-player draws, US dollars per player.">
        <Table head={['Event', ...rounds]} rows={data.events.map((e) => [e.event, ...rounds.map((r) => num(e.pay[r]))])} />
      </Figure>
      <p>A W100 champion takes home {money(w100.pay.Champion)}, about {(w100.pay.Champion / w15.pay.Champion).toFixed(1)} times a W15 champion’s prize. Even there, a first-round loss pays {money(w100.pay['First round'])}.</p>

      <h2>Where the money goes</h2>
      <p>The prize fund is more evenly spread than the champion’s cheque suggests. At an M15, the 16 players who lose in the first round share {m15.firstRoundShare}% of the singles money between them. The champion takes {m15.championShare}%.</p>
    </>
  );
}

export const tennis: Report = {
  slug: 'itf-prize-money-2026',
  kind: 'Report',
  title: `Winning a first professional tennis title pays ${money(m15.pay.Champion)}`,
  short: 'Tennis prize money',
  seoTitle: 'ITF prize money 2026: what M15 to W100 events pay',
  description: `ITF prize money for 2026, round by round. An M15 champion earns ${money(m15.pay.Champion)} and a first-round loser ${money(m15.pay['First round'])}. Full tables for M15 to W100.`,
  standfirst: `At the bottom of the professional game, a first-round loss is worth ${money(m15.pay['First round'])}. We set out what every level of the ITF tour pays, from M15 to W100.`,
  published: '2026-12-23',
  covers: 'The 2026 season',
  brands: ['maindraw'],
  findings: [
    `An M15 singles champion earns ${money(m15.pay.Champion)} and a W15 champion ${money(w15.pay.Champion)}.`,
    `Losing in the first round pays ${money(m15.pay['First round'])} at an M15 and ${money(w15.pay['First round'])} at a W15.`,
    `It would take ${word(titles)} M15 titles to earn $10,000 in prize money.`,
    `The 16 first-round losers at an M15 share more of the prize fund than the champion gets.`,
  ],
  method: [
    'Maindraw calculates and pays prize money for tennis tournaments, so it holds the official tables. The figures come from appendices H and J of the ITF’s 2026 regulations for the men’s and women’s World Tennis Tour.',
    'We compared 32-player singles draws in US dollars, and checked that each round adds up to the published total for the event.',
  ],
  limits: [
    'Some women’s events use a 48-player draw, which pays each round differently. Euro events have their own table.',
    'Doubles and qualifying money isn’t included.',
    'This is prize money only. It says nothing about players’ costs, sponsorship or national support.',
  ],
  sources: [{ name: 'ITF World Tennis Tour Regulations 2026 (PDF)', url: 'https://www.world.tennis/media/15546/2026-wtt-regulations.pdf' }],
  file: { name: 'itf-prize-money-2026.csv', what: 'Prize for every round at seven levels' },
  Body,
};
