import type { Report } from './types';
import { aiPrices } from './ai-prices';
import { medicare } from './medicare';
import { grants } from './grants';
import { perdiem } from './perdiem';
import { tennis } from './tennis';

/** Newest and most important first. The homepage leads with the first one. */
export const RESEARCH: Report[] = [aiPrices, medicare, grants, perdiem, tennis];
export const report = (slug: string) => RESEARCH.find((r) => r.slug === slug);
export type { Report };
