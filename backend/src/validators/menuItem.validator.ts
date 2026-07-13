import { z } from 'zod';

const variantSchema = z.object({
  label: z.string().min(1, 'Variant label is required').trim(),
  price: z.number().min(0, 'Price must be positive'),
});

const addOnSchema = z.object({
  name: z.string().min(1, 'Add-on name is required').trim(),
  price: z.number().min(0, 'Price must be positive'),
});

export const menuItemSchema = z.object({
  name: z.string().min(2, 'Name is required').trim(),
  description: z.string().min(5, 'Description is required').trim(),
  price: z.number().min(0).optional(),
  priceNote: z.string().trim().optional(),
  variants: z.array(variantSchema).optional(),
  includes: z.array(z.string().trim().min(1)).optional(),
  addOns: z.array(addOnSchema).optional(),
  image: z.string().url('Image must be a valid URL'),
  category: z.string().min(1, 'Category is required'),
  dietaryTags: z.array(z.string()).default([]),
  isFeatured: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
});

export const updateMenuItemSchema = menuItemSchema.partial();

export type MenuItemInput = z.infer<typeof menuItemSchema>;
