import { CLOUDINARY_CLOUD_NAME } from 'astro:env/server';

// Posts are published by the admin app (Ensembel-Events-admin) as JSON files on Cloudinary:
//   ensembel-blog/index.json          summaries, newest first
//   ensembel-blog/posts/<slug>.json   one full post
// Only the public cloud name is needed to read them.

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  minutes: number;
  cover: { id: string; w: number; h: number };
};
export type Post = PostSummary & { content: string };

const FRESH_SECONDS = 30;
const base = () => `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}`;

async function read<T>(path: string): Promise<T | null> {
  if (!CLOUDINARY_CLOUD_NAME) return null;
  // Cloudinary serves the latest file for any version number, so a changing one skips its long CDN cache.
  const version = Math.floor(Date.now() / 1000 / FRESH_SECONDS) * FRESH_SECONDS;
  const res = await fetch(`${base()}/raw/upload/v${version}/ensembel-blog/${path}.json`, { signal: AbortSignal.timeout(6000) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Cloudinary returned ${res.status} for ${path}`);
  return (await res.json()) as T;
}

export const getPosts = async () => (await read<{ posts: PostSummary[] }>('index'))?.posts ?? [];

export const getPost = async (slug: string) => (/^[a-z0-9-]{1,90}$/.test(slug) ? read<Post>(`posts/${slug}`) : null);

export function coverUrl(id: string, width: number, ratio?: string) {
  const crop = ratio ? `c_fill,g_auto,ar_${ratio},w_${width}` : `c_limit,w_${width}`;
  return `${base()}/image/upload/${crop}/f_auto,q_auto/${id.split('/').map(encodeURIComponent).join('/')}`;
}
export const coverSrcset = (id: string, widths: number[], ratio?: string) => widths.map((w) => `${coverUrl(id, w, ratio)} ${w}w`).join(', ');

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

/** Vercel keeps a good page for 30 seconds; errors and missing posts are never cached. */
export function setCache(headers: Headers, ok = true) {
  headers.set('Cache-Control', ok ? 'public, max-age=0, must-revalidate' : 'no-store');
  if (ok) headers.set('Vercel-CDN-Cache-Control', `max-age=${FRESH_SECONDS}, stale-if-error=86400`);
}
