import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.enum(['Application Design', 'Website Design', 'App & Web System']),
    year: z.string(),
    featured: z.boolean().default(false),
    order: z.number(),
    isSample: z.boolean().default(true),
    sampleLabel: z.string().default('Concept / Sample Project'),
    summary: z.string(),
    insetTitle: z.string().optional(),
    insetCaption: z.string().optional(),
    aspectVariant: z.enum(['panoramic', 'portrait', 'landscape']).default('landscape'),
    toneVariant: z.enum(['paper', 'teal', 'ink']).default('paper'),
    coverImage: z.string(),
    coverAlt: z.string(),
    detailImages: z.array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string(),
        aspect: z.enum(['wide', 'portrait', 'landscape']).default('landscape'),
      })
    ),
    deliverables: z.array(z.string()),
    tools: z.array(z.string()),
    timeline: z.string(),
    overview: z.string(),
    challenge: z.string(),
    approach: z.string(),
    explorationPoints: z.array(
      z.object({
        title: z.string(),
        detail: z.string(),
      })
    ),
    outcomesNote: z.string(),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials/reviews.json'),
  schema: z.object({
    id: z.string(),
    quote: z.string(),
    author: z.string(),
    role: z.string(),
    company: z.string(),
    serviceTag: z.string(),
    verified: z.boolean().default(false),
    placeholderNotice: z.string().default('Sample Placeholder — Unverified'),
    initials: z.string().optional(),
  }),
});

export const collections = {
  projects,
  testimonials,
};
