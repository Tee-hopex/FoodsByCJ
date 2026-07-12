import { IBooking } from '../models/Booking.model';

// Mirrors each booking to Formspree as a redundant delivery channel —
// if MongoDB or Resend has an outage, the inquiry still lands in the
// business's Formspree inbox. Failures here are logged only, never thrown.
export async function mirrorBookingToFormspree(booking: IBooking): Promise<boolean> {
  const formId = process.env.FORMSPREE_FORM_ID;
  if (!formId) {
    console.warn('[formspree] FORMSPREE_FORM_ID not set — skipping mirror.');
    return false;
  }

  try {
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        bookingRef: booking.bookingRef,
        eventType: booking.eventType,
        eventDate: booking.eventDate,
        guestCount: booking.guestCount,
        location: booking.location,
        fullName: booking.fullName,
        email: booking.email,
        phone: booking.phone,
        message: booking.message,
      }),
    });
    return response.ok;
  } catch (error) {
    console.error('[formspree] Failed to mirror booking:', error);
    return false;
  }
}
