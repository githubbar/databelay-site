import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
// To add a project: copy an existing file, change the front matter, drop an image in src/assets/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      client: z.string().optional(),
      status: z.enum(['ongoing', 'completed']).default('completed'),
      tags: z.array(z.string()).default([]),
      image: image().optional(),
      imageAlt: z.string().default(''),
      order: z.number().default(100),
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
