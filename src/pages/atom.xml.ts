import type { APIRoute } from 'astro';
import { getSortedPosts, postUrl } from '../lib/content';
import { site } from '../data/site';
import { escapeXml, toIso } from '../lib/xml';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const updated = posts[0] ? toIso(posts[0].data.date) : new Date().toISOString();
  const entries = posts.slice(0, 20)
    .map((post) => {
      const url = new URL(postUrl(post), site.url).href;
      const cats = [...(post.data.categories ?? []), ...(post.data.tags ?? [])]
        .map((c) => `    <category term="${escapeXml(c)}"/>`)
        .join('\n');
      const iso = toIso(post.data.date);
      return `  <entry>
    <title>${escapeXml(post.data.title)}</title>
    <id>${url}</id>
    <link href="${url}" rel="alternate"/>
    <published>${iso}</published>
    <updated>${iso}</updated>
    <summary>${escapeXml(post.data.description)}</summary>
${cats}
  </entry>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(site.title)}</title>
  <subtitle>${escapeXml(site.subtitle)}</subtitle>
  <link href="${site.url}/atom.xml" rel="self"/>
  <link href="${site.url}/" rel="alternate"/>
  <id>${site.url}/</id>
  <updated>${updated}</updated>
  <author><name>${escapeXml(site.author)}</name></author>
  <generator>Astro</generator>
${entries}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
