import { z } from 'zod';

export const categorySchema = z.object({
  name: z.string().min(2, 'Name is required').trim(),
  description: z.string().trim().optional(),
  order: z.number().int().default(0),
});

export const updateCategorySchema = categorySchema.partial();

export type CategoryInput = z.infer<typeof categorySchema>;
