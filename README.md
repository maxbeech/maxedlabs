# maxedlabs.com

The home of Maxed Labs: our software brands, and research drawn from their data. The thinking behind it is in [docs/plan_01_portfolio_site.md](docs/plan_01_portfolio_site.md).

## Running it

Needs Node 22.18 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm test` | Checks the brand list, research figures, marbling and removed pages |
| `npm run typecheck`, `npm run lint` | Types and style |
| `npm run check:brands` | Visits every brand's site and reports any that are down |
| `npm run images` | Reprints the marbled covers |

## Changing things

**Add or edit a brand:** `src/data/brands.ts`. Everything else follows from it. Tiers 1 to 3 need a `story`, plus an icon and a 1440 × 960 screenshot run through `npm run images -- <icons folder> <screenshots folder>`, with files named after the domain. Set `paused: true` to take a brand down for a while.

**Add a report:** copy a file in `src/content/research`, list it in `index.ts` and give it colours in `covers.ts`, then run `npm run images`. Numbers in the text should come from `src/data/research`, never typed in by hand.

**Refresh the figures:** `python3 scripts/build_research.py ~/Documents/Beech/Development` rebuilds them from the brands' source files. AI prices are the exception: check each one on the vendor's page and edit the list in the script.

**Add news:** `src/content/news/index.tsx`. Only when something has happened.

## Hosting

Helm7 builds and serves the site from `main`. Every page is prerendered. `maxedlabs.com` is the canonical address and `www` redirects to it. Old agency pages return 410 (`src/lib/gone.ts`).

Copyright Maxed Labs Ltd.
