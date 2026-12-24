import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { site } from '../data/site';
import { getPosts, setCache } from '../lib/blog';

// Built on request so new blog posts appear without a redeploy.
export const prerender = false;

export const GET: APIRoute = async () => {
  let ok = true;
  const posts = await getPosts().catch((e) => { console.error(e); ok = false; return []; });
  const day = (iso: string) => new Date(iso).toISOString().slice(0, 10);
  const pages: [string, string?][] = [
    ['/'], ['/services'], ...services.map((s): [string] => [`/services/${s.slug}`]), ['/about'], ['/contact'], ['/blog'], ['/privacy'],
    ...posts.map((p): [string, string] => [`/blog/${p.slug}`, day(p.updated ?? p.date)]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(([path, mod]) => `  <url><loc>${site.url}${path}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  const headers = new Headers({ 'Content-Type': 'application/xml; charset=utf-8' });
  setCache(headers, ok);
  return new Response(xml, { headers });
};
