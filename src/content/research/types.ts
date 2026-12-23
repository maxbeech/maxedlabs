import type { ComponentType } from 'react';

export interface Report {
  slug: string;
  kind: 'Report' | 'White paper';
  title: string;
  /** For the footer and other tight spots. */
  short: string;
  seoTitle: string;
  description: string;
  standfirst: string;
  published: string;
  updated?: string;
  /** What the data covers, in words. */
  covers: string;
  /** Slugs of the brands behind it. */
  brands: string[];
  findings: string[];
  method: string[];
  limits: string[];
  sources: { name: string; url: string }[];
  file: { name: string; what: string };
  Body: ComponentType;
}
