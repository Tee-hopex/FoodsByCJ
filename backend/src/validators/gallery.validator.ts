import { z } from 'zod';

export const galleryImageSchema = z.object({
  image: z.string().url('Image must be a valid URL'),
  publicId: z.string().optional(),
  caption: z.string().trim().optional(),
  category: z.string().trim().optional(),
  order: z.number().int().default(0),
});

export const updateGalleryImageSchema = galleryImageSchema.partial();

export type GalleryImageInput = z.infer<typeof galleryImageSchema>;
