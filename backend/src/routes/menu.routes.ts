import { Router } from 'express';
import {
  getMenuItems,
  getMenuItemBySlug,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menu.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public
router.get('/', getMenuItems);
router.get('/:slug', getMenuItemBySlug);

// Admin only
router.post('/', requireAuth, createMenuItem);
router.put('/:id', requireAuth, updateMenuItem);
router.delete('/:id', requireAuth, deleteMenuItem);

export default router;
