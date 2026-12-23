/** Checks that every brand we link to is up. Run before a release: npm run check:brands */
import { BRANDS, brandUrl } from '../src/data/brands.ts';

const check = async (b, tries = 2) => {
  try {
    const r = await fetch(brandUrl(b), { signal: AbortSignal.timeout(20_000), headers: { 'User-Agent': 'Mozilla/5.0 (link check)' } });
    await r.body?.cancel();
    if (r.ok) return r.redirected && new URL(r.url).host !== new URL(brandUrl(b)).host ? `${b.name}: redirects to ${r.url}` : null;
    if (tries < 2) return `${b.name}: HTTP ${r.status} from ${brandUrl(b)}`;
  } catch (e) {
    if (tries < 2) return `${b.name}: ${e.name} from ${brandUrl(b)}`;
  }
  return check(b, tries - 1);
};

const problems = (await Promise.all(BRANDS.map((b) => check(b)))).filter(Boolean);
console.log(problems.length ? problems.join('\n') : `All ${BRANDS.length} brands are up`);
process.exitCode = problems.length ? 1 : 0;
