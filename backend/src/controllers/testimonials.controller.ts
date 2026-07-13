import { Request, Response, NextFunction } from 'express';
import { Testimonial } from '../models';
import { testimonialSchema, updateTestimonialSchema } from '../validators/testimonial.validator';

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

// POST /api/testimonials (admin)
export async function createTestimonial(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = testimonialSchema.parse(req.body);
    const testimonial = await Testimonial.create(parsed);
    res.status(201).json({ success: true, data: testimonial });
  } catch (error) {
    next(error);
  }
}

// PUT /api/testimonials/:id (admin)
export async function updateTestimonial(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = updateTestimonialSchema.parse(req.body);
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, { $set: parsed }, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) {
      res.status(404).json({ success: false, error: 'Testimonial not found.' });
      return;
    }
    res.json({ success: true, data: testimonial });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/testimonials/:id (admin)
export async function deleteTestimonial(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      res.status(404).json({ success: false, error: 'Testimonial not found.' });
      return;
    }
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (error) {
    next(error);
  }
}
