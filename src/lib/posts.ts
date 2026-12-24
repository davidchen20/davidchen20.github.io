import { getCollection } from 'astro:content';
export async function posts() {
  return (await getCollection('writing')).sort((a,b) => b.data.date.getTime() - a.data.date.getTime());
}