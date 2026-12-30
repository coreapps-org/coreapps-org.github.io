import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const kinds = ['Anuncio', 'Avance', 'Versión', 'Convocatoria', 'Artículo técnico', 'Experiencia', 'Contribución'] as const;

export const collections = {
  novedades: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('CoreApps'),
      kind: z.enum(kinds),
      tags: z.array(z.string()).default([]),
      summary: z.string(),
    }),
  }),
};
