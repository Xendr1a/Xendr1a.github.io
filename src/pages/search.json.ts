import type { APIRoute } from 'astro';
import { getSortedPosts, postUrl, postDate, plainText, postBody } from '../lib/content';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const data = posts.map((post) => ({
    title: post.data.title,
    url: postUrl(post),
    date: postDate(post),
    description: post.data.description,
    tags: post.data.tags ?? [],
    categories: post.data.categories ?? [],
    content: plainText(postBody(post)).slice(0, 2400),
  }));
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
