import { z } from 'zod';

const EVENT_TYPES = ['wedding', 'birthday', 'corporate', 'funeral', 'private-party', 'other'] as const;

export const createBookingSchema = z.object({
  eventType: z.enum(EVENT_TYPES, { errorMap: () => ({ message: 'Select a valid event type' }) }),
  eventDate: z
    .string()
    .refine((val) => !Number.isNaN(Date.parse(val)), 'Enter a valid event date')
    .refine((val) => new Date(val).getTime() > Date.now(), 'Event date must be in the future'),
  guestCount: z.number().int().min(1, 'Guest count must be at least 1').max(10000, 'Guest count seems too high'),
  location: z.string().min(3, 'Enter the event location').trim(),
  package: z.string().optional(),
  fullName: z.string().min(2, 'Full name is required').trim(),
  email: z.string().email('Enter a valid email address').toLowerCase().trim(),
  phone: z
    .string()
    .min(10, 'Enter a valid phone number')
    .regex(/^[0-9+\s()-]+$/, 'Invalid phone number format')
    .trim(),
  message: z.string().trim().optional(),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
