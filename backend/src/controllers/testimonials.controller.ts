import { Request, Response, NextFunction } from 'express';
import { Testimonial } from '../models';

// GET /api/testimonials
export async function getTestimonials(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { featured } = req.query as { featured?: string };
    const filter: Record<string, unknown> = {};
    if (featured === 'true') filter.isFeatured = true;

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: testimonials });
  } catch (error) {
    next(error);
  }
}
