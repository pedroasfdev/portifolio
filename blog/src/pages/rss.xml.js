import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { publishedPosts } from '../lib/posts';

export async function GET(context) {
  const posts = publishedPosts(await getCollection('blog'));
  return rss({
    title: 'Blog Ofício de Dados',
    description: 'Artigos sobre análise de dados, dashboards e automação.',
    site: context.site,
    items: posts.map(({ id, data }) => ({
      title: data.title, description: data.description, pubDate: data.publishedAt,
      link: `/blog/${id}/`, categories: [data.category, ...data.tags],
    })),
  });
}
