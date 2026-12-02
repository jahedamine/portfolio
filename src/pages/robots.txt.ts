import type { APIRoute } from 'astro';
import { site } from '../../site.config.mjs';

// robots.txt généré automatiquement à partir de site.config.mjs
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site.url).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
