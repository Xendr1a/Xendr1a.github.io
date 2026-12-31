import type { APIRoute } from 'astro';
import { getSortedPosts, getCategoryTree, flattenCategories, getTagList, postUrl, postDate } from '../lib/content';
import { site } from '../data/site';
import { escapeXml } from '../lib/xml';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const cats = flattenCategories(getCategoryTree(posts));
  const tags = getTagList(posts);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/' },
    { loc: '/blog/' },
    { loc: '/archives/' },
    { loc: '/categories/' },
    { loc: '/tags/' },
    { loc: '/projects/' },
    { loc: '/about/' },
    { loc: '/links/' },
    ...posts.map((p) => ({ loc: postUrl(p), lastmod: postDate(p) })),
    ...cats.map((c) => ({ loc: c.url })),
    ...tags.map((t) => ({ loc: t.url })),
  ];

  const entries = urls
    .map((u) => {
      const loc = new URL(u.loc, site.url).href;
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
