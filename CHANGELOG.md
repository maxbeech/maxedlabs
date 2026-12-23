# Changelog

## 2026-12-23

- Replaced the web design agency site with a portfolio of the brands we own, and a research library.
- 84 brands in one searchable directory. The 16 we most want to show have their own pages.
- Five studies with charts and free data: AI model prices, Medicare prior authorization, Awards for All grants, US hotel allowances and tennis prize money. The AI paper has a cost calculator.
- Three press releases, an RSS feed, `llms.txt`, social cards and structured data.
- New look: a live sheet of marbled ink on the homepage, and a marbled cover for each brand and report.
- Old agency pages now return 410 Gone. The unfinished edits to them are on the local branch `archive/agency-site-wip`.
- Moved to Next.js 16, React 19 and Node 22. Dropped Tailwind, Framer Motion and the icon packages.
- The hosting check in `npm test` now skips the git-ignored `.vercel` folder.

## 2026-09-30

- Moved hosting from Vercel to Helm7. Removed `vercel.json` (its `builds` entry and preview-build ignore command only applied to Vercel).
- `www.maxedlabs.com` now redirects to `maxedlabs.com` from `next.config.js`, as it did on Vercel.
- Added `npm test` (a check that keeps Vercel-only configuration out, and the www redirect rule) and `npm run typecheck`.
- README hosting section rewritten.
