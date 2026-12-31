import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date().transform((d) => d.toISOString()),
  author: z.string().default('Xendr1a'),
  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  description: z.string().default(''),
  toc: z.boolean().default(true),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: postSchema,
});

// 未发布草稿：保留原文但不渲染到站点
const drafts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/drafts', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: postSchema,
});

export const collections = { posts, drafts };
