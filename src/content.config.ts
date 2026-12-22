import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Fachartikel zu den Folgen – aus den Transkripten erarbeitet */
const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    episode: z.number(),
    episodeTitle: z.string(),
    episodeUrl: z.string().url(),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topics: z.array(z.string()),
    species: z.array(z.enum(['Hund', 'Katze'])).default(['Hund', 'Katze']),
    author: z.enum(['Joe Rahn', 'Sabine Thöne-Groß', 'Joe Rahn & Sabine Thöne-Groß']).default('Joe Rahn & Sabine Thöne-Groß'),
    readingTime: z.number(),
    takeaways: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
    sources: z.array(z.object({ title: z.string(), url: z.string().url().optional(), note: z.string().optional() })).default([]),
    video: z.object({ duration: z.number(), hasAudio: z.boolean().default(false) }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { artikel };
