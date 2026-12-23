/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The canonical address is the bare domain, so www must send visitors there.
  // The hosting edge can't know that; without this, www would be a duplicate site.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.maxedlabs.com' }],
        destination: 'https://maxedlabs.com/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    const year = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }];
    return [
      { source: '/marble/:file*', headers: year },
      { source: '/brands/icons/:file*', headers: year },
      { source: '/brands/screens/:file*', headers: year },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default config;
