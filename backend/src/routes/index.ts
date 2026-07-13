import { Router } from 'express';
import menuRoutes from './menu.routes';
import categoryRoutes from './categories.routes';
import bookingRoutes from './bookings.routes';
import testimonialRoutes from './testimonials.routes';
import authRoutes from './auth.routes';
import adminRoutes from './admin.routes';

export const apiRouter = Router();

apiRouter.use('/menu', menuRoutes);
apiRouter.use('/categories', categoryRoutes);
apiRouter.use('/bookings', bookingRoutes);
apiRouter.use('/testimonials', testimonialRoutes);
apiRouter.use('/auth', authRoutes);
apiRouter.use('/admin', adminRoutes);
