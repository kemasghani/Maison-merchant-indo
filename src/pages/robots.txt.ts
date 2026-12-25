import type { APIRoute } from 'astro';
import { absUrl } from '@/data/situs';
export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${absUrl('/sitemap-index.xml')}\n`);
