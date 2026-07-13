import { Response, NextFunction } from 'express';
import { Booking, MenuItem, Testimonial } from '../models';
import { AuthRequest } from '../middleware/auth';

// GET /api/admin/dashboard
export async function getDashboardStats(
  _req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const [
      totalBookings,
      newBookings,
      contactedBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      totalMenuItems,
      unavailableMenuItems,
      totalTestimonials,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'new' }),
      Booking.countDocuments({ status: 'contacted' }),
      Booking.countDocuments({ status: 'confirmed' }),
      Booking.countDocuments({ status: 'completed' }),
      Booking.countDocuments({ status: 'cancelled' }),
      MenuItem.countDocuments(),
      MenuItem.countDocuments({ isAvailable: false }),
      Testimonial.countDocuments(),
      Booking.find().sort({ createdAt: -1 }).limit(5).select('-__v').lean(),
    ]);

    res.json({
      success: true,
      data: {
        bookings: {
          total: totalBookings,
          new: newBookings,
          contacted: contactedBookings,
          confirmed: confirmedBookings,
          completed: completedBookings,
          cancelled: cancelledBookings,
        },
        menu: {
          total: totalMenuItems,
          unavailable: unavailableMenuItems,
        },
        totalTestimonials,
        recentBookings,
      },
    });
  } catch (error) {
    next(error);
  }
}
