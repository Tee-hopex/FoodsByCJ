import { Router, Request, Response, NextFunction } from 'express';
import menuRoutes from './menu.routes';
import categoryRoutes from './categories.routes';
import bookingRoutes from './bookings.routes';
import testimonialRoutes from './testimonials.routes';
import authRoutes from './auth.routes';
import adminRoutes from './admin.routes';
import galleryRoutes from './gallery.routes';
import { getSettings } from '../controllers/admin.controller';

export const apiRouter = Router();

apiRouter.use('/menu', menuRoutes);
apiRouter.use('/categories', categoryRoutes);
apiRouter.use('/bookings', bookingRoutes);
apiRouter.use('/testimonials', testimonialRoutes);
apiRouter.use('/auth', authRoutes);
apiRouter.use('/admin', adminRoutes);
apiRouter.use('/gallery', galleryRoutes);

// Public settings endpoint — storefront reads contact info & homepage content from here
apiRouter.get('/settings', (req: Request, res: Response, next: NextFunction) =>
  getSettings(req, res, next)
);
