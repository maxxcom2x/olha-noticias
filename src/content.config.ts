import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS, LOCAIS } from './lib/constantes';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string().optional(),
    categoria: z.enum(CATEGORIAS.map((c) => c.slug) as [string, ...string[]]),
    local: z.enum(LOCAIS as unknown as [string, ...string[]]).optional(),
    data: z.coerce.date(),
    imagem: z.string().optional(),
    legenda: z.string().optional(),
    autor: z.string().default('Redação Olha Notícias'),
    destaque: z.boolean().default(false),
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { noticias };
