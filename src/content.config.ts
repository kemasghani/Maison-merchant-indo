import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { namaBidang } from './data/warna';

const panduan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/panduan' }),
  schema: z.object({
    judul: z.string(),
    seoJudul: z.string().max(65),
    deskripsi: z.string().min(110).max(165),
    terbit: z.coerce.date(),
    urutan: z.number(),
    warna: z.enum(namaBidang),
  }),
});
export const collections = { panduan };
