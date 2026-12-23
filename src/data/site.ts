export const SITE = {
  name: 'Maxed Labs',
  legalName: 'Maxed Labs Ltd',
  url: 'https://maxedlabs.com',
  email: 'hello@maxedlabs.com',
  place: 'London, United Kingdom',
  description:
    'Maxed Labs builds and owns software brands across business, finance, health, law, property and everyday life, and publishes research from their data.',
} as const;

export const NAV = [
  { href: '/brands', label: 'Brands' },
  { href: '/research', label: 'Research' },
  { href: '/news', label: 'News' },
  { href: '/about', label: 'About' },
] as const;

export const absolute = (path: string) => (path === '/' ? SITE.url : SITE.url + path);
