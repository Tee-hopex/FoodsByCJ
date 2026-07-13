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

// GET /api/bookings (admin)
export async function getBookings(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const page = Math.max(1, parseInt((req.query.page as string) || '1'));
    const limit = Math.min(50, parseInt((req.query.limit as string) || '20'));
    const status = req.query.status as string | undefined;

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const [bookings, total] = await Promise.all([
      Booking.find(filter)
        .populate('package', 'name')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-__v')
        .lean(),
      Booking.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/bookings/:id/status (admin)
export async function updateBookingStatus(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validStatuses = ['new', 'contacted', 'confirmed', 'completed', 'cancelled'];
    const { status } = req.body as { status: string };
    if (!validStatuses.includes(status)) {
      res.status(400).json({ success: false, error: 'Invalid booking status.' });
      return;
    }
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) {
      res.status(404).json({ success: false, error: 'Booking not found.' });
      return;
    }
    res.json({ success: true, data: booking, message: `Status updated to "${status}".` });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/bookings/:id/notes (admin)
export async function updateBookingNotes(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { adminNotes } = req.body as { adminNotes: string };
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { adminNotes: (adminNotes ?? '').trim() },
      { new: true }
    );
    if (!booking) {
      res.status(404).json({ success: false, error: 'Booking not found.' });
      return;
    }
    res.json({ success: true, data: booking, message: 'Notes saved.' });
  } catch (error) {
    next(error);
  }
}
