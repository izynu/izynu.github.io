import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.string(),
    readingTime: z.string(),
    project: z.string().optional(),
    repo: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    headline: z.string(),
    status: z.enum(['Active', 'Stable', 'Early', 'In development']),
    license: z.string(),
    version: z.string().optional(),
    language: z.string(),
    year: z.string(),
    repo: z.string().url(),
    docs: z.string().url().optional(),
    demo: z.string().url().optional(),
    order: z.number(),
    features: z.array(z.object({ title: z.string(), detail: z.string() })).min(3),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
    limits: z.array(z.string()).default([]),
    sources: z.array(z.string()).default([]),
  }),
});

export const collections = { writing, projects };

