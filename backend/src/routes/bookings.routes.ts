import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  createBooking,
  getBookingByRef,
  getBookings,
  updateBookingStatus,
  updateBookingNotes,
} from '../controllers/bookings.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public booking form is a spam target — cap submissions per IP.
const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many booking attempts. Please try again later.' },
});

// Public
router.post('/', bookingLimiter, createBooking);
router.get('/:bookingRef', getBookingByRef);

// Admin only
router.get('/', requireAuth, getBookings);
router.patch('/:id/status', requireAuth, updateBookingStatus);
router.patch('/:id/notes', requireAuth, updateBookingNotes);

export default router;
