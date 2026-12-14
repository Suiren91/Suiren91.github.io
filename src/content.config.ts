import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries live under src/content/<collection>/<locale>/<slug>.md
const loader = (base: string) => glob({ pattern: '**/*.md', base });

const articles = defineCollection({
  loader: loader('./src/content/articles'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    comments: z.boolean().default(true),
  }),
});

const products = defineCollection({
  loader: loader('./src/content/products'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    url: z.url().optional(),
    repo: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

const talks = defineCollection({
  loader: loader('./src/content/talks'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    event: z.string(),
    date: z.coerce.date(),
    // External slide link, a PDF under public/, and/or an embeddable URL. Any combination works.
    slides: z.url().optional(),
    pdf: z.string().optional(),
    embed: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, products, talks };
