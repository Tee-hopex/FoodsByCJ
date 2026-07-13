import { z } from 'zod';

export const settingsSchema = z.object({
  phone: z.string().trim().optional(),
  whatsappNumber: z.string().trim().optional(),
  email: z.string().trim().optional(),
  instagramHandle: z.string().trim().optional(),
  instagramUrl: z.string().trim().optional(),
  tiktokHandle: z.string().trim().optional(),
  tiktokUrl: z.string().trim().optional(),
  location: z.string().trim().optional(),
  bankName: z.string().trim().optional(),
  bankAccountName: z.string().trim().optional(),
  bankAccountNumber: z.string().trim().optional(),
  heroHeadline: z.string().trim().optional(),
  heroSubtext: z.string().trim().optional(),
  heroTagline: z.string().trim().optional(),
  brandStoryHeading: z.string().trim().optional(),
  brandStoryText: z.string().trim().optional(),
});

export type SettingsInput = z.infer<typeof settingsSchema>;
