/** Addresses from the old agency site. They have no equivalent here, so they're gone, not moved. */
export const GONE = ['/services', '/pricing', '/case-studies', '/athenic-ai', '/blog', '/sitemap'] as const;
export const isGone = (path: string) => GONE.some((g) => path === g || path.startsWith(`${g}/`));
