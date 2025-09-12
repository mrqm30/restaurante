import { z, defineCollection } from "astro:content";

const menu = defineCollection({
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    category: z.string(),           // p.ej. "Bebidas"
    items: z.array(z.object({
      name: z.string(),
      description: z.string().optional(),
      price: z.number().optional(),
      image: z.string().optional()
    })).default([])
  })
});

export const collections = { menu };

