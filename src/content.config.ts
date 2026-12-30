import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const kinds = ['Avance', 'Versión', 'Convocatoria', 'Experiencia', 'Contribución', 'Impacto'] as const;

export const collections = {
  novedades: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
    schema: z.object({ title: z.string(), date: z.coerce.date(), kind: z.enum(kinds), summary: z.string() }),
  }),
};
