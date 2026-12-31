import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 与 Hexo 的 tag/category 路径规则一致：非字母数字统一成 '-'，保留 Unicode 与大小写 */
export function slugify(name: string): string {
  return name
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/** Hexo permalink: /YYYY/MM/DD/<文件名>/，日期取 front-matter 字面日期（与原站一致） */
export function postUrl(post: Post): string {
  const [y, m, d] = post.data.date.slice(0, 10).split('-');
  return `/${y}/${m}/${d}/${post.id}/`;
}

export function postDate(post: Post): string {
  return post.data.date.slice(0, 10);
}

export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.slice(0, 10).split('-');
  return `${y}.${m}.${d}`;
}

export function formatDateLong(dateStr: string): string {
  const [y, m, d] = dateStr.slice(0, 10).split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[Number(m) - 1]} ${Number(d)}, ${y}`;
}

export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => {
    const da = a.data.date;
    const db = b.data.date;
    if (da === db) return a.id.localeCompare(b.id);
    return da < db ? 1 : -1;
  });
}

export function postBody(post: Post): string {
  return (post as Post & { body?: string }).body ?? '';
}

export function getFirstImage(post: Post): string | null {
  const body = postBody(post);
  const md = body.match(/!\[[^\]]*\]\((\/img\/[^)\s]+)\)/);
  if (md) return md[1];
  const html = body.match(/<img[^>]+src=["'](\/img\/[^"']+)["']/);
  return html ? html[1] : null;
}

export function readingTime(post: Post): number {
  const body = postBody(post);
  const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const words = (body.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 350 + words / 220));
}

export function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^[#>\-*+\d.\s]+/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface CategoryNode {
  name: string;
  path: string[];
  url: string;
  posts: Post[];
  children: CategoryNode[];
  depth: number;
}

export function getCategoryTree(posts: Post[]): CategoryNode[] {
  const root: CategoryNode[] = [];
  const findChild = (list: CategoryNode[], name: string, path: string[], depth: number): CategoryNode => {
    let node = list.find((n) => n.name === name && n.path.length === path.length && n.path.every((p, i) => p === path[i]));
    if (!node) {
      node = {
        name,
        path,
        url: `/categories/${path.map(slugify).join('/')}/`,
        posts: [],
        children: [],
        depth,
      };
      list.push(node);
    }
    return node;
  };

  for (const post of posts) {
    const cats = post.data.categories ?? [];
    let level = root;
    cats.forEach((c, i) => {
      const path = cats.slice(0, i + 1);
      const node = findChild(level, c, path, i);
      if (!node.posts.includes(post)) node.posts.push(post);
      level = node.children;
    });
  }
  const sortTree = (nodes: CategoryNode[]): CategoryNode[] => {
    nodes.sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'zh'));
    nodes.forEach((n) => sortTree(n.children));
    return nodes;
  };
  return sortTree(root);
}

export function flattenCategories(nodes: CategoryNode[]): CategoryNode[] {
  const out: CategoryNode[] = [];
  const walk = (list: CategoryNode[]) => {
    for (const n of list) {
      out.push(n);
      walk(n.children);
    }
  };
  walk(nodes);
  return out;
}

export interface TagInfo {
  name: string;
  slug: string;
  url: string;
  posts: Post[];
}

export function getTagList(posts: Post[]): TagInfo[] {
  const map = new Map<string, TagInfo>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      const slug = slugify(tag);
      if (!map.has(slug)) map.set(slug, { name: tag, slug, url: `/tags/${slug}/`, posts: [] });
      map.get(slug)!.posts.push(post);
    }
  }
  return [...map.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'en'));
}

export function groupByYear(posts: Post[]): { year: string; posts: Post[] }[] {
  const map = new Map<string, Post[]>();
  for (const p of posts) {
    const y = p.data.date.slice(0, 4);
    if (!map.has(y)) map.set(y, []);
    map.get(y)!.push(p);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([year, list]) => ({ year, posts: list }));
}
