import type { APIRoute } from 'astro';
import { posts } from '../lib/posts';
import { path } from '../lib/site';

const escape = (s: string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const GET: APIRoute = async ({site}) => {
  const link = (route = '') => escape(new URL(path(route), site).href);
  const items = (await posts()).map(({id,data}) => {
    const url = link('writing/' + id + '/');
    return `<item><title>${escape(data.title)}</title><description>${escape(data.description)}</description><link>${url}</link><guid>${url}</guid><pubDate>${data.date.toUTCString()}</pubDate></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>David Chen · Writing</title><link>${link()}</link><description>Notes on computing systems</description>${items.join('')}</channel></rss>`, {headers:{'Content-Type':'application/rss+xml'}});
}