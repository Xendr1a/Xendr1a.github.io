import type { APIRoute } from 'astro';
import { getSortedPosts, postUrl } from '../lib/content';
import { site } from '../data/site';
import { escapeXml, toRfc822 } from '../lib/xml';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const items = posts
    .map((post) => {
      const url = new URL(postUrl(post), site.url).href;
      const cats = [...(post.data.categories ?? []), ...(post.data.tags ?? [])]
        .map((c) => `      <category>${escapeXml(c)}</category>`)
        .join('\n');
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822(post.data.date)}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
${cats}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${site.url}/</link>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${escapeXml(site.description)}</description>
    <language>zh-cn</language>
    <lastBuildDate>${posts[0] ? toRfc822(posts[0].data.date) : new Date().toUTCString()}</lastBuildDate>
    <generator>Astro</generator>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
