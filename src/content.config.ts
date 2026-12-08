import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['playing', 'completed']),
    platform: z.string(),
    rating: z.number().min(0).max(5).optional(),
    review: z.string(),
    cover: z.string().optional(),
    playDate: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    blogUrl: z.string().optional(),
    videoUrl: z.string().optional(),
  }),
});

export const collections = { blog, games };
