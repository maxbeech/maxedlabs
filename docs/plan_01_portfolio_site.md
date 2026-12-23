# Plan 01: maxedlabs.com as a portfolio site

Started 22 December 2026. Status is tracked at the bottom.

## What we're building

maxedlabs.com stops being a web design agency and becomes the home of the brands Maxed Labs owns. Two jobs:

1. Show the brands well, with the ones we care about most given the most room.
2. Publish research drawn from the brands' own data, so the company looks like it knows its subjects, and so other sites have a reason to link to us.

## Decisions

| Question | Decision |
|---|---|
| Visual direction | Marbled ink. A live sheet on the homepage, and a unique marbled cover for each brand and report |
| Byline | "Maxed Labs Research", with the brand that supplied the data credited |
| Tone | Findings only. We don't write about how we run the company |
| Which brands | Every product domain we own in Search Console |
| On hold | Transectly, until its homepage stops returning a 500 error |
| Left out | Teaseay, Controlbook, Smoothie Wars, Motet Music, maxbeech.com, and client or personal sites (Kicks Therapy, Pit Farm Tennis, ICS Courses, Guildford Saints, Julie Verity Art, Summited, Touchdown) |
| In the directory, never promoted | NeverPrompted, WatermarkRemoverPro |

### Emphasis

- **Lead:** OpenHelm, Remery, Maindraw
- **Second:** ThreadCamp, Helm7, Slothdom, Plenence
- **Third:** Contextely, Ledgeur, YawnMail, GuardTwo, PilotTwo, PilotThree, Fest8, Replicly, llm11
- **Directory:** everything else

## What the search data says (22 December 2026)

- maxedlabs.com had 9 clicks in 16 months. There is nothing to protect.
- GradeHack (2,457 clicks in 90 days) and OpenHelm (1,275) take 93% of clicks across 20 brands checked.
- Monthly searches, Keyword Planner: "awards for all" 1,900 (UK), "national lottery awards for all" 1,000 (UK), "openai api pricing" 12,100 (US), "llm pricing" 210 (US), "llm api pricing" 210 (US), "how much do tennis players make" 880 (US), "medicare part d prior authorization" 70 plus a long tail of form searches (US).

### Assumptions worth challenging

- **"The portfolio will lift the other sites."** Only slightly at first. Links from a domain with little authority carry little weight. Contextual links from OpenHelm and GradeHack pages would do more, sooner. This site earns its keep if the research gets cited.
- **"Press releases help SEO."** Not directly. They're worth having when there is real news, because they give journalists something to quote. We only publish one when something has happened.
- **"Link everything to everything."** Google's spam policy lists widely distributed footer links and pages that exist only for cross-linking. Each brand is linked where a reader would want it, by name, with no keyword anchors. Don't add a network footer to the brands.

## What others do

- **Tiny** gives each company a short factual page. **Constellation** describes its operating groups and links out. **Atomic** and **PSL** filter by sector.
- **Ramp's AI Index** and **Our World in Data** set the bar for research: finding first, dated data, method, download, citation, Dataset schema.
- **Thrive Holdings** publishes benchmarks from its own platforms, the closest precedent.
- Common faults: vague titles, no structured data, content that needs JavaScript, brand tiles with no names.

## Site map

| Path | Purpose |
|---|---|
| `/` | Marbled hero, brands by emphasis, latest research, news |
| `/brands` | Every brand, searchable, filtered by category |
| `/brands/[slug]` | The 16 named brands only. The rest link straight out, to avoid thin pages |
| `/research`, `/research/[slug]` | Reports and white papers |
| `/news`, `/news/[slug]` | Press releases |
| `/about`, `/contact`, `/privacy-policy`, `/terms` | Company pages |
| `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt` | Machines |

Agency URLs (`/services`, `/pricing`, `/case-studies`, `/athenic-ai`, `/blog`, `/sitemap`) return 410 Gone. Sending them all to the homepage would be treated as a soft 404.

## First research

| Piece | Brand | Source | Checked against |
|---|---|---|---|
| Medicare drug plans and prior authorization | Benefily | CMS formulary file, 30 June 2026 | File hashes and row counts recorded at import |
| What Awards for All grants pay | Crafty | 360Giving GrantNav, 2016 to June 2025, OGL v3 | Every row recounted; cap change confirmed with the Fund's own news |
| AI model prices (white paper) | Meterary, llm11 | Vendor price pages | Each price re-read on the vendor's page, 22 December 2026 |
| US hotel allowances for 2027 | Perdiemwise | GSA rates | Two independent copies compared |
| Prize money in entry-level professional tennis | Maindraw | ITF 2026 regulations, appendices H and J | Read from the PDF |

Not used: GradeHack's module grades. The universities, years and modules differ too much for a fair ranking, and it's the paid product's main asset.

## Design system

- **Idea:** the boards of a finely bound book. Marbled paper with a plain label pasted on.
- **Colour:** paper `#FFFFFF`, ink `#22223A` (from the existing logo), moss `#2C6A45` and mint `#86D39E` (also the logo), with madder, ochre and sky pigments for the marbling only.
- **Type:** Schibsted Grotesk for everything on the interface, Source Serif 4 for long reading.
- **Motion:** one opening sequence on the homepage, then movement only in response to the visitor. Reduced motion gets a still image.
- **Marbling:** real marbling geometry. Each drop pushes the others outward and keeps their area. One library (`src/lib/marble.ts`) draws both the live sheet and the printed covers.

## Technical

- Next.js on Helm7, every page prerendered. No database and no third-party scripts.
- One source of truth each: `src/data/brands.ts`, `src/content/research`, `src/content/news`, `src/data/site.ts`. The sitemap, feed, schema, `llms.txt` and navigation all read from them.
- `scripts/build_research.py` rebuilds every figure from the source files. Articles read numbers from its output, so text and charts can't disagree.
- `scripts/build-images.mjs` prints the covers.

## Status

- [x] Research and data checks
- [x] Data, design system, marbling
- [x] Pages
- [x] Tests and browser check (Chrome, desktop and phone sizes)
- [x] Live on 23 December 2026, sitemap submitted
