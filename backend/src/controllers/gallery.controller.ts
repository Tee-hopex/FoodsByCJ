import { Request, Response, NextFunction } from 'express';
import { GalleryImage } from '../models';
import { galleryImageSchema, updateGalleryImageSchema } from '../validators/gallery.validator';
import { deleteImage } from '../lib/cloudinary';

// GET /api/gallery
export async function getGalleryImages(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const images = await GalleryImage.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json({ success: true, data: images });
  } catch (error) {
    next(error);
  }
}

// POST /api/gallery (admin)
export async function createGalleryImage(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = galleryImageSchema.parse(req.body);
    const image = await GalleryImage.create(parsed);
    res.status(201).json({ success: true, data: image });
  } catch (error) {
    next(error);
  }
}

// PUT /api/gallery/:id (admin)
export async function updateGalleryImage(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = updateGalleryImageSchema.parse(req.body);
    const image = await GalleryImage.findByIdAndUpdate(req.params.id, { $set: parsed }, {
      new: true,
      runValidators: true,
    });
    if (!image) {
      res.status(404).json({ success: false, error: 'Image not found.' });
      return;
    }
    res.json({ success: true, data: image });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/gallery/:id (admin)
export async function deleteGalleryImage(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const image = await GalleryImage.findByIdAndDelete(req.params.id);
    if (!image) {
      res.status(404).json({ success: false, error: 'Image not found.' });
      return;
    }
    if (image.publicId) {
      await deleteImage(image.publicId).catch(() => {
        // Cloudinary cleanup failure shouldn't block the DB delete from succeeding.
      });
    }
    res.json({ success: true, message: 'Image deleted.' });
  } catch (error) {
    next(error);
  }
}
