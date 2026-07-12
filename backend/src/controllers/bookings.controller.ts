import { Request, Response, NextFunction } from 'express';
import { Booking } from '../models';
import { createBookingSchema } from '../validators/booking.validator';
import { sendBookingEmails } from '../lib/email';
import { mirrorBookingToFormspree } from '../lib/formspree';

function generateBookingRef(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `FCJ-${timestamp}-${random}`;
}

// POST /api/bookings
export async function createBooking(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = createBookingSchema.parse(req.body);

    const booking = await Booking.create({
      bookingRef: generateBookingRef(),
      eventType: parsed.eventType,
      eventDate: new Date(parsed.eventDate),
      guestCount: parsed.guestCount,
      location: parsed.location,
      package: parsed.package,
      fullName: parsed.fullName,
      email: parsed.email,
      phone: parsed.phone,
      message: parsed.message,
      status: 'new',
    });

    // Fire-and-forget: neither channel blocks the response, and neither
    // failure affects the booking's persisted status — it's already in Mongo.
    const emailsSent = await sendBookingEmails(booking);
    void mirrorBookingToFormspree(booking);

    if (emailsSent && !booking.emailConfirmationSent) {
      booking.emailConfirmationSent = true;
      await booking.save();
    }

    res.status(201).json({
      success: true,
      data: {
        bookingRef: booking.bookingRef,
        eventType: booking.eventType,
        eventDate: booking.eventDate,
        status: booking.status,
      },
      message:
        "Your booking request has been received! We'll be in touch within 24 hours to confirm the details.",
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/bookings/:bookingRef (customer lookup)
export async function getBookingByRef(
  req: Request<{ bookingRef: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const booking = await Booking.findOne({ bookingRef: req.params.bookingRef })
      .select('-__v')
      .lean();

    if (!booking) {
      res.status(404).json({ success: false, error: 'Booking not found.' });
      return;
    }

    res.json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
}
