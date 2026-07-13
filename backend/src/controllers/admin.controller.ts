import { Request, Response, NextFunction } from 'express';
import { Booking, MenuItem, Testimonial, SiteSettings } from '../models';
import { AuthRequest } from '../middleware/auth';
import { settingsSchema } from '../validators/settings.validator';

const DEFAULT_SETTINGS = {
  phone: '0811 287 1025',
  whatsappNumber: '2348112871025',
  email: 'foodsbyCj844@gmail.com',
  instagramHandle: '@FoodsbyCJ',
  instagramUrl: 'https://instagram.com/foodsbycj',
  tiktokHandle: '@FoodsbyCJ',
  tiktokUrl: 'https://tiktok.com/@foodsbycj',
  location: 'Benin City, Edo State',
  bankName: '',
  bankAccountName: '',
  bankAccountNumber: '',
  heroHeadline: 'Every bite, made with love.',
  heroSubtext:
    'Craving Boxes, banana bread, chin chin, pancakes, and full Nigerian meals — freshly made in Benin City and ready for pickup, delivery, or your next event.',
  heroTagline: 'A little spice, a lot of love.',
  brandStoryHeading: 'Every meal tells a story.',
  brandStoryText:
    'What started as a passion for creating delicious homemade meals and snacks has grown into a brand dedicated to serving quality food made with love. We specialize in freshly baked treats, tasty snacks, and homemade delights.\n\nEvery product is prepared with carefully selected ingredients and the highest standards of hygiene — crafted to deliver great taste, freshness, and satisfaction in every order.',
};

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

// GET /api/admin/settings (auth) & GET /api/settings (public)
export async function getSettings(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let settings = await SiteSettings.findOne().lean();
    if (!settings) {
      const created = await SiteSettings.create(DEFAULT_SETTINGS);
      settings = created.toObject() as unknown as typeof settings;
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
}

// PUT /api/admin/settings
export async function updateSettings(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = settingsSchema.parse(req.body);
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      { $set: parsed },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: settings, message: 'Settings updated successfully.' });
  } catch (error) {
    next(error);
  }
}
