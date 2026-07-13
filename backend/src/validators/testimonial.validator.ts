import { z } from 'zod';

export const testimonialSchema = z.object({
  authorName: z.string().min(2, 'Name is required').trim(),
  eventType: z.string().trim().optional(),
  rating: z.number().int().min(1).max(5),
  quote: z.string().min(5, 'Quote is required').trim(),
  image: z.string().url().optional(),
  isFeatured: z.boolean().default(false),
});

export const updateTestimonialSchema = testimonialSchema.partial();

export type TestimonialInput = z.infer<typeof testimonialSchema>;
