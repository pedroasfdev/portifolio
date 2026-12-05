import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { getPage, pagePaths, render, siteName, siteUrl } from '../dist-ssr/entry-server.js';

const dist = resolve('dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const offers = JSON.parse(await readFile(new URL('../src/data/ofertas.json', import.meta.url), 'utf8'));
const offerIds = new Set();

for (const offer of offers) {
  const fields = ['id', 'title', 'description', 'category', 'merchant', 'url'];
  if (fields.some((field) => typeof offer[field] !== 'string' || !offer[field].trim()) || typeof offer.published !== 'boolean') {
    throw new Error('Cada oferta precisa de id, title, description, category, merchant, url e published.');
  }
  if (offerIds.has(offer.id)) throw new Error(`Id duplicado em ofertas.json: ${offer.id}`);
  offerIds.add(offer.id);
  if (new URL(offer.url).protocol !== 'https:') throw new Error(`Use HTTPS no link da oferta ${offer.id}.`);
  if (offer.price !== undefined && typeof offer.price !== 'string') throw new Error(`Use texto no preço da oferta ${offer.id}.`);
}

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

async function writePage(pathname, filename) {
  const { found, title, description } = getPage(pathname);
  const canonical = `${siteUrl}${pathname}`;
  const jsonLd = pathname === '/' ? JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteName,
      url: `${siteUrl}/`,
      description,
      inLanguage: 'pt-BR',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: siteName,
      url: `${siteUrl}/`,
      description,
      image: `${siteUrl}/preview.png`,
      founder: {
        '@type': 'Person',
        name: 'Pedro Figueiredo',
        jobTitle: 'Analista de Dados e Desenvolvedor Full Stack',
        url: `${siteUrl}/#sobre`,
        sameAs: [
          'https://github.com/pedroasfdev',
          'https://www.linkedin.com/in/pedro-augusto-sf/',
        ],
      },
      areaServed: 'BR',
    },
  ]) : null;
  const metadata = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    found ? `<link rel="canonical" href="${canonical}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:site_name" content="${escape(siteName)}" />`,
    '<meta property="og:locale" content="pt_BR" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:image" content="${siteUrl}/preview.png" />`,
    ...(found ? [`<meta property="og:url" content="${canonical}" />`] : []),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/preview.png" />`,
    ...(jsonLd ? [`<script type="application/ld+json">${jsonLd}</script>`] : []),
  ];
  const html = template.replace('<title>Ofício de Dados</title>', () => metadata.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${render(pathname)}</div>`);
  const target = resolve(dist, filename);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}

await Promise.all([
  ...pagePaths.map((path) => writePage(path, `${path.slice(1)}index.html`)),
  writePage('/404/', '404.html'),
]);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagePaths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(resolve(dist, 'sitemap.xml'), sitemap);
