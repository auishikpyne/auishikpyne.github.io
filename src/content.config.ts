import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    year: z.string(),
    status: z.enum(['In progress', 'Active', 'Shipped', 'Prototype', 'Production']),
    category: z.enum(['Agents', 'RAG', 'Speech', 'Applied AI']),
    role: z.string().default('Solo — design, build, ship'),
    stack: z.array(z.string()),
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z
      .object({ repo: z.url().optional(), demo: z.url().optional() })
      .default({}),
    /** Live products shipped to real users */
    products: z
      .array(z.object({ name: z.string(), nameLocal: z.string().optional(), href: z.url(), text: z.string() }))
      .optional(),
    /** Visual identity of the generated cover art */
    cover: z.object({
      hue: z.number().min(0).max(360),
      pattern: z.enum(['orbits', 'grid', 'waves', 'nodes', 'rings', 'bars']),
      glyph: z.string(),
    }),
    /** Optional hero visual for the case study (screenshot, diagram). Put files in src/assets/projects/ */
    heroImage: image().optional(),
    heroAlt: z.string().optional(),
    /** Optional demo video: a YouTube/Vimeo/Loom embed URL or a file in public/ (e.g. /videos/tidy-matter.mp4) */
    video: z.string().optional(),
    /** Optional still shown before the video plays (a file in public/) */
    videoPoster: z.string().optional(),
    /** Optional short note under the video */
    videoNote: z.string().optional(),
    /** Optional words spoken in the video, one paragraph per item */
    transcript: z.array(z.string()).optional(),
    /** Optional step-by-step workflow, rendered as an animated pipeline */
    workflow: z
      .array(z.object({ title: z.string(), text: z.string(), actor: z.enum(['Client', 'AI', 'Human', 'System']).optional() }))
      .optional(),
    /** Optional screenshot gallery */
    gallery: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).optional(),
    /** Hidden from the site while true (keeps the write-up for later) */
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = { projects };
