import { FORMSPREE_FORM_ID } from './config';
import { BookingFormData } from '@/types';

// Last-resort path: only used when our own API is unreachable. Submits
// straight from the browser to Formspree so the inquiry isn't lost if
// the backend or database is down.
export async function submitBookingToFormspreeDirect(data: BookingFormData): Promise<boolean> {
  if (!FORMSPREE_FORM_ID) return false;

  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        eventType: data.eventType,
        eventDate: data.eventDate?.toISOString(),
        guestCount: data.guestCount,
        location: data.location,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        message: data.message,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
