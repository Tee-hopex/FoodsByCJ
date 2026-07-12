import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createBooking, getBookingByRef } from '../controllers/bookings.controller';

const router = Router();

// Public booking form is a spam target — cap submissions per IP.
const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many booking attempts. Please try again later.' },
});

router.post('/', bookingLimiter, createBooking);
router.get('/:bookingRef', getBookingByRef);

export default router;
