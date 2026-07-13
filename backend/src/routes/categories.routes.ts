import { Router } from 'express';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../controllers/menu.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public
router.get('/', getCategories);

// Admin only
router.post('/', requireAuth, createCategory);
router.put('/:id', requireAuth, updateCategory);
router.delete('/:id', requireAuth, deleteCategory);

export default router;
