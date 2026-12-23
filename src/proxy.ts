import { NextResponse, type NextRequest } from 'next/server';
import { isGone } from '@/lib/gone';

const PAGE = `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page removed | Maxed Labs</title>
<style>body{font:18px/1.5 system-ui,sans-serif;color:#22223a;margin:18vh auto;max-width:32rem;padding:0 1.5rem}a{color:#2c6a45}</style>
<h1>This page has been removed</h1><p>It belonged to our old website. You can <a href="/">visit the new one</a>, <a href="/brands">see our brands</a> or <a href="/research">read our research</a>.</p></html>`;

export function proxy(request: NextRequest) {
  if (!isGone(request.nextUrl.pathname)) return NextResponse.next();
  return new NextResponse(PAGE, { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}

// Next needs these written out. test/site.test.mjs checks they match the list in lib/gone.ts.
export const config = { matcher: ['/services/:path*', '/pricing/:path*', '/case-studies/:path*', '/athenic-ai/:path*', '/blog/:path*', '/sitemap/:path*'] };
