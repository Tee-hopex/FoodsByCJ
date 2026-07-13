import { Router } from 'express';
import {
  getGalleryImages,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from '../controllers/gallery.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public
router.get('/', getGalleryImages);

// Admin only
router.post('/', requireAuth, createGalleryImage);
router.put('/:id', requireAuth, updateGalleryImage);
router.delete('/:id', requireAuth, deleteGalleryImage);

export default router;
