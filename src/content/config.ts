import { defineCollection, z } from 'astro:content';

// Blog post content collection
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    titleKo: z.string(),
    titleEn: z.string(),
    descriptionKo: z.string(),
    descriptionEn: z.string(),
    category: z.enum(['dev', 'maker', 'business']),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };