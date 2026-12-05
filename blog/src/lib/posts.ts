import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const SITE_URL = 'https://gpysolucoes.com.br';
export const SITE_NAME = 'Ofício de Dados';
export const PUBLISHER_LOGO = `${SITE_URL}/blog/og.png`;

export const AUTHOR_PROFILE = {
  '@type': 'Person',
  name: 'Pedro Figueiredo',
  jobTitle: 'Analista de Dados e Desenvolvedor Full Stack',
  url: `${SITE_URL}/#sobre`,
  sameAs: [
    'https://github.com/pedroasfdev',
    'https://www.linkedin.com/in/pedro-augusto-sf/',
  ],
};

export const publishedPosts = (posts: Post[]) => posts
  .filter((post) => import.meta.env.DEV || !post.data.draft)
  .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());

export const formatDate = (date: Date) => new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(date);

export const formatShortDate = (date: Date) => new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(date);

export const wordCount = (body = '') => {
  const cleaned = body.trim();
  return cleaned ? cleaned.split(/\s+/).length : 0;
};

export const readingTime = (body = '') => Math.max(1, Math.ceil(wordCount(body) / 210));

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export const slugify = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export const categoryPath = (category: string) => `/blog/categoria/${slugify(category)}/`;

export const postLastModified = (post: Post) => post.data.updatedAt ?? post.data.publishedAt;

export type CategorySummary = {
  name: string;
  slug: string;
  count: number;
  posts: Post[];
};

export function getCategories(posts: Post[]): CategorySummary[] {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const list = map.get(post.data.category) ?? [];
    list.push(post);
    map.set(post.data.category, list);
  }
  return [...map.entries()]
    .map(([name, items]) => ({
      name,
      slug: slugify(name),
      count: items.length,
      posts: items,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'pt-BR'));
}
