import { getCollection } from 'astro:content';
import {
  absoluteUrl,
  categoryPath,
  getCategories,
  postLastModified,
  publishedPosts,
} from '../lib/posts';

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

export async function GET() {
  const posts = publishedPosts(await getCollection('blog'));
  const categories = getCategories(posts);
  const latestDate = posts[0] ? postLastModified(posts[0]) : new Date();

  const entries = [
    { url: '/blog/', lastmod: isoDay(latestDate), priority: '1.0', changefreq: 'weekly' },
    ...categories.map((category) => ({
      url: categoryPath(category.name),
      lastmod: isoDay(postLastModified(category.posts[0])),
      priority: '0.7',
      changefreq: 'weekly',
    })),
    ...posts.map((post) => ({
      url: `/blog/${post.id}/`,
      lastmod: isoDay(postLastModified(post)),
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(({ url, lastmod, priority, changefreq }) => `  <url>
    <loc>${absoluteUrl(url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
