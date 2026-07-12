import { Resend } from 'resend';
import { IBooking } from '../models/Booking.model';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const EVENT_TYPE_LABELS: Record<string, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  corporate: 'Corporate Event',
  funeral: 'Funeral / Memorial',
  'private-party': 'Private Party',
  other: 'Other',
};

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Sends the internal notification (to the business) and the customer confirmation.
// Failures are logged but never thrown — a booking is already saved in MongoDB
// by the time this runs, so email delivery issues must not fail the request.
export async function sendBookingEmails(booking: IBooking): Promise<boolean> {
  if (!resend) {
    console.warn('[email] RESEND_API_KEY not set — skipping booking emails.');
    return false;
  }

  const from = process.env.EMAIL_FROM || 'Foods by CJ <onboarding@resend.dev>';
  const businessEmail = process.env.BUSINESS_NOTIFICATION_EMAIL;
  const eventTypeLabel = EVENT_TYPE_LABELS[booking.eventType] ?? booking.eventType;

  try {
    if (businessEmail) {
      await resend.emails.send({
        from,
        to: businessEmail,
        subject: `New booking inquiry — ${booking.bookingRef}`,
        html: `
          <h2>New Catering Booking Inquiry</h2>
          <p><strong>Reference:</strong> ${booking.bookingRef}</p>
          <p><strong>Event Type:</strong> ${eventTypeLabel}</p>
          <p><strong>Event Date:</strong> ${formatDate(booking.eventDate)}</p>
          <p><strong>Guest Count:</strong> ${booking.guestCount}</p>
          <p><strong>Location:</strong> ${booking.location}</p>
          <hr />
          <p><strong>Name:</strong> ${booking.fullName}</p>
          <p><strong>Email:</strong> ${booking.email}</p>
          <p><strong>Phone:</strong> ${booking.phone}</p>
          ${booking.message ? `<p><strong>Message:</strong> ${booking.message}</p>` : ''}
        `,
      });
    }

    await resend.emails.send({
      from,
      to: booking.email,
      subject: `We've received your booking request — Foods by CJ`,
      html: `
        <h2>Thank you, ${booking.fullName}!</h2>
        <p>We've received your catering booking request and our team will reach out within 24 hours to confirm the details.</p>
        <h3>Your Booking Summary</h3>
        <p><strong>Reference:</strong> ${booking.bookingRef}</p>
        <p><strong>Event Type:</strong> ${eventTypeLabel}</p>
        <p><strong>Event Date:</strong> ${formatDate(booking.eventDate)}</p>
        <p><strong>Guest Count:</strong> ${booking.guestCount}</p>
        <p><strong>Location:</strong> ${booking.location}</p>
        <p>If any of this looks incorrect, just reply to this email.</p>
        <p>— The Foods by CJ Team</p>
      `,
    });

    return true;
  } catch (error) {
    console.error('[email] Failed to send booking emails:', error);
    return false;
  }
}
